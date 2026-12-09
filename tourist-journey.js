import {
  TOURIST_JOURNEY_STORAGE_KEY,
  createTouristJourneyMemory,
  restoreTouristJourneyMemory,
  updateTouristJourneyMemory,
  updateTouristGuideMemory,
  resetTouristJourneyMemory,
  getTouristJourneyProgress,
} from './tourist-journey-engine.js';
import { getTouristJourneyCopy } from './tourist-journey-copy.js?v=v260-customer-journey-copy-1';

const app = document.getElementById('app');
const LANGUAGES = new Set(['en','ms-MY','zh-CN','zh-TW','ja','ko','bn-BD','id-ID','ne-NP','my-MM','ta-IN','hi-IN','ur-PK','fil-PH','th-TH','vi-VN','si-LK','km-KH','ar','fr']);
let memory = createTouristJourneyMemory();
let snapshot = { page: 'home', promotionId: null, step: 0, language: 'en', foodSelected: false, drinkSelected: false };
let root = null;

function esc(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
}
function getLocale() {
  const locale = snapshot.language || document.documentElement.lang || 'en';
  return LANGUAGES.has(locale) ? locale : 'en';
}
function persist() {
  try { sessionStorage.setItem(TOURIST_JOURNEY_STORAGE_KEY, JSON.stringify(memory)); return true; }
  catch { return false; }
}
function ensurePanel() {
  if (!app) return null;
  if (root?.isConnected) return root;
  root = document.getElementById('touristJourneyPanel');
  if (!root) {
    root = document.createElement('section');
    root.id = 'touristJourneyPanel';
    root.className = 'tourist-journey-panel';
    root.setAttribute('aria-labelledby', 'touristJourneyTitle');
    root.setAttribute('data-journey-panel', '');
    app.insertBefore(root, app.firstChild);
  }
  return root;
}
function stageMarkup(copy, progress) {
  return `<ol class="tourist-journey-stages" aria-label="${esc(copy.resumeTitle)}">${progress.stages.map((stage, index) => {
    const isCurrent = index === progress.currentIndex && !progress.finished;
    const state = stage.complete ? 'complete' : isCurrent ? 'current' : 'upcoming';
    const label = copy.stages[index];
    return `<li class="tourist-journey-stage is-${state}" ${isCurrent ? 'aria-current="step"' : ''}><span class="tourist-journey-stage-index" aria-hidden="true">${stage.complete ? '✓' : index + 1}</span><span class="tourist-journey-stage-label">${esc(label)}</span></li>`;
  }).join('')}</ol>`;
}
function renderPanel() {
  if (!app) return;
  if (snapshot.page === 'home') {
    root?.remove();
    root = null;
    return;
  }
  const panel = ensurePanel();
  if (!panel) return;
  const locale = getLocale();
  const copy = getTouristJourneyCopy(locale);
  const progress = getTouristJourneyProgress(memory, snapshot);
  const savedPromotion = memory.promotionId ? (memory.promotionId === '7savers' ? '7Savers 5.0' : '7Meals 5.0') : '';
  const isCashier = snapshot.page === 'cashier';
  let title;
  let body;
  if (isCashier) { title = copy.cashierTitle; body = copy.cashierBody; }
  else if (snapshot.page === 'builder') {
    if (snapshot.step === 0) { title = copy.foodTitle; body = snapshot.foodSelected ? copy.choiceSaved : copy.foodBody; }
    else if (snapshot.step === 1) { title = copy.drinkTitle; body = snapshot.drinkSelected ? copy.choiceSaved : copy.drinkBody; }
    else { title = copy.extrasTitle; body = copy.extrasBody; }
  } else if (savedPromotion && progress.completed > 0) {
    body = progress.finished ? copy.complete : copy.homeAgain.replace('{name}', savedPromotion);
  }
  const progressText = copy.progress.replace('{done}', String(progress.completed)).replace('{total}', String(progress.total));
  const actionButtons = isCashier
      ? `<div class="tourist-journey-actions"><button type="button" class="tourist-journey-primary" data-journey-action="home">${esc(copy.another)}</button><span class="tourist-journey-note">${esc(copy.guideNote)}</span></div>`
      : `<div class="tourist-journey-actions"><button type="button" class="tourist-journey-primary" data-journey-action="focus-current">${esc(copy.focus)}</button><button type="button" class="tourist-journey-secondary" data-journey-action="open-guide">${esc(copy.guide)}</button><span class="tourist-journey-note">${esc(copy.notOrder)}</span></div>`;
  const completedClass = progress.finished ? ' is-finished' : '';
  panel.lang = locale;
  panel.dir = ['ur-PK','ar'].includes(locale) ? 'rtl' : 'ltr';
  panel.dataset.page = snapshot.page;
  panel.innerHTML = `<div class="tourist-journey-head"><div class="tourist-journey-copy"><span class="tourist-journey-eyebrow">${esc(copy.eyebrow)}</span><h2 id="touristJourneyTitle">${esc(title)}</h2><p>${esc(body)}</p></div><span class="tourist-journey-mark" aria-hidden="true">${isCashier ? '✓' : '✦'}</span></div><div class="tourist-journey-progress${completedClass}"><div class="tourist-journey-progress-top"><strong>${esc(copy.resumeTitle)}</strong><span role="status" aria-live="polite">${esc(progressText)}</span></div><div class="tourist-journey-progress-track" role="progressbar" aria-label="${esc(copy.resumeTitle)}" aria-valuemin="0" aria-valuemax="${progress.total}" aria-valuenow="${progress.completed}"><span style="width:${progress.percentage}%"></span></div>${stageMarkup(copy, progress)}</div>${actionButtons}`;
}
function updateFromSnapshot(detail = {}) {
  snapshot = {
    page: ['home','builder','cashier'].includes(detail.page) ? detail.page : 'home',
    promotionId: ['7savers','7meals'].includes(detail.promotionId) ? detail.promotionId : null,
    step: Number.isInteger(detail.step) ? Math.max(0, Math.min(2, detail.step)) : 0,
    language: LANGUAGES.has(detail.language) ? detail.language : getLocale(),
    foodSelected: detail.foodSelected === true,
    drinkSelected: detail.drinkSelected === true,
  };
  memory = updateTouristJourneyMemory(memory, snapshot);
  persist();
  renderPanel();
}
function updateGuide(detail = {}) {
  memory = updateTouristGuideMemory(memory, detail);
  persist();
  renderPanel();
}
function openGuide() {
  window.dispatchEvent(new CustomEvent('touristmode:open', { detail: { trigger: root?.querySelector('[data-journey-action="open-guide"]') || null } }));
}
function focusCurrentStep() {
  const target = app?.querySelector('.content-panel h2, #pageTitle');
  if (!target) return;
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.scrollIntoView({ behavior: document.documentElement.dataset.a11yReduceMotion === 'true' ? 'auto' : 'smooth', block: 'center' });
  target.focus({ preventScroll: true });
}

