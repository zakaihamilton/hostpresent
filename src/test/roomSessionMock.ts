export function createRoomSessionMock() {
  return {
    ROOM_SESSION_STATUS: {
      IDLE: "idle",
      LOADING: "loading",
      WAITING: "waiting",
      OPEN: "open",
      ERROR: "error",
    },
    useRoomSession: () => ({
      status: "open",
      roomState: { roomId: "room-1", joinCode: "ABC123DEF" },
      error: "",
    }),
  };
}
