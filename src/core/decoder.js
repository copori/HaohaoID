/**
 * Reverse Unicode decoder: converts stylized homoglyph IDs back into ASCII base
 * characters and 1:1 sequencer slots while preserving original glyphs.
 */

import {
  BMP_1U_AGILE_MAP,
  LOWER,
  MAPS,
  SHARP_INITIALS,
  STANDALONE_MODIFIER_SET,
  SUBSCRIPT_GLYPH_SET,
  SUPERSCRIPT_GLYPH_SET,
  TRUE_SUBSCRIPTS,
  TRUE_SUPERSCRIPTS,
  UPPER,
  mapChar,
} from '../data/maps.js';
import {
  CEDILLA,
  hasStyledUnicode,
  isAsciiAlpha,
  isAsciiAlnum,
  isSpaceGlyph,
  splitGraphemes,
  stripCombiningMarks,
} from './unicode.js';

const EXTRA_DECODE_PAIRS = {
  'ø': 'o', 'Ø': 'O', '₵': 'C', '¢': 'c', 'ł': 'l', 'Ł': 'L', 'đ': 'd', 'Đ': 'D',
  'ɍ': 'r', 'Ɍ': 'R', 'Ȼ': 'C', 'ȼ': 'c', 'ℓ': 'l', '𝜎': 'o', 'ς': 's', 'ɕ': 'c',
  '૮': 'c', 'ƈ': 'c', 'ᑢ': 'c', 'ℎ': 'h', 'ℋ': 'H', 'ɦ': 'h', 'ʰ': 'h', 'ℯ': 'e', 'ℴ': 'o', 'ℊ': 'g',
};

const DOMINANT_DICT_CANDIDATES = [
  MAPS.flowingLoopScript, MAPS.boldScript, MAPS.regularScript,
  MAPS.smallCaps, MAPS.cherokee, MAPS.nordicFrost, MAPS.boldFraktur,
  MAPS.regularFraktur, MAPS.doubleStruck, MAPS.canadian, MAPS.runic,
];

function buildReverseHomoglyphMap() {
  const map = new Map();

  for (const dict of Object.values(MAPS)) {
    const sameCase = dict.u.join('') === dict.l.join('');
    for (let i = 0; i < 26; i++) {
      const ug = dict.u[i];
      const lg = dict.l[i];
      if (ug && !isAsciiAlpha(ug) && !map.has(ug)) map.set(ug, UPPER[i]);
      if (lg && !isAsciiAlpha(lg) && (!map.has(lg) || !sameCase)) map.set(lg, LOWER[i]);
      if (!sameCase && ug && !isAsciiAlpha(ug)) map.set(ug, UPPER[i]);
    }
  }

  for (let i = 0; i < 26; i++) {
    const cu = MAPS.cherokee.u[i];
    if (cu && !isAsciiAlpha(cu)) map.set(cu, UPPER[i]);
  }

  for (const [k, v] of Object.entries(TRUE_SUBSCRIPTS)) map.set(v, k);
  for (const [k, v] of Object.entries(TRUE_SUPERSCRIPTS)) map.set(v, k);
  for (const [k, v] of Object.entries(SHARP_INITIALS)) map.set(v, k);
  for (const [k, v] of Object.entries(BMP_1U_AGILE_MAP)) {
    if (!map.has(v)) map.set(v, k);
  }
  for (const [glyph, ascii] of Object.entries(EXTRA_DECODE_PAIRS)) {
    map.set(glyph, ascii);
  }

  return map;
}

export const REVERSE_BASE_MAP = buildReverseHomoglyphMap();

export function isSubOrSuperGlyph(glyph) {
  return SUBSCRIPT_GLYPH_SET.has(glyph) || SUPERSCRIPT_GLYPH_SET.has(glyph);
}

export function decodeCharToAscii(grapheme) {
  if (!grapheme) return '';
  const base = stripCombiningMarks(grapheme);
  if (isAsciiAlnum(base)) return base;
  if (REVERSE_BASE_MAP.has(base)) return REVERSE_BASE_MAP.get(base);
  if (base === CEDILLA) return ',';
  if (isSpaceGlyph(base) || /^\s$/.test(base)) return ' ';
  return '';
}

