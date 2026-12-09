"use client";

import { useEffect, useId, useRef } from "react";
import panelStyles from "@/components/ui/PanelSurface.module.css";
import fieldStyles from "@/components/ui/TextFieldBase.module.css";
import { Tooltip } from "@/components/ui/Tooltip";
import styles from "./RecentRoomsPopup.module.css";

export function RecentRoomsPopup({
  rooms,
  activeToken,
  tokenKey,
  formatLabel,
  onSelect,
  onClear,
  onRemove,
  open,
  onOpenChange,
  emptyMessage = "No past rooms yet.",
  title = "Recent rooms",
}: {
  rooms?: any;
  activeToken?: any;
  tokenKey?: any;
  formatLabel?: any;
  onSelect?: any;
  onClear?: any;
  onRemove?: any;
  open?: any;
  onOpenChange?: any;
  emptyMessage?: any;
  title?: any;
}) {
  const titleId = useId();
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onOpenChange(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onOpenChange, open]);

  useEffect(() => {
    if (!open) return undefined;
    panelRef.current?.focus();
  }, [open]);

  const handleSelect = (room) => {
    onSelect(room);
    onOpenChange(false);
  };

  const handleClear = () => {
    onClear();
    onOpenChange(false);
  };

  if (!open) {
    return null;
  }

  return (
    <div className={styles.overlay}>
      <button
        type="button"
        className={styles.backdrop}
        aria-label="Close recent rooms"
        onClick={() => onOpenChange(false)}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`${panelStyles.panelSurface} ${styles.panel}`}
        tabIndex={-1}
      >
        <div className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          <button
            type="button"
            className={styles.closeButton}
            onClick={() => onOpenChange(false)}
            aria-label="Close recent rooms"
          >
            ×
          </button>
        </div>

        <div className={styles.listWrap}>
          {rooms.length === 0 ? (
            <p className={styles.empty}>{emptyMessage}</p>
          ) : (
            <ul className={styles.list}>
              {rooms.map((room) => {
                const roomToken = room[tokenKey];
                const isActive = roomToken === activeToken;

                return (
                  <li key={roomToken} className={styles.itemRow}>
                    <button
                      type="button"
                      className={`${fieldStyles.surfaceControl} ${styles.item} ${isActive ? styles.itemActive : ""}`}
                      onClick={() => handleSelect(room)}
                      aria-current={isActive ? "true" : undefined}
                    >
                      <span className={styles.itemLabel}>
                        {formatLabel(room)}
                      </span>
                      {isActive ? (
                        <span className={styles.itemBadge}>Current</span>
                      ) : null}
                    </button>
                    <Tooltip text="Remove room" placement="left">
                      <button
                        type="button"
                        className={styles.removeButton}
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemove?.(room);
                          onOpenChange(false);
                        }}
                        aria-label={`Remove room`}
                      >
                        ×
                      </button>
                    </Tooltip>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className={styles.footer}>
          <button
            type="button"
            className={`${fieldStyles.surfaceControl} ${styles.clearButton}`}
            onClick={handleClear}
            disabled={rooms.length === 0}
          >
            Clear recent rooms
          </button>
        </div>
      </div>
    </div>
  );
}
