/**
 * 58 Global Unicode Script Catalog renderer with category tabs,
 * live search filtering, favorite toggle, and delegated actions.
 */

import { escapeHtml } from '../core/unicode.js';
import { PRESETS, PRESET_CATEGORIES } from '../data/presets.js';
import { isFavorited, state } from '../state.js';
import { buildLengthBadgeHtml } from './gachaView.js';

let currentRenderedItems = [];

export function renderCatalogTabs() {
  const container = document.getElementById('preset-tabs');
  container.innerHTML = PRESET_CATEGORIES.map(
    (cat) => `
      <button
        type="button"
        role="tab"
        class="tab-btn"
        data-cat="${cat.id}"
        aria-selected="${cat.id === state.activeCat}"
      >${escapeHtml(cat.name)}</button>
    `
  ).join('');
}

export function renderCatalogGrid() {
  const grid = document.getElementById('presets-grid');
  const countBadge = document.getElementById('preset-count-badge');
  const text = state.baseAsciiText.trim() || 'haohaoid';
  const query = state.searchQuery.trim().toLowerCase();

  const filtered = PRESETS.filter((preset) => {
    if (state.activeCat !== 'all' && preset.cat !== state.activeCat) return false;
    if (query && !`${preset.name} ${preset.block}`.toLowerCase().includes(query)) return false;
    return true;
  });

  countBadge.textContent = String(filtered.length);

  if (!filtered.length) {
    currentRenderedItems = [];
    grid.innerHTML = `<div class="catalog-empty">没有找到匹配的语系风格，试试换个关键词或清空搜索</div>`;
    return;
  }

  currentRenderedItems = filtered.map((preset) => ({
    preset,
    output: preset.transform(text, state.opts),
  }));

  grid.innerHTML = currentRenderedItems
    .map(({ preset, output }, idx) => renderCatalogCardHtml(preset, output, idx))
    .join('');
}

function renderCatalogCardHtml(preset, output, idx) {
  const fav = isFavorited(output);
  return `
    <article class="specimen-card">
      <div class="specimen-card-head">
        <span class="specimen-tag" title="${escapeHtml(preset.block)}">${escapeHtml(preset.name)}</span>
        ${buildLengthBadgeHtml(output, state.platformLimitU16)}
      </div>

      <div class="specimen-preview glyph">${escapeHtml(output)}</div>

      <div class="specimen-actions">
        <button type="button" class="btn btn-ghost btn-sm" data-cat-action="edit" data-idx="${idx}">
          精修 →
        </button>
        <div class="specimen-actions-right">
          <button
            type="button"
            class="btn-icon"
            data-cat-action="fav"
            data-idx="${idx}"
            aria-pressed="${fav}"
            aria-label="${fav ? '取消收藏' : '收藏此 ID'}"
            title="${fav ? '取消收藏' : '收藏'}"
          >${fav ? '★' : '☆'}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-cat-action="copy" data-idx="${idx}">
            复制
          </button>
        </div>
      </div>
    </article>
  `;
}

export function bindCatalogEvents({ onSelectCat, onCopy, onEdit, onToggleFav }) {
  document.getElementById('preset-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-cat]');
    if (!btn) return;
    onSelectCat(btn.dataset.cat);
  });

  document.getElementById('presets-grid').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-cat-action]');
    if (!btn) return;
    const item = currentRenderedItems[Number(btn.dataset.idx)];
    if (!item) return;

    if (btn.dataset.catAction === 'copy') onCopy(item, btn);
    else if (btn.dataset.catAction === 'edit') onEdit(item.preset, item.output);
    else if (btn.dataset.catAction === 'fav') onToggleFav(item.output);
  });
}
