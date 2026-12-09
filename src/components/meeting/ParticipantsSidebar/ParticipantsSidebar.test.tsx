import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ParticipantsSidebar } from "./ParticipantsSidebar";

const defaultSidebarProps = {
  visible: true,
  audioList: [],
  videoParticipants: [],
  peerParticipants: [],
  isVideoMuted: false,
  isAudioMuted: false,
  isHost: true,
  onMuteParticipantVideo: () => {},
  onMuteParticipantAudio: () => {},
  onMuteAllVideo: () => {},
  onMuteAllAudio: () => {},
  canMuteAllVideo: false,
  canMuteAllAudio: false,
};

function renderSidebar(props = {}) {
  return render(<ParticipantsSidebar {...defaultSidebarProps} {...props} />);
}

describe("ParticipantsSidebar", () => {
  it("renders host and remote participants", () => {
    renderSidebar({
      videoParticipants: [
        {
          id: "p1",
          name: "Alex",
          avatarColor: "#000",
          isAudioMuted: false,
          isVideoMuted: false,
        },
      ],
      canMuteAllVideo: true,
      canMuteAllAudio: true,
    });

    expect(screen.getByText("Participants")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("Guest")).toBeInTheDocument();
    expect(screen.getByText("Alex")).toBeInTheDocument();
    expect(
      screen.getByText(
        "You can mute participants or revoke publishing; removal and bans aren’t available.",
      ),
    ).toBeInTheDocument();
  });

  it("does not show host moderation guidance to participants", () => {
    renderSidebar({ isHost: false });

    expect(
      screen.queryByText(/removal and bans aren’t available/i),
    ).not.toBeInTheDocument();
  });

  it("calls close handler", async () => {
    const user = userEvent.setup();
    const onClose = jest.fn();

    renderSidebar({ onClose });

    await user.click(
      screen.getByRole("button", { name: "Close participants" }),
    );
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("calls bulk mute handlers", async () => {
    const user = userEvent.setup();
    const onMuteAllVideo = jest.fn();
    const onMuteAllAudio = jest.fn();

    renderSidebar({
      videoParticipants: [
        {
          id: "p1",
          name: "Alex",
          avatarColor: "#000",
          isAudioMuted: false,
          isVideoMuted: false,
        },
      ],
      onMuteAllVideo,
      onMuteAllAudio,
      canMuteAllVideo: true,
      canMuteAllAudio: true,
    });

    await user.click(
      screen.getByRole("button", { name: "Turn off all cameras" }),
    );
    await user.click(
      screen.getByRole("button", { name: "Mute all participants" }),
    );

    expect(onMuteAllVideo).toHaveBeenCalledTimes(1);
    expect(onMuteAllAudio).toHaveBeenCalledTimes(1);
  });

  it("reflects participant media status changes in the roster", () => {
    const participant = {
      id: "p1",
      name: "Alex",
      avatarColor: "#000",
      isAudioMuted: false,
      isVideoMuted: false,
      isScreenSharing: false,
    };

    const { rerender } = renderSidebar({
      videoParticipants: [participant],
      canMuteAllVideo: true,
      canMuteAllAudio: true,
    });

    expect(
      screen.getByRole("button", { name: "Turn off camera" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Mute participant" }),
    ).toBeInTheDocument();

    rerender(
      <ParticipantsSidebar
        {...defaultSidebarProps}
        canMuteAllVideo
        canMuteAllAudio
        videoParticipants={[
          {
            ...participant,
            isAudioMuted: true,
            isVideoMuted: true,
            isScreenSharing: true,
          },
        ]}
      />,
    );

    expect(
      screen.queryByRole("button", { name: "Turn off camera" }),
    ).toBeNull();
    expect(
      screen.queryByRole("button", { name: "Mute participant" }),
    ).toBeNull();
    expect(screen.getByText("Alex")).toBeInTheDocument();
  });
});
