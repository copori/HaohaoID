/**
 * Application entry point: wires state, core Unicode engines, and modular UI views.
 */

import {
  analyzeAndDecodeUnicodeString,
  decodeCharToAscii,
  detectDominantSurgeryDict,
  restoreSlotToNormalGlyph,
} from './core/decoder.js';
import {
  applyFormulaSwitchesToSlots,
  buildSlotsFromPreset,
  compressSlotsToBMP,
  getCharacterReplacementTabs,
  purgeModifiersFromSlots,
  rollEightGachaCards,
  rollSingleSlotGlyph,
} from './core/generator.js';
import {
  BUBBLE_RING,
  CEDILLA,
  ELLIPSIS,
  SPACE_U2005,
  hasStyledUnicode,
  isAsciiAlpha,
  measureUnicodeTelemetry,
  stripCombiningMarks,
} from './core/unicode.js';
import { PRESETS } from './data/presets.js';
import {
  getAssembledPlate,
  popUndoSnapshot,
  pushUndoSnapshot,
  removeFavorite,
  savePlatformLimit,
  saveThemePreference,
  state,
  toggleFavorite,
} from './state.js';
import { bindCatalogEvents, renderCatalogGrid, renderCatalogTabs } from './ui/catalogView.js';
import { copyToClipboard, showToast } from './ui/clipboard.js';
import { bindFavoritesEvents, renderFavoritesDrawer } from './ui/favoritesView.js';
import { bindGachaDeckEvents, renderGachaDeck } from './ui/gachaView.js';
import { bindWorkbenchEvents, renderWorkbench } from './ui/workbenchView.js';

function debounce(fn, delayMs) {
  let timer = null;
  return (...args) => {
    clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), delayMs);
  };
}

function applyTheme(theme) {
  saveThemePreference(theme);
  document.documentElement.setAttribute('data-theme', state.theme);
  document.querySelectorAll('.theme-btn').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.setTheme === state.theme));
  });
}

function applyRandomMode(mode) {
  state.randomMode = mode;
  document.querySelectorAll('.seg-btn[data-rmode]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.rmode === mode));
  });
}

function syncRecipePillVisuals() {
  const ids = ['tog-sharp', 'tog-dip', 'tog-cedilla', 'tog-u2005'];
  let allOff = true;
  ids.forEach((id) => {
    const input = document.getElementById(id);
    if (input.checked) allOff = false;
    input.closest('.recipe-pill').dataset.checked = String(input.checked);
  });
  document.getElementById('toggle-all-recipe-btn').textContent = allOff ? '全开' : '全关';
}

function rerollGachaDeck(spinDice = true) {
  state.batchNum += 1;
  if (spinDice) {
    document.getElementById('gacha-dice-icon').style.transform = `rotate(${state.batchNum * 90}deg)`;
  }
  const cleanSource = state.baseAsciiText.trim() || 'haohaoid';
  state.gachaCards = rollEightGachaCards(cleanSource, state.randomMode, state.opts);
  renderGachaDeck();
}

function loadSlotsIntoSequencer(slots, title, openFirstSlot = false) {
  pushUndoSnapshot();
  state.surgeryTitle = title;
  state.surgerySlots = slots.map((s) => ({
    baseChar: isAsciiAlpha(s.baseChar) ? s.baseChar : decodeCharToAscii(s.glyph) || s.baseChar,
    glyph: s.glyph,
    locked: Boolean(s.locked),
    injected: Boolean(s.injected),
  }));
  state.activeSlotIdx = openFirstSlot && state.surgerySlots.length ? 0 : null;
  state.activeDrawerTabIdx = 0;
  renderWorkbench();
}

