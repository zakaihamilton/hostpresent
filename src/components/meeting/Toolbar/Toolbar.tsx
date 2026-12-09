import { memo } from "react";
import { Mic, MicOff, Stop, Video, VideoOff } from "@/components/ui/Icons";
import { Tooltip } from "@/components/ui/Tooltip";
import { LayoutControls } from "./LayoutControls";
import { ProfileControls } from "./ProfileControls";
import { ScreenShareControls } from "./ScreenShareControls";
import styles from "./Toolbar.module.css";
import type { DeviceSettingsProps } from "./ToolbarTypes";
import { toolbarButtonClass } from "./toolbarButtonClass";

export const Toolbar = memo(function Toolbar({
  isAudioMuted,
  isVideoMuted,
  screenStream,
  shareScreenAudio,
  isScreenAudioShared,
  isGalleryVisible,
  isSidebarVisible,
  isPipVisible,
  isChatVisible,
  hasUnreadChat = false,
  displayName = "",
  onDisplayNameChange = null,
  participantMode = null,
  onParticipantModeChange = null,
  availableMicrophones = [],
  selectedMicrophone = "",
  onMicrophoneChange,
  isVoiceIsolationEnabled = true,
  isVoiceIsolationChanging = false,
  onVoiceIsolationChange,
  availableSpeakers = [],
  selectedSpeaker = "",
  onSpeakerChange,
  availableCameras = [],
  selectedCamera = "",
  onCameraChange,
  onToggleAudio,
  onToggleVideo,
  onToggleScreenShare,
  onShareScreenAudioChange,
  onToggleGallery,
  onToggleSidebar,
  onTogglePip,
  onToggleChat,
  isHost = false,
  onEndMeeting = null,
  onLeave = null,
  participantCount = 0,
  allowScreenShare = true,
  mediaPublishingEnabled = true,
  publishRequested = false,
  onRequestPublishing,
}: DeviceSettingsProps & {
  isAudioMuted?: any;
  isVideoMuted?: any;
  screenStream?: any;
  shareScreenAudio?: any;
  isScreenAudioShared?: any;
  isGalleryVisible?: any;
  isSidebarVisible?: any;
  isPipVisible?: any;
  isChatVisible?: any;
  hasUnreadChat?: any;
  displayName?: any;
  onDisplayNameChange?: any;
  participantMode?: any;
  onParticipantModeChange?: any;
  onToggleAudio?: any;
  onToggleVideo?: any;
  onToggleScreenShare?: any;
  onShareScreenAudioChange?: any;
  onToggleGallery?: any;
  onToggleSidebar?: any;
  onTogglePip?: any;
  onToggleChat?: any;
  isHost?: any;
  onEndMeeting?: any;
  onLeave?: any;
  participantCount?: any;
  allowScreenShare?: any;
  mediaPublishingEnabled?: any;
  publishRequested?: any;
  onRequestPublishing?: any;
}) {
  const audioButtonLabel = mediaPublishingEnabled
    ? isAudioMuted
      ? "Unmute microphone"
      : "Mute microphone"
    : "Microphone unavailable in listening-only mode";
  const videoButtonLabel = mediaPublishingEnabled
    ? isVideoMuted
      ? "Turn camera on"
      : "Turn camera off"
    : "Camera unavailable in listening-only mode";

  return (
    <footer className={styles.toolbar}>
      <div className={styles.toolbarInner}>
        {/* Personal Settings & Controls (Left Zone) */}
        <div className={`${styles.controlGroup} ${styles.personalGroup}`}>
          {onDisplayNameChange ? (
            <ProfileControls
              displayName={displayName}
              onDisplayNameChange={onDisplayNameChange}
              participantMode={participantMode}
              onParticipantModeChange={onParticipantModeChange}
              availableMicrophones={availableMicrophones}
              selectedMicrophone={selectedMicrophone}
              onMicrophoneChange={onMicrophoneChange}
              isVoiceIsolationEnabled={isVoiceIsolationEnabled}
              isVoiceIsolationChanging={isVoiceIsolationChanging}
              onVoiceIsolationChange={onVoiceIsolationChange}
              availableSpeakers={availableSpeakers}
              selectedSpeaker={selectedSpeaker}
              onSpeakerChange={onSpeakerChange}
              availableCameras={availableCameras}
              selectedCamera={selectedCamera}
              onCameraChange={onCameraChange}
            />
          ) : null}
        </div>

        {/* Primary Controls: Mic, Camera, Screen Share, End/Leave (Center Zone) */}
        <div className={`${styles.controlGroup} ${styles.primaryGroup}`}>
          {!isHost && onRequestPublishing && (
            <button
              type="button"
              className={toolbarButtonClass(
                "rounded",
                styles.btn,
                styles.requestBtn,
              )}
              onClick={onRequestPublishing}
            >
              {mediaPublishingEnabled
                ? "Stop publishing"
                : publishRequested
                  ? "Cancel request"
                  : "Request to speak"}
            </button>
          )}
          <Tooltip text={audioButtonLabel}>
            <button
              type="button"
              className={toolbarButtonClass(
                "rounded",
                styles.btn,
                styles.mediaBtn,
                isAudioMuted && styles.btnDanger,
              )}
              onClick={onToggleAudio}
              aria-label={audioButtonLabel}
              disabled={!mediaPublishingEnabled}
            >
              {isAudioMuted ? <MicOff /> : <Mic />}
            </button>
          </Tooltip>

          <Tooltip text={videoButtonLabel}>
            <button
              type="button"
              className={toolbarButtonClass(
                "rounded",
                styles.btn,
                styles.mediaBtn,
                isVideoMuted && styles.btnDanger,
              )}
              onClick={onToggleVideo}
              aria-label={videoButtonLabel}
              disabled={!mediaPublishingEnabled}
            >
              {isVideoMuted ? <VideoOff /> : <Video />}
            </button>
          </Tooltip>

          {allowScreenShare ? (
            <ScreenShareControls
              screenStream={screenStream}
              shareScreenAudio={shareScreenAudio}
              isScreenAudioShared={isScreenAudioShared}
              onToggleScreenShare={onToggleScreenShare}
              onShareScreenAudioChange={onShareScreenAudioChange}
            />
          ) : null}

          <Tooltip text={isHost ? "End Meeting for Everyone" : "Leave Meeting"}>
            <button
              type="button"
              className={toolbarButtonClass(
                "rounded",
                styles.btn,
                styles.btnDangerSolid,
                styles.exitBtn,
              )}
              onClick={isHost ? onEndMeeting : onLeave}
              aria-label={isHost ? "End meeting" : "Leave meeting"}
            >
              <Stop />
              <span className={styles.btnLabel}>
                {isHost ? "End" : "Leave"}
              </span>
            </button>
          </Tooltip>
        </div>

        {/* Layout & Sidebar Panel Controls (Right Zone) */}
        <div className={`${styles.controlGroup} ${styles.layoutGroup}`}>
          <LayoutControls
            isGalleryVisible={isGalleryVisible}
            isSidebarVisible={isSidebarVisible}
            isPipVisible={isPipVisible}
            isChatVisible={isChatVisible}
            hasUnreadChat={hasUnreadChat}
            onToggleGallery={onToggleGallery}
            onToggleSidebar={onToggleSidebar}
            onTogglePip={onTogglePip}
            onToggleChat={onToggleChat}
            participantCount={participantCount}
          />
        </div>
      </div>
    </footer>
  );
});
