export const QUICK_PICK_TAGS = Object.freeze(['savory', 'sweet', 'fruity', 'creamy']);

const isRecord = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
const isActive = (product) => Boolean(product) && (product.status || 'active') === 'active';

export function validQuickPickTags(value) {
  return Array.isArray(value)
    && value.length <= QUICK_PICK_TAGS.length
    && value.every((tag) => QUICK_PICK_TAGS.includes(tag))
    && new Set(value).size === value.length;
}

export function getQuickPickCandidates(promotion, step) {
  if (!promotion || (step !== 0 && step !== 1)) return [];
  const groups = step === 0
    ? [{ role: 'food', items: Array.isArray(promotion.foods) ? promotion.foods : [] }]
    : [
      { role: 'includedDrink', items: Array.isArray(promotion.drinks) ? promotion.drinks : [] },
      { role: 'premiumReplacement', items: Array.isArray(promotion.premiumDrinks) ? promotion.premiumDrinks : [] },
    ];
  return groups.flatMap(({ role, items }) => items
    .filter((item) => isActive(item) && validQuickPickTags(item?.discoveryTags) && item.discoveryTags.length)
    .map((item) => ({ item, role })));
}

export function getQuickPickPreferences(candidates) {
  const available = new Set((Array.isArray(candidates) ? candidates : []).flatMap((candidate) => (
    Array.isArray(candidate?.item?.discoveryTags) ? candidate.item.discoveryTags : []
  )));
  return QUICK_PICK_TAGS.filter((tag) => available.has(tag));
}

export function getQuickPickMatches(candidates, preference, limit = 3) {
  if (!QUICK_PICK_TAGS.includes(preference) || !Array.isArray(candidates)) return [];
  const safeLimit = Number.isInteger(limit) ? Math.max(0, Math.min(3, limit)) : 3;
  const seen = new Set();
  return candidates.filter((candidate) => {
    const item = candidate?.item;
    if (!item || typeof item.id !== 'string' || !item.id || !validQuickPickTags(item.discoveryTags) || !item.discoveryTags.includes(preference) || seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  }).slice(0, safeLimit);
}

export function validateQuickPickConfig(config) {
  const errors = [];
  const customerExperience = config?.customerExperience;
  if (customerExperience !== undefined && !isRecord(customerExperience)) {
    errors.push('Customer experience settings must be an object.');
  }
  const quickPick = isRecord(customerExperience) ? customerExperience.quickPick : undefined;
  if (quickPick !== undefined && !isRecord(quickPick)) errors.push('Quick Pick settings must be an object.');
  if (isRecord(quickPick) && quickPick.enabled !== undefined && typeof quickPick.enabled !== 'boolean') {
    errors.push('Quick Pick enabled must be true or false.');
  }

  for (const product of Array.isArray(config?.products) ? config.products : []) {
    if (product?.discoveryTags !== undefined && !validQuickPickTags(product.discoveryTags)) {
      errors.push(`${product?.id || 'A product'}: Quick Pick tags must be unique values from the supported preference list.`);
    }
  }

  if (isRecord(quickPick) && quickPick.enabled === true) {
    for (const [promotionId, promotion] of Object.entries(isRecord(config?.promotions) ? config.promotions : {})) {
      for (const [step, roles] of [
        ['food', ['food']],
        ['drink', ['includedDrink', 'premiumReplacement']],
      ]) {
        const eligibleIds = roles.flatMap((role) => Array.isArray(promotion?.roles?.[role]) ? promotion.roles[role] : []);
        const hasTaggedActiveProduct = eligibleIds.some((id) => {
          const product = (Array.isArray(config.products) ? config.products : []).find((entry) => entry?.id === id);
          return isActive(product) && validQuickPickTags(product.discoveryTags) && product.discoveryTags.length > 0;
        });
        if (!hasTaggedActiveProduct) errors.push(`${promotionId}: Quick Pick needs at least one active tagged ${step} option.`);
      }
    }
  }

  return { ok: errors.length === 0, errors };
}
