/**
 * Single-character sequencer workbench renderer.
 * Decomposed into clean, side-effect-free sub-renderers with event delegation.
 */

import {
  decodeCharToAscii,
  detectDominantSurgeryDict,
  isSubOrSuperGlyph,
  restoreSlotToNormalGlyph,
} from '../core/decoder.js';
import { getCharacterReplacementTabs } from '../core/generator.js';
import {
  SPACE_HAIR,
  SPACE_U2005,
  escapeHtml,
  getUnicodeBlockName,
  getUtf8ByteLength,
  hasCombiningMark,
  isAsciiAlpha,
  isCombiningMarkCode,
  isSpaceGlyph,
  measureUnicodeTelemetry,
  stripCombiningMarks,
  toHexCodepoints,
} from '../core/unicode.js';
import { getAssembledPlate, isFavorited, state } from '../state.js';

const LOCK_ICON_SVG = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
const UNLOCK_ICON_SVG = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.6-1.6"/></svg>`;

export function renderWorkbench() {
  const assembled = getAssembledPlate();
  const telemetry = measureUnicodeTelemetry(assembled);

  renderPlateHeader(assembled);
  renderLimitStrip(telemetry);
  renderSlotsRail();
  renderPartsDrawer();
  renderXRayPanel(assembled, telemetry);
}

function renderPlateHeader(assembled) {
  document.getElementById('surgery-source-badge').textContent = state.surgeryTitle
    ? `当前来源：${state.surgeryTitle}`
    : '单字精修成品';
  document.getElementById('surgery-live-preview').textContent = assembled || '—';
  document.getElementById('undo-surgery-btn').disabled = state.undoStack.length === 0;

  const favBtn = document.getElementById('fav-plate-btn');
  const fav = isFavorited(assembled);
  favBtn.textContent = fav ? '★ 已收藏' : '☆ 收藏';
  favBtn.setAttribute('aria-pressed', String(fav));
}

function renderLimitStrip(m) {
  const limit = state.platformLimitU16;
  const over = m.u16 - limit;
  const pct = Math.min(100, Math.round((m.u16 / Math.max(1, limit)) * 100));

  const statusEl = document.getElementById('limit-status-text');
  const fractionEl = document.getElementById('limit-fraction-text');
  const barEl = document.getElementById('limit-progress-bar');
  const compressBtn = document.getElementById('compress-bmp-btn');

  statusEl.dataset.over = String(over > 0);
  barEl.dataset.over = String(over > 0);
  barEl.style.width = `${pct}%`;
  fractionEl.textContent = `${m.u16} / ${limit}`;

  statusEl.textContent =
    over > 0 ? `超出限长 ${over} 格，建议一键省位压缩` : `符合限长（还可加 ${limit - m.u16} 格）`;

  // Highlight compression CTA prominently when SMP 2U chars exist
  compressBtn.className = m.smpCount > 0 ? 'btn btn-accent btn-sm' : 'btn btn-soft-accent btn-sm';
  compressBtn.textContent =
    m.smpCount > 0 ? `⚡ 一键省位压缩（可减 ${m.smpCount} 格）` : '⚡ 已是全 1U 省位';
}

function getSpaceDisplayLabel(glyph) {
  if (glyph === SPACE_U2005) return { badge: '窄格', caption: 'U+2005' };
  if (glyph === SPACE_HAIR) return { badge: '发丝格', caption: 'U+200A' };
  return { badge: '空格', caption: toHexCodepoints(glyph) };
}

function renderSlotsRail() {
  const row = document.getElementById('surgery-slots-row');
  if (!state.surgerySlots.length) {
    row.innerHTML = `<div class="slots-empty">在上方输入英文或粘贴花体 ID，即可在这里逐字精修</div>`;
    return;
  }

  row.innerHTML = state.surgerySlots.map((slot, idx) => renderSlotKeyHtml(slot, idx)).join('');
}

