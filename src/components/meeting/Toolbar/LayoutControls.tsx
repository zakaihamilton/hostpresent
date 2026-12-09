import { Chat, Gallery, Pip, Users } from "@/components/ui/Icons";
import { Tooltip } from "@/components/ui/Tooltip";
import stateStyles from "../ParticipantModeState.module.css";
import styles from "./LayoutControls.module.css";
import { toolbarButtonClass } from "./toolbarButtonClass";

export function LayoutControls({
  isGalleryVisible,
  isSidebarVisible,
  isPipVisible,
  isChatVisible,
  hasUnreadChat = false,
  onToggleGallery,
  onToggleSidebar,
  onTogglePip,
  onToggleChat,
  participantCount = 0,
}: {
  isGalleryVisible?: any;
  isSidebarVisible?: any;
  isPipVisible?: any;
  isChatVisible?: any;
  hasUnreadChat?: any;
  onToggleGallery?: any;
  onToggleSidebar?: any;
  onTogglePip?: any;
  onToggleChat?: any;
  participantCount?: any;
}) {
  return (
    <div className={styles.cluster}>
      <Tooltip
        text={isGalleryVisible ? "Hide Video Gallery" : "Show Video Gallery"}
      >
        <button
          type="button"
          className={toolbarButtonClass(
            "outlined",
            styles.btn,
            isGalleryVisible && stateStyles.active,
          )}
          onClick={onToggleGallery}
          aria-label={
            isGalleryVisible ? "Hide video gallery" : "Show video gallery"
          }
        >
          <Gallery />
        </button>
      </Tooltip>

      <Tooltip
        text={isSidebarVisible ? "Hide Participants" : "Show Participants"}
      >
        <button
          type="button"
          className={toolbarButtonClass(
            "outlined",
            styles.btn,
            isSidebarVisible && stateStyles.active,
          )}
          onClick={onToggleSidebar}
          aria-label={
            isSidebarVisible ? "Hide participants" : "Show participants"
          }
        >
          <Users />
          {participantCount > 0 ? (
            <span className={styles.countBadge}>{participantCount}</span>
          ) : null}
        </button>
      </Tooltip>

      <Tooltip text={isChatVisible ? "Hide Chat" : "Show Chat"}>
        <button
          type="button"
          className={toolbarButtonClass(
            "outlined",
            styles.btn,
            isChatVisible && stateStyles.active,
          )}
          onClick={onToggleChat}
          aria-label={isChatVisible ? "Hide chat" : "Show chat"}
        >
          <Chat />
          {hasUnreadChat && !isChatVisible ? (
            <span className={styles.unreadBadge} aria-hidden="true" />
          ) : null}
        </button>
      </Tooltip>

      <Tooltip text={isPipVisible ? "Hide Self-View" : "Show Self-View"}>
        <button
          type="button"
          className={toolbarButtonClass(
            "outlined",
            styles.btn,
            isPipVisible && stateStyles.active,
          )}
          onClick={onTogglePip}
          aria-label={isPipVisible ? "Hide self-view" : "Show self-view"}
        >
          <Pip />
        </button>
      </Tooltip>
    </div>
  );
}
