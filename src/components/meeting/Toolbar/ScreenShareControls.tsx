"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ChevronDown, ScreenShare } from "@/components/ui/Icons";
import { Tooltip } from "@/components/ui/Tooltip";
import hiddenStyles from "@/components/ui/VisuallyHidden.module.css";
import stateStyles from "../ParticipantModeState.module.css";
import { AnchoredMenuPortal } from "./AnchoredMenuPortal";
import styles from "./ScreenShareControls.module.css";
import sharedStyles from "./ToolbarMenuShared.module.css";
import { toolbarButtonClass } from "./toolbarButtonClass";
import { useAnchoredMenuPosition } from "./useAnchoredMenuPosition";
import { useMenuDismissal } from "./useMenuDismissal";

function menuOptionClass(selected) {
  return [
    styles.menuOption,
    sharedStyles.menuOptionBase,
    sharedStyles.menuOptionHover,
    sharedStyles.menuOptionFocus,
    selected && sharedStyles.menuOptionSelected,
  ]
    .filter(Boolean)
    .join(" ");
}

export function ScreenShareControls({
  screenStream,
  shareScreenAudio,
  isScreenAudioShared,
  onToggleScreenShare,
  onShareScreenAudioChange,
}: {
  screenStream?: any;
  shareScreenAudio?: any;
  isScreenAudioShared?: any;
  onToggleScreenShare?: any;
  onShareScreenAudioChange?: any;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const clusterRef = useRef(null);
  const menuAnchorRef = useRef(null);
  const menuTriggerRef = useRef(null);
  const menuRef = useRef(null);
  const menuId = useId();
  const headingId = `${menuId}-heading`;
  const isSharing = Boolean(screenStream);

  const closeMenu = useCallback((restoreFocus = false) => {
    setMenuOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => menuTriggerRef.current?.focus());
    }
  }, []);

  const { portalProps } = useAnchoredMenuPosition(
    menuOpen,
    menuAnchorRef,
    menuRef,
  );

  useEffect(() => {
    if (!menuOpen) return;

    requestAnimationFrame(() => {
      menuRef.current?.querySelector("input, button")?.focus();
    });
  }, [menuOpen]);

  useMenuDismissal(menuOpen, clusterRef, menuRef, closeMenu);

  useEffect(() => {
    if (!isSharing) return;
    closeMenu(true);
  }, [closeMenu, isSharing]);

  return (
    <div className={styles.cluster} ref={clusterRef}>
      <Tooltip text={isSharing ? "Stop screen sharing" : "Share screen"}>
        <button
          type="button"
          className={toolbarButtonClass(
            "outlined",
            styles.shareBtn,
            isSharing && stateStyles.active,
            isSharing && styles.shareBtnActive,
          )}
          onClick={onToggleScreenShare}
          aria-label={isSharing ? "Stop screen sharing" : "Share screen"}
        >
          <ScreenShare />
        </button>
      </Tooltip>

      <div className={sharedStyles.menuWrap} ref={menuAnchorRef}>
        <Tooltip text="Screen share settings" forceHidden={menuOpen}>
          <button
            ref={menuTriggerRef}
            type="button"
            className={toolbarButtonClass(
              "outlined",
              sharedStyles.menuButton,
              isSharing && styles.btnActive,
              menuOpen && sharedStyles.menuButtonOpen,
            )}
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <ChevronDown />
          </button>
        </Tooltip>
      </div>

      <AnchoredMenuPortal
        {...portalProps}
        id={menuId}
        labelledBy={headingId}
        className={`${sharedStyles.menuSurface} ${styles.menu}`}
      >
        <p id={headingId} className={styles.menuHeading}>
          Screen share settings
        </p>

        {isSharing && (
          <p className={styles.menuStatus}>
            Currently sharing{" "}
            <strong>{isScreenAudioShared ? "with audio" : "video only"}</strong>
            . Change the option below for your next share.
          </p>
        )}

        <fieldset className={sharedStyles.menuFieldset}>
          <legend className={hiddenStyles.visuallyHidden}>Audio</legend>
          <label
            htmlFor="screen-share-video-only"
            className={menuOptionClass(!shareScreenAudio)}
          >
            <input
              id="screen-share-video-only"
              aria-label="Video only"
              type="radio"
              name="screenShareMode"
              checked={!shareScreenAudio}
              onChange={() => onShareScreenAudioChange(false)}
              className={styles.menuOptionInput}
            />
            <span className={sharedStyles.menuOptionContent}>
              <span className={sharedStyles.menuOptionTitle}>Video only</span>
              <span className={styles.menuOptionHint}>
                Share your screen without tab or system audio
              </span>
            </span>
          </label>
          <label
            htmlFor="screen-share-with-audio"
            className={menuOptionClass(shareScreenAudio)}
          >
            <input
              id="screen-share-with-audio"
              aria-label="With audio"
              type="radio"
              name="screenShareMode"
              checked={shareScreenAudio}
              onChange={() => onShareScreenAudioChange(true)}
              className={styles.menuOptionInput}
            />
            <span className={sharedStyles.menuOptionContent}>
              <span className={sharedStyles.menuOptionTitle}>With audio</span>
              <span className={styles.menuOptionHint}>
                Include tab or system audio when the browser allows it
              </span>
            </span>
          </label>
        </fieldset>
      </AnchoredMenuPortal>
    </div>
  );
}
