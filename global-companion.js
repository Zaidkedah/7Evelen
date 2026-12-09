import {
  GLOBAL_COMPANION_STORAGE_KEY,
  createGlobalCompanionState,
  restoreGlobalCompanionState,
  updateGlobalCompanionState,
  isGlobalCompanionLocale,
} from './global-companion-engine.js';
import { getGlobalCompanionCopy } from './global-companion-copy.js?v=v20-language-themes-3';
import { getGuideMeCopy } from './guide-me-copy.js';
import { TOURIST_JOURNEY_STORAGE_KEY, createTouristJourneyMemory, restoreTouristJourneyMemory, getTouristJourneyProgress } from './tourist-journey-engine.js';

const dialog = document.getElementById('globalCompanionDialog');
const trigger = document.getElementById('globalCompanionOpen');
const languageSelect = document.getElementById('languageSelect');
const languagePickerTrigger = document.getElementById('languageEntryOpen');
const LANG_LABELS = ['discover','food','drink','cashier'];
let hubState = createGlobalCompanionState();
let snapshot = { page: document.body.dataset.page || 'home', language: languageSelect?.value || document.documentElement.lang || 'en', step: 0, promotionId: null };
let returnFocus = null;
let restoreFocusOnClose = true;
let lastJourneyRaw = '';

const esc = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
const locale = () => isGlobalCompanionLocale(snapshot.language) ? snapshot.language : 'en';
const copy = () => getGlobalCompanionCopy(locale());
const reducedMotion = () => document.documentElement.dataset.a11yReduceMotion === 'true';

function syncTriggerCopy() {
  if (!trigger) return;
  const c = copy();
  trigger.textContent = c.trigger;
  trigger.setAttribute('aria-label', c.trigger);
  trigger.title = c.title;
}

