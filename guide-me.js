/* GuideMe v2.3 — local role-based discovery, comparison and combo guidance. */
import { getGuideMeCopy } from './guide-me-copy.js';
import { QUICK_PICK_COPY } from './quick-pick-copy.js';
import { buildGuideMeComparison, getGuideMeContextKey, getGuideMeAvailableIntents, normalizeGuideMeContext, resolveGuideMeIntent } from './guide-me-engine.js';
import { getSmartDiscoveryCopy } from './smart-discovery-copy.js';
import { getSmartDiscoveryProducts, smartProductKey, compareSmartProducts, buildSmartComboGuide } from './smart-discovery-engine.js';
import { getVisualShoppingCopy, VISUAL_SHOPPING_COPY_STATUS } from './visual-shopping-copy.js';
import { getVisualShoppingProducts, getVisualProductDetail, buildVisualSelectionRequest } from './visual-shopping-engine.js';

const dialog = document.getElementById('guideMeDialog');
const root = document.getElementById('guideMeRoot');
let snapshot = normalizeGuideMeContext({ language: document.documentElement.lang || 'en' });
let view = 'home';
let returnFocus = null;
let smartRoleFilter = 'all';
let smartPromotionFilter = 'all';
let smartQuery = '';
let selectedCompareKeys = [];
let visualPromotionFilter = 'all';
let visualRoleFilter = 'food';
let visualQuery = '';
let visualProductKey = '';
const esc = (value='') => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const copy = () => getGuideMeCopy(snapshot.language);
const quickPickCopy = () => QUICK_PICK_COPY[snapshot.language] || QUICK_PICK_COPY.en;
const smart = () => getSmartDiscoveryCopy(snapshot.language);
const visual = () => getVisualShoppingCopy(snapshot.language);
const reducedMotion = () => document.documentElement.dataset.a11yReduceMotion === 'true';
const contextKey = () => getGuideMeContextKey(snapshot);
const fill = (template, values={}) => String(template || '').replace(/\{([a-zA-Z]+)\}/g, (_,key) => esc(values[key] ?? ''));
const promotionFilterLabel = (value, c) => value === '7savers' ? '7Savers' : value === '7meals' ? '7Meals' : c.promoAll;
const roleLabel = (role, c) => ({food:c.roleFood,includedDrink:c.roleIncluded,premiumReplacement:c.rolePremium,optionalSide:c.roleSide}[role] || c.roleAll);

