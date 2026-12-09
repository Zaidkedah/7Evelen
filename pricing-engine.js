/* Store 3331 Tourist Companion — exact-money pricing engine.
 * All currency values are integer sen. Never add prices represented as floating-point RM.
 */
import { validateQuickPickConfig } from './quick-pick-engine.js';
import { isValidInternalBarcode, normaliseBarcodeForComparison } from './internal-barcode.js';

export const MAX_AMOUNT_SEN = 100000000;

export function parseMoneyToSen(input) {
  const raw = String(input ?? '').trim().replace(/^RM\s*/i, '');
  if (!/^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/.test(raw)) {
    return { ok: false, error: 'Enter an amount like 7.90. Use up to two decimal places.' };
  }
  const [whole, fraction = ''] = raw.split('.');
  const amount = Number(whole) * 100 + Number((fraction + '00').slice(0, 2));
  if (!Number.isSafeInteger(amount) || amount < 0 || amount > MAX_AMOUNT_SEN) {
    return { ok: false, error: 'This amount is outside the supported range.' };
  }
  return { ok: true, value: amount };
}

export function formatRM(amountSen) {
  if (!Number.isSafeInteger(amountSen) || amountSen < 0) return '—';
  const whole = Math.floor(amountSen / 100);
  const cents = String(amountSen % 100).padStart(2, '0');
  return `RM${whole}.${cents}`;
}

const isAmount = (value) => Number.isSafeInteger(value) && value >= 0 && value <= MAX_AMOUNT_SEN;
const isOptionalAmount = (value) => value === null || value === undefined || isAmount(value);
const has = (array, id) => Array.isArray(array) && array.includes(id);
const roleNames = ['food', 'includedDrink', 'premiumReplacement', 'optionalSide'];
const roleLabelForError = (role) => ({food:'food',includedDrink:'included drink',premiumReplacement:'premium replacement',optionalSide:'optional side'}[role] || role);

export function getComboRemainderDrinkPrice(pricing, foodId, role, drinkId) {
  const food = pricing?.itemPrices?.food?.[foodId]?.promoPriceSen;
  const entry = pricing?.itemPrices?.[role]?.[drinkId];
  if (!isAmount(pricing?.comboPriceSen) || !isAmount(food) || food > pricing.comboPriceSen || !entry) return null;
  if (role === 'includedDrink') return pricing.comboPriceSen - food;
  const upgrade = pricing.premiumPricingMode === 'common' ? pricing.premiumReplacementChargeSen : entry.promoPriceSen;
  if (role === 'premiumReplacement' && isAmount(upgrade)) return pricing.comboPriceSen - food + upgrade;
  return null;
}

export function getComboSidePrice(pricing, sideId) {
  const entry = pricing?.itemPrices?.optionalSide?.[sideId];
  if (!entry) return null;
  const amount = pricing.sidePricingMode === 'common' ? pricing.optionalSideChargeSen : entry.promoPriceSen;
  return isAmount(amount) ? amount : null;
}