function persist() {
  try { sessionStorage.setItem(GLOBAL_COMPANION_STORAGE_KEY, JSON.stringify(hubState)); return true; }
  catch { return false; }
}
function readJourney() {
  try {
    const raw = sessionStorage.getItem(TOURIST_JOURNEY_STORAGE_KEY);
    if (raw === lastJourneyRaw && window.__globalCompanionJourneyMemory) return window.__globalCompanionJourneyMemory;
    lastJourneyRaw = raw || '';
    const restored = restoreTouristJourneyMemory(raw);
    window.__globalCompanionJourneyMemory = restored.memory;
    return restored.memory;
  } catch { return createTouristJourneyMemory(); }
}
function journeyMarkup() {
  const c = copy();
  const journey = readJourney();
  const progress = getTouristJourneyProgress(journey, snapshot);
  const labels = [c.discover, c.food, c.drink, c.cashier];
  const stages = progress.stages.map((stage, index) => {
    const current = index === progress.currentIndex && !progress.finished;
    const state = stage.complete ? 'complete' : current ? 'current' : 'upcoming';
    return `<li class="global-companion-stage is-${state}"><span class="global-companion-stage-mark" aria-hidden="true">${stage.complete ? '✓' : index + 1}</span><span>${esc(labels[index])}</span></li>`;
  }).join('');
  const done = progress.completed;
  const resumeText = snapshot.page === 'cashier' ? c.showSummary : c.resume;
  return `<section class="global-companion-progress-card" aria-labelledby="globalJourneyHeading"><div class="global-companion-card-head"><div><span class="global-companion-kicker">${esc(c.journey)}</span><h3 id="globalJourneyHeading">${esc(c.journeyTitle)}</h3></div><strong class="global-companion-progress-count">${done}/${progress.total}</strong></div><p>${esc(c.progress.replace('{done}', String(done)).replace('{total}', String(progress.total)))}</p><div class="global-companion-progress-track" role="progressbar" aria-label="${esc(c.journeyTitle)}" aria-valuemin="0" aria-valuemax="${progress.total}" aria-valuenow="${done}"><span style="width:${progress.percentage}%"></span></div><ol class="global-companion-stages">${stages}</ol><button type="button" class="global-companion-action primary" data-global-action="resume">${esc(resumeText)}</button></section>`;
}
function panelMarkup() {
  const c = copy();
  const gm = getGuideMeCopy(locale());
  const isCounter = snapshot.page === 'cashier';
  return `<div class="global-companion-dialog-head"><div><span class="global-companion-kicker">${esc(c.eyebrow)}</span><h2 id="globalCompanionTitle">${esc(c.title)}</h2><p>${esc(c.intro)}</p></div><button class="global-companion-close" type="button" data-global-action="close" aria-label="${esc(c.close)}">×</button></div>
    <div class="global-companion-tabs" role="tablist" aria-label="${esc(c.title)}">
      <button type="button" role="tab" id="globalTabExplore" aria-controls="globalPanelExplore" data-global-tab="explore">${esc(c.explore)}</button>
      <button type="button" role="tab" id="globalTabJourney" aria-controls="globalPanelJourney" data-global-tab="journey">${esc(c.journey)}</button>
      <button type="button" role="tab" id="globalTabCounter" aria-controls="globalPanelCounter" data-global-tab="counter">${esc(c.counter)}</button>
    </div>
    <section class="global-companion-tabpanel" id="globalPanelExplore" role="tabpanel" aria-labelledby="globalTabExplore" data-global-panel="explore">
      <div class="global-companion-section-heading"><span class="global-companion-kicker">${esc(c.start)}</span><h3>${esc(c.explore)}</h3></div>
      <div class="global-companion-explore-grid">
        <article class="global-companion-explore-card offer-savers"><span class="global-companion-card-symbol" aria-hidden="true">7</span><div><h4>${esc(c.savers)}</h4><p>7-Eleven · Store 3331</p><button type="button" class="global-companion-action primary" data-global-action="promotion" data-promotion-id="7savers">${esc(c.savers)} <span aria-hidden="true">↗</span></button></div></article>
        <article class="global-companion-explore-card offer-meals"><span class="global-companion-card-symbol" aria-hidden="true">7M</span><div><h4>${esc(c.meals)}</h4><p>7-Eleven · Store 3331</p><button type="button" class="global-companion-action primary" data-global-action="promotion" data-promotion-id="7meals">${esc(c.meals)} <span aria-hidden="true">↗</span></button></div></article>
      </div>
      <div class="global-companion-link-grid"><button type="button" class="global-companion-link-card" data-global-action="guide"><span aria-hidden="true">✦</span><strong>${esc(c.firstVisit)}</strong><span aria-hidden="true">↗</span></button><button type="button" class="global-companion-link-card" data-global-action="browse"><span aria-hidden="true">⌕</span><strong>${esc(c.browse)}</strong><span aria-hidden="true">↗</span></button></div>
      <button type="button" class="global-companion-guide-me" data-global-action="guide-me"><span class="global-companion-guide-me-mark" aria-hidden="true">✧</span><span class="global-companion-guide-me-copy"><strong>${esc(gm.entry)}</strong><small>${esc(gm.entryHint)}</small></span><span class="global-companion-guide-me-arrow" aria-hidden="true">↗</span></button>
      <p class="global-companion-help-line">${esc(c.help)}</p>
    </section>
    <section class="global-companion-tabpanel" id="globalPanelJourney" role="tabpanel" aria-labelledby="globalTabJourney" data-global-panel="journey" hidden>${journeyMarkup()}<button type="button" class="global-companion-action secondary" data-global-action="language">${esc(c.language)}</button></section>
    <section class="global-companion-tabpanel" id="globalPanelCounter" role="tabpanel" aria-labelledby="globalTabCounter" data-global-panel="counter" hidden>
      <div class="global-companion-counter-card"><span class="global-companion-counter-mark" aria-hidden="true">✓</span><div><span class="global-companion-kicker">${esc(c.counter)}</span><h3>${esc(c.counterTitle)}</h3><p>${esc(c.counterBody)}</p></div></div>
      <p class="global-companion-counter-status" role="status" aria-live="polite">${esc(isCounter ? c.done : c.notThere)}</p>
      <button type="button" class="global-companion-action primary" data-global-action="cashier">${esc(isCounter ? c.showSummary : c.resume)}</button>
      <button type="button" class="global-companion-action secondary" data-global-action="language">${esc(c.language)}</button>
    </section>
    <footer class="global-companion-dialog-foot"><div><strong>${esc(c.trustTitle)}</strong><p>${esc(c.trustBody)}</p><small>${esc(c.noInventory)}</small></div></footer>`;
}
function setTab(tab, focus = false) {
  if (!['explore','journey','counter'].includes(tab)) tab = 'explore';
  hubState = updateGlobalCompanionState(hubState, { activeTab: tab, locale: locale(), lastPage: snapshot.page });
  persist();
  dialog.querySelectorAll('[data-global-tab]').forEach((button) => {
    const selected = button.dataset.globalTab === tab;
    button.setAttribute('aria-selected', selected ? 'true' : 'false');
    button.tabIndex = selected ? 0 : -1;
  });
  dialog.querySelectorAll('[data-global-panel]').forEach((panel) => { panel.hidden = panel.dataset.globalPanel !== tab; });
  if (focus) dialog.querySelector(`[data-global-tab="${tab}"]`)?.focus();
}
function render() {
  if (!dialog) return;
  const c = copy();
  dialog.lang = locale();
  dialog.dir = ['ur-PK','ar'].includes(locale()) ? 'rtl' : 'ltr';
  dialog.innerHTML = `<div class="global-companion-dialog-inner">${panelMarkup()}</div>`;
  setTab(hubState.activeTab, false);
  syncTriggerCopy();
}
function open() {
  if (!dialog) return;
  returnFocus = document.activeElement;
  hubState = updateGlobalCompanionState(hubState, { locale: locale(), lastPage: snapshot.page });
  render();
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
  trigger?.setAttribute('aria-expanded', 'true');
  dialog.querySelector(`[data-global-tab="${hubState.activeTab}"]`)?.focus();
}
function close({ restoreFocus = true } = {}) {
  restoreFocusOnClose = restoreFocus;
  if (dialog?.open && typeof dialog.close === 'function') dialog.close();
  else {
    dialog?.removeAttribute('open');
    restoreFocusOnClose = true;
  }
  trigger?.setAttribute('aria-expanded', 'false');
}
function focusTarget(target) {
  if (!target) return false;
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'center' });
  target.focus({ preventScroll: true });
  return true;
}
function browseProducts() {
  let target = document.querySelector('#app .product-discovery');
  let heading = document.querySelector('#app #discoveryHeading');
  close();
  if (!target) {
    window.dispatchEvent(new CustomEvent('touristjourney:home'));
    requestAnimationFrame(() => {
      target = document.querySelector('#app .product-discovery');
      heading = document.querySelector('#app #discoveryHeading');
      if (target) target.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
      focusTarget(heading || target);
    });
    return;
  }
  target.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
  focusTarget(heading || target);
}
function showCashierSummary() {
  if (snapshot.page !== 'cashier') {
    resumeJourney();
    return;
  }
  close({ restoreFocus: false });
  const ticket = document.querySelector('#app .handoff-ticket') || document.querySelector('#app #handoffCheckTitle');
  focusTarget(ticket);
}
function resumeJourney() {
  if (snapshot.page === 'cashier') {
    showCashierSummary();
    return;
  }
  if (snapshot.page === 'builder') {
    close({ restoreFocus: false });
    focusTarget(document.querySelector('#app .content-panel .panel-heading h2, #app .content-panel h2, #app #pageTitle'));
    return;
  }
  close({ restoreFocus: false });
  const resumeDraft = document.querySelector('#app [data-action="resume-combo"]');
  if (resumeDraft) {
    resumeDraft.click();
    return;
  }
  const startExploring = document.querySelector('#app .hero-primary[data-action="scroll-combos"]');
  if (startExploring) {
    startExploring.click();
    return;
  }
  focusTarget(document.querySelector('#app #homeTitle, #app'));
}
function runAction(button) {
  const action = button.dataset.globalAction;
  const promotionId = button.dataset.promotionId;
  if (action === 'close') { close(); return; }
  if (action === 'promotion' && ['7savers','7meals'].includes(promotionId)) {
    close();
    window.dispatchEvent(new CustomEvent('touristjourney:open-promotion', { detail: { promotionId } }));
    return;
  }
  if (action === 'guide') {
    close();
    window.dispatchEvent(new CustomEvent('touristmode:open', { detail: { trigger } }));
    return;
  }
  if (action === 'guide-me') {
    close();
    window.dispatchEvent(new CustomEvent('guideme:open', { detail: { trigger } }));
    return;
  }
  if (action === 'browse') { browseProducts(); return; }
  if (action === 'resume') { resumeJourney(); return; }
  if (action === 'cashier') { showCashierSummary(); return; }
  if (action === 'language') {
    close();
    languagePickerTrigger?.click();
  }
}