function handleSourceInput(rawVal, spinGacha = false) {
  state.rawInput = rawVal;
  const banner = document.getElementById('reverse-decode-banner');

  if (!rawVal || !rawVal.trim()) {
    state.baseAsciiText = '';
    state.isCustomStyledInput = false;
    state.surgerySlots = [];
    state.activeSlotIdx = null;
    banner.classList.add('hidden');
    rerollGachaDeck(false);
    renderWorkbench();
    renderCatalogGrid();
    return;
  }

  if (hasStyledUnicode(rawVal)) {
    const decoded = analyzeAndDecodeUnicodeString(rawVal);
    state.baseAsciiText = decoded.decodedPlain;
    state.isCustomStyledInput = true;
    document.getElementById('reverse-decoded-word').textContent = state.baseAsciiText;
    banner.classList.toggle('hidden', !decoded.hasAsciiDecoded);
    loadSlotsIntoSequencer(decoded.slots, `原样拆键 (${state.baseAsciiText})`, true);
    rerollGachaDeck(false);
    renderCatalogGrid();
    return;
  }

  state.isCustomStyledInput = false;
  state.baseAsciiText = rawVal;
  banner.classList.add('hidden');

  const defaultPreset = rawVal.includes(',')
    ? PRESETS.find((p) => p.id === 'nrd_odd_device_sig') || PRESETS[0]
    : PRESETS.find((p) => p.id === 'agl_dragonfly_arch') || PRESETS[0];

  loadSlotsIntoSequencer(buildSlotsFromPreset(rawVal, defaultPreset, state.opts), defaultPreset.name);
  rerollGachaDeck(spinGacha);
  renderCatalogGrid();
}

function handleFormulaChange() {
  const prevOpts = { ...state.opts };
  state.opts = {
    sharp: document.getElementById('tog-sharp').checked,
    dip: document.getElementById('tog-dip').checked,
    cedilla: document.getElementById('tog-cedilla').checked,
    u2005: document.getElementById('tog-u2005').checked,
  };
  syncRecipePillVisuals();

  if (state.surgerySlots.length) {
    pushUndoSnapshot();
    state.surgerySlots = applyFormulaSwitchesToSlots(state.surgerySlots, prevOpts, state.opts);
    if (state.activeSlotIdx !== null && state.activeSlotIdx >= state.surgerySlots.length) {
      state.activeSlotIdx = null;
    }
    renderWorkbench();
  }
  rerollGachaDeck(false);
  renderCatalogGrid();
}

function handleToggleFavorite(text) {
  if (!text) return;
  const added = toggleFavorite(text);
  renderFavoritesDrawer();
  renderGachaDeck();
  renderWorkbench();
  renderCatalogGrid();
  showToast(text, added ? '已加入收藏夹' : '已取消收藏');
}

function scrollToSequencer() {
  document.getElementById('sequencer-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function insertModifierSlot(baseChar, glyph, insertAtEnd = false) {
  pushUndoSnapshot();
  const pos =
    state.activeSlotIdx !== null
      ? state.activeSlotIdx + 1
      : insertAtEnd
        ? state.surgerySlots.length
        : Math.ceil(state.surgerySlots.length / 2);
  state.surgerySlots.splice(pos, 0, { baseChar, glyph, locked: false, injected: true });
  renderWorkbench();
}

function handleCompressBmp() {
  if (!state.surgerySlots.length) return;
  const before = measureUnicodeTelemetry(getAssembledPlate());
  const { slots, replaced } = compressSlotsToBMP(state.surgerySlots);

  if (replaced === 0) {
    showToast(getAssembledPlate(), '已是全 1U 最优省位状态', `当前游戏长度 ${before.u16}，无需压缩`);
    return;
  }

  pushUndoSnapshot();
  state.surgerySlots = slots;
  state.surgeryTitle = '已执行 BMP 1U 省位压缩';
  renderWorkbench();

  const afterText = getAssembledPlate();
  const after = measureUnicodeTelemetry(afterText);
  showToast(afterText, `已压缩 ${replaced} 个双码元字母`, `游戏长度由 ${before.u16} 降至 ${after.u16}（省 ${before.u16 - after.u16} 格）`);
}

function bindInputEvents() {
  const input = document.getElementById('source-input');
  const debouncedInput = debounce((val) => handleSourceInput(val, false), 120);

  input.addEventListener('input', (e) => debouncedInput(e.target.value));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      rerollGachaDeck(true);
    }
  });

  document.getElementById('clear-input-btn').addEventListener('click', () => {
    input.value = '';
    handleSourceInput('', false);
    input.focus();
  });

  document.getElementById('reapply-plain-btn').addEventListener('click', () => {
    const plain = state.baseAsciiText.trim() || 'haohaoid';
    input.value = plain;
    handleSourceInput(plain, true);
  });

  document.querySelectorAll('.chip[data-sample]').forEach((chip) => {
    chip.addEventListener('click', () => {
      input.value = chip.dataset.sample;
      handleSourceInput(chip.dataset.sample, true);
    });
  });
}

