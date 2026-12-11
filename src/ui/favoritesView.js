/**
 * Slide-over Favorites drawer backed by localStorage.
 */

import { escapeHtml } from '../core/unicode.js';
import { state } from '../state.js';
import { buildLengthBadgeHtml } from './gachaView.js';

export function renderFavoritesDrawer() {
  const badge = document.getElementById('fav-count-badge');
  const list = document.getElementById('fav-list');
  badge.textContent = String(state.favorites.length);

  if (!state.favorites.length) {
    list.innerHTML = `<div class="fav-empty">还没有收藏的 ID。<br/>点击任意卡片上的 ☆ 即可保存，刷新页面不会丢失。</div>`;
    return;
  }

  list.innerHTML = state.favorites
    .map(
      (text, idx) => `
      <div class="fav-item">
        <div class="fav-item-text glyph">${escapeHtml(text)}</div>
        <div class="fav-item-bar">
          ${buildLengthBadgeHtml(text, state.platformLimitU16)}
          <div class="specimen-actions-right">
            <button type="button" class="btn btn-ghost btn-sm" data-fav-action="edit" data-idx="${idx}">精修</button>
            <button type="button" class="btn btn-secondary btn-sm" data-fav-action="copy" data-idx="${idx}">复制</button>
            <button type="button" class="btn btn-danger-ghost btn-sm" data-fav-action="remove" data-idx="${idx}">移除</button>
          </div>
        </div>
      </div>
    `
    )
    .join('');
}

export function setFavoritesDrawerOpen(open) {
  const backdrop = document.getElementById('fav-backdrop');
  backdrop.classList.toggle('hidden', !open);
}

export function bindFavoritesEvents({ onCopy, onEdit, onRemove }) {
  const openBtn = document.getElementById('open-favs-btn');
  const closeBtn = document.getElementById('close-favs-btn');
  const backdrop = document.getElementById('fav-backdrop');
  const list = document.getElementById('fav-list');

  openBtn.addEventListener('click', () => {
    renderFavoritesDrawer();
    setFavoritesDrawerOpen(true);
  });

  closeBtn.addEventListener('click', () => setFavoritesDrawerOpen(false));
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) setFavoritesDrawerOpen(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !backdrop.classList.contains('hidden')) {
      setFavoritesDrawerOpen(false);
    }
  });

  list.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-fav-action]');
    if (!btn) return;
    const text = state.favorites[Number(btn.dataset.idx)];
    if (!text) return;

    if (btn.dataset.favAction === 'copy') onCopy(text, btn);
    else if (btn.dataset.favAction === 'edit') {
      setFavoritesDrawerOpen(false);
      onEdit(text);
    } else if (btn.dataset.favAction === 'remove') {
      onRemove(text);
    }
  });
}