function renderSlotKeyHtml(slot, idx) {
  const selected = state.activeSlotIdx === idx;
  const isSpace = isSpaceGlyph(slot.glyph);
  const telemetry = measureUnicodeTelemetry(slot.glyph);
  const is2U = telemetry.smpCount > 0;
  const baseLabel = isSpace
    ? getSpaceDisplayLabel(slot.glyph)
    : { badge: null, caption: isAsciiAlpha(slot.baseChar) ? slot.baseChar : slot.baseChar || '·' };

  const tooltip = `${toHexCodepoints(slot.glyph)} · ${telemetry.cpTotal} 码位 · ${telemetry.u16} UTF-16 · ${telemetry.utf8} 字节`;

  return `
    <div class="slot-key" role="listitem" data-selected="${selected}" data-locked="${slot.locked}" title="${escapeHtml(tooltip)}">
      <div class="slot-top">
        <button
          type="button"
          class="slot-lock-btn"
          data-slot-action="lock"
          data-idx="${idx}"
          aria-pressed="${slot.locked}"
          aria-label="${slot.locked ? '解锁此字' : '锁定此字'}"
          title="${slot.locked ? '已锁定（点击解锁）' : '锁定此字（重摇时保留）'}"
        >${slot.locked ? LOCK_ICON_SVG : UNLOCK_ICON_SVG}</button>
        ${is2U ? `<span class="slot-2u-tag mono">2U</span>` : ''}
      </div>

      <button
        type="button"
        class="slot-main-btn"
        data-slot-action="select"
        data-idx="${idx}"
        aria-pressed="${selected}"
        aria-label="编辑第 ${idx + 1} 个字符 ${escapeHtml(baseLabel.caption)}"
      >
        ${
          isSpace
            ? `<span class="slot-space-chip mono">${baseLabel.badge}</span>`
            : `<span class="slot-glyph glyph">${escapeHtml(slot.glyph)}</span>`
        }
        <span class="slot-caption mono">${escapeHtml(baseLabel.caption)}</span>
      </button>
    </div>
  `;
}

function renderPartsDrawer() {
  const drawer = document.getElementById('parts-drawer');
  const idx = state.activeSlotIdx;
  if (idx === null || !state.surgerySlots[idx]) {
    drawer.classList.add('hidden');
    return;
  }

  const slot = state.surgerySlots[idx];
  const resolvedBase = isAsciiAlpha(slot.baseChar)
    ? slot.baseChar
    : decodeCharToAscii(slot.glyph) || slot.baseChar;
  const tabs = getCharacterReplacementTabs(resolvedBase);
  if (state.activeDrawerTabIdx >= tabs.length) state.activeDrawerTabIdx = 0;

  const m = measureUnicodeTelemetry(slot.glyph);
  document.getElementById('drawer-title').textContent = `第 ${idx + 1} 位 · 原字 "${resolvedBase}"`;
  document.getElementById('drawer-subtitle').textContent = `${toHexCodepoints(slot.glyph)} · 占 ${m.u16} 长度`;

  updateActiveRevertButton(slot, resolvedBase);
  renderDrawerTabs(tabs);
  renderDrawerItems(tabs[state.activeDrawerTabIdx].items, slot.glyph);
  drawer.classList.remove('hidden');
}

function updateActiveRevertButton(slot, resolvedBase) {
  const btn = document.getElementById('revert-active-slot-btn');
  const stripped = stripCombiningMarks(slot.glyph);
  const lead = Array.from(stripped)[0] || Array.from(slot.glyph)[0];

  if (hasCombiningMark(slot.glyph)) {
    btn.textContent = `剥离叠甲 (${slot.glyph} → ${stripped})`;
    btn.dataset.revertMode = 'strip';
    btn.classList.remove('hidden');
    return;
  }
  if (isAsciiAlpha(resolvedBase) && isSubOrSuperGlyph(lead)) {
    const dominantDict = detectDominantSurgeryDict(state.surgerySlots);
    const restored = restoreSlotToNormalGlyph(slot, dominantDict);
    btn.textContent = `恢复平齐 (${slot.glyph} → ${restored})`;
    btn.dataset.revertMode = 'level';
    btn.classList.remove('hidden');
    return;
  }
  if (isAsciiAlpha(resolvedBase) && slot.glyph !== resolvedBase) {
    btn.textContent = `还原为 ${resolvedBase}`;
    btn.dataset.revertMode = 'ascii';
    btn.classList.remove('hidden');
    return;
  }
  btn.classList.add('hidden');
}

