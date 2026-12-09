"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  ChevronDown,
  Mic,
  MicOff,
  Video,
  VideoOff,
} from "@/components/ui/Icons";
import { Tooltip } from "@/components/ui/Tooltip";
import { AnchoredMenuPortal } from "./AnchoredMenuPortal";
import { DeviceSelectionSection } from "./DeviceSelectionSection";
import styles from "./MediaControls.module.css";
import { MicrophoneTest } from "./MicrophoneTest";
import sharedStyles from "./ToolbarMenuShared.module.css";
import { toolbarButtonClass } from "./toolbarButtonClass";
import { useAnchoredMenuPosition } from "./useAnchoredMenuPosition";
import { useMenuDismissal } from "./useMenuDismissal";

const MIC_TEST_DURATION_MS = 2200;
const MIC_TEST_FRAME_MS = 120;
const MIC_SIGNAL_THRESHOLD = 0.04;

export function MediaControls({
  isAudioMuted,
  isVideoMuted,
  onToggleAudio,
  onToggleVideo,
  availableMicrophones = [],
  selectedMicrophone = "",
  onMicrophoneChange,
  availableSpeakers = [],
  selectedSpeaker = "",
  onSpeakerChange,
  availableCameras = [],
  selectedCamera = "",
  onCameraChange,
}: {
  isAudioMuted?: any;
  isVideoMuted?: any;
  onToggleAudio?: any;
  onToggleVideo?: any;
  availableMicrophones?: any;
  selectedMicrophone?: any;
  onMicrophoneChange?: any;
  availableSpeakers?: any;
  selectedSpeaker?: any;
  onSpeakerChange?: any;
  availableCameras?: any;
  selectedCamera?: any;
  onCameraChange?: any;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [micTestState, setMicTestState] = useState("idle");
  const [micTestLevel, setMicTestLevel] = useState(0);
  const clusterRef = useRef(null);
  const menuAnchorRef = useRef(null);
  const menuRef = useRef(null);
  const micTestCleanupRef = useRef(null);
  const menuId = useId();
  const headingId = `${menuId}-heading`;
  const microphoneSectionId = `${menuId}-microphone`;
  const outputSectionId = `${menuId}-output`;
  const videoSectionId = `${menuId}-video`;
  const { portalProps } = useAnchoredMenuPosition(
    menuOpen,
    menuAnchorRef,
    menuRef,
  );
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useMenuDismissal(menuOpen, clusterRef, menuRef, closeMenu);

  useEffect(
    () => () => {
      micTestCleanupRef.current?.();
    },
    [],
  );

  const stopMicTest = () => {
    micTestCleanupRef.current?.();
    micTestCleanupRef.current = null;
  };

  const handleTestMicrophone = async () => {
    stopMicTest();
    setMicTestState("testing");
    setMicTestLevel(0);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: selectedMicrophone
          ? { deviceId: { exact: selectedMicrophone } }
          : true,
        video: false,
      });
      const AudioContextConstructor =
        window.AudioContext || window.webkitAudioContext;
      if (!AudioContextConstructor) {
        throw new Error("AudioContext is not available");
      }

      const context = new AudioContextConstructor();
      const analyser = context.createAnalyser();
      analyser.fftSize = 512;
      const source = context.createMediaStreamSource(stream);
      source.connect(analyser);
      const samples = new Uint8Array(analyser.fftSize);
      let peakLevel = 0;

      const sample = () => {
        analyser.getByteTimeDomainData(samples);
        let sum = 0;
        for (const value of samples) {
          const normalized = (value - 128) / 128;
          sum += normalized * normalized;
        }
        const level = Math.min(1, Math.sqrt(sum / samples.length) * 3);
        peakLevel = Math.max(peakLevel, level);
        setMicTestLevel(level);
      };

      const intervalId = window.setInterval(sample, MIC_TEST_FRAME_MS);
      const timeoutId = window.setTimeout(() => {
        stopMicTest();
        setMicTestLevel(peakLevel);
        setMicTestState(
          peakLevel >= MIC_SIGNAL_THRESHOLD ? "detected" : "quiet",
        );
      }, MIC_TEST_DURATION_MS);

      micTestCleanupRef.current = () => {
        window.clearInterval(intervalId);
        window.clearTimeout(timeoutId);
        source.disconnect();
        void context.close?.();
        for (const track of stream.getTracks()) {
          track.stop();
        }
      };
    } catch {
      stopMicTest();
      setMicTestLevel(0);
      setMicTestState("error");
    }
  };

  const micTestStatus =
    micTestState === "testing"
      ? "Testing..."
      : micTestState === "detected"
        ? "Microphone is working"
        : micTestState === "quiet"
          ? "No input detected"
          : micTestState === "error"
            ? "Could not test microphone"
            : "Speak after starting the test";

  return (
    <div className={styles.cluster}>
      <Tooltip text={isAudioMuted ? "Unmute Microphone" : "Mute Microphone"}>
        <button
          type="button"
          className={toolbarButtonClass(
            "outlined",
            styles.audioBtn,
            isAudioMuted && styles.btnDanger,
          )}
          onClick={onToggleAudio}
          aria-label={isAudioMuted ? "Unmute microphone" : "Mute microphone"}
        >
          {isAudioMuted ? <MicOff /> : <Mic />}
        </button>
      </Tooltip>

      <div className={styles.videoCluster} ref={clusterRef}>
        <Tooltip text={isVideoMuted ? "Turn Camera On" : "Turn Camera Off"}>
          <button
            type="button"
            className={toolbarButtonClass(
              "outlined",
              styles.videoBtn,
              isVideoMuted && styles.btnDanger,
            )}
            onClick={onToggleVideo}
            aria-label={isVideoMuted ? "Turn camera on" : "Turn camera off"}
          >
            {isVideoMuted ? <VideoOff /> : <Video />}
          </button>
        </Tooltip>

        <div className={sharedStyles.menuWrap} ref={menuAnchorRef}>
          <Tooltip text="Audio & video settings" forceHidden={menuOpen}>
            <button
              type="button"
              className={toolbarButtonClass(
                "outlined",
                sharedStyles.menuButton,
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
      </div>

      <AnchoredMenuPortal
        {...portalProps}
        id={menuId}
        labelledBy={headingId}
        className={`${sharedStyles.menuSurface} ${styles.menu}`}
      >
        <header className={styles.menuHeader}>
          <p id={headingId} className={styles.menuHeading}>
            Audio & video
          </p>
          <p className={styles.menuSubheading}>
            Choose the devices for this meeting.
          </p>
        </header>

        <div className={styles.menuContent}>
          <DeviceSelectionSection
            id={microphoneSectionId}
            title="Microphone"
            legend="Microphone"
            name="microphone"
            devices={availableMicrophones}
            selectedDevice={selectedMicrophone}
            onChange={onMicrophoneChange}
            fallbackLabel="Microphone"
            unavailableLabel="Unavailable"
            emptyMessage="No microphones detected"
          >
            <MicrophoneTest
              handleTestMicrophone={handleTestMicrophone}
              availableMicrophones={availableMicrophones}
              micTestState={micTestState}
              micTestStatus={micTestStatus}
              micTestLevel={micTestLevel}
            />
          </DeviceSelectionSection>
          <DeviceSelectionSection
            id={outputSectionId}
            title="Audio output"
            legend="Audio output"
            name="speaker"
            devices={availableSpeakers}
            selectedDevice={selectedSpeaker}
            onChange={onSpeakerChange}
            fallbackLabel="Speaker"
            unavailableLabel="Browser limited"
            emptyMessage="Output selection is not available in this browser"
          />
          <DeviceSelectionSection
            id={videoSectionId}
            title="Video"
            legend="Camera"
            name="camera"
            devices={availableCameras}
            selectedDevice={selectedCamera}
            onChange={onCameraChange}
            fallbackLabel="Camera"
            unavailableLabel="Unavailable"
            emptyMessage="No cameras detected"
          />
        </div>
      </AnchoredMenuPortal>
    </div>
  );
}