export function validateStoreConfig(config) {
  const errors = [];
  const warnings = [];
  if (!config || typeof config !== 'object') return { ok: false, errors: ['The configuration is not a valid object.'], warnings };
  errors.push(...validateQuickPickConfig(config).errors);
  if (config.schemaVersion !== 1) errors.push('Unsupported configuration version. Export a V1 configuration first.');
  if (!Array.isArray(config.products)) errors.push('The product catalogue is missing.');
  if (!config.promotions || typeof config.promotions !== 'object') errors.push('Promotion settings are missing.');

  const ids = new Set();
  const barcodes = new Map();
  for (const product of (Array.isArray(config.products) ? config.products : [])) {
    if (!product || typeof product.id !== 'string' || !product.id.trim()) { errors.push('Every product needs a stable ID.'); continue; }
    if (ids.has(product.id)) errors.push(`Duplicate product ID: ${product.id}. Product IDs must be unique.`);
    ids.add(product.id);
    if (product.internalBarcode !== undefined) {
      if (!isValidInternalBarcode(product.internalBarcode)) {
        errors.push(`${product.id}: use a valid Code 128 barcode value (letters, numbers, dot, underscore, slash or hyphen).`);
      } else {
        const barcodeKey = normaliseBarcodeForComparison(product.internalBarcode);
        if (barcodes.has(barcodeKey)) errors.push(`${product.id}: barcode duplicates ${barcodes.get(barcodeKey)}. Barcode values must be unique.`);
        else barcodes.set(barcodeKey, product.id);
      }
    }
    if (!String(product.name || '').trim()) errors.push(`${product.id}: add an original product name.`);
    if (!['active', 'hidden', 'archived'].includes(product.status || 'active')) errors.push(`${product.id}: choose active, hidden or archived status.`);
    if (product.imageRef && !config.media?.[product.imageRef]) errors.push(`${product.id}: the linked image is missing from the media library.`);
  }
  for (const product of (Array.isArray(config.products) ? config.products : [])) {
    if (!product?.variantGroupId) continue;
    const parent = config.products.find((item) => item.id === product.variantGroupId);
    if (!parent || parent.id === product.id || parent.variantGroupId) errors.push(`${product.id}: choose an existing, top-level product as its variant group.`);
    else if (parent.category !== product.category) errors.push(`${product.id}: the variant group must have the same category.`);
    else if (parent.status === 'archived') errors.push(`${product.id}: restore its archived variant group or choose another group.`);
  }

  if (config.media && typeof config.media !== 'object') errors.push('The media library must be an object.');
  for (const [mediaId, media] of Object.entries(config.media || {})) {
    if (!media || typeof media.dataUrl !== 'string' || !/^data:image\/(png|jpeg|webp);base64,/.test(media.dataUrl)) errors.push(`Media ${mediaId}: image data must be an embedded PNG, JPG or WebP file.`);
    if (media?.id && media.id !== mediaId) errors.push(`Media ${mediaId}: the media ID does not match its library key.`);
  }

  for (const item of (Array.isArray(config.products) ? config.products : [])) {
    for (const [locale, entry] of Object.entries(item.translations || {})) {
      if (!entry || typeof entry !== 'object') { errors.push(`${item.id}: ${locale} translation must be a record.`); continue; }
      if (!['draft', 'approved'].includes(entry.status || 'draft')) errors.push(`${item.id}: ${locale} translation has an invalid review status.`);
      if (entry.status === 'approved' && !String(entry.name || '').trim()) errors.push(`${item.id}: ${locale} translation cannot be approved without a translated display name.`);
    }
  }
  const requiredLocales = ['en', 'ms-MY', 'zh-CN', 'zh-TW', 'ja', 'ko', 'bn-BD', 'id-ID', 'ne-NP', 'my-MM', 'ta-IN', 'hi-IN', 'ur-PK', 'fil-PH', 'th-TH', 'vi-VN', 'si-LK', 'km-KH', 'ar', 'fr'];
  for (const locale of requiredLocales) {
    const status = config.translationReview?.[locale];
    if (!['draft', 'reviewed'].includes(status)) errors.push(`${locale}: add a draft or reviewed status for this required language.`);
  }
  for (const [locale, status] of Object.entries(config.translationReview || {})) {
    if (!['draft', 'reviewed'].includes(status)) errors.push(`${locale}: translation review status must be draft or reviewed.`);
  }

  for (const [promotionId, promotion] of Object.entries(config.promotions || {})) {
    if (!promotion || promotion.id !== promotionId) errors.push(`${promotionId}: the promotion ID does not match its catalogue key.`);
    for (const role of roleNames) {
      const values = promotion.roles?.[role] ?? [];
      if (!Array.isArray(values)) { errors.push(`${promotionId}: ${role} must be a list of product IDs.`); continue; }
      const seen = new Set();
      for (const id of values) {
        if (seen.has(id)) errors.push(`${promotionId}: ${id} appears more than once in ${role}.`);
        seen.add(id);
        if (!ids.has(id)) errors.push(`${promotionId}: ${id} is assigned to ${role} but is not in the product catalogue.`);
        const product = config.products?.find((item) => item.id === id);
        if (product?.status === 'archived') errors.push(`${promotionId}: ${product.name} is archived but still assigned to ${role}. Remove it from the promotion or restore it.`);
        if (product?.status === 'hidden') warnings.push(`${promotionId}: ${product.name} is hidden and will not appear in the customer guide for ${role}.`);
        if (product?.variantGroupId && values.includes(product.variantGroupId)) errors.push(`${promotionId}: remove the group ${product.variantGroupId} from ${role}; assign its individual variants instead.`);
      }
    }
    const roleUse = new Map();
    for (const role of roleNames) for (const id of promotion.roles?.[role] || []) {
      if (roleUse.has(id)) errors.push(`${promotionId}: ${id} is assigned to more than one role (${roleLabelForError(roleUse.get(id))} and ${roleLabelForError(role)}).`);
      roleUse.set(id, role);
    }
    const activeIds = (role) => (promotion.roles?.[role] || []).filter((id) => config.products?.some((product) => product.id === id && product.status === 'active'));
    if (!activeIds('food').length) errors.push(`${promotionId}: make at least one eligible food active for customer display.`);
    if (!activeIds('includedDrink').length && !activeIds('premiumReplacement').length) errors.push(`${promotionId}: make at least one eligible drink active for customer display.`);
    const pricing = promotion.pricing || {};
    if (!['fixed_combo', 'item_based', 'combo_remainder'].includes(pricing.model)) errors.push(`${promotionId}: choose a supported pricing model.`);
    if (pricing.model === 'fixed_combo') {
      if (!isAmount(pricing.comboPriceSen)) errors.push(`${promotionId}: enter a valid fixed combo price in sen.`);
      if (promotion.roles?.premiumReplacement?.length && !isAmount(pricing.premiumReplacementChargeSen)) errors.push(`${promotionId}: enter the premium replacement charge.`);
      if (promotion.roles?.optionalSide?.length && !isAmount(pricing.optionalSideChargeSen)) errors.push(`${promotionId}: enter the optional side charge.`);
      if (!isOptionalAmount(pricing.regularComboPriceSen)) errors.push(`${promotionId}: regular combo comparison must be a valid amount or left blank.`);
      if (!isOptionalAmount(pricing.regularPremiumReplacementChargeSen)) errors.push(`${promotionId}: regular premium replacement comparison must be a valid amount or left blank.`);
      if (!isOptionalAmount(pricing.regularOptionalSideChargeSen)) errors.push(`${promotionId}: regular optional side comparison must be a valid amount or left blank.`);
      if (isAmount(pricing.regularComboPriceSen) && isAmount(pricing.comboPriceSen) && pricing.regularComboPriceSen < pricing.comboPriceSen) errors.push(`${promotionId}: regular combo price cannot be lower than its promotional fixed combo price. Remove the comparison if the regular price is unknown.`);
      if (isAmount(pricing.regularPremiumReplacementChargeSen) && isAmount(pricing.premiumReplacementChargeSen) && pricing.regularPremiumReplacementChargeSen < pricing.premiumReplacementChargeSen) errors.push(`${promotionId}: regular premium replacement charge cannot be lower than its promotional replacement charge.`);
      if (isAmount(pricing.regularOptionalSideChargeSen) && isAmount(pricing.optionalSideChargeSen) && pricing.regularOptionalSideChargeSen < pricing.optionalSideChargeSen) errors.push(`${promotionId}: regular optional side charge cannot be lower than its promotional side charge.`);
      if (pricing.itemPrices) warnings.push(`${promotionId}: item prices are stored but not used by fixed-combo calculations. They are illustrative only until the model changes.`);
    }
    if (pricing.model === 'item_based') {
      const expectedRoles = {
        food: promotion.roles?.food || [],
        includedDrink: promotion.roles?.includedDrink || [],
        premiumReplacement: promotion.roles?.premiumReplacement || [],
        optionalSide: promotion.roles?.optionalSide || [],
      };
      for (const [role, productIds] of Object.entries(expectedRoles)) {
        for (const id of productIds) {
          const entry = pricing.itemPrices?.[role]?.[id];
          if (!entry || !isAmount(entry.promoPriceSen)) errors.push(`${promotionId}: add a valid promotional price for ${id} in ${role}.`);
          else if (!isOptionalAmount(entry.regularPriceSen)) errors.push(`${promotionId}: regular price for ${id} must be a valid amount or left blank.`);
          else if (entry.regularPriceSen !== null && entry.regularPriceSen !== undefined && entry.regularPriceSen < entry.promoPriceSen) errors.push(`${promotionId}: regular price for ${id} is lower than its promotional price. Remove the regular price if it is unknown or correct the comparison.`);
        }
      }
      for (const [role, entries] of Object.entries(pricing.itemPrices || {})) {
        if (!roleNames.includes(role)) { errors.push(`${promotionId}: unsupported item pricing role ${role}.`); continue; }
        for (const id of Object.keys(entries || {})) if (!(expectedRoles[role] || []).includes(id)) errors.push(`${promotionId}: item price for ${id} is not assigned to ${role}; remove the stale price or assign the product first.`);
      }
      if (pricing.comboPriceSen !== undefined && pricing.comboPriceSen !== null) warnings.push(`${promotionId}: fixed combo price is retained but ignored in item-based calculations. It is never added to component prices.`);
      if (pricing.premiumReplacementChargeSen !== undefined || pricing.optionalSideChargeSen !== undefined) warnings.push(`${promotionId}: fixed-model add-on charges are retained but ignored in item-based calculations.`);
    }
    if (pricing.model === 'combo_remainder') {
      if (!isAmount(pricing.comboPriceSen)) errors.push(`${promotionId}: enter a valid combo price in sen.`);
      if (!isOptionalAmount(pricing.premiumReplacementChargeSen)) errors.push(`${promotionId}: the common premium upgrade charge must be a valid amount or left blank.`);
      if (pricing.premiumPricingMode != null && !['common', 'individual'].includes(pricing.premiumPricingMode)) errors.push(`${promotionId}: choose a supported premium pricing mode.`);
      if (pricing.premiumPricingMode === 'common' && promotion.roles?.premiumReplacement?.length && !isAmount(pricing.premiumReplacementChargeSen)) errors.push(`${promotionId}: enter the common premium upgrade charge.`);
      if (!isOptionalAmount(pricing.optionalSideChargeSen)) errors.push(`${promotionId}: the common side add-on charge must be a valid amount or left blank.`);
      if (pricing.sidePricingMode != null && !['common', 'individual'].includes(pricing.sidePricingMode)) errors.push(`${promotionId}: choose a supported side pricing mode.`);
      if (pricing.sidePricingMode === 'common' && promotion.roles?.optionalSide?.length && !isAmount(pricing.optionalSideChargeSen)) errors.push(`${promotionId}: enter the common side add-on charge.`);
      const expectedRoles = Object.fromEntries(roleNames.map((role) => [role, promotion.roles?.[role] || []]));
      let minimumFood = null;
      for (const [role, productIds] of Object.entries(expectedRoles)) for (const id of productIds) {
        const entry = pricing.itemPrices?.[role]?.[id];
        const requiresPromo = role === 'food' || (role === 'premiumReplacement' && pricing.premiumPricingMode !== 'common') || (role === 'optionalSide' && pricing.sidePricingMode !== 'common');
        if (!entry || (requiresPromo && !isAmount(entry.promoPriceSen))) {
          errors.push(`${promotionId}: add a valid ${role === 'premiumReplacement' ? 'premium upgrade charge' : 'price'} for ${id} in ${role}.`);
          continue;
        }
        if (role === 'optionalSide' && !isOptionalAmount(entry.promoPriceSen)) errors.push(`${promotionId}: individual side price for ${id} must be a valid amount or left blank.`);
        if (role === 'premiumReplacement' && !isOptionalAmount(entry.promoPriceSen)) errors.push(`${promotionId}: individual premium upgrade charge for ${id} must be a valid amount or left blank.`);
        if (!isOptionalAmount(entry.regularPriceSen)) errors.push(`${promotionId}: regular price for ${id} must be a valid amount or left blank.`);
        if (role === 'food' && isAmount(entry.promoPriceSen)) {
          minimumFood = minimumFood === null ? entry.promoPriceSen : Math.min(minimumFood, entry.promoPriceSen);
          if (isAmount(pricing.comboPriceSen) && entry.promoPriceSen > pricing.comboPriceSen) errors.push(`${promotionId}: food ${id} costs more than the combo price; a drink price cannot be negative.`);
          if (isAmount(entry.regularPriceSen) && entry.regularPriceSen !== entry.promoPriceSen) errors.push(`${promotionId}: food ${id} must keep its full regular price.`);
        }
        const sidePrice = role === 'optionalSide' ? getComboSidePrice(pricing, id) : null;
        if (role === 'optionalSide' && isAmount(entry.regularPriceSen) && isAmount(sidePrice) && entry.regularPriceSen < sidePrice) errors.push(`${promotionId}: regular price for ${id} is lower than its promotional price.`);
      }
      for (const [role, entries] of Object.entries(pricing.itemPrices || {})) {
        if (!roleNames.includes(role)) { errors.push(`${promotionId}: unsupported item pricing role ${role}.`); continue; }
        for (const id of Object.keys(entries || {})) if (!expectedRoles[role].includes(id)) errors.push(`${promotionId}: item price for ${id} is not assigned to ${role}; remove the stale price or assign the product first.`);
      }
      if (minimumFood !== null && isAmount(pricing.comboPriceSen) && minimumFood <= pricing.comboPriceSen) {
        for (const role of ['includedDrink', 'premiumReplacement']) for (const id of expectedRoles[role]) {
          const entry = pricing.itemPrices?.[role]?.[id];
          const upgrade = role === 'premiumReplacement' ? (pricing.premiumPricingMode === 'common' ? pricing.premiumReplacementChargeSen : entry?.promoPriceSen) : 0;
          if (isAmount(entry?.regularPriceSen) && isAmount(upgrade) && entry.regularPriceSen < pricing.comboPriceSen - minimumFood + upgrade) {
            errors.push(`${promotionId}: regular price for ${id} is lower than its calculated combo price for at least one food. Correct the prices or leave the comparison blank.`);
          }
        }
      }
    }
    if (!['unverified', 'draft', 'approved'].includes(pricing.approvalStatus || 'unverified')) errors.push(`${promotionId}: invalid approval status.`);
  }
  return { ok: errors.length === 0, errors, warnings };
}

