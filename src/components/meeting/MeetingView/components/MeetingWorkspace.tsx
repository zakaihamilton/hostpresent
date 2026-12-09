import { ChatPanel } from "@/components/meeting/ChatPanel";
import { ParticipantsSidebar } from "@/components/meeting/ParticipantsSidebar";
import { PipView } from "@/components/meeting/PipView";
import { PrimaryView } from "@/components/meeting/PrimaryView";
import { RecordingDownloadBanner } from "@/components/meeting/Recording";
import { VideoGallery } from "@/components/meeting/VideoGallery";
import { ErrorBanner } from "@/components/ui/ErrorBanner";
import responsiveStyles from "../../ResponsiveSidebar.module.css";
import sidebarStyles from "../../SidebarFrame.module.css";
import styles from "../MeetingView.module.css";
import { SavedRecordingBanner } from "./SavedRecordingBanner";

export function MeetingWorkspace({
  chatPanelProps,
  downloadState,
  errorMessage,
  galleryProps,
  isChatVisible,
  isMobile,
  isPipVisible,
  isSidebarVisible,
  localStream,
  onCloseChat,
  onClosePanels,
  onCloseSidebar,
  onDismissDownload,
  onDismissError,
  onShowDiagnostics,
  participantSidebarProps,
  pipProps,
  primaryViewProps,
  recording,
  savedRecording,
  videoParticipants,
}: {
  chatPanelProps?: any;
  downloadState?: any;
  errorMessage?: any;
  galleryProps?: any;
  isChatVisible?: any;
  isMobile?: any;
  isPipVisible?: any;
  isSidebarVisible?: any;
  localStream?: any;
  onCloseChat?: any;
  onClosePanels?: any;
  onCloseSidebar?: any;
  onDismissDownload?: any;
  onDismissError?: any;
  onShowDiagnostics?: any;
  participantSidebarProps?: any;
  pipProps?: any;
  primaryViewProps?: any;
  recording?: any;
  savedRecording?: any;
  videoParticipants?: any;
}) {
  const participantSidebar = (
    <ParticipantsSidebar
      {...participantSidebarProps}
      visible={isSidebarVisible}
      onClose={onCloseSidebar}
    />
  );
  const chatPanel = (
    <ChatPanel
      {...chatPanelProps}
      visible={isChatVisible}
      onClose={onCloseChat}
    />
  );

  return (
    <main className={styles.workspace}>
      {isSidebarVisible || isChatVisible ? (
        <button
          type="button"
          className={styles.sidebarBackdrop}
          aria-label="Close panels"
          onClick={onClosePanels}
        />
      ) : null}

      <div className={styles.stage}>
        <ErrorBanner message={errorMessage} onDismiss={onDismissError} />
        <RecordingDownloadBanner
          downloadState={downloadState}
          onDismiss={onDismissDownload}
        />
        {savedRecording ? <SavedRecordingBanner {...recording} /> : null}

        <div className={styles.gallerySlot}>
          <VideoGallery {...galleryProps} participants={videoParticipants} />
        </div>

        <div className={styles.videoStage}>
          <PrimaryView
            {...primaryViewProps}
            onShowDiagnostics={onShowDiagnostics}
          />
        </div>

        {isPipVisible && localStream ? <PipView {...pipProps} /> : null}
      </div>

      {isSidebarVisible && isChatVisible && !isMobile ? (
        <div className={`${sidebarStyles.slot} ${responsiveStyles.mobileSlot}`}>
          <aside
            className={`${sidebarStyles.panel} ${responsiveStyles.mobilePanel}`}
          >
            <div className={styles.combinedSection}>
              <ParticipantsSidebar
                {...participantSidebarProps}
                visible
                flex
                onClose={onCloseSidebar}
              />
            </div>
            <div className={styles.combinedDivider} />
            <div className={styles.combinedSection}>
              <ChatPanel
                {...chatPanelProps}
                visible
                flex
                onClose={onCloseChat}
              />
            </div>
          </aside>
        </div>
      ) : (
        <>
          {!isMobile || isSidebarVisible ? participantSidebar : null}
          {!isMobile || isChatVisible ? chatPanel : null}
        </>
      )}
    </main>
  );
}
