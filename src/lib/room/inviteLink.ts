import {
  formatJoinCode,
  isValidJoinCode,
  normalizeJoinCode,
} from "./joinCodeFormat";

export function buildParticipantInviteLink(joinCode) {
  const origin =
    process.env.NEXT_PUBLIC_APP_URL ??
    (typeof window !== "undefined" ? window.location.origin : "");
  const normalized = normalizeJoinCode(joinCode);
  if (!isValidJoinCode(normalized)) return "";
  const formatted = formatJoinCode(joinCode);
  return `${origin}/#/j/${formatted}`;
}

export function normalizeRoomIdInput(value) {
  return normalizeJoinCode(value);
}

export function formatRoomIdInput(value) {
  return formatJoinCode(normalizeJoinCode(value));
}

export async function resolveJoinCode(
  joinCode: string,
  _options?: { deviceId?: string },
) {
  const normalized = normalizeJoinCode(joinCode);
  const response = await fetch("/api/rooms/resolve", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
    body: JSON.stringify({ code: normalized }),
  });
  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.error ?? "[E031] Could not resolve join code");
  }
  return payload;
}
