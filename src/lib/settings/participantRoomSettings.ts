import { formatJoinCode, normalizeJoinCode } from "@/lib/room/joinCodeFormat";
import {
  findRoomByJoinCode,
  getActiveRoomFromHistory,
  readRoomHistory,
  trimRoomHistory,
  writeRoomHistory,
} from "@/lib/settings/roomHistoryStorage";

const STORAGE_KEY = "hostpresent.participantRooms.v2";
function readRaw() {
  return readRoomHistory(STORAGE_KEY, "activeParticipantToken");
}

function writeRaw(settings) {
  writeRoomHistory(STORAGE_KEY, settings);
}

function trimRecentRooms(rooms) {
  return trimRoomHistory(rooms, "lastJoinedAt");
}

export function listParticipantRooms() {
  return trimRecentRooms(readRaw().rooms);
}

export function saveParticipantRoom({
  roomId,
  participantToken,
  joinCode,
}: {
  roomId?: any;
  participantToken?: any;
  joinCode?: any;
}) {
  if (!participantToken) return;

  const current = readRaw();
  const now = Date.now();
  const normalizedJoinCode = normalizeJoinCode(joinCode ?? "");

  const existingByToken = current.rooms.find(
    (room) => room.participantToken === participantToken,
  );
  const existingByJoinCode = normalizedJoinCode
    ? current.rooms.find(
        (room) => normalizeJoinCode(room.joinCode ?? "") === normalizedJoinCode,
      )
    : null;
  const existing = existingByToken ?? existingByJoinCode;

  const nextEntry = {
    roomId: roomId ?? null,
    participantToken,
    joinCode: joinCode ?? null,
    createdAt: existing?.createdAt ?? now,
    lastJoinedAt: now,
  };

  const nextRooms = trimRecentRooms([
    ...current.rooms.filter((room) => {
      if (room.participantToken === participantToken) return false;
      if (
        normalizedJoinCode &&
        normalizeJoinCode(room.joinCode ?? "") === normalizedJoinCode
      ) {
        return false;
      }
      return true;
    }),
    nextEntry,
  ]);

  writeRaw({
    activeParticipantToken: participantToken,
    rooms: nextRooms,
  });
}

export function touchParticipantRoom(participantToken) {
  const current = readRaw();
  const now = Date.now();
  const nextRooms = trimRecentRooms(
    current.rooms.map((room) =>
      room.participantToken === participantToken
        ? { ...room, lastJoinedAt: now }
        : room,
    ),
  );

  writeRaw({
    ...current,
    activeParticipantToken: participantToken,
    rooms: nextRooms,
  });
}

export function getParticipantRoomByToken(participantToken) {
  const current = readRaw();
  return (
    current.rooms.find((room) => room.participantToken === participantToken) ??
    null
  );
}

export function getActiveParticipantRoom() {
  return getActiveRoomFromHistory(
    readRaw(),
    "activeParticipantToken",
    "participantToken",
  );
}

export function getParticipantRoomByJoinCode(joinCode) {
  return findRoomByJoinCode(readRaw().rooms, joinCode, "lastJoinedAt");
}

export function removeParticipantRoomByToken(participantToken) {
  if (!participantToken) return;
  const current = readRaw();
  const nextRooms = current.rooms.filter(
    (room) => room.participantToken !== participantToken,
  );
  if (nextRooms.length === current.rooms.length) return;
  writeRaw({
    activeParticipantToken:
      current.activeParticipantToken === participantToken
        ? null
        : current.activeParticipantToken,
    rooms: nextRooms,
  });
}

export function clearParticipantRooms() {
  writeRaw({ activeParticipantToken: null, rooms: [] });
}

export function formatParticipantRoomLabel(room) {
  if (room?.joinCode) {
    return formatJoinCode(room.joinCode);
  }
  const timestamp = room?.lastJoinedAt ?? room?.createdAt;
  if (!timestamp) return "Past room";
  const date = new Date(timestamp).toLocaleString([], {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
  return `Joined · ${date}`;
}
