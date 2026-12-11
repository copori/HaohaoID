/**
 * Declarative recipe pools and strategy functions for the 8-card specimen deck.
 * Replaces deep nested if/else branches with clean, testable per-recipe strategies.
 */

import {
  BMP_1U_AGILE_MAP,
  MAPS,
  SHARP_INITIALS,
  TRUE_SUBSCRIPTS,
  TRUE_SUPERSCRIPTS,
  mapChar,
} from './maps.js';
import { BREEZE_WAVE, BUBBLE_RING, CEDILLA, SPACE_HAIR, SPACE_U2005 } from '../core/unicode.js';

export const RECIPE_POOLS = {
  cold: [
    { name: '北欧全斜线', type: 'nordicFull' },
    { name: '切罗基 × 小大写', type: 'cherokeeCaps' },
    { name: '小型大写 + Ø', type: 'smallCapsFrost' },
    { name: '刀锋首字 + 微气口', type: 'bladeScriptSingleDip' },
    { name: '切罗基全衬线', type: 'cherokeeFull' },
    { name: '加拿大几何', type: 'canadianGeo' },
    { name: '希腊碑铭 × 小大写', type: 'greekCaps' },
    { name: '窄距呼吸小大写', type: 'breathCaps' },
    { name: '提非纳几何', type: 'tifinaghCold' },
    { name: '彝文图腾', type: 'yiCold' },
  ],
  float: [
    { name: 'BMP 零双码灵动体', type: 'bmpOneUnitAgile' },
    { name: '蜻蜓点水上扬', type: 'archFloat' },
    { name: '气泡留白游丝', type: 'bubbleLoop' },
    { name: '水滴旋尾流线', type: 'waterdrop' },
    { name: '尾羽轻扬手写', type: 'featherTail' },
    { name: '微风波浪音节', type: 'breezeCut' },
    { name: 'IPA 内旋浮空', type: 'curlFloat' },
    { name: '发丝微距花体', type: 'starlightHair' },
    { name: '游丝首字 × 小大写', type: 'scriptCapsFloat' },
    { name: '泰老丝绸回环', type: 'thaiSilk' },
  ],
  gothic: [
    { name: '古卢恩石刻', type: 'gothicBase', dict: MAPS.runic, mark: '' },
    { name: '中世纪手抄卷', type: 'gothicBase', dict: MAPS.medieval, mark: '' },
    { name: '重哥特 × 北欧刃', type: 'gothicBase', dict: MAPS.boldFraktur, mark: '' },
    { name: '45° 斜刃贯穿', type: 'gothicBase', dict: MAPS.smallCaps, mark: '\u0337' },
    { name: '细哥特底轨', type: 'gothicBase', dict: MAPS.regularFraktur, mark: '\u0331' },
    { name: '菱形晶格封印', type: 'gothicBase', dict: MAPS.smallCaps, mark: '\u20DF' },
    { name: '横线封印花体', type: 'gothicBase', dict: MAPS.boldScript, mark: '\u0336' },
    { name: '十字暗记斜线', type: 'gothicBase', dict: MAPS.nordicFrost, mark: '\u0353' },
  ],
};

export function mapSeparatorByMode(sepText, mode, opts) {
  const commaGlyph =
    mode === 'float' ? BUBBLE_RING : mode === 'gothic' ? '†' : CEDILLA;
  return Array.from(sepText).map((ch) => {
    if (ch === ',') return { baseChar: ',', glyph: opts.cedilla ? commaGlyph : ',' };
    if (ch === ' ') return { baseChar: ' ', glyph: opts.u2005 ? SPACE_U2005 : ' ' };
    return { baseChar: ch, glyph: ch };
  });
}