try {
  const restored = restoreTouristJourneyMemory(sessionStorage.getItem(TOURIST_JOURNEY_STORAGE_KEY));
  memory = restored.memory;
} catch { memory = createTouristJourneyMemory(); }

window.addEventListener('companion:state', (event) => updateFromSnapshot(event.detail));
window.addEventListener('touristjourney:guide-progress', (event) => updateGuide(event.detail));
window.addEventListener('touristjourney:reset', (event) => {
  const id = event.detail?.promotionId;
  memory = resetTouristJourneyMemory(memory, id, getLocale());
  persist();
  renderPanel();
});
window.addEventListener('pagehide', persist);
window.addEventListener('pageshow', () => renderPanel());

root = ensurePanel();
renderPanel();

app?.addEventListener('click', (event) => {
  const button = event.target.closest('[data-journey-action]');
  if (!button || !app.contains(button)) return;
  const action = button.dataset.journeyAction;
  if (action === 'open-guide') openGuide();
  if (action === 'open-promotion') {
    const promotionId = button.dataset.promotionId;
    if (!['7savers','7meals'].includes(promotionId)) return;
    memory = resetTouristJourneyMemory(memory, promotionId, getLocale());
    persist();
    renderPanel();
    window.dispatchEvent(new CustomEvent('touristjourney:open-promotion', { detail: { promotionId } }));
  }
  if (action === 'focus-current') focusCurrentStep();
  if (action === 'jump-discovery') {
    const target = app.querySelector('.product-discovery');
    const heading = app.querySelector('#discoveryHeading');
    if (target) {
      target.scrollIntoView({ behavior: document.documentElement.dataset.a11yReduceMotion === 'true' ? 'auto' : 'smooth', block: 'start' });
      if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus({ preventScroll: true }); }
    } else focusCurrentStep();
  }
  if (action === 'home') window.dispatchEvent(new CustomEvent('touristjourney:home'));
});

// A keyboard shortcut is intentionally not added: all journey actions remain visible and discoverable.