function bindFormulaControls() {
  document.querySelectorAll('.seg-btn[data-rmode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyRandomMode(btn.dataset.rmode);
      rerollGachaDeck(true);
    });
  });

  ['tog-sharp', 'tog-dip', 'tog-cedilla', 'tog-u2005'].forEach((id) => {
    document.getElementById(id).addEventListener('change', handleFormulaChange);
  });

  document.getElementById('toggle-all-recipe-btn').addEventListener('click', () => {
    const inputs = ['tog-sharp', 'tog-dip', 'tog-cedilla', 'tog-u2005'].map((id) => document.getElementById(id));
    const shouldTurnOn = inputs.every((el) => !el.checked);
    inputs.forEach((el) => {
      el.checked = shouldTurnOn;
    });
    handleFormulaChange();
  });

  document.getElementById('reroll-batch-btn').addEventListener('click', () => rerollGachaDeck(true));
}

function bindPlateActions() {
  document.getElementById('copy-surgery-btn').addEventListener('click', (e) => {
    copyToClipboard(getAssembledPlate(), { title: '已复制精修成品', triggerBtn: e.currentTarget });
  });

  document.getElementById('fav-plate-btn').addEventListener('click', () => {
    handleToggleFavorite(getAssembledPlate());
  });

  document.getElementById('undo-surgery-btn').addEventListener('click', () => {
    if (popUndoSnapshot()) renderWorkbench();
  });

  document.getElementById('limit-preset-select').addEventListener('change', (e) => {
    savePlatformLimit(e.target.value);
    renderWorkbench();
    renderGachaDeck();
    renderCatalogGrid();
    renderFavoritesDrawer();
  });

  document.getElementById('compress-bmp-btn').addEventListener('click', handleCompressBmp);
  document.getElementById('toggle-xray-btn').addEventListener('click', () => {
    state.xrayOpen = !state.xrayOpen;
    renderWorkbench();
  });
}

function bindDrawerActions() {
  document.getElementById('roll-active-slot-btn').addEventListener('click', () => {
    const slot = state.surgerySlots[state.activeSlotIdx];
    if (!slot) return;
    pushUndoSnapshot();
    slot.glyph = rollSingleSlotGlyph(slot.baseChar, slot.glyph, state.randomMode);
    renderWorkbench();
  });

  document.getElementById('revert-active-slot-btn').addEventListener('click', (e) => {
    const slot = state.surgerySlots[state.activeSlotIdx];
    if (!slot) return;
    pushUndoSnapshot();
    const mode = e.currentTarget.dataset.revertMode;
    if (mode === 'strip') slot.glyph = stripCombiningMarks(slot.glyph);
    else if (mode === 'level') slot.glyph = restoreSlotToNormalGlyph(slot, detectDominantSurgeryDict(state.surgerySlots));
    else slot.glyph = isAsciiAlpha(slot.baseChar) ? slot.baseChar : decodeCharToAscii(slot.glyph) || slot.glyph;
    renderWorkbench();
  });

  document.getElementById('delete-slot-btn').addEventListener('click', () => {
    if (state.activeSlotIdx === null) return;
    pushUndoSnapshot();
    state.surgerySlots.splice(state.activeSlotIdx, 1);
    state.activeSlotIdx = null;
    renderWorkbench();
  });

  document.getElementById('close-drawer-btn').addEventListener('click', () => {
    state.activeSlotIdx = null;
    renderWorkbench();
  });
}

function bindSequencerToolbar() {
  document.getElementById('insert-bubble-btn').addEventListener('click', () => insertModifierSlot('˚', BUBBLE_RING));
  document.getElementById('insert-cedilla-btn').addEventListener('click', () => insertModifierSlot(',', CEDILLA));
  document.getElementById('insert-ellipsis-btn').addEventListener('click', () => insertModifierSlot('…', ELLIPSIS, true));
  document.getElementById('insert-u2005-btn').addEventListener('click', () => insertModifierSlot(' ', SPACE_U2005, true));

  document.getElementById('unlock-all-btn').addEventListener('click', () => {
    state.surgerySlots.forEach((s) => {
      s.locked = false;
    });
    renderWorkbench();
  });

  document.getElementById('reroll-unlocked-btn').addEventListener('click', () => {
    const unlocked = state.surgerySlots.filter((s) => !s.locked && isAsciiAlpha(s.baseChar));
    if (!unlocked.length) return showToast(getAssembledPlate(), '所有字母均已锁定');
    pushUndoSnapshot();
    unlocked.forEach((slot) => {
      slot.glyph = rollSingleSlotGlyph(slot.baseChar, slot.glyph, state.randomMode);
    });
    state.surgeryTitle = '未锁字母随机重摇';
    renderWorkbench();
  });

  document.getElementById('purge-modifiers-btn').addEventListener('click', () => {
    if (!state.surgerySlots.length) return;
    pushUndoSnapshot();
    state.surgerySlots = purgeModifiersFromSlots(state.surgerySlots);
    state.activeSlotIdx = null;
    renderWorkbench();
  });

  document.getElementById('reset-raw-word-btn').addEventListener('click', () => {
    const clean = state.baseAsciiText.trim() || 'haohaoid';
    loadSlotsIntoSequencer(
      Array.from(clean).map((ch) => ({ baseChar: ch, glyph: ch, locked: false, injected: false })),
      clean
    );
  });
}

