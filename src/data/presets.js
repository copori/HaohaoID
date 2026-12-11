/**
 * 58 Global Unicode Script Presets organized by aesthetic category.
 * Uses pure helpers from generator.js so every entry stays concise and declarative.
 */

import { BMP_1U_AGILE_MAP, MAPS, TRUE_SUPERSCRIPTS, mapChar } from './maps.js';
import { BREEZE_WAVE, BUBBLE_RING, SPACE_HAIR, SPACE_U2005 } from '../core/unicode.js';
import {
  applyGlobalSeparators,
  runPresetTransform,
  tokenizeWords,
  wrapTrailingU2005,
} from '../core/generator.js';

export const PRESET_CATEGORIES = [
  { id: 'all', name: '全部 58' },
  { id: 'agile', name: '灵动极简' },
  { id: 'street', name: '跨语系高街' },
  { id: 'nordic', name: '北欧铭文' },
  { id: 'math', name: '花体哥特' },
  { id: 'seal', name: '叠甲封印' },
];

function transformWords(text, opts, wordMapper) {
  const parts = tokenizeWords(text).map((tok) =>
    tok.type === 'sep' ? applyGlobalSeparators(tok.value, opts) : wordMapper(Array.from(tok.value))
  );
  return wrapTrailingU2005(parts.join(''), opts);
}

function midMarkTransform(text, opts, mark) {
  return transformWords(text, opts, (chars) => {
    const mid = Math.ceil(chars.length / 2);
    return chars
      .map((ch, idx) => {
        const g = mapChar(ch.toLowerCase(), MAPS.flowingLoopScript);
        return opts.cedilla && idx === mid ? mark + g : g;
      })
      .join('');
  });
}

