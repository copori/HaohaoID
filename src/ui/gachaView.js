/**
 * Renders the 8-card live specimen deck with clean length pills,
 * favorite toggling, and delegated click handling.
 */

import { escapeHtml, measureUnicodeTelemetry } from '../core/unicode.js';
import { STREAM_MODES } from '../data/maps.js';
import { isFavorited, state } from '../state.js';

export function buildLengthBadgeHtml(text, limitU16) {
  const m = measureUnicodeTelemetry(text);
  const over = m.u16 - limitU16;
  const label = over > 0 ? `${m.u16}/${limitU16} · 超 ${over}` : `${m.u16}/${limitU16}`;
  const tooltip = `${m.cpTotal} 码位 · ${m.u16} UTF-16 · ${m.utf8} 字节${m.smpCount ? `（含 ${m.smpCount} 个双码字）` : ''}`;
  return `<span class="length-badge mono" data-over="${over > 0}" title="${escapeHtml(tooltip)}">${label}</span>`;
}

export function renderGachaDeck() {
  const grid = document.getElementById('gacha-cards-grid');
  const meta = document.getElementById('gacha-batch-meta');
  const modeInfo = STREAM_MODES.find((m) => m.id === state.randomMode) || STREAM_MODES[1];

  meta.textContent = `${modeInfo.name} · 第 ${String(state.batchNum).padStart(2, '0')} 批`;

  grid.innerHTML = state.gachaCards
    .map((card, idx) => renderGachaCardHtml(card, idx))
    .join('');
}

function renderGachaCardHtml(card, idx) {
  const fav = isFavorited(card.text);
  return `
    <article class="specimen-card" data-gacha-index="${idx}">
      <div class="specimen-card-head">
        <span class="specimen-tag">${escapeHtml(card.tag)}</span>
        ${buildLengthBadgeHtml(card.text, state.platformLimitU16)}
      </div>

      <div class="specimen-preview glyph">${escapeHtml(card.text)}</div>

      <div class="specimen-actions">
        <button type="button" class="btn btn-ghost btn-sm" data-action="edit" data-index="${idx}">
          精修 →
        </button>
        <div class="specimen-actions-right">
          <button
            type="button"
            class="btn-icon"
            data-action="fav"
            data-index="${idx}"
            aria-pressed="${fav}"
            aria-label="${fav ? '取消收藏' : '收藏此 ID'}"
            title="${fav ? '取消收藏' : '收藏'}"
          >${fav ? '★' : '☆'}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-action="copy" data-index="${idx}">
            复制
          </button>
        </div>
      </div>
    </article>
  `;
}

export function bindGachaDeckEvents({ onCopy, onEdit, onToggleFav }) {
  const grid = document.getElementById('gacha-cards-grid');
  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const card = state.gachaCards[Number(btn.dataset.index)];
    if (!card) return;

    if (btn.dataset.action === 'copy') onCopy(card, btn);
    else if (btn.dataset.action === 'edit') onEdit(card);
    else if (btn.dataset.action === 'fav') onToggleFav(card.text);
  });
}
