/**
 * Transformation, gacha generation, replacement catalog, BMP compression,
 * and bidirectional formula-switch logic. Pure & DOM-free.
 */

import {
  BMP_1U_AGILE_MAP,
  MAPS,
  SHARP_GLYPH_SET,
  SHARP_INITIALS,
  STANDALONE_MODIFIER_SET,
  TRUE_SUBSCRIPTS,
  TRUE_SUPERSCRIPTS,
  mapChar,
} from '../data/maps.js';
import { RECIPE_POOLS, WORD_STRATEGIES, mapSeparatorByMode } from '../data/recipes.js';
import {
  decodeCharToAscii,
  decodeToPlainAscii,
  detectDominantSurgeryDict,
  isSubOrSuperGlyph,
  restoreSlotToNormalGlyph,
} from './decoder.js';
import {
  BREEZE_WAVE,
  BUBBLE_RING,
  CEDILLA,
  ELLIPSIS,
  SPACE_HAIR,
  SPACE_U2005,
  extractCombiningMarks,
  hasCombiningMark,
  isAsciiAlpha,
  measureUnicodeTelemetry,
  splitGraphemes,
  stripCombiningMarks,
} from './unicode.js';

const PUNCT_REPLACEMENT_ITEMS = [
  { glyph: BUBBLE_RING, label: '气泡圆圈 ˚' },
  { glyph: CEDILLA, label: '法语软音符 ¸' },
  { glyph: ELLIPSIS, label: '省略修饰 …' },
  { glyph: BREEZE_WAVE, label: '微风波浪 ˜' },
  { glyph: SPACE_U2005, label: 'U+2005 四分窄格' },
  { glyph: SPACE_HAIR, label: 'U+200A 发丝窄格' },
  { glyph: '·', label: '极简中点' },
  { glyph: '†', label: '哥特短剑' },
];

const SPECIAL_AGILE_EXTRAS = {
  C: [
    { glyph: 'ɕ', label: '水滴内旋 ɕ' },
    { glyph: '૮', label: '轻羽弯月 ૮' },
    { glyph: 'ƈ', label: '顶钩上扬 ƈ' },
    { glyph: 'ς', label: '希腊水滴尾 ς' },
    { glyph: 'ᑢ', label: '半月细弧 ᑢ' },
  ],
  H: [
    { glyph: 'ℋ', label: '古典游丝 ℋ' },
    { glyph: 'ℎ', label: '普朗克斜体 ℎ' },
    { glyph: 'ɦ', label: 'IPA 内旋钩 ɦ' },
    { glyph: 'ʰ', label: '蜻蜓浮空 ʰ' },
  ],
};

const INSERTED_MARK_SET = new Set([
  SPACE_U2005, SPACE_HAIR, BUBBLE_RING, BREEZE_WAVE, CEDILLA, ELLIPSIS, '「', '」',
]);

export function tokenizeWords(str) {
  const tokens = [];
  let buf = '';
  let inWord = null;

  for (const ch of Array.from(str || '')) {
    const alpha = isAsciiAlpha(ch);
    if (inWord === null) {
      inWord = alpha;
      buf = ch;
    } else if (alpha === inWord) {
      buf += ch;
    } else {
      tokens.push({ type: inWord ? 'word' : 'sep', value: buf });
      inWord = alpha;
      buf = ch;
    }
  }
  if (buf) tokens.push({ type: inWord ? 'word' : 'sep', value: buf });
  return tokens;
}

export function findRestrainedMicroDip(wordChars, maxCount = 1) {
  const n = wordChars.length;
  if (n < 4) return new Set();
  const valid = wordChars.map((c) => Boolean(TRUE_SUBSCRIPTS[c.toLowerCase()]));
  const center = (n - 1) / 2;

  if (maxCount === 2 && n >= 6) {
    const pair = findClosestValidPair(valid, n, center);
    if (pair) return new Set(pair);
  }

  const single = findClosestValidIndex(valid, Math.max(1, Math.floor(n / 2)), n - 2, center);
  if (single !== -1) return new Set([single]);

  const fallback = valid.findIndex((ok, idx) => ok && idx >= 1 && idx <= n - 2);
  return fallback !== -1 ? new Set([fallback]) : new Set();
}