function wireWorkbenchView() {
  bindWorkbenchEvents({
    onToggleLock: (idx) => {
      const slot = state.surgerySlots[idx];
      if (!slot) return;
      slot.locked = !slot.locked;
      renderWorkbench();
    },
    onSelectSlot: (idx) => {
      state.activeSlotIdx = state.activeSlotIdx === idx ? null : idx;
      state.activeDrawerTabIdx = 0;
      renderWorkbench();
    },
    onSelectTab: (tabIdx) => {
      state.activeDrawerTabIdx = tabIdx;
      renderWorkbench();
    },
    onPickReplacement: (itemIdx) => {
      const slot = state.surgerySlots[state.activeSlotIdx];
      if (!slot) return;
      const base = isAsciiAlpha(slot.baseChar) ? slot.baseChar : decodeCharToAscii(slot.glyph) || slot.baseChar;
      const chosen = getCharacterReplacementTabs(base)[state.activeDrawerTabIdx]?.items[itemIdx];
      if (!chosen) return;
      pushUndoSnapshot();
      slot.glyph = chosen.glyph;
      renderWorkbench();
    },
  });
}

function wireDeckAndCatalogViews() {
  bindGachaDeckEvents({
    onCopy: (card, btn) => copyToClipboard(card.text, { title: `已复制 · ${card.tag}`, triggerBtn: btn }),
    onEdit: (card) => {
      loadSlotsIntoSequencer(card.slots, card.tag, false);
      scrollToSequencer();
      showToast(card.text, '已载入单字精修台');
    },
    onToggleFav: handleToggleFavorite,
  });

  bindCatalogEvents({
    onSelectCat: (cat) => {
      state.activeCat = cat;
      renderCatalogTabs();
      renderCatalogGrid();
    },
    onCopy: ({ preset, output }, btn) =>
      copyToClipboard(output, { title: `已复制 · ${preset.name}`, triggerBtn: btn }),
    onEdit: (preset, output) => {
      loadSlotsIntoSequencer(buildSlotsFromPreset(state.baseAsciiText, preset, state.opts), preset.name);
      scrollToSequencer();
      showToast(output, `已载入：${preset.name}`);
    },
    onToggleFav: handleToggleFavorite,
  });

  const debouncedSearch = debounce((q) => {
    state.searchQuery = q;
    renderCatalogGrid();
  }, 100);
  document.getElementById('preset-search').addEventListener('input', (e) => debouncedSearch(e.target.value));
}

function wireFavoritesView() {
  bindFavoritesEvents({
    onCopy: (text, btn) => copyToClipboard(text, { title: '已复制收藏 ID', triggerBtn: btn }),
    onEdit: (text) => {
      document.getElementById('source-input').value = text;
      handleSourceInput(text, false);
      scrollToSequencer();
    },
    onRemove: (text) => {
      removeFavorite(text);
      renderFavoritesDrawer();
      renderGachaDeck();
      renderWorkbench();
      renderCatalogGrid();
    },
  });
}

function boot() {
  document.querySelectorAll('.theme-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.setTheme));
  });

  document.getElementById('limit-preset-select').value = String(state.platformLimitU16);
  applyTheme(state.theme);
  applyRandomMode(state.randomMode);
  syncRecipePillVisuals();
  renderCatalogTabs();
  renderFavoritesDrawer();

  bindInputEvents();
  bindFormulaControls();
  bindPlateActions();
  bindDrawerActions();
  bindSequencerToolbar();
  wireWorkbenchView();
  wireDeckAndCatalogViews();
  wireFavoritesView();

  handleSourceInput('haohaoid', false);
  state.undoStack = [];
  renderWorkbench();
}

boot();
