import { memo } from "react";
import {
  Focus,
  Mic,
  MicOff,
  ScreenShare,
  Video,
  VideoOff,
} from "@/components/ui/Icons";
import { Tooltip } from "@/components/ui/Tooltip";
import stateStyles from "../ParticipantModeState.module.css";
import styles from "./ParticipantItem.module.css";

function MediaStatus({
  muted,
  speaking = false,
  children,
}: {
  muted?: any;
  speaking?: any;
  children?: any;
}) {
  return (
    <span
      className={`${styles.statusIcon} ${muted ? styles.statusIconMuted : ""} ${speaking ? styles.statusIconSpeaking : ""}`}
    >
      {children}
    </span>
  );
}

function HostMediaAction({
  label,
  onAction,
  speaking = false,
  children,
}: {
  label?: any;
  onAction?: any;
  speaking?: any;
  children?: any;
}) {
  return (
    <Tooltip text={label} placement="left">
      <button
        type="button"
        className={`${styles.statusBtn} ${speaking ? styles.statusIconSpeaking : ""}`}
        onClick={onAction}
        aria-label={label}
      >
        {children}
      </button>
    </Tooltip>
  );
}

function VideoControl({
  isVideoMuted,
  onMuteVideo,
}: {
  isVideoMuted?: any;
  onMuteVideo?: any;
}) {
  if (isVideoMuted) {
    return (
      <MediaStatus muted>
        <VideoOff />
      </MediaStatus>
    );
  }

  if (onMuteVideo) {
    return (
      <HostMediaAction label="Turn off camera" onAction={onMuteVideo}>
        <Video />
      </HostMediaAction>
    );
  }

  return (
    <MediaStatus muted={isVideoMuted}>
      <Video />
    </MediaStatus>
  );
}

function AudioControl({
  isAudioMuted,
  isSpeaking,
  onMuteAudio,
}: {
  isAudioMuted?: any;
  isSpeaking?: any;
  onMuteAudio?: any;
}) {
  if (isAudioMuted) {
    return (
      <MediaStatus muted>
        <MicOff />
      </MediaStatus>
    );
  }

  if (onMuteAudio) {
    return (
      <HostMediaAction
        label="Mute participant"
        onAction={onMuteAudio}
        speaking={isSpeaking}
      >
        <Mic />
      </HostMediaAction>
    );
  }

  return (
    <MediaStatus muted={isAudioMuted} speaking={isSpeaking}>
      <Mic />
    </MediaStatus>
  );
}

export const ParticipantItem = memo(function ParticipantItem({
  name,
  initial,
  avatarColor,
  avatarFontSize,
  isVideoMuted = false,
  isAudioMuted = false,
  isSpeaking = false,
  isFocused = false,
  isScreenSharing = false,
  hasVideo = true,
  modeLabel = null,
  connectionStatus = null,
  onMuteVideo,
  onMuteAudio,
  onFocus,
  publishingRequested = false,
  publishingGranted = false,
  approvalDisabled = false,
  onApprovePublishing,
  onRevokePublishing,
}: {
  name?: any;
  initial?: any;
  avatarColor?: any;
  avatarFontSize?: any;
  isVideoMuted?: any;
  isAudioMuted?: any;
  isSpeaking?: any;
  isFocused?: any;
  isScreenSharing?: any;
  hasVideo?: any;
  modeLabel?: any;
  connectionStatus?: any;
  onMuteVideo?: any;
  onMuteAudio?: any;
  onFocus?: any;
  publishingRequested?: any;
  publishingGranted?: any;
  approvalDisabled?: any;
  onApprovePublishing?: any;
  onRevokePublishing?: any;
}) {
  return (
    <div className={`${styles.item} ${isFocused ? styles.itemFocused : ""}`}>
      <div className={styles.info}>
        <Tooltip text={name} placement="left">
          <div
            className={styles.avatar}
            style={{
              background: avatarColor,
              fontSize: avatarFontSize,
            }}
          >
            {initial}
            {connectionStatus && (
              <span
                className={`${styles.connectionDot} ${styles[`connectionDot_${connectionStatus}`]}`}
                title={`Connection status: ${connectionStatus}`}
              />
            )}
          </div>
        </Tooltip>
        <div>
          <div className={styles.name}>{name}</div>
          {modeLabel ? (
            <div className={styles.modeLabel}>{modeLabel}</div>
          ) : null}
        </div>
      </div>
      <div className={styles.status}>
        {publishingGranted && onRevokePublishing && (
          <HostMediaAction
            label={`Revoke publishing for ${name}`}
            onAction={onRevokePublishing}
          >
            <MicOff />
          </HostMediaAction>
        )}
        {publishingRequested && onApprovePublishing && (
          <button
            type="button"
            className={styles.statusBtn}
            aria-label={`Approve speaking for ${name}`}
            title="Approve speaking"
            disabled={approvalDisabled}
            onClick={onApprovePublishing}
          >
            <Mic />
          </button>
        )}
        {hasVideo && (
          <Tooltip
            text={isScreenSharing ? "Screen Share" : "Video"}
            placement="left"
          >
            <span className={styles.mediaBadge}>
              {isScreenSharing ? <ScreenShare /> : <Video />}
            </span>
          </Tooltip>
        )}
        {onFocus ? (
          <Tooltip
            text={isFocused ? "Auto-Focus" : `Focus on ${name}`}
            placement="left"
          >
            <button
              type="button"
              className={`${styles.focusBtn} ${isFocused ? stateStyles.active : ""}`}
              onClick={onFocus}
              aria-label={isFocused ? "Auto-Focus" : `Focus on ${name}`}
            >
              <Focus />
            </button>
          </Tooltip>
        ) : null}
        {hasVideo && (
          <VideoControl isVideoMuted={isVideoMuted} onMuteVideo={onMuteVideo} />
        )}
        <AudioControl
          isAudioMuted={isAudioMuted}
          isSpeaking={isSpeaking}
          onMuteAudio={onMuteAudio}
        />
      </div>
    </div>
  );
});
