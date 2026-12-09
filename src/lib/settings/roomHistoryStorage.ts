import { normalizeJoinCode } from "@/lib/room/joinCodeFormat";
import { dedupeRoomsByJoinCode } from "@/lib/settings/recentRoomDedup";

const MAX_RECENT_ROOMS = 10;

export function readRoomHistory(storageKey: string, activeTokenKey: string) {
  const emptyHistory = { [activeTokenKey]: null, rooms: [] };
  if (typeof window === "undefined") return emptyHistory;

  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return emptyHistory;
    const parsed = JSON.parse(raw);
    return {
      [activeTokenKey]: parsed[activeTokenKey] ?? null,
      rooms: Array.isArray(parsed.rooms) ? parsed.rooms : [],
    };
  } catch {
    return emptyHistory;
  }
}

export function writeRoomHistory(storageKey: string, settings: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(settings));
  } catch {
    // Storage can be unavailable in private or restricted browser contexts.
  }
}

function recentTime(room: Record<string, any>, timestampKey: string) {
  return room[timestampKey] ?? room.createdAt ?? 0;
}

function sortRoomsByRecent(
  rooms: Array<Record<string, any>>,
  timestampKey: string,
) {
  return [...rooms].sort(
    (a, b) => recentTime(b, timestampKey) - recentTime(a, timestampKey),
  );
}

export function trimRoomHistory(
  rooms: Array<Record<string, any>>,
  timestampKey: string,
) {
  return dedupeRoomsByJoinCode(rooms, (room) => recentTime(room, timestampKey))
    .sort((a, b) => recentTime(b, timestampKey) - recentTime(a, timestampKey))
    .slice(0, MAX_RECENT_ROOMS);
}

export function getActiveRoomFromHistory(settings, activeKey, tokenKey) {
  const activeToken = settings[activeKey];
  if (!activeToken) return null;
  return settings.rooms.find((room) => room[tokenKey] === activeToken) ?? null;
}

export function findRoomByJoinCode(rooms, joinCode, timestampKey) {
  const normalized = normalizeJoinCode(joinCode);
  if (!normalized) return null;
  const matches = rooms.filter(
    (room) => normalizeJoinCode(room.joinCode ?? "") === normalized,
  );
  if (matches.length < 2) return matches[0] ?? null;
  return sortRoomsByRecent(matches, timestampKey)[0];
}