function contextBody(c) {
  const key = contextKey();
  if (key === 'builderFood') return c.contextFood;
  if (key === 'builderDrink') return c.contextDrink;
  if (key === 'builderExtras') return c.contextSides;
  if (key === 'cashier') return c.contextCashier;
  return c.contextHome;
}
function header(c, title, intro, back=true) {
  return `<header class="guide-me-head"><div><span class="guide-me-eyebrow">STORE 3331 · GUIDEME</span><h2 id="guideMeTitle">${esc(title)}</h2><p>${esc(intro)}</p></div><button type="button" class="guide-me-close" data-guide-action="close" aria-label="${esc(c.close)}">×</button></header>${back ? `<button type="button" class="guide-me-back" data-guide-action="back">← ${esc(c.back)}</button>` : ''}`;
}
function intentCard(intent, icon, title, desc) {
  return `<button type="button" class="guide-me-intent" data-guide-intent="${intent}"><span class="guide-me-intent-mark" aria-hidden="true">${icon}</span><span class="guide-me-intent-copy"><strong>${esc(title)}</strong><small>${esc(desc)}</small></span></button>`;
}
function renderHome() {
  const c = copy();
  const sc = smart();
  const intents = getGuideMeAvailableIntents(snapshot);
  const defs = {
    compare: ['▦', c.compare, c.compareDesc],
    browse: ['⌕', sc.entryTitle || c.browse, sc.entryHint || c.browseDesc],
    'visual-shop': ['▧', visual().visualEntryTitle, visual().visualEntryHint],
    pairing: ['＋', sc.pairing, sc.pairingDesc],
    'first-visit': ['✦', c.first, c.firstDesc],
    'current-step': ['➜', c.current, c.currentDesc],
  };
  root.innerHTML = `${header(c,c.title,c.intro,false)}<p class="guide-me-prompt">${esc(c.prompt)}</p><div class="guide-me-intents">${intents.map(key=>intentCard(key,...defs[key])).join('')}</div><div class="guide-me-local-note">${esc(c.localLabel)}</div><p class="guide-me-note">${esc(c.notOrder)}</p><p class="guide-me-ai-draft-note">${esc(sc.aiDraftNote)}</p>`;
}
function renderCompare() {
  const c = copy();
  const comparisons = buildGuideMeComparison(snapshot.promotions);
  const cards = comparisons.map(p => {
    const stats = [[p.foodCount,c.foods],[p.includedDrinkCount,c.drinks],[p.premiumDrinkCount,c.premium],[p.optionalSideCount,c.sides]];
    const samples = p.foodSamples.length
      ? `<ul class="guide-me-food-samples" aria-label="${esc(c.samples)}">${p.foodSamples.map(name=>`<li>${esc(name)}</li>`).join('')}${p.remainingFoodCount?`<li>${esc(c.more.replace('{count}',String(p.remainingFoodCount)))}</li>`:''}</ul>`
      : `<p class="guide-me-note">${esc(c.foods)}: 0</p>`;
    return `<article class="guide-me-promo"><h4>${esc(p.name)} <span class="guide-me-promo-version">${esc(p.version)}</span></h4>${samples}<div class="guide-me-stat-grid">${stats.map(([value,label])=>`<div class="guide-me-stat"><strong>${value}</strong><small>${esc(label)}</small></div>`).join('')}</div><button type="button" class="guide-me-primary" data-guide-action="open-promotion" data-promotion-id="${p.id}">${esc(c.openCombo)} ↗</button></article>`;
  }).join('');
  root.innerHTML = `${header(c,c.compareTitle,c.compareIntro)}<div class="guide-me-comparisons">${cards || `<p class="guide-me-note">${esc(c.compareIntro)}</p>`}</div><p class="guide-me-note">${esc(c.compareNote)}</p>`;
}
function activeProductFilters() {
  return { role:smartRoleFilter, promotionId:smartPromotionFilter, query:smartQuery };
}
function imageMarkup(product, sc) {
  if (product.image) {
    const note = product.imageKind === 'illustration' ? sc.imageIllustration : product.imageKind === 'category' ? sc.imageCategory : '';
    return `<div class="guide-me-product-media"><img src="${esc(product.image)}" alt="${esc(product.name)}" loading="lazy">${note?`<span class="guide-me-image-disclosure">${esc(note)}</span>`:''}</div>`;
  }
  return `<div class="guide-me-product-media guide-me-product-media-fallback" aria-hidden="true"><span>${esc(product.icon || '◇')}</span></div>`;
}
function renderDiscoveryResults() {
  const sc = smart();
  const target = root.querySelector('#smartDiscoveryResults');
  const count = root.querySelector('#smartDiscoveryCount');
  const compareButton = root.querySelector('#smartCompareNow');
  if (!target) return;
  const products = getSmartDiscoveryProducts(snapshot,activeProductFilters());
  const selected = new Set(selectedCompareKeys);
  const fullCatalog = getSmartDiscoveryProducts(snapshot);
  const selectedProduct = selectedCompareKeys.length === 1 ? fullCatalog.find(p => smartProductKey(p) === selectedCompareKeys[0]) : null;
  target.innerHTML = products.length ? products.map(product => {
    const key = smartProductKey(product);
    const isSelected = selected.has(key);
    const incompatible = Boolean(selectedProduct && (selectedProduct.promotionId !== product.promotionId || selectedProduct.kind !== product.kind));
    const locked = !isSelected && (selected.size >= 2 || incompatible);
    const role = roleLabel(product.role,sc);
    const reason = fill(sc.roleReason,{promotion:product.promotionName,role});
    return `<article class="guide-me-product-card" data-smart-product="${esc(key)}">${imageMarkup(product,sc)}<div class="guide-me-product-body"><div class="guide-me-product-meta"><span>${esc(product.promotionName)}</span><span>${esc(role)}</span></div><h3>${esc(product.name)}</h3>${product.originalName?`<p class="guide-me-product-original">${esc(product.originalName)}</p>`:''}${product.detail?`<p class="guide-me-product-detail">${esc(product.detail)}</p>`:''}<p class="guide-me-role-reason">${reason}</p><button type="button" class="guide-me-compare-toggle ${isSelected?'is-selected':''}" data-guide-action="toggle-smart-compare" data-product-key="${esc(key)}" data-product-promotion="${esc(product.promotionId)}" data-product-kind="${esc(product.kind)}" ${locked?'disabled':''} aria-pressed="${isSelected?'true':'false'}">${esc(isSelected?sc.compareRemove:sc.compareAdd)}</button></div></article>`;
  }).join('') : `<p class="guide-me-note guide-me-empty-results">${esc(sc.noResults)}</p>`;
  if (count) count.textContent = String(products.length);
  if (compareButton) {
    compareButton.disabled = selectedCompareKeys.length !== 2;
    compareButton.textContent = fill(sc.compareNow,{count:selectedCompareKeys.length});
  }
}
function renderSmartDiscovery() {
  const c = copy();
  const sc = smart();
  const roleFilters = [['all',sc.roleAll],['food',sc.roleFood],['includedDrink',sc.roleIncluded],['premiumReplacement',sc.rolePremium],['optionalSide',sc.roleSide]];
  const promoFilters = ['all','7savers','7meals'];
  root.innerHTML = `${header(c,sc.discoverTitle,sc.discoverIntro)}
    <section class="guide-me-smart-controls" aria-label="${esc(sc.discoverTitle)}">
      <label class="guide-me-search-label" for="smartDiscoverySearch">${esc(sc.searchLabel)}</label>
      <input id="smartDiscoverySearch" class="guide-me-search" type="search" maxlength="100" autocomplete="off" placeholder="${esc(sc.searchPlaceholder)}" value="${esc(smartQuery)}">
      <div class="guide-me-filter-block"><span class="guide-me-filter-label">${esc(sc.promoAll)}</span><div class="guide-me-filter-row" role="group" aria-label="${esc(sc.promoAll)}">${promoFilters.map(value=>`<button type="button" class="guide-me-filter ${smartPromotionFilter===value?'is-active':''}" data-guide-action="smart-promo-filter" data-value="${value}" aria-pressed="${smartPromotionFilter===value?'true':'false'}">${esc(promotionFilterLabel(value,sc))}</button>`).join('')}</div></div>
      <div class="guide-me-filter-block"><span class="guide-me-filter-label">${esc(sc.roleAll)}</span><div class="guide-me-filter-row" role="group" aria-label="${esc(sc.roleAll)}">${roleFilters.map(([value,label])=>`<button type="button" class="guide-me-filter ${smartRoleFilter===value?'is-active':''}" data-guide-action="smart-role-filter" data-value="${value}" aria-pressed="${smartRoleFilter===value?'true':'false'}">${esc(label)}</button>`).join('')}</div></div>
      <div class="guide-me-discovery-count"><span>${esc(sc.discoverIntro)}</span><strong><span id="smartDiscoveryCount">0</span></strong></div>
    </section>
    <div id="smartDiscoveryResults" class="guide-me-product-grid" aria-live="polite"></div>
    <div class="guide-me-discovery-actions"><button type="button" id="smartCompareNow" class="guide-me-primary" data-guide-action="open-smart-compare" disabled>${fill(sc.compareNow,{count:selectedCompareKeys.length})}</button><button type="button" class="guide-me-secondary" data-guide-action="browse-category" data-category="all">${esc(c.browse)} · ${esc(c.all)}</button>${selectedCompareKeys.length?`<button type="button" class="guide-me-secondary" data-guide-action="clear-smart-selection">${esc(sc.compareRemove)}</button>`:''}</div><div class="guide-me-classic-discovery"><span>${esc(c.browseTitle)}</span><div class="guide-me-filter-row"><button type="button" class="guide-me-filter" data-guide-action="browse-category" data-category="food">${esc(c.food)}</button><button type="button" class="guide-me-filter" data-guide-action="browse-category" data-category="drinks">${esc(c.drinksCategory)}</button><button type="button" class="guide-me-filter" data-guide-action="browse-category" data-category="snacks">${esc(c.sidesCategory)}</button></div></div>
    <p class="guide-me-note">${esc(c.compareNote)} ${esc(c.notOrder)}</p><p class="guide-me-ai-draft-note">${esc(sc.aiDraftNote)}</p>`;
  renderDiscoveryResults();
}
function productList(items, role, promotion, sc) {
  const label = roleLabel(role,sc);
  if (!items.length) return '';
  return `<section class="guide-me-pairing-group"><h4>${esc(label)} <span>${items.length}</span></h4><ul>${items.map(item=>`<li><span>${esc(item.name)}</span>${item.originalName?`<small>${esc(item.originalName)}</small>`:''}</li>`).join('')}</ul></section>`;
}
function renderPairing() {
  const c = copy();
  const sc = smart();
  const guide = buildSmartComboGuide(snapshot);
  const promotions = guide.promotions;
  const cards = promotions.map(promo => {
    const active = snapshot.promotionId === promo.id && snapshot.page === 'builder';
    const selected = [
      [sc.selectedFood,promo.selectedFood],
      [sc.selectedDrink,promo.selectedDrink],
      [sc.selectedSide,promo.selectedSide],
    ].filter(([,item])=>item);
    const chosen = selected.length ? `<div class="guide-me-selected-summary">${selected.map(([label,item])=>`<div><small>${esc(label)}</small><strong>${esc(item.name)}</strong></div>`).join('')}</div>` : `<p class="guide-me-note">${esc(sc.pairIntro)}</p>`;
    const groups = productList(promo.foodProducts,'food',promo,sc)+productList(promo.includedDrinkProducts,'includedDrink',promo,sc)+productList(promo.premiumDrinkProducts,'premiumReplacement',promo,sc)+productList(promo.optionalSideProducts,'optionalSide',promo,sc);
    const action = active ? `<button type="button" class="guide-me-primary" data-guide-action="focus-current">${esc(sc.continueCurrent)}</button>` : `<button type="button" class="guide-me-primary" data-guide-action="open-promotion" data-promotion-id="${promo.id}">${esc(sc.openPromotion)}</button>`;
    return `<article class="guide-me-pairing-card"><header><div><h3>${esc(promo.name)}</h3><small>${esc(promo.version)}</small></div>${active?`<span class="guide-me-active-label">${esc(sc.continueCurrent)}</span>`:''}</header>${chosen}<div class="guide-me-pairing-groups">${groups || `<p>${esc(sc.selectPromotion)}</p>`}</div>${action}</article>`;
  }).join('');
  root.innerHTML = `${header(c,sc.pairTitle,sc.pairIntro)}<div class="guide-me-pairing-grid">${cards || `<p class="guide-me-note">${esc(sc.selectPromotion)}</p>`}</div><p class="guide-me-boundary-note">${esc(sc.pairingBoundary)}</p><p class="guide-me-note">${esc(c.notOrder)}</p><p class="guide-me-ai-draft-note">${esc(sc.aiDraftNote)}</p>`;
}
function renderProductCompare() {
  const c = copy();
  const sc = smart();
  const result = compareSmartProducts(snapshot,selectedCompareKeys);
  if (!result.ok) {
    root.innerHTML = `${header(c,sc.compareTitle,sc.compareNeedTwo)}<p class="guide-me-note">${esc(sc.compareNeedTwo)}</p><button type="button" class="guide-me-primary" data-guide-action="back-to-discovery">${esc(sc.discoverTitle)}</button>`;
    return;
  }
  const cards = result.products.map(product=>`<article class="guide-me-compare-product">${imageMarkup(product,sc)}<div class="guide-me-product-meta"><span>${esc(product.promotionName)}</span><span>${esc(roleLabel(product.role,sc))}</span></div><h3>${esc(product.name)}</h3>${product.originalName?`<p class="guide-me-product-original">${esc(product.originalName)}</p>`:''}${product.detail?`<p class="guide-me-product-detail">${esc(product.detail)}</p>`:''}</article>`).join('');
  root.innerHTML = `${header(c,sc.compareTitle,sc.compareNote)}<div class="guide-me-compare-grid">${cards}</div><p class="guide-me-boundary-note">${esc(sc.compareNote)}</p><div class="guide-me-discovery-actions"><button type="button" class="guide-me-primary" data-guide-action="back-to-discovery">${esc(sc.discoverTitle)}</button><button type="button" class="guide-me-secondary" data-guide-action="clear-smart-compare">${esc(sc.compareAdd)}</button></div>`;
}
function visualIdentityLabel(product, vc) {
  const kind = product?.visualIdentity?.kind || product?.imageKind || 'unspecified';
  if (kind === 'photo') return vc.visualPhotoLabel;
  if (kind === 'illustration') return vc.visualIllustrationLabel;
  if (kind === 'category') return vc.visualCategoryLabel;
  return vc.visualUnverifiedLabel;
}
function visualImageMarkup(product, vc, large=false) {
  const cls = large ? 'guide-me-visual-detail-media' : 'guide-me-visual-media';
  const image = product.image
    ? `<img src="${esc(product.image)}" alt="${esc(product.name)}" loading="lazy" data-visual-image data-fallback-icon="${esc(product.icon || '◇')}" data-image-kind="${esc(product.imageKind || 'unspecified')}">`
    : `<span class="guide-me-visual-fallback" aria-hidden="true">${esc(product.icon || '◇')}</span>`;
  return `<div class="${cls} ${product.image?'':'is-empty'}">${image}<span class="guide-me-visual-identity">${esc(visualIdentityLabel(product,vc))}</span></div>`;
}
function renderVisualShopResults() {
  const vc=visual();
  const target=root.querySelector('#visualShopResults');
  const count=root.querySelector('#visualShopCount');
  if (!target) return;
  const products=getVisualShoppingProducts(snapshot,{promotionId:visualPromotionFilter,role:visualRoleFilter,query:visualQuery});
  target.innerHTML=products.length?products.map(product=>`<article class="guide-me-visual-card">${visualImageMarkup(product,vc)}<div class="guide-me-visual-card-body"><div class="guide-me-visual-meta"><span>${esc(product.promotionName)}</span><span>${esc(roleLabel(product.role,smart()))}</span></div><h3>${esc(product.name)}</h3>${product.detail?`<p>${esc(product.detail)}</p>`:''}<button type="button" class="guide-me-visual-detail-button" data-guide-action="open-visual-detail" data-product-key="${esc(product.productKey)}">${esc(vc.visualViewDetails)} <span aria-hidden="true">↗</span></button></div></article>`).join(''):`<p class="guide-me-note">${esc(vc.visualNoResults)}</p>`;
  if(count) count.textContent=String(products.length);
}
function renderVisualShop() {
  const c=copy(), sc=smart(), vc=visual();
  const promos=['all','7savers','7meals'];
  const roles=[['all',sc.roleAll],['food',sc.roleFood],['includedDrink',sc.roleIncluded],['premiumReplacement',sc.rolePremium],['optionalSide',sc.roleSide]];
  const selected=snapshot.selectedProductIds||{};
  const activePromo=snapshot.promotions.find(p=>p.id===snapshot.promotionId);
  const selectedNames=activePromo?[
    ['food',selected.food],['includedDrink',selected.drink],['premiumReplacement',selected.drink],['optionalSide',selected.side]
  ].filter(([role,id],index,arr)=>id&&arr.findIndex(([r,x])=>x===id)===index).map(([role,id])=>{
    const item=(activePromo.productsByRole[role]||[]).find(x=>x.id===id); return item?.name;
  }).filter(Boolean):[];
  const currentSummary=selectedNames.length?`<div class="guide-me-visual-current"><strong>${esc(vc.visualCurrentSelection)}</strong><span>${selectedNames.map(esc).join(' · ')}</span></div>`:'';
  root.innerHTML=`${header(c,vc.visualTitle,vc.visualIntro)}
    <ol class="guide-me-visual-steps" aria-label="${esc(vc.visualTitle)}"><li class="is-done">${esc(vc.visualStepPromotion)}</li><li class="is-current">${esc(vc.visualStepRole)}</li><li>${esc(vc.visualStepProduct)}</li></ol>
    ${currentSummary}
    <section class="guide-me-visual-controls" aria-label="${esc(vc.visualTitle)}">
      <span class="guide-me-filter-label">${esc(vc.visualStepPromotion)}</span><div class="guide-me-filter-row" role="group" aria-label="${esc(vc.visualStepPromotion)}">${promos.map(value=>`<button type="button" class="guide-me-filter ${visualPromotionFilter===value?'is-active':''}" data-guide-action="visual-promo-filter" data-value="${value}" aria-pressed="${visualPromotionFilter===value?'true':'false'}">${esc(promotionFilterLabel(value,sc))}</button>`).join('')}</div>
      <span class="guide-me-filter-label">${esc(vc.visualStepRole)}</span><div class="guide-me-filter-row" role="group" aria-label="${esc(vc.visualStepRole)}">${roles.map(([value,label])=>`<button type="button" class="guide-me-filter ${visualRoleFilter===value?'is-active':''}" data-guide-action="visual-role-filter" data-value="${value}" aria-pressed="${visualRoleFilter===value?'true':'false'}">${esc(label)}</button>`).join('')}</div>
      <label class="guide-me-search-label" for="visualShopSearch">${esc(sc.searchLabel)}</label><input id="visualShopSearch" class="guide-me-search" type="search" maxlength="100" autocomplete="off" placeholder="${esc(sc.searchPlaceholder)}" value="${esc(visualQuery)}">
      <div class="guide-me-discovery-count"><span>${esc(vc.visualStepProduct)}</span><strong><span id="visualShopCount">0</span></strong></div>
    </section>
    <div id="visualShopResults" class="guide-me-visual-grid" aria-live="polite"></div>
    <p class="guide-me-boundary-note">${esc(vc.visualAssetNote)}</p><p class="guide-me-ai-draft-note">${esc(VISUAL_SHOPPING_COPY_STATUS)}</p>`;
  renderVisualShopResults();
}
function renderVisualDetail() {
  const c=copy(), sc=smart(), vc=visual();
  const result=getVisualProductDetail(snapshot,visualProductKey);
  if(!result.ok){root.innerHTML=`${header(c,vc.visualTitle,vc.visualNoResults)}<button type="button" class="guide-me-primary" data-guide-action="back-to-visual-shop">${esc(vc.visualBackToGallery)}</button>`;return;}
  const product=result.product;
  const request=buildVisualSelectionRequest(snapshot,visualProductKey);
  const promotionLine=`${product.promotionName} · ${roleLabel(product.role,sc)}`;
  root.innerHTML=`${header(c,product.name,product.detail || promotionLine)}
    <article class="guide-me-visual-detail-card">${visualImageMarkup(product,vc,true)}<div class="guide-me-visual-detail-copy"><div class="guide-me-visual-meta"><span>${esc(product.promotionName)}</span><span>${esc(roleLabel(product.role,sc))}</span></div><h3>${esc(product.name)}</h3>${product.originalName?`<p class="guide-me-product-original">${esc(product.originalName)}</p>`:''}${product.detail?`<p>${esc(product.detail)}</p>`:''}<dl class="guide-me-visual-identity-list"><div><dt>${esc(vc.visualProductCode)}</dt><dd>${esc(product.id)}</dd></div><div><dt>${esc(vc.visualAvailableIn)}</dt><dd>${esc(product.promotionName)} · ${esc(roleLabel(product.role,sc))}</dd></div><div><dt>${esc(vc.visualAssetNote)}</dt><dd>${esc(visualIdentityLabel(product,vc))}</dd></div></dl><p class="guide-me-boundary-note">${esc(vc.visualSelectionNotice)}</p></div></article>
    <div class="guide-me-visual-detail-actions"><button type="button" class="guide-me-primary" data-guide-action="use-visual-product" data-product-key="${esc(product.productKey)}" ${request.ok?'':'disabled'}>${esc(vc.visualChooseThis)}</button><button type="button" class="guide-me-secondary" data-guide-action="back-to-visual-shop">${esc(vc.visualBackToGallery)}</button></div><p class="guide-me-ai-draft-note">${esc(VISUAL_SHOPPING_COPY_STATUS)}</p>`;
}
function useVisualProduct() {
  const vc=visual();
  const selection=buildVisualSelectionRequest(snapshot,visualProductKey);
  if(!selection.ok) return;
  const {promotionId,role,productId}=selection.request;
  const sameBuilder=snapshot.page==='builder' && snapshot.promotionId===promotionId;
  const selected=snapshot.selectedProductIds||{};
  const roleKey=role==='food'?'food':role==='includedDrink'||role==='premiumReplacement'?'drink':'side';
  const hasCurrent=Boolean(selected.food||selected.drink||selected.side);
  const currentRoleValue=selected[roleKey];
  const replacing=sameBuilder && currentRoleValue && currentRoleValue!==productId;
  if (replacing && !window.confirm(vc.visualReplaceConfirm)) return;
  const switching=hasCurrent && !sameBuilder;
  if (switching) {
    const promo=snapshot.promotions.find(item=>item.id===promotionId);
    const message=snapshot.promotionId && snapshot.promotionId!==promotionId
      ? vc.visualSwitchConfirm
      : vc.visualReplaceConfirm;
    if (!window.confirm(message.replace('{name}',promo?.name || promotionId))) return;
  }
  const detail={promotionId,role,productId,confirmed:Boolean(replacing||switching),accepted:false};
  window.dispatchEvent(new CustomEvent('touristjourney:select-product',{detail}));
  if(detail.accepted) close();
}

