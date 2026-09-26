import "server-only";
import { createClient } from "@supabase/supabase-js";
import { createHash, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { allComplete, champions, freshPreview, normalizeCountAnswer, publicState, tapPatch, type GameRow, type TapTarget } from "./game";

export class GameError extends Error {
  constructor(message: string, public status = 503) { super(message); }
}
export function isPreview() {
  const configured = !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
  return !configured && !process.env.VERCEL && (process.env.NODE_ENV === "development" || process.env.PURRTAL_LOCAL_PREVIEW === "1");
}
function database() {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) throw new GameError("This world is not connected yet. Please ask the box keeper to finish setup.");
  return createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
}
const localFile = path.join(process.cwd(), ".local", "game-state.json");
const globals = globalThis as typeof globalThis & { purrtalQueue?: Promise<unknown> };
function serial<T>(fn: () => Promise<T>): Promise<T> {
  const next = (globals.purrtalQueue ?? Promise.resolve()).then(fn, fn);
  globals.purrtalQueue = next.catch(() => {});
  return next;
}
async function localRead(): Promise<GameRow> {
  try { return JSON.parse(await readFile(localFile, "utf8")); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    const row = freshPreview(); await localWrite(row); return row;
  }
}
async function localWrite(row: GameRow) {
  await mkdir(path.dirname(localFile), { recursive: true });
  await writeFile(`${localFile}.tmp`, JSON.stringify(row));
  await rename(`${localFile}.tmp`, localFile);
}
function gameKey() { return process.env.GAME_KEY || "purrtal-box-01"; }
async function readRow(): Promise<GameRow> {
  if (isPreview()) return serial(localRead);
  const { data, error } = await database().from("game_state").select("*").eq("game_key", gameKey()).single();
  if (error || !data) throw new GameError("The connection between worlds is resting. Please try again.");
  if (!champions.every(c => Number.isInteger(data[`${c}_digit`]) && data[`${c}_digit`] >= 0 && data[`${c}_digit`] <= 9))
    throw new GameError("The vault is not ready yet. Please ask the box keeper to check its digits.");
  return data as GameRow;
}
export async function getState() { return publicState(await readRow(), isPreview() ? "preview" : "live"); }
export function validToken(target: TapTarget, token: unknown) {
  const expected = process.env[`NFC_TOKEN_${target.toUpperCase()}`];
  if (!expected || expected.length < 32 || typeof token !== "string" || token.length > 512) return false;
  const hash = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(hash(expected), hash(token));
}
export async function applyTap(target: TapTarget) {
  if (isPreview()) return serial(async () => {
    const row = await localRead();
    let patch: Partial<GameRow>;
    try { patch = tapPatch(row, target); } catch (e) { throw new GameError((e as Error).message, 409); }
    const next = { ...row, ...patch, updated_at: new Date().toISOString() };
    await localWrite(next); return publicState(next, "preview");
  });
  // Update only the target flag. Concurrent champion scans cannot overwrite each other.
  const patch = target === "zilean" ? { zilean_scanned: true } : { [`${target}_complete`]: true };
  let query = database().from("game_state").update({ ...patch, updated_at: new Date().toISOString() }).eq("game_key", gameKey());
  if (target === "zilean") for (const c of champions) query = query.eq(`${c}_complete`, true);
  if (target === "morgana") query = query.eq("yuumi_complete", true);
  if (target === "lux") query = query.eq("yuumi_complete", true).eq("morgana_complete", true);
  const { data, error } = await query.select().maybeSingle();
  if (error) throw new GameError("The scan could not be saved. Please try again.");
  if (!data) {
    const message = target === "morgana" ? "Restore Yuumi's Purrtal first."
      : target === "lux" ? "Restore Morgana's Purrtal first."
      : "The three paths must be restored first.";
    throw new GameError(message, 409);
  }
  return publicState(data as GameRow, "live");
}
function expectedZileanYuumiCount() {
  const configured = normalizeCountAnswer(process.env.ZILEAN_YUUMI_COUNT || "34");
  if (!configured) throw new GameError("The final question is not configured. Please ask the box keeper to check it.");
  return configured;
}
export async function answerZileanQuestion(answer: unknown) {
  const submitted = normalizeCountAnswer(answer);
  if (!submitted) throw new GameError("Enter the number of Yuumis you counted in the box.", 400);
  if (isPreview()) return serial(async () => {
    const row = await localRead();
    if (!allComplete(row) || !row.zilean_scanned) throw new GameError("The last path is not open yet.", 409);
    if (submitted !== expectedZileanYuumiCount()) throw new GameError("That is not the count Zilean remembers. Look through the box once more.", 422);
    row.zilean_answered = true; row.updated_at = new Date().toISOString();
    await localWrite(row); return publicState(row, "preview");
  });
  const row = await readRow();
  if (!allComplete(row) || !row.zilean_scanned) throw new GameError("The last path is not open yet.", 409);
  if (submitted !== expectedZileanYuumiCount()) throw new GameError("That is not the count Zilean remembers. Look through the box once more.", 422);
  const { data, error } = await database().from("game_state").update({ zilean_answered: true, updated_at: new Date().toISOString() })
    .eq("game_key", gameKey()).eq("yuumi_complete", true).eq("morgana_complete", true).eq("lux_complete", true).eq("zilean_scanned", true).select().maybeSingle();
  if (error) throw new GameError("Your answer could not be saved. Please try again.");
  if (!data) throw new GameError("The last path is not open yet.", 409);
  return publicState(data as GameRow, "live");
}
export async function finishStory() {
  if (isPreview()) return serial(async () => {
    const row = await localRead();
    if (!allComplete(row) || !row.zilean_scanned) throw new GameError("The last path is not open yet.", 409);
    if (!row.zilean_answered) throw new GameError("Zilean is still waiting for your answer.", 409);
    row.zilean_final_complete = true; row.updated_at = new Date().toISOString();
    await localWrite(row); return publicState(row, "preview");
  });
  const { data, error } = await database().from("game_state").update({ zilean_final_complete: true, updated_at: new Date().toISOString() })
    .eq("game_key", gameKey()).eq("yuumi_complete", true).eq("morgana_complete", true).eq("lux_complete", true).eq("zilean_scanned", true).eq("zilean_answered", true).select().maybeSingle();
  if (error) throw new GameError("Your place could not be saved. Please try again.");
  if (!data) throw new GameError("The last path is not open yet.", 409);
  return publicState(data as GameRow, "live");
}
export async function resetPreview() {
  if (!isPreview()) throw new GameError("Preview tools are disabled.", 403);
  return serial(async () => { const row = freshPreview(); await localWrite(row); return publicState(row, "preview"); });
}
export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  // Next's internal request URL may use the bind address (0.0.0.0).
  // The browser-facing Host is the correct comparison, including its port.
  const host = request.headers.get("host") || new URL(request.url).host;
  let matches = false;
  try { matches = !!origin && new URL(origin).host === host && ["http:", "https:"].includes(new URL(origin).protocol); } catch {}
  if (!matches) throw new GameError("Please open this page directly and try again.", 403);
}
export function errorResponse(error: unknown) {
  return Response.json({ error: error instanceof GameError ? error.message : "Something interrupted the connection. Please try again." },
    { status: error instanceof GameError ? error.status : 503, headers: { "Cache-Control": "no-store" } });
}