function findClosestValidPair(valid, n, center) {
  let best = null;
  let bestDist = Infinity;
  for (let i = 1; i <= n - 3; i++) {
    if (valid[i] && valid[i + 1]) {
      const dist = Math.abs(i + 0.5 - center);
      if (dist < bestDist) {
        bestDist = dist;
        best = [i, i + 1];
      }
    }
  }
  return best;
}

function findClosestValidIndex(valid, start, end, center) {
  let bestIdx = -1;
  let bestDist = Infinity;
  for (let i = start; i <= end; i++) {
    if (valid[i]) {
      const dist = Math.abs(i - center);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
  }
  return bestIdx;
}

export function applyGlobalSeparators(sepStr, opts) {
  return Array.from(sepStr)
    .map((ch) => {
      if (ch === ',' && opts.cedilla) return CEDILLA;
      if (ch === ' ' && opts.u2005) return SPACE_U2005;
      return ch;
    })
    .join('');
}

export function wrapTrailingU2005(str, opts) {
  if (!str) return '';
  return opts.u2005 && !str.endsWith(SPACE_U2005) ? str + SPACE_U2005 : str;
}

export function runPresetTransform(text, dict, opts, extra = {}) {
  const parts = tokenizeWords(text).map((tok) => {
    if (tok.type === 'sep') return applyGlobalSeparators(tok.value, opts);
    const chars = Array.from(tok.value);
    const dipSet = extra.allowDip && opts.dip ? findRestrainedMicroDip(chars, extra.maxDip || 1) : new Set();

    return chars
      .map((ch, idx) => {
        if (dipSet.has(idx) && TRUE_SUBSCRIPTS[ch.toLowerCase()]) return TRUE_SUBSCRIPTS[ch.toLowerCase()];
        if (extra.allowSharp && idx === 0 && opts.sharp && SHARP_INITIALS[ch.toUpperCase()]) {
          return SHARP_INITIALS[ch.toUpperCase()];
        }
        if (extra.slashInnerO && idx > 0 && opts.sharp && (ch === 'o' || ch === 'O')) {
          return ch === 'O' ? 'Ø' : 'ø';
        }
        const glyph = mapChar(ch, dict);
        return extra.overlay ? glyph + extra.overlay : glyph;
      })
      .join(extra.innerGlue || '');
  });
  return wrapTrailingU2005(parts.join(''), opts);
}

function randItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildGachaCandidate(baseAsciiText, mode, opts, recipe, salt = 0) {
  const raw = (baseAsciiText || '').trim() || 'haohaoid';
  const strategy = WORD_STRATEGIES[recipe.type] || WORD_STRATEGIES.bmpOneUnitAgile;
  const slots = [];

  for (const tok of tokenizeWords(raw)) {
    if (tok.type === 'sep') {
      slots.push(...mapSeparatorByMode(tok.value, mode, opts));
    } else {
      slots.push(
        ...strategy({
          chars: Array.from(tok.value),
          opts,
          salt,
          recipe,
          findMicroDip: findRestrainedMicroDip,
        })
      );
    }
  }

  if (opts.u2005 && slots.length > 0 && slots[slots.length - 1].glyph !== SPACE_U2005) {
    slots.push({ baseChar: ' ', glyph: SPACE_U2005, injected: true });
  }

  return { text: slots.map((s) => s.glyph).join(''), tag: recipe.name, slots };
}

export function rollEightGachaCards(baseAsciiText, mode, opts) {
  const cleanSource = decodeToPlainAscii(baseAsciiText) || baseAsciiText.trim() || 'haohaoid';
  const pool = shuffleArray(RECIPE_POOLS[mode] || RECIPE_POOLS.float);
  const batch = [];
  const seen = new Set();

  for (const salt of [0, 1, 2]) {
    for (const recipe of pool) {
      if (batch.length >= 8) return batch;
      const candidate = buildGachaCandidate(cleanSource, mode, opts, recipe, salt);
      if (!seen.has(candidate.text)) {
        seen.add(candidate.text);
        batch.push(candidate);
      }
    }
  }
  return batch;
}

function dedupeItems(list) {
  const seen = new Set();
  return list.filter((item) => {
    if (!item.glyph || seen.has(item.glyph)) return false;
    seen.add(item.glyph);
    return true;
  });
}

function buildAgileExtras(U, L) {
  const list = [];
  if (BMP_1U_AGILE_MAP[U]) list.push({ glyph: BMP_1U_AGILE_MAP[U], label: '1U 省位灵动大' });
  if (BMP_1U_AGILE_MAP[L]) list.push({ glyph: BMP_1U_AGILE_MAP[L], label: '1U 省位灵动小' });
  if (SPECIAL_AGILE_EXTRAS[U]) list.push(...SPECIAL_AGILE_EXTRAS[U]);
  return list;
}

const REPLACEMENT_TAB_BUILDERS = [
  {
    id: 'script_float',
    name: '灵动花体 / 省位1U',
    build: (U, L) => [
      ...buildAgileExtras(U, L),
      { glyph: TRUE_SUPERSCRIPTS[L], label: '上标轻浮空' },
      { glyph: TRUE_SUBSCRIPTS[L], label: '微沉降下标' },
      { glyph: mapChar(U, MAPS.flowingLoopScript), label: '游丝细花体大' },
      { glyph: mapChar(L, MAPS.flowingLoopScript), label: '游丝细花体小' },
      { glyph: mapChar(U, MAPS.boldScript), label: '粗花体大写' },
      { glyph: mapChar(L, MAPS.boldScript), label: '粗花体小写' },
      { glyph: mapChar(U, MAPS.boldFraktur), label: '暗黑粗哥特' },
      { glyph: mapChar(L, MAPS.regularFraktur), label: '古典细哥特' },
    ],
  },
  {
    id: 'nordic_blade',
    name: '北欧刀锋 / 小大写',
    build: (U, L, raw) => [
      { glyph: SHARP_INITIALS[U], label: '招牌刀锋首字' },
      { glyph: mapChar(U, MAPS.nordicFrost), label: '北欧斜线大' },
      { glyph: mapChar(L, MAPS.nordicFrost), label: '北欧斜线小' },
      { glyph: mapChar(U, MAPS.currencyBlade), label: '货币切割体' },
      { glyph: mapChar(L, MAPS.smallCaps), label: '极简小型大写' },
      { glyph: mapChar(U, MAPS.medieval), label: '中世纪古卷' },
      { glyph: mapChar(U, MAPS.doubleStruck), label: '空心双线体' },
      { glyph: raw, label: 'ASCII 原字母' },
    ],
  },
  {
    id: 'global_homoglyph',
    name: '切罗基与全球异体',
    build: (U, L) => [
      { glyph: mapChar(U, MAPS.cherokee), label: '切罗基衬线' },
      { glyph: mapChar(L, MAPS.cherokee), label: '切罗基异体' },
      { glyph: mapChar(U, MAPS.canadian), label: '加拿大几何' },
      { glyph: mapChar(U, MAPS.runic), label: '北欧卢恩刻' },
      { glyph: mapChar(U, MAPS.greek), label: '希腊碑铭体' },
      { glyph: mapChar(U, MAPS.cyrillic), label: '西里尔重工' },
      { glyph: mapChar(L, MAPS.georgian), label: '格鲁吉亚弧' },
      { glyph: mapChar(U, MAPS.yiTotem), label: '彝文几何图腾' },
      { glyph: mapChar(U, MAPS.tifinagh), label: '柏柏尔提非纳' },
    ],
  },
  {
    id: 'phonetic_seal',
    name: '音标与叠甲封印',
    build: (U, L) => [
      { glyph: mapChar(L, MAPS.ipaPhonetic), label: 'IPA 内旋音标' },
      { glyph: mapChar(L, MAPS.thaiLao), label: '东南亚回环' },
      { glyph: mapChar(L, MAPS.smallCaps) + '\u0337', label: '45° 斜刃贯穿' },
      { glyph: (BMP_1U_AGILE_MAP[L] || L) + '\u0307', label: '1U 星芒顶微点' },
      { glyph: mapChar(L, MAPS.smallCaps) + '\u20DF', label: '菱形晶格印' },
      { glyph: mapChar(U, MAPS.cherokee) + '\u0331', label: '契约底单轨' },
    ],
  },
];

export function getCharacterReplacementTabs(baseChar) {
  if (!isAsciiAlpha(baseChar)) {
    return [{ id: 'punct', name: '断拍标点与窄格', items: PUNCT_REPLACEMENT_ITEMS }];
  }
  const U = baseChar.toUpperCase();
  const L = baseChar.toLowerCase();
  return REPLACEMENT_TAB_BUILDERS.map(({ id, name, build }) => ({
    id,
    name,
    items: dedupeItems(build(U, L, baseChar)),
  }));
}

export function rollSingleSlotGlyph(baseChar, currentGlyph, mode) {
  const resolved = isAsciiAlpha(baseChar) ? baseChar : decodeCharToAscii(currentGlyph) || baseChar || 'h';
  const tabs = getCharacterReplacementTabs(resolved);

  if (tabs.length === 1) {
    const pool = tabs[0].items.map((i) => i.glyph).filter((g) => g && g !== currentGlyph);
    return pool.length ? randItem(pool) : currentGlyph;
  }

  const preferred =
    mode === 'float'
      ? [...tabs[0].items.slice(0, 7), ...tabs[2].items.slice(5, 8)]
      : mode === 'gothic'
        ? [...tabs[0].items.slice(6), ...tabs[3].items.slice(2)]
        : [...tabs[1].items.slice(0, 6), ...tabs[2].items.slice(0, 5)];

  let candidates = preferred.map((i) => i.glyph).filter((g) => g && g !== currentGlyph && !isAsciiAlpha(g));
  if (!candidates.length) {
    candidates = tabs
      .flatMap((t) => t.items.map((i) => i.glyph))
      .filter((g) => g && g !== currentGlyph && !isAsciiAlpha(g));
  }
  return candidates.length ? randItem(candidates) : currentGlyph;
}

export function buildSlotsFromPreset(rawText, preset, opts) {
  const raw = (rawText || '').trim() || 'haohaoid';
  const out = preset.transform(raw, opts);
  const graphemes = splitGraphemes(out);
  // Fixed: reverse rawChars when preset is reversed (e.g., agl_upside_mirror)
  const rawChars = preset.reversed ? Array.from(raw).reverse() : Array.from(raw);
  const slots = [];
  let rIdx = 0;

  for (const glyph of graphemes) {
    const expected = rawChars[rIdx];
    const isInserted =
      INSERTED_MARK_SET.has(glyph) &&
      expected !== glyph &&
      !(glyph === CEDILLA && expected === ',') &&
      !(glyph === SPACE_U2005 && expected === ' ');

    if (isInserted) {
      slots.push({ baseChar: glyph === SPACE_U2005 ? ' ' : glyph, glyph, locked: false, injected: true });
    } else if (rIdx < rawChars.length) {
      slots.push({ baseChar: expected, glyph, locked: false, injected: false });
      rIdx++;
    } else {
      const fallback = decodeCharToAscii(glyph) || ' ';
      slots.push({ baseChar: fallback, glyph, locked: false, injected: !isAsciiAlpha(fallback) });
    }
  }
  return slots;
}

export function applyFormulaSwitchesToSlots(slots, prevOpts, nextOpts) {
  if (!slots.length) return [];
  const dominantDict = detectDominantSurgeryDict(slots);
  let next = [...slots];

  next = applyDipSwitch(next, prevOpts.dip, nextOpts.dip, dominantDict);
  next = applyCedillaSwitch(next, prevOpts.cedilla, nextOpts.cedilla);
  next = applySpaceSwitch(next, prevOpts.u2005, nextOpts.u2005);
  next = applySharpSwitch(next, prevOpts.sharp, nextOpts.sharp, dominantDict);
  return next;
}

function applyDipSwitch(slots, wasOn, isOn, dominantDict) {
  if (wasOn && !isOn) {
    return slots.map((slot) => {
      const lead = Array.from(stripCombiningMarks(slot.glyph))[0];
      return isAsciiAlpha(slot.baseChar) && isSubOrSuperGlyph(lead)
        ? { ...slot, glyph: restoreSlotToNormalGlyph(slot, dominantDict) }
        : slot;
    });
  }
  if (!wasOn && isOn) {
    const alphaIndices = slots.map((s, i) => (isAsciiAlpha(s.baseChar) ? i : -1)).filter((i) => i !== -1);
    if (alphaIndices.length < 4) return slots;
    const next = [...slots];
    findRestrainedMicroDip(alphaIndices.map((i) => next[i].baseChar), 1).forEach((relIdx) => {
      const idx = alphaIndices[relIdx];
      const target = next[idx];
      if (target && !target.locked && TRUE_SUBSCRIPTS[target.baseChar.toLowerCase()]) {
        next[idx] = { ...target, glyph: TRUE_SUBSCRIPTS[target.baseChar.toLowerCase()] };
      }
    });
    return next;
  }
  return slots;
}

function applyCedillaSwitch(slots, wasOn, isOn) {
  if (wasOn && !isOn) {
    return slots
      .filter((s) => !(s.injected && (STANDALONE_MODIFIER_SET.has(s.glyph) || s.glyph === '˙')))
      .map((s) => {
        if (s.baseChar === ',' && STANDALONE_MODIFIER_SET.has(s.glyph)) return { ...s, glyph: ',' };
        if (hasCombiningMark(s.glyph)) return { ...s, glyph: stripCombiningMarks(s.glyph) };
        return s;
      });
  }
  if (!wasOn && isOn) {
    return slots.map((s) => (s.baseChar === ',' && s.glyph === ',' ? { ...s, glyph: CEDILLA } : s));
  }
  return slots;
}

function applySpaceSwitch(slots, wasOn, isOn) {
  if (wasOn && !isOn) {
    return slots
      .filter((s) => !((s.glyph === SPACE_U2005 || s.glyph === SPACE_HAIR) && s.injected))
      .map((s) => (s.glyph === SPACE_U2005 || s.glyph === SPACE_HAIR ? { ...s, glyph: ' ' } : s));
  }
  if (!wasOn && isOn) {
    const next = slots.map((s) => (s.baseChar === ' ' && s.glyph === ' ' ? { ...s, glyph: SPACE_U2005 } : s));
    if (next.length > 0 && next[next.length - 1].glyph !== SPACE_U2005) {
      next.push({ baseChar: ' ', glyph: SPACE_U2005, locked: false, injected: true });
    }
    return next;
  }
  return slots;
}

function applySharpSwitch(slots, wasOn, isOn, dominantDict) {
  if (wasOn && !isOn) {
    const fallbackDict = dominantDict && dominantDict !== MAPS.nordicFrost ? dominantDict : MAPS.flowingLoopScript;
    return slots.map((slot) => {
      const lead = Array.from(stripCombiningMarks(slot.glyph))[0];
      return isAsciiAlpha(slot.baseChar) && SHARP_GLYPH_SET.has(lead)
        ? { ...slot, glyph: mapChar(slot.baseChar, fallbackDict) }
        : slot;
    });
  }
  if (!wasOn && isOn) {
    const firstIdx = slots.findIndex((s) => isAsciiAlpha(s.baseChar));
    if (firstIdx === -1 || slots[firstIdx].locked) return slots;
    const U = slots[firstIdx].baseChar.toUpperCase();
    if (!SHARP_INITIALS[U]) return slots;
    return slots.map((s, idx) => (idx === firstIdx ? { ...s, glyph: SHARP_INITIALS[U] } : s));
  }
  return slots;
}

export function compressSlotsToBMP(slots) {
  let replaced = 0;
  const nextSlots = slots.map((slot) => {
    if (slot.locked) return slot;
    if (measureUnicodeTelemetry(slot.glyph).smpCount === 0) return slot;

    const baseAscii = isAsciiAlpha(slot.baseChar) ? slot.baseChar : decodeCharToAscii(slot.glyph);
    if (isAsciiAlpha(baseAscii) && BMP_1U_AGILE_MAP[baseAscii]) {
      replaced++;
      return { ...slot, glyph: BMP_1U_AGILE_MAP[baseAscii] + extractCombiningMarks(slot.glyph) };
    }
    return slot;
  });
  return { slots: nextSlots, replaced };
}

export function purgeModifiersFromSlots(slots) {
  if (!slots.length) return [];
  const dominantDict = detectDominantSurgeryDict(slots);
  return slots
    .filter((slot) => {
      const clean = stripCombiningMarks(slot.glyph);
      return !slot.injected && !STANDALONE_MODIFIER_SET.has(clean) && clean !== SPACE_U2005 && clean !== SPACE_HAIR;
    })
    .map((slot) => {
      let glyph = stripCombiningMarks(slot.glyph);
      const lead = Array.from(glyph)[0];
      if (isAsciiAlpha(slot.baseChar) && isSubOrSuperGlyph(lead)) {
        glyph = restoreSlotToNormalGlyph(slot, dominantDict);
      }
      return { ...slot, glyph };
    });
}
