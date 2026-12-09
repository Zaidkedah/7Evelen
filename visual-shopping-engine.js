/* Phase 2.2 — visual catalog and safe hand-off into the existing customer builder. */
import { normalizeGuideMeContext } from './guide-me-engine.js';
import { getSmartDiscoveryProducts, smartProductKey } from './smart-discovery-engine.js';

export const VISUAL_SHOP_ROLES = Object.freeze(['all','food','includedDrink','premiumReplacement','optionalSide']);
const PROMOTIONS = new Set(['7savers','7meals']);
const ROLE_CATEGORIES = Object.freeze({ food:'food', includedDrink:'drink', premiumReplacement:'drink', optionalSide:'side' });
const clean = (value,max=120) => typeof value === 'string' ? value.trim().slice(0,max) : '';

export function getVisualImageIdentity(product={}) {
  const kind = ['photo','illustration','category'].includes(product.imageKind) ? product.imageKind : 'unspecified';
  return {
    kind,
    labelKey: kind === 'photo' ? 'visualPhotoLabel' : kind === 'illustration' ? 'visualIllustrationLabel' : kind === 'category' ? 'visualCategoryLabel' : 'visualUnverifiedLabel',
    declaredAsPhoto: kind === 'photo',
    isIllustration: kind === 'illustration',
    hasLocalReference: Boolean(clean(product.image,240)),
  };
}

export function getVisualShoppingProducts(rawContext={}, filters={}) {
  const context = normalizeGuideMeContext(rawContext);
  const promotionId = PROMOTIONS.has(filters.promotionId) ? filters.promotionId : 'all';
  const role = VISUAL_SHOP_ROLES.includes(filters.role) ? filters.role : 'all';
  const query = clean(filters.query,100).toLocaleLowerCase(context.language || 'en');
  return getSmartDiscoveryProducts(context, { promotionId, role, query }).map(product => ({
    ...product,
    productKey: smartProductKey(product),
    visualIdentity: getVisualImageIdentity(product),
    configuredCategory: ROLE_CATEGORIES[product.role] || 'other',
  }));
}

export function getVisualProductDetail(rawContext={}, productKey='') {
  const product = getVisualShoppingProducts(rawContext).find(item => item.productKey === clean(productKey,240));
  if (!product) return { ok:false, reason:'product-not-in-current-catalog', product:null };
  return { ok:true, reason:'matched-configured-promotion-role', product };
}

export function buildVisualSelectionRequest(rawContext={}, productKey='') {
  const match = getVisualProductDetail(rawContext, productKey);
  if (!match.ok) return { ok:false, reason:match.reason, request:null };
  const product = match.product;
  if (!PROMOTIONS.has(product.promotionId) || !VISUAL_SHOP_ROLES.includes(product.role) || product.role === 'all' || !product.id) {
    return { ok:false, reason:'invalid-configured-role', request:null };
  }
  return {
    ok:true,
    reason:'configured-product-selection',
    request:{ promotionId:product.promotionId, role:product.role, productId:product.id },
  };
}

export function getVisualShoppingRoleCounts(rawContext={}, promotionId='all') {
  const products = getSmartDiscoveryProducts(rawContext, { promotionId });
  return Object.fromEntries(VISUAL_SHOP_ROLES.map(role => [
    role,
    role === 'all' ? products.length : products.filter(product => product.role === role).length,
  ]));
}