try {
  const saved = restoreGlobalCompanionState(sessionStorage.getItem(GLOBAL_COMPANION_STORAGE_KEY));
  hubState = saved.state;
} catch { hubState = createGlobalCompanionState(); }

trigger?.addEventListener('click', open);
languageSelect?.addEventListener('change', () => {
  snapshot.language = isGlobalCompanionLocale(languageSelect.value) ? languageSelect.value : 'en';
  hubState = updateGlobalCompanionState(hubState, { locale: locale(), lastPage: snapshot.page });
  persist();
  if (dialog?.open) render();
  else syncTriggerCopy();
});
window.addEventListener('companion:state', (event) => {
  const detail = event.detail || {};
  snapshot = {
    page: ['home','builder','cashier'].includes(detail.page) ? detail.page : 'home',
    language: isGlobalCompanionLocale(detail.language) ? detail.language : locale(),
    step: Number.isInteger(detail.step) ? Math.max(0, Math.min(2, detail.step)) : 0,
    promotionId: ['7savers','7meals'].includes(detail.promotionId) ? detail.promotionId : null,
  };
  hubState = updateGlobalCompanionState(hubState, { locale: locale(), lastPage: snapshot.page });
  persist();
  if (dialog?.open) render();
  else syncTriggerCopy();
});
window.addEventListener('touristjourney:guide-progress', () => { lastJourneyRaw = ''; if (dialog?.open) render(); });
window.addEventListener('touristjourney:reset', () => { lastJourneyRaw = ''; if (dialog?.open) render(); });
window.addEventListener('companion:page', (event) => {
  if (['home','builder','cashier'].includes(event.detail)) snapshot.page = event.detail;
  hubState = updateGlobalCompanionState(hubState, { lastPage: snapshot.page });
  persist();
  if (dialog?.open) render();
});

