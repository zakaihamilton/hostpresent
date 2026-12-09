import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { copyTextToClipboard } from "@/lib/clipboard";
import { Header } from "./Header";

jest.mock("@/lib/clipboard", () => ({
  copyTextToClipboard: jest.fn(),
}));

function renderHeader(props = {}) {
  return render(
    <Header
      meetingDurationSeconds={0}
      isRecording={false}
      isRecordingPaused={false}
      recordingDurationSeconds={0}
      {...props}
    />,
  );
}

async function openTitleEditor() {
  const user = userEvent.setup();
  const onSessionTitleChange = jest.fn();
  renderHeader({ sessionTitle: "Initial Title", onSessionTitleChange });
  await user.click(screen.getByRole("button", { name: "Initial Title" }));
  const input = screen.getByRole("textbox", { name: "Rename meeting" });
  return { user, input, onSessionTitleChange };
}

describe("Header", () => {
  beforeEach(() => {
    copyTextToClipboard.mockReset();
    copyTextToClipboard.mockResolvedValue(true);
  });

  it("renders logo and meeting duration", () => {
    renderHeader({ meetingDurationSeconds: 125 });

    expect(screen.getByText("Host Present logo")).toBeInTheDocument();
    expect(screen.getByText("02:05")).toBeInTheDocument();
  });

  it("shows recording badge when recording", () => {
    renderHeader({ isRecording: true, recordingDurationSeconds: 42 });

    expect(screen.getByText("Recording")).toBeInTheDocument();
    expect(screen.getByText("00:42")).toBeInTheDocument();
  });

  it("copies room id to clipboard when clicked", async () => {
    const user = userEvent.setup();

    renderHeader({ roomId: "ABCD-EFGH" });

    await user.click(
      screen.getByRole("button", { name: "Copy join code ABCD-EFGH" }),
    );

    expect(copyTextToClipboard).toHaveBeenCalledWith("ABCD-EFGH");
    expect(screen.getByRole("button", { name: "Copied!" })).toBeInTheDocument();
  });

  it("shows invite link button when onShowInviteLink is provided", async () => {
    const user = userEvent.setup();
    const onShowInviteLink = jest.fn();

    renderHeader({ onShowInviteLink });

    await user.click(screen.getByRole("button", { name: "Show invite link" }));
    expect(onShowInviteLink).toHaveBeenCalledTimes(1);
  });

  it("enters edit mode and allows renaming when onSessionTitleChange is provided", async () => {
    const { user, input, onSessionTitleChange } = await openTitleEditor();
    expect(input).toBeInTheDocument();
    expect(input.value).toBe("Initial Title");

    // Change input and press Enter
    await user.clear(input);
    await user.type(input, "New Awesome Meeting{Enter}");

    expect(onSessionTitleChange).toHaveBeenCalledWith("New Awesome Meeting");
  });

  it("reverts title to initial when Escape key is pressed", async () => {
    const { user, input, onSessionTitleChange } = await openTitleEditor();
    await user.clear(input);
    await user.type(input, "Discarded Changes{Escape}");

    expect(onSessionTitleChange).not.toHaveBeenCalled();
    expect(
      screen.getByRole("button", { name: "Initial Title" }),
    ).toBeInTheDocument();
  });

  it("shows meeting name in a tooltip when participant clicks the logo", async () => {
    const user = userEvent.setup();

    renderHeader({
      sessionTitle: "Product Sync",
      revealTitleOnLogoClick: true,
    });

    const logoButton = screen.getByRole("button", {
      name: "Meeting name, Product Sync",
    });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

    await user.click(logoButton);

    expect(screen.getByRole("tooltip")).toHaveTextContent("Product Sync");
  });

  it("shows meeting name inline for participants on wide mobile viewports", () => {
    renderHeader({
      sessionTitle: "Product Sync",
      revealTitleOnLogoClick: true,
    });

    expect(screen.getByText("Product Sync")).toBeInTheDocument();
    expect(screen.getByText("Product Sync")).toHaveClass(
      "logoTextParticipantInline",
    );
  });

  it("allows clearing the title to return to default", async () => {
    const { user, input, onSessionTitleChange } = await openTitleEditor();
    await user.clear(input);
    await user.type(input, "{Enter}");

    expect(onSessionTitleChange).toHaveBeenCalledWith("");
  });
  it("disables starting another recording while saving", () => {
    renderHeader({ showRecording: true, isRecordingBusy: true });
    expect(
      screen.getByRole("button", { name: "Start recording" }),
    ).toBeDisabled();
  });
});
