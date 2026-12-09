/* Global Tourist Companion v2.0.0 — local, tab-scoped hub state. */
export const GLOBAL_COMPANION_STORAGE_KEY = 'store3331.global-companion.v2';
export const GLOBAL_COMPANION_TYPE = 'store3331-global-companion';
export const GLOBAL_COMPANION_SCHEMA_VERSION = 1;
export const GLOBAL_COMPANION_MAX_AGE_MS = 6 * 60 * 60 * 1000;

export const GLOBAL_COMPANION_LOCALES = Object.freeze([
  'en','ms-MY','zh-CN','zh-TW','ja','ko','bn-BD','id-ID','ne-NP','my-MM',
  'ta-IN','hi-IN','ur-PK','fil-PH','th-TH','vi-VN','si-LK','km-KH','ar','fr'
]);
const LOCALE_SET = new Set(GLOBAL_COMPANION_LOCALES);
const TABS = new Set(['explore','journey','counter']);
const PAGES = new Set(['home','builder','cashier']);

export function createGlobalCompanionState(now = Date.now()) {
  return {
    type: GLOBAL_COMPANION_TYPE,
    schemaVersion: GLOBAL_COMPANION_SCHEMA_VERSION,
    startedAt: now,
    updatedAt: now,
    locale: 'en',
    activeTab: 'explore',
    lastPage: 'home',
  };
}

export function validateGlobalCompanionState(value, now = Date.now()) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return { ok: false, reason: 'not-an-object' };
  if (value.type !== GLOBAL_COMPANION_TYPE || value.schemaVersion !== GLOBAL_COMPANION_SCHEMA_VERSION) return { ok: false, reason: 'unsupported-schema' };
  if (!Number.isFinite(value.startedAt) || !Number.isFinite(value.updatedAt)) return { ok: false, reason: 'invalid-timestamps' };
  if (value.startedAt > now + 60_000 || value.updatedAt > now + 60_000 || value.updatedAt < value.startedAt) return { ok: false, reason: 'invalid-time-order' };
  if (now - value.updatedAt > GLOBAL_COMPANION_MAX_AGE_MS) return { ok: false, reason: 'expired' };
  if (!LOCALE_SET.has(value.locale) || !TABS.has(value.activeTab) || !PAGES.has(value.lastPage)) return { ok: false, reason: 'invalid-preference' };
  return { ok: true };
}

export function restoreGlobalCompanionState(raw, now = Date.now()) {
  if (typeof raw !== 'string' || !raw.trim()) return { state: createGlobalCompanionState(now), restored: false, reason: 'empty' };
  let parsed;
  try { parsed = JSON.parse(raw); }
  catch { return { state: createGlobalCompanionState(now), restored: false, reason: 'invalid-json' }; }
  const result = validateGlobalCompanionState(parsed, now);
  if (!result.ok) return { state: createGlobalCompanionState(now), restored: false, reason: result.reason };
  return { state: { ...createGlobalCompanionState(parsed.startedAt), ...parsed }, restored: true, reason: 'valid' };
}

export function updateGlobalCompanionState(previous, patch = {}, now = Date.now()) {
  const base = previous && validateGlobalCompanionState(previous, now).ok
    ? { ...previous }
    : createGlobalCompanionState(now);
  const next = {
    ...base,
    locale: LOCALE_SET.has(patch.locale) ? patch.locale : base.locale,
    activeTab: TABS.has(patch.activeTab) ? patch.activeTab : base.activeTab,
    lastPage: PAGES.has(patch.lastPage) ? patch.lastPage : base.lastPage,
    updatedAt: now,
  };
  return next;
}

export function isGlobalCompanionLocale(locale) {
  return LOCALE_SET.has(locale);
}