export const PRESETS = [
  // Agile & Minimal (13)
  {
    id: 'agl_bmp_1u', cat: 'agile', name: 'BMP 零双码省位灵动体', block: '1U BMP Script',
    transform: (t, o) =>
      transformWords(t, o, (chars) =>
        chars.map((ch, i) => BMP_1U_AGILE_MAP[i === 0 ? ch.toUpperCase() : ch.toLowerCase()] || ch).join('')
      ),
  },
  {
    id: 'agl_dragonfly_arch', cat: 'agile', name: '蜻蜓点水浮空上扬', block: 'Script + Superscript',
    transform: (t, o) =>
      transformWords(t, o, (chars) =>
        chars.map((ch, i) => {
          const L = ch.toLowerCase();
          if (o.dip && chars.length >= 5 && i >= 1 && i <= 2 && TRUE_SUPERSCRIPTS[L]) return TRUE_SUPERSCRIPTS[L];
          return mapChar(i === 0 ? ch.toUpperCase() : ch, MAPS.flowingLoopScript);
        }).join('')
      ),
  },
  {
    id: 'agl_bubble_loop', cat: 'agile', name: '气泡留白游丝花体', block: 'Loop + U+02DA',
    transform: (t, o) => midMarkTransform(t, o, BUBBLE_RING),
  },
  {
    id: 'agl_waterdrop_swirl', cat: 'agile', name: '希腊水滴旋尾流线', block: 'IPA + Greek',
    transform: (t, o) => runPresetTransform(t.toLowerCase(), MAPS.waterdropSwirl, o),
  },
  {
    id: 'agl_feather_tail', cat: 'agile', name: '尾羽轻扬古典手写', block: 'Script + Super Tail',
    transform: (t, o) =>
      transformWords(t, o, (chars) =>
        chars.map((ch, i) => {
          const L = ch.toLowerCase();
          if (o.dip && chars.length >= 4 && i >= chars.length - 2 && TRUE_SUPERSCRIPTS[L]) return TRUE_SUPERSCRIPTS[L];
          return mapChar(ch, MAPS.flowingLoopScript);
        }).join('')
      ),
  },
  {
    id: 'agl_breeze_wave', cat: 'agile', name: '微风波浪音节花体', block: 'Loop + U+02DC',
    transform: (t, o) => midMarkTransform(t, o, BREEZE_WAVE),
  },
  { id: 'agl_small_caps', cat: 'agile', name: '纯净极简小型大写', block: 'Small Caps (1U)', transform: (t, o) => runPresetTransform(t, MAPS.smallCaps, o) },
  { id: 'agl_small_caps_frost', cat: 'agile', name: '北欧冷淡小型大写', block: 'Small Caps + Ø', transform: (t, o) => runPresetTransform(t, MAPS.smallCaps, o, { slashInnerO: true }) },
  { id: 'agl_superscript_all', cat: 'agile', name: '全上标微缩悬浮体', block: 'Superscripts (1U)', transform: (t, o) => runPresetTransform(t, MAPS.superscript, o) },
  { id: 'agl_hair_breath', cat: 'agile', name: '发丝微距留白花体', block: 'U+200A Hair Kern', transform: (t, o) => runPresetTransform(t.toLowerCase(), MAPS.flowingLoopScript, o, { innerGlue: SPACE_HAIR }) },
  {
    id: 'agl_upside_mirror', cat: 'agile', name: '180° 倒置逆序镜像', block: 'Turned IPA (1U)', reversed: true,
    transform: (t, o) => {
      const rev = Array.from(t).reverse();
      return wrapTrailingU2005(
        rev.map((c) => (c === ',' ? '‘' : c === ' ' ? (o.u2005 ? SPACE_U2005 : ' ') : mapChar(c, MAPS.upsideDown))).join(''),
        o
      );
    },
  },
  { id: 'agl_fullwidth', cat: 'agile', name: '全角宽距排版留白', block: 'Fullwidth (1U)', transform: (t, o) => runPresetTransform(t, MAPS.fullwidth, o) },
  { id: 'agl_circled_clean', cat: 'agile', name: '精密仪器空心圆环', block: 'Circled (1U)', transform: (t, o) => runPresetTransform(t, MAPS.circled, o) },

  // Cross-script Street (13)
  {
    id: 'str_cherokee_caps', cat: 'street', name: '切罗基 × 小型大写', block: 'Cherokee + Caps',
    transform: (t, o) =>
      transformWords(t, o, (chars) =>
        chars.map((ch, i) => {
          if (i === 0 || i === chars.length - 1) return mapChar(ch.toUpperCase(), MAPS.cherokee);
          if (o.sharp && ch.toLowerCase() === 'o') return 'ø';
          return mapChar(ch, MAPS.smallCaps);
        }).join('')
      ),
  },
  { id: 'str_cherokee_full', cat: 'street', name: '美洲切罗基全衬线', block: 'Cherokee (1U)', transform: (t, o) => runPresetTransform(t.toUpperCase(), MAPS.cherokee, o) },
  { id: 'str_canadian_geo', cat: 'street', name: '加拿大原住民几何', block: 'Canadian (1U)', transform: (t, o) => runPresetTransform(t, MAPS.canadian, o) },
  { id: 'str_yi_totem', cat: 'street', name: '东方彝文远古图腾', block: 'Yi Syllables (1U)', transform: (t, o) => runPresetTransform(t, MAPS.yiTotem, o) },
  { id: 'str_tifinagh', cat: 'street', name: '撒哈拉柏柏尔提非纳', block: 'Tifinagh (1U)', transform: (t, o) => runPresetTransform(t, MAPS.tifinagh, o) },
  { id: 'str_ethiopic', cat: 'street', name: '埃塞俄比亚吉兹碑文', block: 'Ethiopic (1U)', transform: (t, o) => runPresetTransform(t, MAPS.ethiopic, o) },
  {
    id: 'agl_script_caps', cat: 'agile', name: '游丝首字 × 小型大写', block: 'Script + Small Caps',
    transform: (t, o) =>
      transformWords(t, o, (chars) =>
        chars.map((ch, i) =>
          i === 0 ? mapChar(ch.toUpperCase(), MAPS.flowingLoopScript) : mapChar(ch, MAPS.smallCaps)
        ).join('')
      ),
  },
  { id: 'str_armenian_arch', cat: 'street', name: '亚美尼亚古典拱弧', block: 'Armenian (1U)', transform: (t, o) => runPresetTransform(t, MAPS.armenian, o) },
  { id: 'str_thai_flow', cat: 'street', name: '东南亚泰老丝绸回环', block: 'Thai/Lao (1U)', transform: (t, o) => runPresetTransform(t, MAPS.thaiLao, o) },
  { id: 'str_ipa_geek', cat: 'street', name: 'IPA 国际音标内旋钩', block: 'IPA Phonetic (1U)', transform: (t, o) => runPresetTransform(t, MAPS.ipaPhonetic, o) },
  { id: 'str_currency_blade', cat: 'street', name: '货币斜杠几何切割', block: 'Currency (1U)', transform: (t, o) => runPresetTransform(t, MAPS.currencyBlade, o) },
  { id: 'str_neg_circled', cat: 'street', name: '实心反白几何圆章', block: 'Neg Circled (2U)', transform: (t, o) => runPresetTransform(t, MAPS.negCircled, o) },
  { id: 'str_neg_squared', cat: 'street', name: '实心反白工业方印', block: 'Neg Squared (2U)', transform: (t, o) => runPresetTransform(t, MAPS.negSquared, o) },

  // Nordic & Epigraphy (11)
  { id: 'nrd_frost_full', cat: 'nordic', name: '北欧凛冬同字重斜线', block: 'Nordic Stroke (1U)', transform: (t, o) => runPresetTransform(t, MAPS.nordicFrost, o) },
  { id: 'nrd_odd_device_sig', cat: 'nordic', name: '北欧刀锋 × 双字微沉降', block: 'Nordic Ø + Script', transform: (t, o) => runPresetTransform(t, MAPS.boldScript, o, { allowSharp: true, allowDip: true, maxDip: 2 }) },
  { id: 'nrd_single_dip_script', cat: 'nordic', name: '古典花体单字微气口', block: 'Script + 1-Char Dip', transform: (t, o) => runPresetTransform(t, MAPS.boldScript, o, { allowSharp: false, allowDip: true, maxDip: 1 }) },
  { id: 'nrd_elder_runic', cat: 'nordic', name: '古北欧维京卢恩符文', block: 'Elder Futhark (1U)', transform: (t, o) => runPresetTransform(t, MAPS.runic, o) },
  { id: 'nrd_greek_temple', cat: 'nordic', name: '古希腊神庙碑铭体', block: 'Greek (1U)', transform: (t, o) => runPresetTransform(t, MAPS.greek, o) },
  { id: 'nrd_cyrillic_cold', cat: 'nordic', name: '西里尔重工铭牌体', block: 'Cyrillic (1U)', transform: (t, o) => runPresetTransform(t, MAPS.cyrillic, o) },
  { id: 'nrd_coptic_sacred', cat: 'nordic', name: '古埃及科普特圣书体', block: 'Coptic (1U)', transform: (t, o) => runPresetTransform(t, MAPS.coptic, o) },
  { id: 'nrd_medieval_scroll', cat: 'nordic', name: '中世纪盎格鲁古卷体', block: 'Insular Latin (1U)', transform: (t, o) => runPresetTransform(t, MAPS.medieval, o) },
  { id: 'nrd_spaced_frost', cat: 'nordic', name: '北欧窄距呼吸铭牌', block: 'U+2005 + Nordic', transform: (t, o) => runPresetTransform(t, MAPS.nordicFrost, o, { innerGlue: o.u2005 ? SPACE_U2005 : '' }) },
  {
    id: 'nrd_cedilla_cut', cat: 'nordic', name: '法语软音符双段断拍', block: 'U+00B8 Break',
    transform: (t, o) => {
      const clean = t.trim();
      if (o.cedilla && /^[A-Za-z]{4,}$/.test(clean)) {
        const cut = Math.ceil(clean.length / 2);
        return runPresetTransform(clean.slice(0, cut) + (o.u2005 ? ', ' : ',') + clean.slice(cut), MAPS.nordicFrost, o);
      }
      return runPresetTransform(t, MAPS.nordicFrost, o);
    },
  },
  {
    id: 'nrd_corner_plate', cat: 'nordic', name: '直角装帧线框铭牌', block: 'Bracket Plate',
    transform: (t, o) => `「${SPACE_U2005}${runPresetTransform(t, MAPS.nordicFrost, { ...o, u2005: false })}${SPACE_U2005}」`,
  },

  // Mathematical Script & Gothic (13)
  { id: 'mth_bold_script', cat: 'math', name: '皇家铜版粗花体', block: 'Bold Script (2U)', transform: (t, o) => runPresetTransform(t, MAPS.boldScript, o) },
  { id: 'mth_reg_script', cat: 'math', name: '古典细线铜版花体', block: 'Reg Script (1U/2U)', transform: (t, o) => runPresetTransform(t, MAPS.regularScript, o) },
  { id: 'mth_bold_fraktur', cat: 'math', name: '中世纪教堂粗哥特', block: 'Bold Fraktur (2U)', transform: (t, o) => runPresetTransform(t, MAPS.boldFraktur, o) },
  { id: 'mth_reg_fraktur', cat: 'math', name: '德式细线古典哥特', block: 'Reg Fraktur (1U/2U)', transform: (t, o) => runPresetTransform(t, MAPS.regularFraktur, o) },
  { id: 'mth_double_struck', cat: 'math', name: '学院黑板空心双线', block: 'Double-Struck (2U)', transform: (t, o) => runPresetTransform(t, MAPS.doubleStruck, o) },
  { id: 'mth_serif_bold', cat: 'math', name: '刊头高对比粗衬线', block: 'Serif Bold (2U)', transform: (t, o) => runPresetTransform(t, MAPS.serifBold, o) },
  { id: 'mth_serif_italic', cat: 'math', name: '书卷古典斜衬线体', block: 'Serif Italic (2U)', transform: (t, o) => runPresetTransform(t, MAPS.serifItalic, o) },
  { id: 'mth_serif_bi', cat: 'math', name: '戏剧张力粗斜衬线', block: 'Serif Bold Italic', transform: (t, o) => runPresetTransform(t, MAPS.serifBoldItalic, o) },
  { id: 'mth_sans_reg', cat: 'math', name: '现代纯净几何无衬线', block: 'Math Sans (2U)', transform: (t, o) => runPresetTransform(t, MAPS.sansRegular, o) },
  { id: 'mth_sans_bold', cat: 'math', name: '工业紧排无衬线粗体', block: 'Sans Bold (2U)', transform: (t, o) => runPresetTransform(t, MAPS.sansBold, o) },
  { id: 'mth_sans_italic', cat: 'math', name: '流线极简无衬线斜体', block: 'Sans Italic (2U)', transform: (t, o) => runPresetTransform(t, MAPS.sansItalic, o) },
  { id: 'mth_sans_bi', cat: 'math', name: '机能斜切无衬线粗体', block: 'Sans Bold Italic', transform: (t, o) => runPresetTransform(t, MAPS.sansBoldItalic, o) },
  { id: 'mth_monospace', cat: 'math', name: '精密仪器等宽打字机', block: 'Monospace (2U)', transform: (t, o) => runPresetTransform(t, MAPS.monospace, o) },

  // Combining-Mark Seals (8)
  { id: 'sel_slash_blade', cat: 'seal', name: '45° 短斜刃贯穿小大写', block: 'U+0337 Overlay', transform: (t, o) => runPresetTransform(t, MAPS.smallCaps, o, { overlay: o.cedilla ? '\u0337' : '' }) },
  { id: 'sel_long_stroke', cat: 'seal', name: '档案横线贯穿粗花体', block: 'U+0336 Stroke', transform: (t, o) => runPresetTransform(t, MAPS.boldScript, o, { overlay: o.cedilla ? '\u0336' : '' }) },
  { id: 'sel_cherokee_macron', cat: 'seal', name: '切罗基契约底单轨', block: 'U+0331 Macron', transform: (t, o) => runPresetTransform(t.toUpperCase(), MAPS.cherokee, o, { overlay: o.cedilla ? '\u0331' : '' }) },
  { id: 'sel_diamond_lattice', cat: 'seal', name: '几何菱形晶格封印', block: 'U+20DF Diamond', transform: (t, o) => runPresetTransform(t, MAPS.smallCaps, o, { overlay: o.cedilla ? '\u20DF' : '' }) },
  { id: 'sel_seagull_gothic', cat: 'seal', name: '底浮雕暗纹粗哥特', block: 'U+033C Seagull', transform: (t, o) => runPresetTransform(t, MAPS.boldFraktur, o, { overlay: o.cedilla ? '\u033C' : '' }) },
  { id: 'sel_star_dot', cat: 'seal', name: '星芒顶冠微点游丝', block: 'U+0307 Star Dot', transform: (t, o) => runPresetTransform(t.toLowerCase(), MAPS.flowingLoopScript, o, { overlay: o.cedilla ? '\u0307' : '' }) },
  { id: 'sel_serif_slash', cat: 'seal', name: '长斜杠解构刊头衬线', block: 'U+0338 Solidus', transform: (t, o) => runPresetTransform(t, MAPS.serifBold, o, { overlay: o.cedilla ? '\u0338' : '' }) },
  { id: 'sel_nordic_cross', cat: 'seal', name: '十字暗记北欧斜线', block: 'U+0353 Cross', transform: (t, o) => runPresetTransform(t, MAPS.nordicFrost, o, { overlay: o.cedilla ? '\u0353' : '' }) },
];