function renderBrowse() { renderSmartDiscovery(); }
function renderCurrent() {
  const c = copy();
  const sc = smart();
  const key = contextKey();
  const isCashier = key === 'cashier';
  const body = contextBody(c);
  const action = isCashier ? 'focus-cashier' : 'focus-current';
  const label = isCashier ? c.cashierCurrent : c.showCurrent;
  const quickPickStep = key === 'builderFood' ? 0 : key === 'builderDrink' ? 1 : null;
  const existingQuickPick = quickPickStep === null ? null : document.querySelector(`#app [data-action="open-quick-pick"][data-step="${quickPickStep}"]`);
  const quickPickLabel = quickPickStep === 0 ? quickPickCopy().openFood : quickPickCopy().openDrink;
  const quickPickButton = existingQuickPick ? `<button type="button" class="guide-me-primary" data-guide-action="open-quick-pick" data-step="${quickPickStep}">✦ ${esc(quickPickLabel)}</button>` : '';
  const pairingButton = key !== 'cashier' ? `<button type="button" class="guide-me-secondary" data-guide-action="show-pairing">${esc(sc.pairing)}</button>` : '';
  const visualButton = `<button type="button" class="guide-me-secondary" data-guide-action="show-visual-shopping">${esc(visual().visualEntryTitle)}</button>`;
  root.innerHTML = `${header(c,c.currentTitle,'')}<section class="guide-me-current-card"><p>${esc(body)}</p><div class="guide-me-current-actions"><button type="button" class="guide-me-primary" data-guide-action="${action}">${esc(label)}</button>${quickPickButton}${pairingButton}${visualButton}${key==='home'?`<button type="button" class="guide-me-category" data-guide-action="show-comparison">${esc(c.compare)}</button>`:''}</div></section><p class="guide-me-note">${esc(c.notOrder)}</p>`;
}
function render() {
  if (!dialog || !root) return;
  const c = copy();
  dialog.lang = snapshot.language;
  dialog.dir = ['ur-PK','ar'].includes(snapshot.language) ? 'rtl' : 'ltr';
  if (view === 'compare') renderCompare();
  else if (view === 'browse' || view === 'discover') renderSmartDiscovery();
  else if (view === 'pairing') renderPairing();
  else if (view === 'product-compare') renderProductCompare();
  else if (view === 'visual-shop') renderVisualShop();
  else if (view === 'visual-detail') renderVisualDetail();
  else if (view === 'current') renderCurrent();
  else renderHome();
}
function open(event = {}) {
  if (!dialog || !root) return;
  returnFocus = event.detail?.trigger?.isConnected ? event.detail.trigger : document.activeElement;
  view = 'home';
  smartRoleFilter = 'all'; smartPromotionFilter = 'all'; smartQuery = ''; selectedCompareKeys = [];
  render();
  if (!dialog.open) dialog.showModal();
  root.querySelector('button')?.focus({ preventScroll:true });
}
function close() { if (dialog?.open) dialog.close(); }
function focusTarget(target) {
  if (!target) return false;
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex','-1');
  target.scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'center'});
  target.focus({preventScroll:true});
  return true;
}
function openDiscovery(category='all') {
  close();
  const go = () => {
    const details = document.querySelector('#app #discoveryBrowser');
    const target = document.querySelector('#app .product-discovery');
    const heading = document.querySelector('#app #discoveryHeading');
    const select = document.querySelector('#app #discoveryCategory');
    if (details) details.open = true;
    if (select && ['all','food','drinks','snacks'].includes(category)) {
      select.value = category;
      select.dispatchEvent(new Event('change',{bubbles:true}));
    }
    if (target) target.scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'start'});
    focusTarget(select || document.querySelector('#app #discoverySearch') || heading || target);
  };
  if (document.body.dataset.page !== 'home') {
    window.dispatchEvent(new CustomEvent('touristjourney:home'));
    requestAnimationFrame(()=>requestAnimationFrame(go));
  } else go();
}
function focusCurrent() {
  close();
  const key = contextKey();
  if (key === 'cashier') { focusTarget(document.querySelector('#app .handoff-ticket, #app #pageTitle, #app .summary-card')); return; }
  focusTarget(document.querySelector('#app .content-panel .panel-heading h2, #app .content-panel h2, #app #homeTitle, #app .promotion-section h2'));
}
function showView(next) { view = next; render(); root.querySelector('[data-guide-action="back"]')?.focus({preventScroll:true}); }
function runIntent(intent) {
  const decision = resolveGuideMeIntent(intent,snapshot);
  if (!decision.ok) return;
  if (decision.action === 'show-comparison') { showView('compare'); return; }
  if (decision.action === 'show-smart-discovery') { showView('discover'); return; }
  if (decision.action === 'show-visual-shopping') { visualPromotionFilter = snapshot.promotionId || 'all'; visualRoleFilter = 'food'; visualQuery = ''; showView('visual-shop'); return; }
  if (decision.action === 'show-combo-guide') { showView('pairing'); return; }
  if (decision.action === 'open-existing-tourist-mode') {
    const trigger = returnFocus; close();
    window.dispatchEvent(new CustomEvent('touristmode:open',{detail:{trigger}})); return;
  }
  if (decision.action === 'focus-current-builder-step' || decision.action === 'focus-cashier-summary') { showView('current'); return; }
}
function runAction(button) {
  const action = button.dataset.guideAction;
  if (action === 'close') { close(); return; }
  if (action === 'back') { showView('home'); return; }
  if (action === 'show-comparison') { showView('compare'); return; }
  if (action === 'show-pairing') { showView('pairing'); return; }
  if (action === 'show-visual-shopping') { visualPromotionFilter = snapshot.promotionId || 'all'; visualRoleFilter = 'food'; visualQuery = ''; showView('visual-shop'); return; }
  if (action === 'browse-category') { openDiscovery(button.dataset.category); return; }
  if (action === 'focus-current' || action === 'focus-cashier') { focusCurrent(); return; }
  if (action === 'open-quick-pick' && ['0','1'].includes(button.dataset.step)) {
    const existing = document.querySelector(`#app [data-action="open-quick-pick"][data-step="${button.dataset.step}"]`);
    close(); existing?.click(); return;
  }
  if (action === 'open-promotion' && ['7savers','7meals'].includes(button.dataset.promotionId)) {
    const promotionId = button.dataset.promotionId;
    if (snapshot.page === 'builder' && snapshot.promotionId === promotionId) { focusCurrent(); return; }
    close(); window.dispatchEvent(new CustomEvent('touristjourney:open-promotion',{detail:{promotionId}})); return;
  }
  if (action === 'smart-promo-filter' && ['all','7savers','7meals'].includes(button.dataset.value)) {
    smartPromotionFilter = button.dataset.value;
    renderSmartDiscovery(); root.querySelector(`[data-guide-action="smart-promo-filter"][data-value="${smartPromotionFilter}"]`)?.focus({preventScroll:true}); return;
  }
  if (action === 'smart-role-filter' && ['all','food','includedDrink','premiumReplacement','optionalSide'].includes(button.dataset.value)) {
    smartRoleFilter = button.dataset.value;
    renderSmartDiscovery(); root.querySelector(`[data-guide-action="smart-role-filter"][data-value="${smartRoleFilter}"]`)?.focus({preventScroll:true}); return;
  }
  if (action === 'toggle-smart-compare') {
    const key = button.dataset.productKey;
    if (!key) return;
    if (selectedCompareKeys.includes(key)) selectedCompareKeys = selectedCompareKeys.filter(v=>v!==key);
    else if (selectedCompareKeys.length < 2) selectedCompareKeys = [...selectedCompareKeys,key];
    renderDiscoveryResults(); root.querySelector(`[data-guide-action="toggle-smart-compare"][data-product-key="${key}"]`)?.focus({preventScroll:true}); return;
  }
  if (action === 'open-smart-compare') {
    if (selectedCompareKeys.length !== 2) return;
    view = 'product-compare'; render(); root.querySelector('[data-guide-action="back"]')?.focus(); return;
  }
  if (action === 'clear-smart-compare' || action === 'clear-smart-selection') { selectedCompareKeys = []; view='discover'; render(); root.querySelector('#smartDiscoverySearch')?.focus({preventScroll:true}); return; }
  if (action === 'back-to-discovery') { view='discover'; render(); root.querySelector('#smartDiscoverySearch')?.focus(); return; }
  if (action === 'visual-promo-filter' && ['all','7savers','7meals'].includes(button.dataset.value)) { visualPromotionFilter=button.dataset.value; view='visual-shop'; render(); root.querySelector(`[data-guide-action="visual-promo-filter"][data-value="${visualPromotionFilter}"]`)?.focus({preventScroll:true}); return; }
  if (action === 'visual-role-filter' && ['all','food','includedDrink','premiumReplacement','optionalSide'].includes(button.dataset.value)) { visualRoleFilter=button.dataset.value; view='visual-shop'; render(); root.querySelector(`[data-guide-action="visual-role-filter"][data-value="${visualRoleFilter}"]`)?.focus({preventScroll:true}); return; }
  if (action === 'open-visual-detail') { visualProductKey=button.dataset.productKey || ''; showView('visual-detail'); return; }
  if (action === 'back-to-visual-shop') { view='visual-shop'; render(); root.querySelector('#visualShopSearch')?.focus({preventScroll:true}); return; }
  if (action === 'use-visual-product') { useVisualProduct(); return; }
}

