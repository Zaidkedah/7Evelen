/* Phase 2.1 Smart Discovery — deterministic, local, role-based product guidance. */
import { normalizeGuideMeContext } from './guide-me-engine.js';

export const SMART_DISCOVERY_ROLES = Object.freeze(['all','food','includedDrink','premiumReplacement','optionalSide']);
const ROLE_META = Object.freeze({
  food: { kind:'food', source:'foodProducts' },
  includedDrink: { kind:'drink', source:'includedDrinkProducts' },
  premiumReplacement: { kind:'drink', source:'premiumDrinkProducts' },
  optionalSide: { kind:'side', source:'optionalSideProducts' },
});
const PROMOTIONS = new Set(['7savers','7meals']);
const clean = (value, max=160) => typeof value === 'string' ? value.trim().slice(0,max) : '';
const safeId = (value) => typeof value === 'string' && /^[a-z0-9][a-z0-9._-]{0,79}$/i.test(value) ? value : '';
const safeImage = (value) => {
  if (typeof value !== 'string') return '';
  const path = value.trim();
  if (!path || path.length > 240 || path.includes('..') || path.startsWith('/') || /^[a-z]+:/i.test(path)) return '';
  return /^(?:assets|images)\/[a-z0-9_./-]+\.(?:png|jpe?g|webp|gif|svg)$/i.test(path) ? path : '';
};
function normalizeProduct(item) {
  if (!item || typeof item !== 'object' || Array.isArray(item)) return null;
  const id = safeId(item.id);
  const name = clean(item.name,120);
  if (!id || !name) return null;
  const imageKind = ['photo','illustration','category'].includes(item.imageKind) ? item.imageKind : 'unspecified';
  const category = ['food','drink','side'].includes(item.category) ? item.category : 'other';
  return {
    id, name, originalName: clean(item.originalName,120), detail: clean(item.detail,360),
    image: safeImage(item.image), imageKind, icon: clean(item.icon,8), category
  };
}
function normalizeProducts(value) {
  return Array.isArray(value) ? value.slice(0,100).map(normalizeProduct).filter(Boolean) : [];
}

export function getSmartDiscoveryProducts(rawContext={}, filters={}) {
  const context = normalizeGuideMeContext(rawContext);
  const promotionFilter = filters.promotionId === '7savers' || filters.promotionId === '7meals' ? filters.promotionId : 'all';
  const roleFilter = SMART_DISCOVERY_ROLES.includes(filters.role) ? filters.role : 'all';
  const query = clean(filters.query,100).toLocaleLowerCase(context.language || 'en');
  const results = [];
  for (const promotion of context.promotions) {
    if (promotionFilter !== 'all' && promotion.id !== promotionFilter) continue;
    for (const [role,meta] of Object.entries(ROLE_META)) {
      if (roleFilter !== 'all' && roleFilter !== role) continue;
      for (const product of promotion.productsByRole?.[role] || []) {
        const searchable = [product.name,product.originalName,product.detail,promotion.name].join(' ').toLocaleLowerCase(context.language || 'en');
        if (query && !searchable.includes(query)) continue;
        results.push({
          ...product, role, kind:meta.kind,
          promotionId:promotion.id, promotionName:promotion.name,
          roleSource:'configured-promotion-role'
        });
      }
    }
  }
  return results;
}

export function smartProductKey(product) {
  if (!product) return '';
  const promotionId = PROMOTIONS.has(product.promotionId) ? product.promotionId : '';
  const role = Object.hasOwn(ROLE_META, product.role) ? product.role : '';
  const id = safeId(product.id);
  return promotionId && role && id ? `${promotionId}::${role}::${id}` : '';
}

export function compareSmartProducts(rawContext={}, selectedKeys=[]) {
  if (!Array.isArray(selectedKeys) || selectedKeys.length !== 2 || selectedKeys[0] === selectedKeys[1]) {
    return { ok:false, reason:'select-exactly-two', products:[] };
  }
  const catalog = getSmartDiscoveryProducts(rawContext);
  const byKey = new Map(catalog.map(product => [smartProductKey(product),product]));
  const products = selectedKeys.map(key => byKey.get(clean(key,240))).filter(Boolean);
  if (products.length !== 2) return { ok:false, reason:'product-not-in-current-source', products:[] };
  if (products[0].promotionId !== products[1].promotionId) return { ok:false, reason:'different-promotions', products:[] };
  if (products[0].kind !== products[1].kind) return { ok:false, reason:'different-product-roles', products:[] };
  return { ok:true, reason:'same-promotion-and-product-kind', products };
}

export function buildSmartComboGuide(rawContext={}) {
  const context = normalizeGuideMeContext(rawContext);
  const promotions = context.promotions.map(promotion => {
    const groups = promotion.productsByRole || {};
    const byId = (role,id) => (groups[role] || []).find(item => item.id === id) || null;
    const selectedFood = byId('food',context.selectedProductIds.food);
    const selectedDrink = byId('includedDrink',context.selectedProductIds.drink)
      || byId('premiumReplacement',context.selectedProductIds.drink);
    const selectedSide = byId('optionalSide',context.selectedProductIds.side);
    return {
      id:promotion.id,name:promotion.name,version:promotion.version,
      selectedFood,selectedDrink,selectedSide,
      foodProducts:groups.food || [],
      includedDrinkProducts:groups.includedDrink || [],
      premiumDrinkProducts:groups.premiumReplacement || [],
      optionalSideProducts:groups.optionalSide || [],
    };
  });
  const active = promotions.find(p => p.id === context.promotionId) || null;
  return {
    page:context.page, step:context.step, activePromotion:active,
    promotions:active ? [active] : promotions,
    pairingBasis:'same-promotion-configured-roles',
    includesTasteMatch:false,
    includesPrice:false,
    includesStock:false
  };
}
