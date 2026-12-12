import type { Champion } from "../lib/game";

// The opening digit is a gift from Yuumi, not an NFC reward.
// Match this digit and the three database-configured chapter digits to the physical lock.
export const vaultConfig = {
  openingDigit: 7,
  chapterOrder: ["yuumi", "morgana", "lux"]
} as const satisfies { openingDigit: number; chapterOrder: readonly Champion[] };
