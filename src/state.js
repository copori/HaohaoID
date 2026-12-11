/**
 * Centralized application state, undo stack for the sequencer,
 * and safe localStorage persistence for preferences & favorites.
 */

const STORAGE_KEYS = {
  theme: 'haohaoid:theme',
  limit: 'haohaoid:limit',
  favorites: 'haohaoid:favorites',
};

const MAX_UNDO_STEPS = 30;

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : raw;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota / private-mode restrictions
  }
}

function loadFavorites() {
  try {
    const parsed = JSON.parse(readStorage(STORAGE_KEYS.favorites, '[]'));
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string' && x.length > 0) : [];
  } catch {
    return [];
  }
}

export const state = {
  theme: readStorage(STORAGE_KEYS.theme, 'light') === 'dark' ? 'dark' : 'light',
  platformLimitU16: Number(readStorage(STORAGE_KEYS.limit, '14')) || 14,
  favorites: loadFavorites(),

  rawInput: 'haohaoid',
  baseAsciiText: 'haohaoid',
  isCustomStyledInput: false,

  randomMode: 'float',
  batchNum: 0,
  gachaCards: [],
  opts: { sharp: true, dip: true, cedilla: true, u2005: true },

  surgeryTitle: '',
  surgerySlots: [],
  undoStack: [],
  activeSlotIdx: null,
  activeDrawerTabIdx: 0,
  xrayOpen: false,

  activeCat: 'all',
  searchQuery: '',
};

export function saveThemePreference(theme) {
  state.theme = theme === 'dark' ? 'dark' : 'light';
  writeStorage(STORAGE_KEYS.theme, state.theme);
}

export function savePlatformLimit(limit) {
  state.platformLimitU16 = Number(limit) || 14;
  writeStorage(STORAGE_KEYS.limit, String(state.platformLimitU16));
}

export function isFavorited(text) {
  return Boolean(text && state.favorites.includes(text));
}

export function toggleFavorite(text) {
  if (!text) return false;
  const idx = state.favorites.indexOf(text);
  if (idx !== -1) {
    state.favorites.splice(idx, 1);
    writeStorage(STORAGE_KEYS.favorites, JSON.stringify(state.favorites));
    return false;
  }
  state.favorites.unshift(text);
  if (state.favorites.length > 50) state.favorites.pop();
  writeStorage(STORAGE_KEYS.favorites, JSON.stringify(state.favorites));
  return true;
}

export function removeFavorite(text) {
  state.favorites = state.favorites.filter((item) => item !== text);
  writeStorage(STORAGE_KEYS.favorites, JSON.stringify(state.favorites));
}

export function pushUndoSnapshot() {
  if (!state.surgerySlots.length) return;
  const snapshot = {
    title: state.surgeryTitle,
    slots: state.surgerySlots.map((slot) => ({ ...slot })),
  };
  state.undoStack.push(snapshot);
  if (state.undoStack.length > MAX_UNDO_STEPS) state.undoStack.shift();
}

export function popUndoSnapshot() {
  const prev = state.undoStack.pop();
  if (!prev) return false;
  state.surgeryTitle = prev.title;
  state.surgerySlots = prev.slots;
  if (state.activeSlotIdx !== null && state.activeSlotIdx >= state.surgerySlots.length) {
    state.activeSlotIdx = null;
  }
  return true;
}

export function getAssembledPlate() {
  return state.surgerySlots.map((s) => s.glyph).join('');
}
