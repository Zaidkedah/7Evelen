/* GuideMe v2.2 — local, context-aware customer guidance. No LLM or network calls. */
export const GUIDE_ME_INTENTS = Object.freeze(['compare','browse','visual-shop','pairing','first-visit','current-step']);
export const GUIDE_ME_LOCALES = Object.freeze(['en','ms-MY','zh-CN','zh-TW','ja','ko','bn-BD','id-ID','ne-NP','my-MM','ta-IN','hi-IN','ur-PK','fil-PH','th-TH','vi-VN','si-LK','km-KH','ar','fr']);
const PROMOTION_IDS = new Set(['7savers','7meals']);
const PAGES = new Set(['home','builder','cashier']);
const ROLES = ['foodOptions','includedDrinkOptions','premiumDrinkOptions','optionalSideOptions'];
const safeText = (value, max=100) => typeof value === 'string' ? value.trim().slice(0,max) : '';
const safeList = (value) => Array.isArray(value) ? value.map(v=>safeText(v,90)).filter(Boolean).slice(0,80) : [];
const safeProductId = (value) => typeof value === 'string' && /^[a-z0-9][a-z0-9._-]{0,79}$/i.test(value) ? value : '';
const safeLocalImage = (value) => {
  if (typeof value !== 'string') return '';
  const path = value.trim();
  return path.length <= 240 && !path.startsWith('/') && !path.includes('..') && !/^[a-z]+:/i.test(path) && /^(?:assets|images)\/[a-z0-9_./-]+\.(?:png|jpe?g|webp|gif|svg)$/i.test(path) ? path : '';
};
const PRODUCT_ROLES = ['food','includedDrink','premiumReplacement','optionalSide'];
const normalizeProductOptions = (value) => Array.isArray(value) ? value.slice(0,100).map(item => {
  if (!item || typeof item !== 'object' || Array.isArray(item)) return null;
  const id = safeProductId(item.id);
  const name = safeText(item.name,120);
  if (!id || !name) return null;
  return { id, name, originalName:safeText(item.originalName,120), detail:safeText(item.detail,360), image:safeLocalImage(item.image), imageKind:['photo','illustration','category'].includes(item.imageKind) ? item.imageKind : 'unspecified', icon:safeText(item.icon,8), category:['food','drink','side'].includes(item.category) ? item.category : 'other' };
}).filter(Boolean) : [];

export function normalizeGuideMeContext(raw = {}) {
  const language = GUIDE_ME_LOCALES.includes(raw.language) ? raw.language : 'en';
  const page = PAGES.has(raw.page) ? raw.page : 'home';
  const step = Number.isInteger(raw.step) ? Math.max(0, Math.min(2, raw.step)) : 0;
  const promotionId = PROMOTION_IDS.has(raw.promotionId) ? raw.promotionId : null;
  const promotions = (Array.isArray(raw.promotions) ? raw.promotions : [])
    .filter(p => PROMOTION_IDS.has(p?.id))
    .map(p => ({
      id: p.id,
      name: safeText(p.name,50) || (p.id === '7savers' ? '7Savers' : '7Meals'),
      version: safeText(p.version,20),
      offer: safeText(p.offer,120),
      foodOptions: safeList(p.foodOptions),
      includedDrinkOptions: safeList(p.includedDrinkOptions),
      premiumDrinkOptions: safeList(p.premiumDrinkOptions),
      optionalSideOptions: safeList(p.optionalSideOptions),
      productsByRole: Object.fromEntries(PRODUCT_ROLES.map(role => [role, normalizeProductOptions(p.productsByRole?.[role])])),
    }));
  const selectedRaw = raw.selectedProductIds && typeof raw.selectedProductIds === 'object' ? raw.selectedProductIds : {};
  return {
    page, step, promotionId, language,
    foodSelected: raw.foodSelected === true,
    drinkSelected: raw.drinkSelected === true,
    sideSelected: raw.sideSelected === true,
    selectedProductIds: { food:safeProductId(selectedRaw.food), drink:safeProductId(selectedRaw.drink), side:safeProductId(selectedRaw.side) },
    promotions,
  };
}

export function getGuideMeContextKey(raw = {}) {
  const context = normalizeGuideMeContext(raw);
  if (context.page === 'cashier') return 'cashier';
  if (context.page === 'builder') return ['builderFood','builderDrink','builderExtras'][context.step];
  return 'home';
}

export function getGuideMeAvailableIntents(raw = {}) {
  const context = normalizeGuideMeContext(raw);
  if (context.page === 'cashier') return ['current-step','compare','browse','visual-shop','first-visit'];
  if (context.page === 'builder') return ['current-step','browse','visual-shop','pairing','compare','first-visit'];
  return ['compare','browse','visual-shop','pairing','first-visit','current-step'];
}

export function buildGuideMeComparison(rawPromotions = []) {
  const context = normalizeGuideMeContext({ promotions: rawPromotions });
  return context.promotions.map(p => ({
    id: p.id,
    name: p.name,
    version: p.version,
    offer: p.offer,
    foodCount: p.foodOptions.length,
    includedDrinkCount: p.includedDrinkOptions.length,
    premiumDrinkCount: p.premiumDrinkOptions.length,
    optionalSideCount: p.optionalSideOptions.length,
    foodSamples: p.foodOptions.slice(0,3),
    remainingFoodCount: Math.max(0,p.foodOptions.length-3),
  }));
}

export function resolveGuideMeIntent(intent, rawContext = {}) {
  const context = normalizeGuideMeContext(rawContext);
  if (!GUIDE_ME_INTENTS.includes(intent)) return { ok:false, reason:'unknown-intent', action:'none' };
  if (intent === 'compare') return { ok:true, action:'show-comparison', reason:'current-configured-promotion-roles' };
  if (intent === 'browse') return { ok:true, action:'show-smart-discovery', reason:'current-promotion-role-catalog' };
  if (intent === 'visual-shop') return { ok:true, action:'show-visual-shopping', reason:'local-catalog-visual-identity-and-existing-builder-handoff' };
  if (intent === 'pairing') return context.page === 'cashier' ? { ok:false, reason:'pairing-unavailable-at-cashier', action:'none' } : { ok:true, action:'show-combo-guide', reason:'same-promotion-configured-roles-not-taste-match' };
  if (intent === 'first-visit') return { ok:true, action:'open-existing-tourist-mode', reason:'existing-six-step-guide' };
  if (intent === 'current-step') {
    if (context.page === 'cashier') return { ok:true, action:'focus-cashier-summary', reason:'current-cashier-route' };
    if (context.page === 'builder') return { ok:true, action:'focus-current-builder-step', reason:`builder-step-${context.step}` };
    return { ok:true, action:'show-comparison', reason:'home-has-no-active-combo' };
  }
  return { ok:false, reason:'unhandled-intent', action:'none' };
}

export function validateGuideMeSnapshot(raw) {
  const context = normalizeGuideMeContext(raw);
  const comparison = buildGuideMeComparison(context.promotions);
  const ids = comparison.map(p=>p.id);
  return {
    ok: ids.length === 2 && ids.includes('7savers') && ids.includes('7meals')
      && comparison.every(p => Number.isInteger(p.foodCount) && Number.isInteger(p.includedDrinkCount)),
    localeValid: GUIDE_ME_LOCALES.includes(context.language),
    comparisonCount: comparison.length,
    page: context.page,
  };
}
