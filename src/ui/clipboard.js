/**
 * Clipboard copy helper (modern Clipboard API with execCommand fallback),
 * inline button confirmation, and subtle toast notification.
 */

let toastTimer = null;

export function showToast(value, title = '已复制到剪贴板', note = '') {
  const toastEl = document.getElementById('toast');
  const titleEl = document.getElementById('toast-title');
  const valueEl = document.getElementById('toast-value');
  const noteEl = document.getElementById('toast-note');

  titleEl.textContent = title;
  valueEl.textContent = value;
  if (note) {
    noteEl.textContent = note;
    noteEl.classList.remove('hidden');
  } else {
    noteEl.classList.add('hidden');
  }

  toastEl.dataset.visible = 'true';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.dataset.visible = 'false';
  }, 2200);
}

export function flashCopiedButton(button, label = '✓ 已复制') {
  if (!button) return;
  if (!button.dataset.origText) button.dataset.origText = button.textContent;
  clearTimeout(Number(button.dataset.copyTimer || 0));

  button.textContent = label;
  button.classList.add('btn-copied');

  const timerId = window.setTimeout(() => {
    button.textContent = button.dataset.origText || '复制';
    button.classList.remove('btn-copied');
  }, 1200);
  button.dataset.copyTimer = String(timerId);
}

export async function copyToClipboard(text, options = {}) {
  if (!text) return false;
  const { title = '已复制', note = '', triggerBtn = null } = options;

  let ok = false;
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      ok = fallbackCopy(text);
    }
  } else {
    ok = fallbackCopy(text);
  }

  if (ok) {
    flashCopiedButton(triggerBtn);
    showToast(text, title, note);
  } else {
    showToast(text, '请手动选中复制', note);
  }
  return ok;
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let success = false;
  try {
    success = document.execCommand('copy');
  } catch {
    success = false;
  }
  document.body.removeChild(ta);
  return success;
}
