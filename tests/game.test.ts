import test from "node:test";
import assert from "node:assert/strict";
import { allComplete, champions, completionChanges, digitOrder, freshPreview, getVaultCode, isChapterUnlocked, normalizeCountAnswer, publicState, tapPatch } from "../src/lib/game";
import { vaultConfig } from "../src/content/vault";
import { backgrounds, chapters, intro, revisits, secret, vault } from "../src/content/story";
import { existsSync } from "node:fs";
import path from "node:path";

test("physical loop follows Yuumi, Morgana, then Lux", () => {
  let row = freshPreview();
  assert.throws(() => tapPatch(row, "zilean"));
  assert.throws(() => tapPatch(row, "morgana"), /Yuumi/);
  assert.throws(() => tapPatch(row, "lux"), /Morgana/);
  assert.deepEqual(publicState(row, "preview").digits, { opening: vaultConfig.openingDigit, yuumi: null, morgana: null, lux: null });
  assert.equal(getVaultCode(publicState(row, "preview")), null);
  assert.equal(isChapterUnlocked(publicState(row, "preview").completed, "yuumi"), true);
  assert.equal(isChapterUnlocked(publicState(row, "preview").completed, "morgana"), false);
  assert.equal(isChapterUnlocked(publicState(row, "preview").completed, "lux"), false);
  for (const c of champions) {
    const before = publicState(row, "preview");
    row = { ...row, ...tapPatch(row, c) };
    const after = publicState(row, "preview");
    assert.deepEqual(completionChanges(before, after), [c]);
    assert.deepEqual(completionChanges(after, publicState({ ...row, ...tapPatch(row, c) }, "preview")), []);
    assert.equal(after.secretUnlocked, false);
  }
  assert.equal(allComplete(row), true);
  assert.equal(getVaultCode(publicState(row, "preview")), `${vaultConfig.openingDigit}372`);
  const before = publicState(row, "preview");
  row = { ...row, ...tapPatch(row, "zilean") };
  const after = publicState(row, "preview");
  assert.equal(after.secretUnlocked, true);
  assert.deepEqual(completionChanges(before, after), ["zilean"]);
  assert.deepEqual(completionChanges(after, after), []);
});

test("the introduction gives one opening digit without completing a chapter", () => {
  const gifts = intro.filter(scene => scene.digit === "opening");
  assert.equal(gifts.length, 1);
  assert.equal(gifts[0].speaker, "yuumi");
  assert.equal(gifts[0].gate, undefined);
  assert.match(gifts[0].text, /first/i);
  assert.deepEqual(publicState(freshPreview(), "preview").completed, { yuumi: false, morgana: false, lux: false });
});

test("four-digit code uses configured order and preserves zero-valued rewards on reload", () => {
  const row = { ...freshPreview(), yuumi_complete: true, morgana_complete: true, lux_complete: true,
    yuumi_digit: 0, morgana_digit: 8, lux_digit: 4 };
  const state = publicState(JSON.parse(JSON.stringify(row)), "live");
  assert.deepEqual(digitOrder, ["opening", ...vaultConfig.chapterOrder]);
  assert.equal(getVaultCode(state), `${vaultConfig.openingDigit}084`);
  assert.equal(getVaultCode({ ...state, digits: { ...state.digits, lux: null } }), null);
});
test("corrupt early Zilean flag cannot unlock the secret or finale", () => {
  const state = publicState({ ...freshPreview(), zilean_scanned: true, zilean_final_complete: true }, "preview");
  assert.equal(state.secretUnlocked, false); assert.equal(state.finished, false);
});
test("Zilean's count question is a single required story gate", () => {
  const questions = secret.filter(scene => scene.question === "zileanYuumiCount");
  assert.equal(questions.length, 1);
  assert.equal(questions[0].speaker, "zilean");
  assert.match(questions[0].text, /how many Yuumis/i);
  assert.equal(normalizeCountAnswer("0034"), "34");
  assert.equal(normalizeCountAnswer("thirty-four"), null);
});
test("each main chapter has its own NFC gate before its digit", () => {
  for (const c of champions) {
    const gate = chapters[c].findIndex(s => s.gate === c);
    assert.ok(gate >= 0); assert.ok(chapters[c].findIndex(s => s.digit === c) > gate);
  }
  assert.ok(!intro.some(s => s.speaker === "zilean" || s.gate));
  assert.ok(!secret.some(s => s.digit));
});
test("completed portal revisits use one Yuumi reminder and keep the digit visible", () => {
  for (const c of champions) {
    assert.equal(revisits[c].length, 1);
    assert.equal(revisits[c][0].speaker, "yuumi");
    assert.match(revisits[c][0].text, /already been here/i);
    assert.equal(revisits[c][0].digit, c);
    assert.equal(revisits[c][0].gate, undefined);
  }
});
test("every story background and sprite exists", () => {
  for (const scene of [...intro, ...Object.values(chapters).flat(), ...Object.values(revisits).flat(), ...secret]) {
    for (const asset of [scene.background, scene.sprite].filter(Boolean) as string[])
      assert.ok(existsSync(path.join(process.cwd(), "public", asset)), asset);
  }
});
test("expanded edition adds four beats per sequence and separates Yuumi's worlds", () => {
  assert.ok(intro.length >= 9);
  assert.ok(chapters.yuumi.length >= 11);
  assert.ok(chapters.morgana.length >= 12);
  assert.ok(chapters.lux.length >= 12);
  assert.ok(vault.length >= 7);
  assert.ok(secret.length >= 24);
  const epilogue = secret.filter(scene => scene.background === backgrounds.epilogue);
  assert.equal(epilogue.length, 4);
  assert.ok(epilogue.every(scene => !scene.sprite?.endsWith("/yuumi-end.webp")));
  assert.equal(epilogue.at(-1)?.speaker, "yuumi");
  assert.ok(backgrounds.ending.endsWith("/yuumi-end-card.webp"));
  const portalBackgrounds = new Set(chapters.yuumi.map(s => s.background));
  assert.ok(intro.every(s => !portalBackgrounds.has(s.background)));
});
