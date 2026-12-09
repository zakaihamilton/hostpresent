import { useEffect } from "react";

export function useMenuDismissal(
  open: boolean,
  clusterRef: any,
  menuRef: any,
  closeMenu: (restoreFocus?: boolean) => void,
) {
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event) => {
      if (
        clusterRef.current?.contains(event.target) ||
        menuRef.current?.contains(event.target)
      ) {
        return;
      }
      closeMenu(false);
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeMenu(true);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, clusterRef, menuRef, closeMenu]);
}
