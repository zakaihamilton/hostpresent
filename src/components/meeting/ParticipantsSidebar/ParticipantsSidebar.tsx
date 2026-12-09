import { memo, useCallback, useMemo } from "react";
import { VirtualList } from "@/components/Widgets";
import { PARTICIPANT_MODE } from "@/lib/settings/displayNameSettings";
import responsiveStyles from "../ResponsiveSidebar.module.css";
import sidebarStyles from "../SidebarFrame.module.css";
import { ParticipantRow } from "./ParticipantRow";
import { ParticipantsHeader } from "./ParticipantsHeader";
import styles from "./ParticipantsSidebar.module.css";
import { buildParticipantItems } from "./participantItems";

const PARTICIPANT_ITEM_HEIGHT = 52;
const SECTION_LABEL_HEIGHT = 44;

interface SidebarParticipant {
  id: string;
  name: string;
  avatarColor?: string;
  isAudioMuted?: boolean;
  isVideoMuted?: boolean;
  isSpeaking?: boolean;
  isScreenSharing?: boolean;
  isMuted?: boolean;
  mode?: string;
}

interface ParticipantsSidebarProps {
  visible?: boolean;
  audioList: SidebarParticipant[];
  videoParticipants: SidebarParticipant[];
  peerParticipants?: SidebarParticipant[];
  hostDisplayName?: string;
  hostIsAudioMuted?: boolean;
  hostIsVideoMuted?: boolean;
  hostIsSpeaking?: boolean;
  hostMode?: string;
  isVideoMuted?: boolean;
  isAudioMuted?: boolean;
  isHost?: boolean;
  localDisplayName?: string;
  localParticipantMode?: string;
  localIsSpeaking?: boolean;
  localIsScreenSharing?: boolean;
  hostIsScreenSharing?: boolean;
  focusedParticipantId?: string;
  connectionStatus?: string | null;
  onClose?: () => void;
  onFocusParticipant?: (id: string) => void;
  onMuteParticipantVideo?: (id: string) => void;
  onMuteParticipantAudio?: (id: string, type: string) => void;
  onMuteAllVideo?: () => void;
  onMuteAllAudio?: () => void;
  canMuteAllVideo?: boolean;
  canMuteAllAudio?: boolean;
  publishingRequests?: string[];
  publisherIds?: string[];
  onApprovePublishing?: (id: string) => void;
  onRevokePublishing?: (id: string) => void;
  flex?: boolean;
}

function getParticipantItemSize(
  _index: number,
  item: { type: string },
): number {
  return item.type === "section"
    ? SECTION_LABEL_HEIGHT
    : PARTICIPANT_ITEM_HEIGHT;
}

function getParticipantItemKey(item: { id: string }): string {
  return item.id;
}

export const ParticipantsSidebar = memo(function ParticipantsSidebar({
  visible,
  audioList,
  videoParticipants,
  peerParticipants = [],
  hostDisplayName = "Host",
  hostIsAudioMuted = false,
  hostIsVideoMuted = false,
  hostIsSpeaking = false,
  hostMode = "available",
  isVideoMuted,
  isAudioMuted,
  isHost = true,
  localDisplayName = "",
  localParticipantMode = PARTICIPANT_MODE.AVAILABLE,
  localIsSpeaking = false,
  localIsScreenSharing = false,
  hostIsScreenSharing = false,
  focusedParticipantId = "host",
  connectionStatus = null,
  onClose,
  onFocusParticipant,
  onMuteParticipantVideo,
  onMuteParticipantAudio,
  onMuteAllVideo,
  onMuteAllAudio,
  canMuteAllVideo,
  canMuteAllAudio,
  publishingRequests = [],
  publisherIds = [],
  onApprovePublishing,
  onRevokePublishing,
  flex,
}: ParticipantsSidebarProps) {
  const totalCount = isHost
    ? 1 + videoParticipants.length + audioList.length
    : 2 + peerParticipants.length;
  const remoteCount = Math.max(0, totalCount - 1);
  const hasRemoteParticipants =
    isHost && (videoParticipants.length > 0 || audioList.length > 0);

  const items = useMemo(
    () =>
      buildParticipantItems({
        isHost,
        isVideoMuted,
        isAudioMuted,
        hostIsAudioMuted,
        hostIsVideoMuted,
        hostIsSpeaking,
        hostMode,
        localDisplayName,
        localParticipantMode,
        localIsSpeaking,
        localIsScreenSharing,
        hostIsScreenSharing,
        hostDisplayName,
        peerParticipants,
        videoParticipants,
        audioList,
        connectionStatus,
      }),
    [
      audioList,
      hostDisplayName,
      hostIsAudioMuted,
      hostIsVideoMuted,
      hostIsSpeaking,
      hostIsScreenSharing,
      hostMode,
      isAudioMuted,
      isHost,
      isVideoMuted,
      localDisplayName,
      localParticipantMode,
      localIsSpeaking,
      localIsScreenSharing,
      peerParticipants,
      videoParticipants,
      connectionStatus,
    ],
  );

  const renderItem = useCallback(
    (item: ReturnType<typeof buildParticipantItems>[number]) => (
      <ParticipantRow
        publishingRequests={publishingRequests}
        publisherIds={publisherIds}
        onApprovePublishing={onApprovePublishing}
        onRevokePublishing={onRevokePublishing}
        item={item}
        isHost={isHost}
        onMuteParticipantVideo={onMuteParticipantVideo}
        onMuteParticipantAudio={onMuteParticipantAudio}
        focusedParticipantId={focusedParticipantId}
        onFocusParticipant={onFocusParticipant}
      />
    ),
    [
      publishingRequests,
      publisherIds,
      onApprovePublishing,
      onRevokePublishing,
      focusedParticipantId,
      isHost,
      onFocusParticipant,
      onMuteParticipantAudio,
      onMuteParticipantVideo,
    ],
  );

  return (
    <div
      className={[
        sidebarStyles.slot,
        responsiveStyles.mobileSlot,
        responsiveStyles.mobileSlotMargin,
        !visible && sidebarStyles.slotClosed,
        !visible && responsiveStyles.mobileClosedSlot,
        !visible && responsiveStyles.mobileClosedSlotTransition,
        flex && sidebarStyles.slotFlex,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-hidden={!visible}
    >
      <aside
        className={`${sidebarStyles.panel} ${responsiveStyles.mobilePanel}`}
      >
        <ParticipantsHeader
          totalCount={totalCount}
          remoteCount={remoteCount}
          hasRemoteParticipants={hasRemoteParticipants}
          isHost={isHost}
          onMuteAllVideo={onMuteAllVideo}
          canMuteAllVideo={canMuteAllVideo}
          onMuteAllAudio={onMuteAllAudio}
          canMuteAllAudio={canMuteAllAudio}
          onClose={onClose}
        />

        <VirtualList
          className={styles.list}
          items={items}
          getItemSize={getParticipantItemSize}
          renderItem={renderItem}
          itemKey={getParticipantItemKey}
          ariaLabel="Participants"
          overscan={6}
        />
      </aside>
    </div>
  );
});