export function decodeToPlainAscii(str) {
  if (!str) return '';
  if (!hasStyledUnicode(str)) return str;

  const out = [];
  for (const grapheme of splitGraphemes(str)) {
    const base = stripCombiningMarks(grapheme);
    if (isAsciiAlnum(base)) out.push(base);
    else if (REVERSE_BASE_MAP.has(base)) out.push(REVERSE_BASE_MAP.get(base));
    else if (base === CEDILLA) out.push(',');
    else if (isSpaceGlyph(base)) out.push(' ');
    else if (STANDALONE_MODIFIER_SET.has(base) || base === '「' || base === '」' || base === '˙') continue;
    else if (/^[\x20-\x7E]$/.test(base)) out.push(base);
  }

  return out.join('').replace(/\s+/g, ' ').replace(/\s*,\s*/g, ', ').trim();
}

export function analyzeAndDecodeUnicodeString(rawStr) {
  const graphemes = splitGraphemes(rawStr);
  const styled = hasStyledUnicode(rawStr);
  const slots = [];

  for (let i = 0; i < graphemes.length; i++) {
    const glyph = graphemes[i];
    const base = stripCombiningMarks(glyph);
    slots.push(classifyDecodedSlot(glyph, base, slots[slots.length - 1], graphemes[i + 1]));
  }

  const decodedPlain = decodeToPlainAscii(rawStr);
  return {
    hasStyledUnicode: styled,
    decodedPlain: decodedPlain || rawStr.trim() || 'haohaoid',
    hasAsciiDecoded: Boolean(decodedPlain),
    slots,
  };
}

function classifyDecodedSlot(glyph, base, prevSlot, nextGrapheme) {
  if (isAsciiAlnum(base)) {
    return { baseChar: base, glyph, locked: false, injected: false };
  }
  if (REVERSE_BASE_MAP.has(base)) {
    return { baseChar: REVERSE_BASE_MAP.get(base), glyph, locked: false, injected: false };
  }
  if (isSpaceGlyph(base) && base !== ' ') {
    const nextBase = nextGrapheme ? stripCombiningMarks(nextGrapheme) : '';
    const nextIsWord = Boolean(nextBase && (isAsciiAlnum(nextBase) || REVERSE_BASE_MAP.has(nextBase)));
    const prevWasWord = Boolean(prevSlot && (isAsciiAlpha(prevSlot.baseChar) || prevSlot.baseChar === ','));
    return { baseChar: ' ', glyph, locked: false, injected: !(prevWasWord && nextIsWord) };
  }
  if (base === CEDILLA) {
    return { baseChar: ',', glyph, locked: false, injected: !nextGrapheme };
  }
  if (STANDALONE_MODIFIER_SET.has(base) || base === '「' || base === '」' || base === '˙') {
    return { baseChar: base, glyph, locked: false, injected: true };
  }
  return { baseChar: base, glyph, locked: false, injected: false };
}

export function detectDominantSurgeryDict(slots) {
  let bestDict = null;
  let bestScore = 0;

  for (const dict of DOMINANT_DICT_CANDIDATES) {
    let score = 0;
    for (const slot of slots) {
      if (!isAsciiAlpha(slot.baseChar)) continue;
      const lead = Array.from(stripCombiningMarks(slot.glyph))[0];
      if (isSubOrSuperGlyph(lead)) continue;
      if (
        mapChar(slot.baseChar, dict) === lead ||
        mapChar(slot.baseChar.toUpperCase(), dict) === lead ||
        mapChar(slot.baseChar.toLowerCase(), dict) === lead
      ) {
        score++;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestDict = dict;
    }
  }

  return bestDict;
}

export function restoreSlotToNormalGlyph(slot, dominantDict) {
  const resolved = isAsciiAlpha(slot.baseChar) ? slot.baseChar : decodeCharToAscii(slot.glyph);
  if (!isAsciiAlpha(resolved)) return slot.baseChar || slot.glyph;
  return dominantDict ? mapChar(resolved, dominantDict) : resolved;
}
