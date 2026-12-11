/**
 * Core Unicode utilities: UTF-32 safe grapheme splitting, telemetry measurement,
 * combining-mark handling, and block classification.
 */

export const SPACE_U2005 = '\u2005';
export const SPACE_HAIR = '\u200A';
export const CEDILLA = '\u00B8';
export const BUBBLE_RING = '\u02DA';
export const BREEZE_WAVE = '\u02DC';
export const ELLIPSIS = '\u2026';

export const SPECIAL_SPACES = new Set([SPACE_U2005, SPACE_HAIR, '\u2002', '\u2003', ' ']);

const utf8Encoder = new TextEncoder();
const graphemeSegmenter =
  typeof Intl !== 'undefined' && Intl.Segmenter
    ? new Intl.Segmenter('en', { granularity: 'grapheme' })
    : null;

const UNICODE_BLOCK_RULES = [
  [0x2005, 0x2005, '四分窄格'],
  [0x200a, 0x200a, '发丝窄格'],
  [0x0020, 0x0020, '普通空格'],
  [0x00b8, 0x00b8, '软音符'],
  [0x02d9, 0x02dc, '悬浮音标'],
  [0x0021, 0x007e, 'ASCII拉丁'],
  [0x00a0, 0x024f, '北欧拉丁'],
  [0x0250, 0x02af, 'IPA音标'],
  [0x0300, 0x036f, '组合叠甲'],
  [0x0370, 0x03ff, '希腊铭文'],
  [0x0400, 0x052f, '西里尔'],
  [0x0530, 0x058f, '亚美尼亚'],
  [0x0e00, 0x0eff, '泰老流线'],
  [0x10a0, 0x10ff, '格鲁吉亚'],
  [0x1200, 0x137f, '吉兹碑文'],
  [0x13a0, 0x13ff, '切罗基'],
  [0x1400, 0x167f, '加拿大音节'],
  [0x16a0, 0x16ff, '卢恩符文'],
  [0x1d00, 0x1dbf, '小型大写'],
  [0x2070, 0x209f, '上下角标'],
  [0x20d0, 0x20ff, '晶格叠甲'],
  [0x2100, 0x214f, 'BMP手写体'],
  [0x2460, 0x24ff, '几何圆环'],
  [0x2c80, 0x2cff, '科普特'],
  [0x2d30, 0x2d7f, '提非纳'],
  [0xa000, 0xa48f, '彝文图腾'],
  [0x1d400, 0x1d7ff, 'SMP数学花体'],
  [0x1f100, 0x1f1ff, 'SMP几何方章'],
];

export function isAsciiAlpha(ch) {
  return typeof ch === 'string' && /^[A-Za-z]$/.test(ch);
}

export function isAsciiAlnum(ch) {
  return typeof ch === 'string' && /^[A-Za-z0-9]$/.test(ch);
}

export function hasStyledUnicode(str) {
  return Boolean(str && /[^\x20-\x7E]/.test(str));
}

export function isSpaceGlyph(glyph) {
  return SPECIAL_SPACES.has(glyph);
}

export function isCombiningMarkCode(cp) {
  return (
    (cp >= 0x0300 && cp <= 0x036f) ||
    (cp >= 0x20d0 && cp <= 0x20ff) ||
    (cp >= 0x1ab0 && cp <= 0x1aff) ||
    (cp >= 0x1dc0 && cp <= 0x1dff)
  );
}

export function hasCombiningMark(grapheme) {
  return Array.from(grapheme || '').some((c) => isCombiningMarkCode(c.codePointAt(0)));
}

export function stripCombiningMarks(grapheme) {
  return Array.from(grapheme || '')
    .filter((c) => !isCombiningMarkCode(c.codePointAt(0)))
    .join('') || grapheme;
}

export function extractCombiningMarks(grapheme) {
  return Array.from(grapheme || '')
    .filter((c) => isCombiningMarkCode(c.codePointAt(0)))
    .join('');
}

export function splitGraphemes(str) {
  if (!str) return [];
  if (graphemeSegmenter) {
    return Array.from(graphemeSegmenter.segment(str), (s) => s.segment);
  }
  const result = [];
  for (const ch of Array.from(str)) {
    const cp = ch.codePointAt(0);
    if (isCombiningMarkCode(cp) && result.length > 0) {
      result[result.length - 1] += ch;
    } else {
      result.push(ch);
    }
  }
  return result;
}

export function measureUnicodeTelemetry(str) {
  const text = str || '';
  const codepoints = Array.from(text);
  let cpMarks = 0;
  let smpCount = 0;

  for (const ch of codepoints) {
    const cp = ch.codePointAt(0);
    if (isCombiningMarkCode(cp)) cpMarks++;
    if (cp > 0xffff) smpCount++;
  }

  return {
    cpTotal: codepoints.length,
    cpBase: codepoints.length - cpMarks,
    cpMarks,
    u16: text.length,
    utf8: utf8Encoder.encode(text).length,
    graphemes: splitGraphemes(text).length,
    smpCount,
    codepoints,
  };
}

export function toHexCodepoints(grapheme) {
  return Array.from(grapheme || '')
    .map((c) => 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0'))
    .join('+');
}

export function getUtf8ByteLength(str) {
  return utf8Encoder.encode(str || '').length;
}

export function getUnicodeBlockName(ch) {
  if (!ch) return '未知';
  const cp = ch.codePointAt(0);
  for (const [min, max, name] of UNICODE_BLOCK_RULES) {
    if (cp >= min && cp <= max) return name;
  }
  return '异体区块';
}

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
