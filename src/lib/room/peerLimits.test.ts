import { MAX_PARTICIPANT_CONNECTIONS } from "./peerLimits";

it("supports nineteen attendees by default", () => {
  expect(MAX_PARTICIPANT_CONNECTIONS).toBe(19);
});
