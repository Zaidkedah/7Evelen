/* Tourist Journey 2.0 · deterministic, privacy-safe session progress helpers. */
export const TOURIST_JOURNEY_STORAGE_KEY = 'store3331.tourist-journey.v2';
export const TOURIST_JOURNEY_TYPE = 'store3331-tourist-journey';
export const TOURIST_JOURNEY_SCHEMA_VERSION = 1;
export const TOURIST_JOURNEY_MAX_AGE_MS = 6 * 60 * 60 * 1000;

const PAGES = new Set(['home', 'builder', 'cashier']);
const PROMOTIONS = new Set(['7savers', '7meals']);
const LOCALES = new Set(['en','ms-MY','zh-CN','zh-TW','ja','ko','bn-BD','id-ID','ne-NP','my-MM','ta-IN','hi-IN','ur-PK','fil-PH','th-TH','vi-VN','si-LK','km-KH','ar','fr']);
const freshMilestones = () => ({ discovered: false, foodSelected: false, drinkSelected: false, cashierShown: false });

export function createTouristJourneyMemory(now = Date.now()) {
  return {
    type: TOURIST_JOURNEY_TYPE,
    schemaVersion: TOURIST_JOURNEY_SCHEMA_VERSION,
    startedAt: now,
    updatedAt: now,
    language: 'en',
    page: 'home',
    promotionId: null,
    step: 0,
    milestones: freshMilestones(),
    guide: { opened: false, completed: false, currentStep: 0 },
  };
}

function safeNumber(value, fallback) {
  return Number.isFinite(value) && value >= 0 ? value : fallback;
}

export function validateTouristJourneyMemory(value, now = Date.now()) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return { ok: false, reason: 'not-an-object' };
  if (value.type !== TOURIST_JOURNEY_TYPE || value.schemaVersion !== TOURIST_JOURNEY_SCHEMA_VERSION) return { ok: false, reason: 'unsupported-schema' };
  if (!Number.isFinite(value.startedAt) || !Number.isFinite(value.updatedAt)) return { ok: false, reason: 'invalid-timestamps' };
  if (value.startedAt > now + 60_000 || value.updatedAt > now + 60_000 || value.updatedAt < value.startedAt) return { ok: false, reason: 'invalid-time-order' };
  if (now - value.updatedAt > TOURIST_JOURNEY_MAX_AGE_MS) return { ok: false, reason: 'expired' };
  if (!PAGES.has(value.page) || !(value.promotionId === null || PROMOTIONS.has(value.promotionId))) return { ok: false, reason: 'invalid-route' };
  if (!Number.isInteger(value.step) || value.step < 0 || value.step > 2) return { ok: false, reason: 'invalid-step' };
  if (!value.milestones || typeof value.milestones !== 'object') return { ok: false, reason: 'missing-milestones' };
  if (!value.guide || typeof value.guide !== 'object') return { ok: false, reason: 'missing-guide-state' };
  return { ok: true };
}

export function restoreTouristJourneyMemory(raw, now = Date.now()) {
  if (typeof raw !== 'string' || !raw.trim()) return { memory: createTouristJourneyMemory(now), restored: false, reason: 'empty' };
  let parsed;
  try { parsed = JSON.parse(raw); } catch { return { memory: createTouristJourneyMemory(now), restored: false, reason: 'invalid-json' }; }
  const validation = validateTouristJourneyMemory(parsed, now);
  if (!validation.ok) return { memory: createTouristJourneyMemory(now), restored: false, reason: validation.reason };
  return {
    memory: {
      ...createTouristJourneyMemory(parsed.startedAt),
      ...parsed,
      language: LOCALES.has(parsed.language) ? parsed.language : 'en',
      milestones: Object.fromEntries(Object.keys(freshMilestones()).map((key) => [key, parsed.milestones[key] === true])),
      guide: {
        opened: parsed.guide.opened === true,
        completed: parsed.guide.completed === true,
        currentStep: Number.isInteger(parsed.guide.currentStep) ? Math.max(0, Math.min(5, parsed.guide.currentStep)) : 0,
      },
    },
    restored: true,
    reason: 'valid',
  };
}

export function updateTouristJourneyMemory(previous, snapshot, now = Date.now()) {
  const base = previous && validateTouristJourneyMemory(previous, now).ok
    ? structuredClone(previous)
    : createTouristJourneyMemory(now);
  const page = PAGES.has(snapshot?.page) ? snapshot.page : 'home';
  const promotionId = PROMOTIONS.has(snapshot?.promotionId) ? snapshot.promotionId : null;
  const newPromotion = promotionId && promotionId !== base.promotionId;
  if (newPromotion) base.milestones = freshMilestones();
  if (snapshot?.restart === true && promotionId) base.milestones = freshMilestones();
  base.page = page;
  base.language = LOCALES.has(snapshot?.language) ? snapshot.language : base.language;
  base.step = Number.isInteger(snapshot?.step) ? Math.max(0, Math.min(2, snapshot.step)) : 0;
  if (promotionId) {
    base.promotionId = promotionId;
    base.milestones.discovered = true;
    base.milestones.foodSelected ||= snapshot?.foodSelected === true;
    base.milestones.drinkSelected ||= snapshot?.drinkSelected === true;
    base.milestones.cashierShown ||= page === 'cashier';
  }
  base.updatedAt = now;
  return base;
}

export function updateTouristGuideMemory(previous, detail, now = Date.now()) {
  const base = previous && validateTouristJourneyMemory(previous, now).ok ? structuredClone(previous) : createTouristJourneyMemory(now);
  base.guide.opened = true;
  if (Number.isInteger(detail?.step)) base.guide.currentStep = Math.max(0, Math.min(5, detail.step));
  if (detail?.completed === true) base.guide.completed = true;
  base.updatedAt = now;
  return base;
}

export function resetTouristJourneyMemory(previous, promotionId, language = 'en', now = Date.now()) {
  const base = createTouristJourneyMemory(now);
  base.language = LOCALES.has(language) ? language : 'en';
  base.promotionId = PROMOTIONS.has(promotionId) ? promotionId : null;
  base.page = base.promotionId ? 'builder' : 'home';
  base.milestones.discovered = Boolean(base.promotionId);
  base.guide = previous?.guide ? structuredClone(previous.guide) : base.guide;
  return base;
}

export function getTouristJourneyProgress(memory, snapshot = {}) {
  const milestones = memory?.milestones || freshMilestones();
  const stages = [
    { id: 'discover', complete: milestones.discovered === true },
    { id: 'food', complete: milestones.foodSelected === true },
    { id: 'drink', complete: milestones.drinkSelected === true },
    { id: 'cashier', complete: milestones.cashierShown === true },
  ];
  let currentIndex = stages.findIndex((stage) => !stage.complete);
  if (currentIndex < 0) currentIndex = stages.length - 1;
  if (snapshot.page === 'home' && !milestones.discovered) currentIndex = 0;
  if (snapshot.page === 'builder') {
    if (snapshot.step === 0) currentIndex = 1;
    else if (snapshot.step === 1) currentIndex = 2;
    else if (snapshot.step === 2) currentIndex = 3;
  }
  if (snapshot.page === 'cashier') currentIndex = 3;
  const completed = stages.filter((stage) => stage.complete).length;
  return { stages, completed, total: stages.length, percentage: Math.round(completed / stages.length * 100), currentIndex, finished: completed === stages.length };
}
