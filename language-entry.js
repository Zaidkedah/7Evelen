/* STORE 3331 — Full-screen Global Language Entry v2.6.0 */
const ENGLISH_NAMES = Object.freeze({
  en: 'English', 'ms-MY': 'Malay', 'zh-CN': 'Simplified Chinese', 'zh-TW': 'Traditional Chinese',
  ja: 'Japanese', ko: 'Korean', 'bn-BD': 'Bengali', 'id-ID': 'Indonesian', 'ne-NP': 'Nepali',
  'my-MM': 'Burmese', 'ta-IN': 'Tamil', 'hi-IN': 'Hindi', 'ur-PK': 'Urdu',
  'fil-PH': 'Filipino · Taglish', 'th-TH': 'Thai', 'vi-VN': 'Vietnamese', 'si-LK': 'Sinhala', 'km-KH': 'Khmer',
  ar: 'Arabic', fr: 'French'
});

function escapeEntryText(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

function foldSearch(value, locale) {
  try { return String(value || '').toLocaleLowerCase(locale).normalize('NFKD').replace(/[\u0300-\u036f]/g, ''); }
  catch { return String(value || '').toLowerCase(); }
}

export function openLanguageEntry({
  languages,
  personalities,
  copy,
  initialLocale = 'en',
  fontProfiles = {},
  applyFont = null,
  dismissible = false,
  dialog = document.querySelector('#languageEntryDialog'),
  storageKey = 'store3331-tourist-language'
} = {}) {
  if (!dialog || !Array.isArray(languages) || !personalities || !copy) return Promise.resolve(initialLocale);

  const title = dialog.querySelector('#languageEntryTitle');
  const welcome = dialog.querySelector('#languageEntryWelcome');
  const intro = dialog.querySelector('#languageEntryIntro');
  const eyebrow = dialog.querySelector('#languageEntryEyebrow');
  const pickerKicker = dialog.querySelector('#languageEntryPickerKicker');
  const showcaseNote = dialog.querySelector('#languageEntryShowcaseNote');
  // The visual title is the single source of truth in production markup.
  // Older design drafts used a second picker title ID; fall back to the main heading.
  const pickerTitle = dialog.querySelector('#languageEntryPickerTitle') || title;
  const search = dialog.querySelector('#languageEntrySearch');
  const grid = dialog.querySelector('#languageEntryGrid');
  const noResults = dialog.querySelector('#languageEntryNoResults');
  const count = dialog.querySelector('#languageEntryCount');
  const helper = dialog.querySelector('#languageEntryChangeNote');
  const selectedText = dialog.querySelector('#languageEntrySelected');
  const continueButton = dialog.querySelector('#languageEntryContinue');
  const continueLabel = dialog.querySelector('#languageEntryContinueLabel');
  const continueArrow = dialog.querySelector('.language-entry-continue-arrow');
  const closeButton = dialog.querySelector('#languageEntryClose');
  const showcase = dialog.querySelector('.language-entry-showcase');
  const picker = dialog.querySelector('.language-entry-picker');
  const art = dialog.querySelector('#languageEntryArtwork');
  const themeCaption = dialog.querySelector('#languageEntryThemeCaption');
  const live = dialog.querySelector('#languageEntryLive');
  const html = document.documentElement;
  const body = document.body;
  const supported = new Set(languages.map((language) => language.id));
  let selectedLocale = supported.has(initialLocale) ? initialLocale : 'en';
  const initialSelection = selectedLocale;
  dialog.dataset.dismissible = String(dismissible);
  if (closeButton) closeButton.hidden = !dismissible;
  let lastUsed = '';
  try {
    const saved = localStorage.getItem(storageKey);
    if (supported.has(saved)) lastUsed = saved;
  } catch { /* Storage is optional; selection still works for this visit. */ }

  const profileFor = (locale) => personalities[locale] || personalities.en || {};
  const copyFor = (locale) => copy[locale] || copy.en;
  const languageFor = (locale) => languages.find((language) => language.id === locale) || languages[0];

  function applyTheme(locale) {
    const profile = profileFor(locale);
    const direction = profile.direction || 'ltr';
    const theme = profile.theme || 'forest-editorial';
    body.dataset.culture = locale;
    body.dataset.direction = direction;
    body.dir = direction;
    if (typeof applyFont === 'function') applyFont(locale, body);
    html.lang = locale;
    html.dir = direction;
    html.dataset.fontProfile = locale;
    dialog.lang = locale;
    dialog.dir = direction;
    dialog.dataset.locale = locale;
    dialog.dataset.theme = theme;
    body.dataset.languageEntryLocale = locale;
    const fontStack = profile.fontStack || '';
    if (fontStack) dialog.style.setProperty('--language-entry-font', fontStack);
    if (art) {
      art.alt = '';
      art.src = `assets/themes/${theme}.svg`;
      art.hidden = false;
      art.onerror = () => { art.hidden = true; };
    }
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const deep = getComputedStyle(body).getPropertyValue('--locale-deep').trim();
    if (themeColor && deep) themeColor.content = deep;
    if (continueArrow) continueArrow.textContent = direction === 'rtl' ? '←' : '→';
  }

  function renderCards(query = '') {
    const needle = foldSearch(query, selectedLocale);
    const visible = languages.filter((language) => {
      const profile = profileFor(language.id);
      const corpus = [language.id, language.label, language.short, profile.label, profile.nativeLabel, ENGLISH_NAMES[language.id]];
      return !needle || corpus.some((value) => foldSearch(value, selectedLocale).includes(needle));
    });
    grid.innerHTML = visible.map((language) => {
      const profile = profileFor(language.id);
      const isSelected = language.id === selectedLocale;
      const isLastUsed = language.id === lastUsed;
      const native = profile.nativeLabel || language.label;
      const secondary = ENGLISH_NAMES[language.id] || language.id;
      return `<button class="language-entry-card${isSelected ? ' is-selected' : ''}" type="button" data-locale="${escapeEntryText(language.id)}" aria-pressed="${isSelected}" aria-label="${escapeEntryText(native)}${isSelected ? `, ${escapeEntryText(copyFor(selectedLocale).selected)}` : ''}">
        <span class="language-entry-card-accent" aria-hidden="true"></span>
        <span class="language-entry-card-copy">
          <strong lang="${escapeEntryText(language.id)}" dir="${profile.direction === 'rtl' ? 'rtl' : 'ltr'}">${escapeEntryText(native)}</strong>
          <small lang="en" dir="ltr">${escapeEntryText(secondary)}</small>
        </span>
        <span class="language-entry-card-meta">
          ${isLastUsed ? `<small class="language-entry-last-used">${escapeEntryText(copyFor(selectedLocale).lastUsed)}</small>` : ''}
          <span class="language-entry-check" aria-hidden="true">${isSelected ? '✓' : ''}</span>
        </span>
      </button>`;
    }).join('');
    noResults.hidden = visible.length > 0;
    grid.hidden = visible.length === 0;
    const localizedCount = new Intl.NumberFormat(selectedLocale).format(languages.length);
    count.textContent = copyFor(selectedLocale).count.replace(/\p{Number}+/u, localizedCount);
    grid.setAttribute('aria-label', count.textContent);
    search.setAttribute('aria-label', copyFor(selectedLocale).searchAria.replace(/\p{Number}+/u, localizedCount));
    grid.querySelectorAll('[data-locale]').forEach((button) => {
      const locale = button.dataset.locale;
      const font = fontProfiles[locale];
      const nativeName = button.querySelector('.language-entry-card-copy strong');
      if (font && nativeName) nativeName.style.fontFamily = font.ui;
      if (font && nativeName) nativeName.style.lineHeight = String(font.headingLineHeight || 1.35);
      button.addEventListener('click', () => selectLocale(locale));
    });
  }

  function selectLocale(locale) {
    if (!supported.has(locale)) return;
    const restoreCardFocus = Boolean(document.activeElement?.matches?.('.language-entry-card[data-locale]'));
    selectedLocale = locale;
    const language = languageFor(locale);
    const profile = profileFor(locale);
    const strings = copyFor(locale);
    applyTheme(locale);
    showcase?.setAttribute('aria-label', strings.welcome);
    picker?.setAttribute('aria-label', strings.title);
    welcome.textContent = strings.welcome;
    title.textContent = strings.title;
    intro.textContent = strings.intro;
    if (eyebrow) eyebrow.textContent = strings.eyebrow;
    if (pickerKicker) pickerKicker.textContent = strings.pickerKicker;
    if (showcaseNote) showcaseNote.textContent = strings.showcaseNote;
    pickerTitle.textContent = strings.title;
    search.placeholder = strings.search;
    search.setAttribute('aria-label', strings.searchAria);
    noResults.textContent = strings.noResults;
    helper.textContent = strings.change;
    selectedText.textContent = `${strings.selected}: ${profile.nativeLabel || language.label}`;
    continueLabel.textContent = strings.continue;
    live.textContent = `${strings.selected}: ${profile.nativeLabel || language.label}`;
    themeCaption.textContent = profile.nativeLabel || language.label;
    continueButton.setAttribute('aria-label', strings.continue);
    closeButton?.setAttribute('aria-label', strings.close);
    renderCards(search.value);
    if (restoreCardFocus) grid.querySelector(`[data-locale="${CSS.escape(locale)}"]`)?.focus({ preventScroll: true });
    try { document.dispatchEvent(new CustomEvent('companion:language-preview', { detail: { locale, theme: profile.theme } })); } catch { /* Optional preview signal. */ }
  }

  return new Promise((resolve) => {
    let settled = false;
    const handleSearch = () => renderCards(search.value);
    const cleanup = () => {
      dialog.removeEventListener('cancel', handleCancel);
      search.removeEventListener('input', handleSearch);
      continueButton.removeEventListener('click', finish);
      closeButton?.removeEventListener('click', cancel);
    };
    const finish = () => {
      if (settled) return;
      settled = true;
      cleanup();
      try { localStorage.setItem(storageKey, selectedLocale); } catch { /* Selection remains active for this visit. */ }
      if (dialog.open && typeof dialog.close === 'function') dialog.close('continue');
      else dialog.removeAttribute('open');
      body.removeAttribute('data-language-entry-locale');

      const profile = profileFor(selectedLocale);
      const nativeLabel = profile.nativeLabel || languageFor(selectedLocale).label;
      const reduceMotion = html.dataset.a11yReduceMotion === 'true'
        || html.dataset.a11ySimple === 'true'
        || window.matchMedia('(prefers-reduced-motion: reduce)').matches
        || window.matchMedia('(forced-colors: active)').matches;

      if (!reduceMotion && window.immersiveMotion?.transition) {
        window.immersiveMotion.transition(selectedLocale, 'STORE 3331', 'locale', `STORE 3331 · ${nativeLabel}`);
        window.setTimeout(() => resolve(selectedLocale), 620);
        return;
      }

      resolve(selectedLocale);
    };
    const cancel = () => {
      if (!dismissible || settled) return;
      settled = true;
      selectLocale(initialSelection);
      cleanup();
      if (dialog.open && typeof dialog.close === 'function') dialog.close('cancel');
      else dialog.removeAttribute('open');
      body.removeAttribute('data-language-entry-locale');
      resolve(initialSelection);
    };
    const handleCancel = (event) => {
      event.preventDefault();
      if (dismissible) cancel();
    };

    dialog.addEventListener('cancel', handleCancel);
    search.addEventListener('input', handleSearch);
    continueButton.addEventListener('click', finish);
    closeButton?.addEventListener('click', cancel);
    selectLocale(selectedLocale);
    if (search) search.value = '';
    renderCards('');

    try {
      if (typeof dialog.showModal === 'function' && !dialog.open) dialog.showModal();
      else dialog.setAttribute('open', '');
    } catch {
      dialog.setAttribute('open', '');
    }
    dialog.querySelector('.language-entry-title')?.focus({ preventScroll: true });
  });
}
