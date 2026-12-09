import buttonStyles from "@/components/ui/IconButtonBase.module.css";
import { MicOff, VideoOff, X } from "@/components/ui/Icons";
import { Tooltip } from "@/components/ui/Tooltip";
import responsiveStyles from "../ResponsiveSidebar.module.css";
import sidebarStyles from "../SidebarFrame.module.css";
import headerStyles from "../SidebarHeader.module.css";
import styles from "./ParticipantsSidebar.module.css";

interface ParticipantsHeaderProps {
  totalCount: number;
  remoteCount: number;
  hasRemoteParticipants: boolean;
  isHost: boolean;
  onMuteAllVideo?: () => void;
  canMuteAllVideo?: boolean;
  onMuteAllAudio?: () => void;
  canMuteAllAudio?: boolean;
  onClose?: () => void;
}

export function ParticipantsHeader({
  totalCount,
  remoteCount,
  hasRemoteParticipants,
  isHost,
  onMuteAllVideo,
  canMuteAllVideo,
  onMuteAllAudio,
  canMuteAllAudio,
  onClose,
}: ParticipantsHeaderProps) {
  return (
    <div
      className={`${headerStyles.header} ${styles.header} ${responsiveStyles.mobileHeader}`}
    >
      <div className={styles.headerCopy}>
        <div className={styles.headerTitle}>
          <span>Participants</span>
          <span className={styles.count}>{totalCount}</span>
        </div>
        <p className={styles.headerMeta}>
          {remoteCount === 0
            ? "Only you are in the room."
            : `${remoteCount} ${remoteCount === 1 ? "guest" : "guests"} connected.`}
        </p>
        {isHost ? (
          <p className={styles.moderationNote}>
            You can mute participants or revoke publishing; removal and bans
            aren’t available.
          </p>
        ) : null}
      </div>
      <div className={styles.headerActions}>
        {hasRemoteParticipants ? (
          <div className={styles.bulkActions}>
            <Tooltip text="Turn off all cameras" placement="left">
              <button
                type="button"
                className={`${buttonStyles.iconButton} ${sidebarStyles.iconButton} ${styles.bulkBtn}`}
                onClick={onMuteAllVideo}
                disabled={!canMuteAllVideo}
                aria-label="Turn off all cameras"
              >
                <VideoOff />
              </button>
            </Tooltip>
            <Tooltip text="Mute all participants" placement="left">
              <button
                type="button"
                className={`${buttonStyles.iconButton} ${sidebarStyles.iconButton} ${styles.bulkBtn}`}
                onClick={onMuteAllAudio}
                disabled={!canMuteAllAudio}
                aria-label="Mute all participants"
              >
                <MicOff />
              </button>
            </Tooltip>
          </div>
        ) : null}
        {onClose ? (
          <Tooltip text="Close participants" placement="left">
            <button
              type="button"
              className={`${buttonStyles.iconButton} ${buttonStyles.focusRing} ${sidebarStyles.iconButton} ${styles.closeButton} ${responsiveStyles.mobileCloseButton}`}
              onClick={onClose}
              aria-label="Close participants"
            >
              <X size={18} />
            </button>
          </Tooltip>
        ) : null}
      </div>
    </div>
  );
}