function renderDrawerTabs(tabs) {
  const container = document.getElementById('drawer-cat-tabs');
  container.innerHTML = tabs
    .map(
      (tab, tIdx) => `
      <button
        type="button"
        role="tab"
        class="tab-btn"
        data-tab-idx="${tIdx}"
        aria-selected="${tIdx === state.activeDrawerTabIdx}"
      >${escapeHtml(tab.name)}</button>
    `
    )
    .join('');
}

function renderDrawerItems(items, currentGlyph) {
  const grid = document.getElementById('drawer-items-grid');
  grid.innerHTML = items
    .map((item, iIdx) => {
      const m = measureUnicodeTelemetry(item.glyph);
      const isCurrent = item.glyph === currentGlyph;
      const preview = isSpaceGlyph(item.glyph) ? '␣' : escapeHtml(item.glyph);
      return `
        <button
          type="button"
          class="part-option"
          data-item-idx="${iIdx}"
          aria-pressed="${isCurrent}"
        >
          <span class="part-meta">
            <span class="part-label">${escapeHtml(item.label)}</span>
            <span class="part-cost mono" data-unit="${m.u16}">${m.u16} 长度 · ${m.utf8}B</span>
          </span>
          <span class="part-glyph glyph">${preview}</span>
        </button>
      `;
    })
    .join('');
}

function renderXRayPanel(assembled, m) {
  const panel = document.getElementById('xray-panel');
  const toggleBtn = document.getElementById('toggle-xray-btn');
  toggleBtn.setAttribute('aria-expanded', String(state.xrayOpen));
  toggleBtn.textContent = state.xrayOpen ? '收起码位详情 ▴' : '码位详情 ▾';

  if (!state.xrayOpen) {
    panel.classList.add('hidden');
    return;
  }

  panel.classList.remove('hidden');
  document.getElementById('xray-summary').innerHTML = `
    <span>总码位 (CP)<strong>${m.cpTotal}</strong>（${m.cpBase} 基字 + ${m.cpMarks} 叠甲）</span>
    <span>游戏长度 (UTF-16)<strong>${m.u16}</strong></span>
    <span>存储体积 (UTF-8)<strong>${m.utf8} B</strong></span>
    <span>视觉字格<strong>${m.graphemes}</strong></span>
  `;

  document.getElementById('xray-chips').innerHTML = Array.from(assembled)
    .map((ch, idx) => renderXRayChipHtml(ch, idx))
    .join('');
}

function renderXRayChipHtml(ch, idx) {
  const cp = ch.codePointAt(0);
  const hex = 'U+' + cp.toString(16).toUpperCase().padStart(4, '0');
  const isSmp = cp > 0xffff;
  const bytes = getUtf8ByteLength(ch);
  const display = isSpaceGlyph(ch) ? '␣' : isCombiningMarkCode(cp) ? `◌${ch}` : escapeHtml(ch);

  return `
    <span class="xray-chip">
      <span>#${idx + 1}</span>
      <span class="glyph">${display}</span>
      <span>${hex}</span>
      <span class="xray-unit" data-smp="${isSmp}">${isSmp ? '2U' : '1U'} · ${bytes}B</span>
      <span>${escapeHtml(getUnicodeBlockName(ch))}</span>
    </span>
  `;
}

export function bindWorkbenchEvents(handlers) {
  document.getElementById('surgery-slots-row').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-slot-action]');
    if (!btn) return;
    const idx = Number(btn.dataset.idx);
    if (btn.dataset.slotAction === 'lock') handlers.onToggleLock(idx);
    else if (btn.dataset.slotAction === 'select') handlers.onSelectSlot(idx);
  });

  document.getElementById('drawer-cat-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-tab-idx]');
    if (!btn) return;
    handlers.onSelectTab(Number(btn.dataset.tabIdx));
  });

  document.getElementById('drawer-items-grid').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-item-idx]');
    if (!btn) return;
    handlers.onPickReplacement(Number(btn.dataset.itemIdx));
  });
}