function failure(message, code = 'INVALID_SELECTION') {
  return { ok: false, code, error: message, totalSen: null, regularTotalSen: null, savingsSen: null, lines: [] };
}

export function calculatePromotionPrice(config, promotionId, selection = {}, options = {}) {
  const promotion = config?.promotions?.[promotionId];
  if (!promotion) return failure('This promotion is not available in the current guide.', 'PROMOTION_NOT_FOUND');
  const productById = new Map((config.products || []).map((product) => [product.id, product]));
  const activeProduct = (id) => {
    const product = productById.get(id);
    return product && product.status !== 'archived' && product.status !== 'hidden' ? product : null;
  };
  if (!selection.foodId) return failure('Choose one eligible food before viewing a total.', 'FOOD_REQUIRED');
  const food = activeProduct(selection.foodId);
  if (!food || !has(promotion.roles?.food, selection.foodId)) return failure('That food is not eligible for this promotion. Choose an item shown in this promotion.', 'FOOD_INELIGIBLE');
  const drinkRole = selection.drinkRole === 'premiumReplacement' ? 'premiumReplacement' : 'includedDrink';
  if (!selection.drinkId) return failure('Choose one eligible drink before viewing a total.', 'DRINK_REQUIRED');
  const drink = activeProduct(selection.drinkId);
  if (!drink || !has(promotion.roles?.[drinkRole], selection.drinkId)) return failure('That drink is not eligible in the selected role. Choose an included drink or an approved replacement.', 'DRINK_INELIGIBLE');
  let side = null;
  if (selection.sideId) {
    side = activeProduct(selection.sideId);
    if (!side || !has(promotion.roles?.optionalSide, selection.sideId)) return failure('That side is not eligible for this promotion. Remove it or choose an eligible side.', 'SIDE_INELIGIBLE');
  }

  const pricing = promotion.pricing || {};
  const lines = [];
  if (pricing.model === 'fixed_combo') {
    if (!isAmount(pricing.comboPriceSen)) return failure('The fixed combo price is missing or invalid. Ask store staff to check the promotion.', 'PRICE_MISSING');
    if (drinkRole === 'premiumReplacement' && !isAmount(pricing.premiumReplacementChargeSen)) return failure('The replacement drink charge is not configured. Ask store staff to check this promotion.', 'PRICE_MISSING');
    if (side && !isAmount(pricing.optionalSideChargeSen)) return failure('The optional side charge is not configured. Ask store staff to check this promotion.', 'PRICE_MISSING');
    lines.push({ type:'combo', label:`${promotion.name} fixed combo`, amountSen:pricing.comboPriceSen, note:'Food + included drink are covered by one configured combo price.' });
    lines.push({ type:'included', role:'food', productId:food.id, label:food.name, detail:food.detail || '', amountSen:0, note:'Included in fixed combo price' });
    lines.push(drinkRole === 'premiumReplacement'
      ? { type:'charge', role:drinkRole, productId:drink.id, label:drink.name, detail:drink.detail || '', amountSen:pricing.premiumReplacementChargeSen, note:'Replaces the included drink' }
      : { type:'included', role:drinkRole, productId:drink.id, label:drink.name, detail:drink.detail || '', amountSen:0, note:'Included in fixed combo price' });
    if (side) lines.push({ type:'charge', role:'optionalSide', productId:side.id, label:side.name, detail:side.detail || '', amountSen:pricing.optionalSideChargeSen, note:'Optional side add-on' });
    const totalSen = pricing.comboPriceSen + (drinkRole === 'premiumReplacement' ? pricing.premiumReplacementChargeSen : 0) + (side ? pricing.optionalSideChargeSen : 0);
    let regularTotalSen = null; let savingsSen = null;
    if (pricing.approvalStatus === 'approved' && isAmount(pricing.regularComboPriceSen)) {
      const regularPremium = drinkRole === 'premiumReplacement' ? pricing.regularPremiumReplacementChargeSen : 0;
      const regularSide = side ? pricing.regularOptionalSideChargeSen : 0;
      const regularValuesComplete = (drinkRole !== 'premiumReplacement' || isAmount(regularPremium)) && (!side || isAmount(regularSide));
      const comparisonsComparable = pricing.regularComboPriceSen >= pricing.comboPriceSen
        && (drinkRole !== 'premiumReplacement' || regularPremium >= pricing.premiumReplacementChargeSen)
        && (!side || regularSide >= pricing.optionalSideChargeSen);
      if (regularValuesComplete && comparisonsComparable) {
        regularTotalSen = pricing.regularComboPriceSen + regularPremium + regularSide;
        if (regularTotalSen >= totalSen) savingsSen = regularTotalSen - totalSen;
      }
    }
    return { ok:true, model:'fixed_combo', totalSen, regularTotalSen, savingsSen, lines, selected:{food,drink,side,drinkRole}, approvalStatus:pricing.approvalStatus || 'unverified' };
  }

  if (pricing.model === 'item_based' || pricing.model === 'combo_remainder') {
    const required = [
      ['food', food], [drinkRole, drink], ...(side ? [['optionalSide', side]] : []),
    ];
    let totalSen = 0; let regularTotalSen = 0; let regularKnown = true; let comparisonsComparable = true;
    for (const [role, product] of required) {
      const price = pricing.itemPrices?.[role]?.[product.id];
      const amount = pricing.model === 'combo_remainder' && (role === 'includedDrink' || role === 'premiumReplacement')
        ? getComboRemainderDrinkPrice(pricing, food.id, role, product.id)
        : pricing.model === 'combo_remainder' && role === 'optionalSide' ? getComboSidePrice(pricing, product.id) : price?.promoPriceSen;
      if (!price || !isAmount(amount)) return failure(`A valid price is missing for ${product.name}, or the food price exceeds the combo price. Ask store staff to check this promotion.`, 'PRICE_MISSING');
      totalSen += amount;
      if (isAmount(price.regularPriceSen)) {
        regularTotalSen += price.regularPriceSen;
        if (price.regularPriceSen < amount) comparisonsComparable = false;
      } else regularKnown = false;
      let note = role === 'optionalSide' ? 'Optional side price within this combo' : role === 'premiumReplacement' ? 'Replacement drink price within this combo' : 'Promotional component price — only with this eligible combo';
      if (pricing.approvalStatus === 'approved' && price.regularPriceSen !== null && price.regularPriceSen !== undefined && price.regularPriceSen > amount) note = `Reduced from ${formatRM(price.regularPriceSen)} as part of this eligible combo`;
      lines.push({ type:'item', role, productId:product.id, label:product.name, detail:product.detail || '', amountSen:amount, regularPriceSen:price.regularPriceSen ?? null, note });
    }
    const hasRegular = regularKnown && comparisonsComparable && (pricing.approvalStatus === 'approved' || options.allowUnapprovedComparison === true);
    const savingsSen = hasRegular && regularTotalSen >= totalSen ? regularTotalSen - totalSen : null;
    return { ok:true, model:pricing.model, totalSen, regularTotalSen:hasRegular ? regularTotalSen : null, savingsSen, lines, selected:{food,drink,side,drinkRole}, approvalStatus:pricing.approvalStatus || 'unverified' };
  }
  return failure('This promotion uses an unsupported pricing model. Ask the editor to correct it.', 'MODEL_UNSUPPORTED');
}

export function getItemBasedIllustrativeExample() {
  return {
    schemaVersion:1, configVersion:'example-not-for-publishing', currency:'MYR', products:[
      {id:'example-wrap',name:'Wrap',status:'active'},
      {id:'example-slurpee',name:'Slurpee 16 oz',status:'active'},
      {id:'example-cookies',name:'Cookies',status:'active'},
    ], promotions:{
      'example-item-combo':{
        id:'example-item-combo',name:'Illustrative item-based example',roles:{food:['example-wrap'],includedDrink:['example-slurpee'],premiumReplacement:[],optionalSide:['example-cookies']},
        pricing:{model:'item_based',approvalStatus:'approved',itemPrices:{
          food:{'example-wrap':{promoPriceSen:750,regularPriceSen:750}},
          includedDrink:{'example-slurpee':{promoPriceSen:49,regularPriceSen:290}},
          optionalSide:{'example-cookies':{promoPriceSen:200,regularPriceSen:250}},
          premiumReplacement:{}
        }}
      }
    }
  };
}
