import assert from 'node:assert/strict';
import test from 'node:test';

import {
  analyzeAndDecodeUnicodeString,
  decodeToPlainAscii,
} from '../src/core/decoder.js';
import {
  applyFormulaSwitchesToSlots,
  buildSlotsFromPreset,
  compressSlotsToBMP,
  getCharacterReplacementTabs,
  purgeModifiersFromSlots,
  rollEightGachaCards,
} from '../src/core/generator.js';
import {
  SPACE_U2005,
  measureUnicodeTelemetry,
  splitGraphemes,
  toHexCodepoints,
} from '../src/core/unicode.js';
import { BMP_1U_AGILE_MAP, MAPS, mapChar } from '../src/data/maps.js';
import { PRESETS } from '../src/data/presets.js';

test('Every dictionary in MAPS has exact 26 upper & 26 lower entries and valid digits', () => {
  for (const [name, dict] of Object.entries(MAPS)) {
    assert.equal(dict.u.length, 26, `MAPS.${name}.u must have 26 entries`);
    assert.equal(dict.l.length, 26, `MAPS.${name}.l must have 26 entries`);
    if (dict.d) {
      assert.equal(dict.d.length, 10, `MAPS.${name}.d must have 10 digit entries`);
    }
  }
});

test('Bug fixes: sansRegular v, sansItalic y, armenian Z, superscript q, unique waterdrop/greek/coptic/georgian', () => {
  assert.equal(mapChar('v', MAPS.sansRegular), '𝗏');
  assert.equal(mapChar('y', MAPS.sansItalic), '𝘺');
  assert.equal(mapChar('Z', MAPS.armenian), 'Զ');
  assert.equal(mapChar('z', MAPS.armenian), 'զ');
  assert.notEqual(mapChar('q', MAPS.superscript), '۹');
  assert.equal(new Set(MAPS.waterdropSwirl.l).size, 26);
  assert.equal(new Set(MAPS.greek.u).size, 26);
  assert.equal(new Set(MAPS.greek.l).size, 26);
  assert.equal(new Set(MAPS.coptic.u).size, 26);
  assert.equal(new Set(MAPS.georgian.l).size, 26);
});

test('All BMP_1U_AGILE_MAP glyphs strictly occupy 1 UTF-16 code unit', () => {
  for (const [ascii, glyph] of Object.entries(BMP_1U_AGILE_MAP)) {
    assert.equal(glyph.length, 1, `BMP_1U_AGILE_MAP['${ascii}'] = ${glyph} must be 1 UTF-16 unit`);
    assert.ok(glyph.codePointAt(0) <= 0xffff, `BMP_1U_AGILE_MAP['${ascii}'] must be in BMP`);
  }
});

test('PRESETS has 58 working presets across all categories', () => {
  assert.equal(PRESETS.length, 58);
  const opts = { sharp: true, dip: true, cedilla: true, u2005: true };
  for (const preset of PRESETS) {
    const out = preset.transform('haohaoid', opts);
    assert.ok(out.length > 0, `Preset ${preset.id} produced empty string`);
  }
});

test('Reverse decoder handles styled specimen Ꮯ𝑜𝓁𝑜𝓇̇𝓼̶ ˚  accurately', () => {
  const sample = 'Ꮯ𝑜𝓁𝑜𝓇̇𝓼̶\u2005˚\u2005';
  assert.equal(decodeToPlainAscii(sample), 'Colors');
  const analyzed = analyzeAndDecodeUnicodeString(sample);
  assert.equal(analyzed.hasStyledUnicode, true);
  assert.equal(analyzed.decodedPlain, 'Colors');
  assert.equal(analyzed.slots.map((s) => s.glyph).join(''), sample);
});

test('Bug fix: upside-down preset aligns reversed baseChars correctly in sequencer', () => {
  const upsidePreset = PRESETS.find((p) => p.id === 'agl_upside_mirror');
  const slots = buildSlotsFromPreset('Colors', upsidePreset, {
    sharp: false,
    dip: false,
    cedilla: false,
    u2005: false,
  });
  assert.equal(slots.map((s) => s.baseChar).join(''), 'sroloC');
});

test('BMP 2U->1U compressor reduces UTF-16 length while respecting locked slots & combining marks', () => {
  const boldPreset = PRESETS.find((p) => p.id === 'mth_bold_script');
  const slots = buildSlotsFromPreset('Colors', boldPreset, {
    sharp: false,
    dip: false,
    cedilla: false,
    u2005: false,
  });
  slots[0].locked = true;
  slots[1].glyph += '\u0307';

  const beforeU16 = measureUnicodeTelemetry(slots.map((s) => s.glyph).join('')).u16;
  const { slots: compressed, replaced } = compressSlotsToBMP(slots);
  const afterU16 = measureUnicodeTelemetry(compressed.map((s) => s.glyph).join('')).u16;

  assert.equal(replaced, 5);
  assert.equal(compressed[0].glyph, slots[0].glyph);
  assert.ok(compressed[1].glyph.includes('\u0307'));
  assert.equal(beforeU16 - afterU16, 5);
});

test('Gacha roller produces 8 unique candidates in every aesthetic stream', () => {
  const opts = { sharp: true, dip: true, cedilla: true, u2005: true };
  for (const mode of ['cold', 'float', 'gothic']) {
    const cards = rollEightGachaCards('haohaoid', mode, opts);
    assert.equal(cards.length, 8, `Mode ${mode} should return 8 cards`);
    assert.equal(new Set(cards.map((c) => c.text)).size, 8, `Mode ${mode} cards must be unique`);
  }
});

test('Formula switch toggling and modifier purging behave predictably', () => {
  const optsOn = { sharp: true, dip: true, cedilla: true, u2005: true };
  const optsOff = { sharp: false, dip: false, cedilla: false, u2005: false };
  const slots = [
    { baseChar: 'C', glyph: 'Ȼ', locked: false, injected: false },
    { baseChar: 'o', glyph: 'ₒ', locked: false, injected: false },
    { baseChar: 'l', glyph: '𝓁\u0307', locked: false, injected: false },
    { baseChar: ' ', glyph: SPACE_U2005, locked: false, injected: true },
  ];

  const toggledOff = applyFormulaSwitchesToSlots(slots, optsOn, optsOff);
  assert.equal(toggledOff.length, 3);
  assert.equal(toHexCodepoints(toggledOff[2].glyph).includes('0307'), false);

  const purged = purgeModifiersFromSlots(slots);
  assert.equal(purged.length, 3);
  assert.equal(splitGraphemes(purged.map((s) => s.glyph).join('')).length, 3);
});

test('Replacement catalog returns 4 tabs for ASCII letters and 1 tab for punctuation', () => {
  assert.equal(getCharacterReplacementTabs('C').length, 4);
  assert.equal(getCharacterReplacementTabs(',').length, 1);
});
