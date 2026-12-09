import type { RefObject } from "react";
import { useCallback, useLayoutEffect, useState } from "react";
import { computePopupPosition } from "./popupPosition";

export function useAnchoredMenuPosition(
  open: boolean,
  anchorRef: RefObject<Element | null>,
  menuRef: RefObject<Element | null>,
  {
    gap = 8,
    align = "right",
    padding = 8,
  }: { gap?: number; align?: "left" | "right"; padding?: number } = {},
) {
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const [positioned, setPositioned] = useState(false);
  const [mounted, setMounted] = useState(false);

  const updatePosition = useCallback(() => {
    const anchor = anchorRef.current;
    const menu = menuRef.current;
    if (!anchor || !menu) return;

    const nextCoords = computePopupPosition(
      anchor.getBoundingClientRect(),
      menu.getBoundingClientRect(),
      { gap, align, padding },
    );

    setCoords((previous) =>
      previous.top === nextCoords.top && previous.left === nextCoords.left
        ? previous
        : nextCoords,
    );
  }, [align, anchorRef, gap, menuRef, padding]);

  useLayoutEffect(() => {
    setMounted(true);
  }, []);

  useLayoutEffect(() => {
    if (!open) {
      setPositioned(false);
      return;
    }

    updatePosition();
    setPositioned(true);

    const handleReposition = () => updatePosition();
    window.addEventListener("resize", handleReposition);
    window.addEventListener("scroll", handleReposition, true);

    return () => {
      window.removeEventListener("resize", handleReposition);
      window.removeEventListener("scroll", handleReposition, true);
    };
  }, [open, updatePosition]);

  return {
    coords,
    mounted,
    positioned,
    portalProps: {
      open,
      mounted,
      menuRef,
      coords,
      positioned,
    },
  };
}
