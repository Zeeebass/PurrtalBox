import { vaultConfig } from "../content/vault";

export const champions = ["yuumi", "morgana", "lux"] as const;
export type Champion = typeof champions[number];
export type TapTarget = Champion | "zilean";
export type DigitSource = "opening" | Champion;
export const digitOrder: readonly DigitSource[] = ["opening", ...vaultConfig.chapterOrder];
export const chapterPrerequisite: Record<Champion, Champion | null> = {
  yuumi: null,
  morgana: "yuumi",
  lux: "morgana"
};

export type GameRow = {
  game_key: string;
  yuumi_complete: boolean;
  morgana_complete: boolean;
  lux_complete: boolean;
  zilean_scanned: boolean;
  zilean_answered: boolean;
  zilean_final_complete: boolean;
  yuumi_digit: number | null;
  morgana_digit: number | null;
  lux_digit: number | null;
  updated_at: string;
};
export type GameState = {
  completed: Record<Champion, boolean>;
  digits: Record<DigitSource, number | null>;
  secretUnlocked: boolean;
  zileanAnswered: boolean;
  finished: boolean;
  mode: "preview" | "live";
  updatedAt: string;
};

export function allComplete(row: GameRow) {
  return champions.every((c) => row[`${c}_complete`]);
}
export function isTapTarget(value: unknown): value is TapTarget {
  return typeof value === "string" && [...champions, "zilean"].includes(value);
}
export function isChapterUnlocked(completed: Record<Champion, boolean>, chapter: Champion) {
  const chapterIndex = champions.indexOf(chapter);
  return completed[chapter] || champions.slice(0, chapterIndex).every(previous => completed[previous]);
}
export function tapPatch(row: GameRow, target: TapTarget): Partial<GameRow> {
  if (target === "zilean") {
    if (!allComplete(row)) throw new Error("The three paths must be restored first.");
    return { zilean_scanned: true };
  }
  if (target === "morgana" && !row.yuumi_complete) throw new Error("Restore Yuumi's Purrtal first.");
  if (target === "lux" && (!row.yuumi_complete || !row.morgana_complete)) throw new Error("Restore Morgana's Purrtal first.");
  return { [`${target}_complete`]: true };
}
export function publicState(row: GameRow, mode: GameState["mode"]): GameState {
  const completed = Object.fromEntries(champions.map(c => [c, row[`${c}_complete`]])) as GameState["completed"];
  const digits = { opening: vaultConfig.openingDigit, ...Object.fromEntries(champions.map(c => [c, completed[c] ? row[`${c}_digit`] : null])) } as GameState["digits"];
  const secretUnlocked = allComplete(row) && row.zilean_scanned;
  const zileanAnswered = secretUnlocked && row.zilean_answered;
  return { completed, digits, secretUnlocked, zileanAnswered, finished: zileanAnswered && row.zilean_final_complete, mode, updatedAt: row.updated_at };
}
export function completionChanges(before: GameState, after: GameState): TapTarget[] {
  return [...champions.filter(c => !before.completed[c] && after.completed[c]),
    ...(!before.secretUnlocked && after.secretUnlocked ? ["zilean" as const] : [])];
}
export function getVaultCode(state: GameState): string | null {
  if (!champions.every(c => state.completed[c])) return null;
  const digits = digitOrder.map(source => state.digits[source]);
  return digits.every(digit => digit !== null && Number.isInteger(digit) && digit >= 0 && digit <= 9) ? digits.join("") : null;
}
export function freshPreview(): GameRow {
  return { game_key: "local-preview", yuumi_complete: false, morgana_complete: false, lux_complete: false,
    zilean_scanned: false, zilean_answered: false, zilean_final_complete: false,
    // Illustrative preview values only. Live digits come exclusively from Supabase.
    yuumi_digit: 3, morgana_digit: 7, lux_digit: 2, updated_at: new Date().toISOString() };
}

export function normalizeCountAnswer(value: unknown) {
  if (typeof value !== "string" && typeof value !== "number") return null;
  const text = String(value).trim();
  if (!/^\d{1,4}$/.test(text)) return null;
  return String(Number(text));
}