root?.addEventListener('error',event=>{
  const image=event.target;
  if(!(image instanceof HTMLImageElement) || !image.matches('[data-visual-image]')) return;
  const holder=image.closest('.guide-me-visual-media,.guide-me-visual-detail-media');
  if(!holder) return;
  holder.classList.add('is-empty','image-failed');
  image.remove();
  const fallback=document.createElement('span');
  fallback.className='guide-me-visual-fallback';
  fallback.setAttribute('aria-hidden','true');
  fallback.textContent=image.dataset.fallbackIcon || '◇';
  holder.prepend(fallback);
},true);

dialog?.addEventListener('click',event=>{
  if (event.target === dialog) { close(); return; }
  const intent = event.target.closest('[data-guide-intent]');
  if (intent) { runIntent(intent.dataset.guideIntent); return; }
  const action = event.target.closest('[data-guide-action]');
  if (action) runAction(action);
});
dialog?.addEventListener('input',event=>{
  if (event.target.id === 'smartDiscoverySearch') {
    smartQuery = event.target.value.slice(0,100);
    renderDiscoveryResults();
  }
  if (event.target.id === 'visualShopSearch') {
    visualQuery = event.target.value.slice(0,100);
    renderVisualShopResults();
  }
});
dialog?.addEventListener('close',()=>{
  const target = returnFocus?.isConnected ? returnFocus : document.getElementById('globalCompanionOpen');
  if (target && typeof target.focus === 'function') requestAnimationFrame(()=>target.focus({preventScroll:true}));
  returnFocus = null;
});
window.addEventListener('guideme:open',event=>open(event));
window.addEventListener('companion:state',event=>{
  snapshot = normalizeGuideMeContext({...event.detail, promotions:event.detail?.promotions || snapshot.promotions});
  if (dialog?.open) render();
});
window.addEventListener('companion:locale',event=>{
  snapshot = normalizeGuideMeContext({...snapshot,language:event.detail});
  if (dialog?.open) render();
});