export const WORD_STRATEGIES = {
  nordicFull: ({ chars, salt }) =>
    chars.map((ch, idx) => ({
      baseChar: ch,
      glyph: mapChar(salt % 2 === 1 && idx === 0 ? ch.toUpperCase() : ch, MAPS.nordicFrost),
    })),

  cherokeeCaps: ({ chars, opts, salt }) =>
    chars.map((ch, idx) => {
      const isEdge = idx === 0 || (salt % 2 === 0 && idx === chars.length - 1);
      if (isEdge) return { baseChar: ch, glyph: mapChar(ch.toUpperCase(), MAPS.cherokee) };
      if (opts.sharp && ch.toLowerCase() === 'o') return { baseChar: ch, glyph: 'ø' };
      return { baseChar: ch, glyph: mapChar(ch, MAPS.smallCaps) };
    }),

  bladeScriptSingleDip: ({ chars, opts, salt, findMicroDip }) => {
    const dipSet = opts.dip ? findMicroDip(chars, 1) : new Set();
    const scriptDict = salt % 2 === 0 ? MAPS.boldScript : MAPS.regularScript;
    return chars.map((ch, idx) => {
      const U = ch.toUpperCase();
      const L = ch.toLowerCase();
      if (idx === 0 && opts.sharp && SHARP_INITIALS[U]) return { baseChar: ch, glyph: SHARP_INITIALS[U] };
      if (dipSet.has(idx) && TRUE_SUBSCRIPTS[L]) return { baseChar: ch, glyph: TRUE_SUBSCRIPTS[L] };
      return { baseChar: ch, glyph: mapChar(ch, scriptDict) };
    });
  },

  smallCapsFrost: ({ chars, opts }) =>
    chars.map((ch) => ({
      baseChar: ch,
      glyph: opts.sharp && ch.toLowerCase() === 'o' ? 'ø' : mapChar(ch, MAPS.smallCaps),
    })),

  breathCaps: ({ chars, opts }) => {
    const slots = [];
    chars.forEach((ch, idx) => {
      if (idx > 0 && opts.u2005) slots.push({ baseChar: ' ', glyph: SPACE_U2005, injected: true });
      slots.push({
        baseChar: ch,
        glyph: opts.sharp && ch.toLowerCase() === 'o' ? 'ø' : mapChar(ch, MAPS.smallCaps),
      });
    });
    return slots;
  },

  cherokeeFull: ({ chars }) =>
    chars.map((ch) => ({ baseChar: ch, glyph: mapChar(ch.toUpperCase(), MAPS.cherokee) })),

  canadianGeo: ({ chars }) =>
    chars.map((ch) => ({ baseChar: ch, glyph: mapChar(ch.toUpperCase(), MAPS.canadian) })),

  greekCaps: ({ chars }) =>
    chars.map((ch, idx) => ({
      baseChar: ch,
      glyph: idx === 0 ? mapChar(ch.toUpperCase(), MAPS.greek) : mapChar(ch, MAPS.smallCaps),
    })),

  tifinaghCold: ({ chars }) =>
    chars.map((ch) => ({ baseChar: ch, glyph: mapChar(ch.toUpperCase(), MAPS.tifinagh) })),

  yiCold: ({ chars }) =>
    chars.map((ch) => ({ baseChar: ch, glyph: mapChar(ch.toUpperCase(), MAPS.yiTotem) })),

  bmpOneUnitAgile: ({ chars }) =>
    chars.map((ch, idx) => ({
      baseChar: ch,
      glyph: BMP_1U_AGILE_MAP[idx === 0 ? ch.toUpperCase() : ch.toLowerCase()] || ch,
    })),

  archFloat: ({ chars, opts, salt }) =>
    chars.map((ch, idx) => {
      const L = ch.toLowerCase();
      const isArch = salt % 2 === 0 ? idx === 1 || idx === 2 : idx === 2 || idx === 3;
      if (opts.dip && chars.length >= 4 && isArch && TRUE_SUPERSCRIPTS[L]) {
        return { baseChar: ch, glyph: TRUE_SUPERSCRIPTS[L] };
      }
      return { baseChar: ch, glyph: mapChar(idx === 0 ? ch.toUpperCase() : ch, MAPS.flowingLoopScript) };
    }),

  featherTail: ({ chars, opts }) =>
    chars.map((ch, idx) => {
      const L = ch.toLowerCase();
      if (opts.dip && chars.length >= 3 && idx >= chars.length - 2 && TRUE_SUPERSCRIPTS[L]) {
        return { baseChar: ch, glyph: TRUE_SUPERSCRIPTS[L] };
      }
      return { baseChar: ch, glyph: mapChar(ch, MAPS.flowingLoopScript) };
    }),

  bubbleLoop: ({ chars, opts, salt }) => buildMidInjectedLoop(chars, opts, salt, '˚', BUBBLE_RING),

  breezeCut: ({ chars, opts, salt }) => buildMidInjectedLoop(chars, opts, salt, '˜', BREEZE_WAVE),

  starlightHair: ({ chars, opts }) => {
    const slots = [];
    chars.forEach((ch, idx) => {
      if (opts.u2005 && idx > 0) slots.push({ baseChar: ' ', glyph: SPACE_HAIR, injected: true });
      slots.push({ baseChar: ch, glyph: mapChar(ch, MAPS.flowingLoopScript) });
    });
    return slots;
  },

  waterdrop: ({ chars }) =>
    chars.map((ch) => ({ baseChar: ch, glyph: mapChar(ch.toLowerCase(), MAPS.waterdropSwirl) })),

  curlFloat: ({ chars, opts }) =>
    chars.map((ch, idx) => {
      const L = ch.toLowerCase();
      if (idx === 0) return { baseChar: ch, glyph: mapChar(L, MAPS.ipaPhonetic) };
      if (opts.dip && idx === 1 && TRUE_SUPERSCRIPTS[L]) return { baseChar: ch, glyph: TRUE_SUPERSCRIPTS[L] };
      return { baseChar: ch, glyph: mapChar(ch, MAPS.flowingLoopScript) };
    }),

  scriptCapsFloat: ({ chars, opts, salt }) =>
    chars.map((ch, idx) => {
      if (idx === 0) return { baseChar: ch, glyph: mapChar(ch.toUpperCase(), MAPS.flowingLoopScript) };
      if (opts.dip && salt % 2 === 1 && idx === chars.length - 1 && TRUE_SUPERSCRIPTS[ch.toLowerCase()]) {
        return { baseChar: ch, glyph: TRUE_SUPERSCRIPTS[ch.toLowerCase()] };
      }
      return { baseChar: ch, glyph: mapChar(ch, MAPS.smallCaps) };
    }),

  thaiSilk: ({ chars }) =>
    chars.map((ch) => ({ baseChar: ch, glyph: mapChar(ch.toLowerCase(), MAPS.thaiLao) })),

  gothicBase: ({ chars, opts, recipe }) =>
    chars.map((ch, idx) => {
      const useSharp =
        idx === 0 && opts.sharp && !recipe.mark &&
        recipe.dict === MAPS.boldFraktur && SHARP_INITIALS[ch.toUpperCase()];
      let glyph = useSharp ? SHARP_INITIALS[ch.toUpperCase()] : mapChar(ch, recipe.dict);
      if (recipe.mark && opts.cedilla) glyph += recipe.mark;
      return { baseChar: ch, glyph };
    }),
};

function buildMidInjectedLoop(chars, opts, salt, baseChar, glyph) {
  const mid = Math.max(1, Math.ceil(chars.length / 2) - (salt % 2));
  const slots = [];
  chars.forEach((ch, idx) => {
    if (opts.cedilla && idx === mid) slots.push({ baseChar, glyph, injected: true });
    slots.push({ baseChar: ch, glyph: mapChar(ch, MAPS.flowingLoopScript) });
  });
  return slots;
}