dialog?.addEventListener('click', (event) => {
  if (event.target === dialog) { close(); return; }
  const tab = event.target.closest('[data-global-tab]');
  if (tab) { setTab(tab.dataset.globalTab, false); return; }
  const button = event.target.closest('[data-global-action]');
  if (button) runAction(button);
});
dialog?.addEventListener('keydown', (event) => {
  const current = event.target.closest?.('[data-global-tab]');
  if (!current) return;
  const tabs = [...dialog.querySelectorAll('[data-global-tab]')];
  const index = tabs.indexOf(current);
  let next = null;
  const rtl = dialog.dir === 'rtl';
  if (event.key === (rtl ? 'ArrowLeft' : 'ArrowRight')) next = tabs[(index + 1) % tabs.length];
  if (event.key === (rtl ? 'ArrowRight' : 'ArrowLeft')) next = tabs[(index - 1 + tabs.length) % tabs.length];
  if (event.key === 'Home') next = tabs[0];
  if (event.key === 'End') next = tabs[tabs.length - 1];
  if (next) { event.preventDefault(); setTab(next.dataset.globalTab, true); }
});
dialog?.addEventListener('close', () => {
  trigger?.setAttribute('aria-expanded', 'false');
  const target = restoreFocusOnClose ? (returnFocus?.isConnected ? returnFocus : trigger) : null;
  restoreFocusOnClose = true;
  target?.focus?.();
  returnFocus = null;
});
window.addEventListener('pagehide', persist);

// Initialise from the real app language and route, without creating a second product or pricing state.
snapshot.language = isGlobalCompanionLocale(languageSelect?.value) ? languageSelect.value : locale();
snapshot.page = ['home','builder','cashier'].includes(document.body.dataset.page) ? document.body.dataset.page : snapshot.page;
hubState = updateGlobalCompanionState(hubState, { locale: locale(), lastPage: snapshot.page });
persist();
render();
