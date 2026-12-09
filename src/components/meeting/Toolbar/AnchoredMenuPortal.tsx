import { createPortal } from "react-dom";

export function AnchoredMenuPortal({
  open,
  mounted,
  menuRef,
  id,
  labelledBy,
  className,
  coords,
  positioned,
  children,
}: {
  open: boolean;
  mounted: boolean;
  menuRef: any;
  id: string;
  labelledBy: string;
  className: string;
  coords: { top: number; left: number };
  positioned: boolean;
  children: any;
}) {
  if (!mounted || !open) return null;

  return createPortal(
    <div
      ref={menuRef}
      id={id}
      role="dialog"
      aria-labelledby={labelledBy}
      className={className}
      style={{
        top: coords.top,
        left: coords.left,
        visibility: positioned ? "visible" : "hidden",
      }}
    >
      {children}
    </div>,
    document.body,
  );
}
