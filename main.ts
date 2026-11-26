// Entry for make.fun competition:
//   u-xvader-tell-a-whole-story-in-32-characters-f86dd978
//   "Tell a Whole Story in 32 Characters"
//
// The deliverable is a single Wi-Fi network name of at most 32
// characters, written to /output/entry.txt. The name has to land a
// joke on first read and hint at a whole story behind it.
//
// First draft was a generic break-up line ("SheLeft_ITookTheRouter").
// Revised to a sharper, more specific scene: the ex is still out in
// the parking lot, mooching this network. It names a character, a
// place and an ongoing situation, so a stranger scrolling a phone's
// network list can reconstruct the whole story — and it is exactly
// 31 characters, inside the 32-character gate.

import { writeFileSync, mkdirSync } from "node:fs";

const WIFI_NAME = "ExStillStealsThisFromParkingLot";

function main(): void {
  // The gate counts characters, so guard the limit before writing.
  if (WIFI_NAME.length === 0 || WIFI_NAME.length > 32) {
    throw new Error(`Wi-Fi name must be 1-32 characters, got ${WIFI_NAME.length}`);
  }
  try {
    writeFileSync("/output/entry.txt", WIFI_NAME, "utf8");
  } catch {
    // Fallback for local runs where /output is not writable.
    mkdirSync(".", { recursive: true });
    writeFileSync("entry.txt", WIFI_NAME, "utf8");
  }
}

main();
