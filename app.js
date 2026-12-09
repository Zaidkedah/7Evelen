import { LANGUAGES, UI, PROMOTIONS, PRODUCT_COPY, PRODUCT_DESCRIPTION_COPY, A11Y, HOME_COPY, CASUAL_UI, CASUAL_HOME_COPY, CASUAL_PRODUCT_COPY, CASUAL_A11Y } from './data.js?v=v260-ar-fr-catalog-copy-1';
import { calculatePromotionPrice, formatRM, getComboRemainderDrinkPrice, getComboSidePrice, validateStoreConfig } from './pricing-engine.js?v=v260-customer-handoff-4';
import { CURRENCY_CODES, DEFAULT_CURRENCY, CURRENCY_UI_COPY, loadCurrencyRates, formatApproximateCurrency, formatCurrencyRateDate, formatCurrencyCheckedAt, getCurrencyFreshness } from './currency.js?v=v242-store-myr-default-1';
import { LOCAL_PERSONALITIES } from './local-personality.js?v=v20-language-themes-1';
import { selectHomeHeroPhrase } from './home-hero-phrases.mjs?v=v260-home-hero-copy-4';
import { applyLocaleFont, FONT_REGISTRY } from './font-registry.js?v=v20-language-themes-1';
import { LANGUAGE_ENTRY_COPY } from './language-entry-copy.js?v=v260-language-entry-3';
import { openLanguageEntry } from './language-entry.js?v=v260-language-entry-4';
import { installCinematicLanguageEntry } from './cinematic-language-entry.js?v=c3-language-gateway-1';
import { DISCOVERY_COPY, SAVED_COMBO_COPY, VOICE_COPY, VOICE_MODE_COPY } from './locale-experience-copy.js?v=v20-language-themes-3';
import { QUICK_PICK_COPY } from './quick-pick-copy.js?v=v260-ar-fr-quick-pick-1';
import { getQuickPickCandidates, getQuickPickMatches, getQuickPickPreferences } from './quick-pick-engine.js';
import { CASHIER_HANDOFF_COPY } from './cashier-handoff-copy.js?v=v260-customer-selection-qr-copy-2';
import { ACCESSIBILITY_COPY, ACCESSIBILITY_DEFAULTS, applyAccessibilityPreferences, loadAccessibilityPreferences, saveAccessibilityPreferences } from './accessibility-settings.js?v=v260-ar-fr-a11y-1';
import { createCustomerHandoffPayload, customerHandoffUrl, parseCustomerHandoffRoute } from './customer-handoff-code.js';

// Voice Companion is intentionally deferred to the final project phase. Its full
// implementation remains in voice-companion.js but is not imported or activated.
const VOICE_COMPANION_DEFERRED = true;
const voiceCompanion = {
  state: 'idle', detail: '', touchMode: false, currentAssetId: '', audio: null,
  ready: Promise.resolve(null), onState: () => {},
  setTouchMode: () => false, stop: () => {},
  playAsset: async () => false, playQueue: async () => false,
  toggleAsset: async () => false, pause: () => false, resume: () => false,
};

let accessibilityPreferences = loadAccessibilityPreferences();
applyAccessibilityPreferences(accessibilityPreferences);
const app = document.querySelector('#app');
const languageSelect = document.querySelector('#languageSelect');
const languagePickerTrigger = document.querySelector('#languageEntryOpen');
const brandHome = document.querySelector('#brandHome');
const staffStudioLink = document.querySelector('#staffStudioLink');
const staffQuery = new URLSearchParams(window.location.search);
const isLoopback = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);
const demoAllowed = isLoopback && staffQuery.get('pricingDemo') === '1' && staffQuery.get('studioPreview') !== '1';
let pricingDemo = false;
if (isLoopback && (staffQuery.get('staff') === '1' || staffQuery.get('studioPreview') === '1')) {
  staffStudioLink.hidden = false;
  document.body.classList.add('staff-tools-enabled');
}
const DRAFT_STORAGE_KEY = 'store3331-studio-draft-v16';
let STORE_CONFIG = null;
let CONFIG_SOURCE = 'published';

function resolveProductImage(item, promotionId = '') {
  if (!item) return '';
  if (item.imageRef && STORE_CONFIG?.media?.[item.imageRef]?.dataUrl) return STORE_CONFIG.media[item.imageRef].dataUrl;
  if (promotionId && (!item.image || /^assets\/catalog\/(food|drinks|sides)\//.test(item.image))) {
    const fileName = item.image ? item.image.split('/').pop() : `${item.id}.webp`;
    return `assets/catalog/promotions/${promotionId}/products/${fileName}`;
  }
  return item.image || '';
}

const PROMOTION_LOGOS = {
  '7savers': 'assets/logos/7savers.webp',
  '7meals': 'assets/logos/7meals.webp',
};

function promotionLogoMarkup(promotion, className) {
  const src = PROMOTION_LOGOS[promotion?.id];
  return src ? `<img class="${className}" src="${src}" alt="" loading="lazy" decoding="async">` : '';
}

function getInitialLanguage() {
  const supported = new Set(LANGUAGES.map((language) => language.id));
  const requestedLocale = staffQuery.get('locale');
  if (requestedLocale && supported.has(requestedLocale)) return requestedLocale;
  try {
    const saved = window.localStorage.getItem('store3331-tourist-language');
    if (supported.has(saved)) return saved;
  } catch { /* Private browsing or storage restrictions: use browser language. */ }
  const browser = (navigator.languages || [navigator.language || 'en']).map((value) => String(value).toLowerCase());
  const browserLocaleMap = [
    [/^ms(?:-|$)/, 'ms-MY'], [/^zh-tw|^zh-hant/, 'zh-TW'], [/^zh/, 'zh-CN'],
    [/^ja/, 'ja'], [/^ko/, 'ko'], [/^bn/, 'bn-BD'], [/^id/, 'id-ID'],
    [/^ne/, 'ne-NP'], [/^my/, 'my-MM'], [/^ta/, 'ta-IN'], [/^hi/, 'hi-IN'],
    [/^ur/, 'ur-PK'], [/^ar/, 'ar'], [/^fr/, 'fr'], [/^fil|^tl/, 'fil-PH'], [/^th/, 'th-TH'], [/^vi/, 'vi-VN'],
    [/^si/, 'si-LK'], [/^km/, 'km-KH'],
  ];
  for (const candidate of browser) {
    const match = browserLocaleMap.find(([pattern]) => pattern.test(candidate));
    if (match && supported.has(match[1])) return match[1];
  }
  return 'en';
}

const state = {
  language: getInitialLanguage(),
  page: 'home',
  promotionId: null,
  step: 0,
  foodId: null,
  drinkId: null,
  drinkIsPremium: false,
  sideId: null,
  liveMessage: '',
  currency: DEFAULT_CURRENCY,
  currencyManuallySelected: false,
  handoffFocus: false,
  handoffRouteHash: '',
  handoffPayload: null,
  handoffSelection: [],
  handoffError: '',
};
let resumeDraft = null;
let quickPickDialogState = null;
let quickPickReturnFocus = null;
const CUSTOMER_SESSION_KEY = 'store3331.customer-session.v1';
const CUSTOMER_SESSION_MAX_AGE_MS = 6 * 60 * 60 * 1000;
const HOME_HERO_PHRASE_SESSION_KEY = 'store3331.home-hero-phrase-session.v1';
const HOME_HERO_PHRASE_LAST_KEY = 'store3331.home-hero-phrase-last.v1';
let customerSessionRestored = false;
function validatedDraft(promotionId, saved) {
  const promotion = promotionView(promotionId);
  if (!promotion) return null;
  const foodId = promotion.foods.some((item) => item.id === saved.foodId) ? saved.foodId : null;
  const regularDrink = promotion.drinks.some((item) => item.id === saved.drinkId);
  const premiumDrink = promotion.premiumDrinks.some((item) => item.id === saved.drinkId);
  const drinkIsPremium = Boolean(saved.drinkIsPremium && premiumDrink);
  const drinkId = drinkIsPremium ? saved.drinkId : regularDrink ? saved.drinkId : null;
  const sideId = promotion.sideSnacks.some((item) => item.id === saved.sideId) ? saved.sideId : null;
  let step = Number.isInteger(saved.step) ? Math.max(0, Math.min(2, saved.step)) : 0;
  if (!foodId) step = 0;
  else if (!drinkId) step = Math.min(step, 1);
  return { promotionId, step, foodId, drinkId, drinkIsPremium, sideId };
}
function currentDraft() {
  return state.promotionId ? {
    promotionId: state.promotionId, step: state.step, foodId: state.foodId,
    drinkId: state.drinkId, drinkIsPremium: state.drinkIsPremium, sideId: state.sideId,
  } : null;
}
function applyDraft(draft) {
  state.promotionId = draft.promotionId;
  state.step = draft.step;
  state.foodId = draft.foodId;
  state.drinkId = draft.drinkId;
  state.drinkIsPremium = draft.drinkIsPremium;
  state.sideId = draft.sideId;
}
function clearActiveDraft() {
  state.promotionId = null;
  state.step = 0;
  state.foodId = null;
  state.drinkId = null;
  state.drinkIsPremium = false;
  state.sideId = null;
  state.liveMessage = '';
  state.handoffFocus = false;
}
function saveCustomerSession() {
  if (state.page === 'handoff') return;
  try {
    const draft = state.page === 'home' ? resumeDraft : currentDraft();
    const record = {
      savedAt: Date.now(), language: state.language, page: state.page,
      promotionId: draft?.promotionId || null, step: draft?.step ?? 0,
      foodId: draft?.foodId || null, drinkId: draft?.drinkId || null,
      drinkIsPremium: Boolean(draft?.drinkIsPremium), sideId: draft?.sideId || null,
      currency: state.currency, currencyManuallySelected: state.currencyManuallySelected
    };
    window.sessionStorage.setItem(CUSTOMER_SESSION_KEY, JSON.stringify(record));
  } catch { /* Private mode or restricted storage must not block ordering. */ }
}
function restoreCustomerSession() {
  try {
    const raw = window.sessionStorage.getItem(CUSTOMER_SESSION_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!saved || !Number.isFinite(saved.savedAt) || Date.now() - saved.savedAt > CUSTOMER_SESSION_MAX_AGE_MS) {
      window.sessionStorage.removeItem(CUSTOMER_SESSION_KEY);
      return;
    }
    const promotion = saved.promotionId && PROMOTIONS[saved.promotionId] ? promotionView(saved.promotionId) : null;
    if (promotion) {
      const draft = validatedDraft(promotion.id, saved);
      const savedPage = ['home','builder','cashier'].includes(saved.page) ? saved.page : 'builder';
      if (savedPage === 'home') {
        resumeDraft = draft;
        clearActiveDraft();
        state.page = 'home';
      } else {
        resumeDraft = null;
        applyDraft(draft);
        state.page = savedPage;
        if (state.page === 'cashier' && !(state.foodId && state.drinkId)) state.page = 'builder';
      }
      customerSessionRestored = true;
    }
    if (typeof saved.currency === 'string' && CURRENCY_CODES.includes(saved.currency)) {
      state.currency = saved.currency;
      state.currencyManuallySelected = Boolean(saved.currencyManuallySelected);
    }
    if (typeof saved.language === 'string' && LANGUAGES.some((item) => item.id === saved.language)) {
      state.language = saved.language;
    }
  } catch { /* Corrupt session state is ignored; the customer can start normally. */ }
}
let currencyRates = null;
let currencyRatesRequested = false;
let currencyRatesFinished = false;
let currencyRatesRefreshing = false;
let currencyRatesPromise = null;
let promoMixRotationTimer = null;
let homeHeroPhraseRotationTimer = null;
const discoveryState = { query: '', category: 'all', promotion: 'all' };
let accessibilityReturnFocus = null;
let helpReturnFocus = null;
let discoveryReturnFocus = null;
const reducedMotionEnabled = () => document.documentElement.dataset.a11yReduceMotion === 'true';

function shuffled(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

function readHomeHeroPhraseSelections(storageName, key) {
  try {
    const storage = window[storageName];
    const saved = JSON.parse(storage.getItem(key) || '{}');
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  } catch {
    return {};
  }
}

let homeHeroPhraseSessionSelections = readHomeHeroPhraseSelections('sessionStorage', HOME_HERO_PHRASE_SESSION_KEY);
let homeHeroPhrasePreviousSelections = readHomeHeroPhraseSelections('localStorage', HOME_HERO_PHRASE_LAST_KEY);

function homeHeroPhrase(locale, advance = false) {
  const currentSelections = advance
    ? { ...homeHeroPhraseSessionSelections, [locale]: null }
    : homeHeroPhraseSessionSelections;
  const selection = selectHomeHeroPhrase(locale, currentSelections, homeHeroPhrasePreviousSelections);
  if (selection.isNew) {
    homeHeroPhraseSessionSelections[locale] = selection.index;
    homeHeroPhrasePreviousSelections[locale] = selection.index;
    try { window.sessionStorage.setItem(HOME_HERO_PHRASE_SESSION_KEY, JSON.stringify(homeHeroPhraseSessionSelections)); } catch { /* Phrase selection remains stable in memory for this page. */ }
    try { window.localStorage.setItem(HOME_HERO_PHRASE_LAST_KEY, JSON.stringify(homeHeroPhrasePreviousSelections)); } catch { /* Storage restrictions should not block the home screen. */ }
  }
  return selection.phrase;
}

function stopHomeHeroPhraseRotation() {
  if (homeHeroPhraseRotationTimer) window.clearInterval(homeHeroPhraseRotationTimer);
  homeHeroPhraseRotationTimer = null;
}

function startHomeHeroPhraseRotation() {
  stopHomeHeroPhraseRotation();
  if (state.page !== 'home') return;
  homeHeroPhraseRotationTimer = window.setInterval(() => {
    if (state.page !== 'home' || document.hidden) return;
    const headline = app.querySelector('#homeTitle');
    const supportingLine = headline?.nextElementSibling;
    if (!headline || !supportingLine) return;
    const nextPhrase = homeHeroPhrase(state.language, true);
    headline.textContent = nextPhrase.headline;
    supportingLine.textContent = nextPhrase.supportingLine;
  }, 30_000);
}

const PROMO_MIXES = {
  '7savers': [
    {food:'sandwich',drink:'slurpee',image:'assets/catalog/promotions/7savers/mix-01-sandwich-slurpee.webp'},
    {food:'onigiri',drink:'anda',image:'assets/catalog/promotions/7savers/mix-02-onigiri-anda.webp'},
    {food:'sandwich',drink:'oatside',image:'assets/catalog/promotions/7savers/mix-03-sandwich-oatside.webp'},
    {food:'onigiri',drink:'fuzetea',image:'assets/catalog/promotions/7savers/mix-04-onigiri-fuzetea.webp'},
  ],
  '7meals': [
    {food:'nasi-telur',drink:'slurpee',image:'assets/catalog/promotions/7meals/mix-01-nasi-telur-slurpee.webp'},
    {food:'burger-spicy',drink:'cocacola',image:'assets/catalog/promotions/7meals/mix-02-burger-spicy-cocacola.webp'},
    {food:'wrap',drink:'anda',image:'assets/catalog/promotions/7meals/mix-03-wrap-anda.webp'},
    {food:'nasi-belado',drink:'fuzetea',image:'assets/catalog/promotions/7meals/mix-04-nasi-belado-fuzetea.webp'},
  ],
};

const money = (sen) => formatRM(sen);
const moneyOrPending = (sen) => Number.isSafeInteger(sen) ? money(sen) : '—';
const promotionView = (promotionId) => {
  const base = PROMOTIONS[promotionId];
  const configPromo = STORE_CONFIG?.promotions?.[promotionId];
  if (!base || !configPromo) return base;
  const byId = new Map((STORE_CONFIG.products || []).map((product) => [product.id, product]));
  const getRole = (role) => (configPromo.roles?.[role] || []).map((id) => {
    const item = byId.get(id);
    return item ? { ...item, image: resolveProductImage(item, configPromo.id) } : null;
  }).filter(Boolean).filter((item) => item.status !== 'hidden' && item.status !== 'archived');
  return {
    ...base,
    name: configPromo.name || base.name,
    version: configPromo.version || base.version,
    tagline: configPromo.tagline || base.tagline,
    offer: configPromo.offer || base.offer,
    promotionBadge: pricingDemo ? null : configPromo.promotionBadge ?? base.promotionBadge,
    foods: getRole('food'),
    drinks: getRole('includedDrink'),
    premiumDrinks: getRole('premiumReplacement'),
    sideSnacks: getRole('optionalSide'),
    pricing: configPromo.pricing,
    priceSen: configPromo.pricing?.comboPriceSen ?? null,
    price: Number.isSafeInteger(configPromo.pricing?.comboPriceSen) ? configPromo.pricing.comboPriceSen / 100 : null,
  };
};
const promo = () => promotionView(state.promotionId);
const t = (key) => LOCAL_PERSONALITIES[state.language]?.ui?.[key] ?? CASUAL_UI[state.language]?.[key] ?? UI[state.language]?.[key] ?? CASUAL_UI.en?.[key] ?? UI.en[key] ?? key;
const a11y = (key) => LOCAL_PERSONALITIES[state.language]?.a11y?.[key] ?? CASUAL_A11Y[state.language]?.[key] ?? A11Y[state.language]?.[key] ?? A11Y.en[key] ?? key;
const homeCopy = (key) => LOCAL_PERSONALITIES[state.language]?.home?.[key] ?? CASUAL_HOME_COPY[state.language]?.[key] ?? HOME_COPY[state.language]?.[key] ?? CASUAL_HOME_COPY.en?.[key] ?? HOME_COPY.en[key] ?? key;
const BASE_EXPERIENCE_COPY = {
  categoryImage: { en:'Category image', 'ms-MY':'Gambar kategori', 'zh-CN':'类别示意图', 'zh-TW':'類別示意圖', ja:'カテゴリーのイメージ画像', ko:'카테고리 이미지' },
  illustrationImage: { en:'AI illustration · Not the actual product', 'ms-MY':'Ilustrasi AI · Bukan produk sebenar', 'zh-CN':'AI示意图 · 非实际商品', 'zh-TW':'AI示意圖 · 非實際商品', ja:'AIイメージ · 実際の商品ではありません', ko:'AI 예시 이미지 · 실제 상품이 아닙니다' },
  commerceCue: { en:'Choose a combo, then make it yours with food and a drink.', 'ms-MY':'Pilih set, kemudian pilih makan dan air ikut selera.', 'zh-CN':'先选择套餐，再查看食物、饮料和预计总额。', 'zh-TW':'先看看兩個套餐，再挑選喜歡的搭配。', ja:'フードとドリンクを一つずつ選び、最後に内容を確認。', ko:'먹고 싶은 메뉴를 고른 뒤 예상 금액을 확인하세요.' },
  closeHelp: { en:'Close help', 'ms-MY':'Tutup panduan', 'zh-CN':'关闭帮助', 'zh-TW':'關閉說明', ja:'ヘルプを閉じる', ko:'도움말 닫기' },
  draftPreview: { en:'Local draft preview · Not published', 'ms-MY':'Pratonton draf tempatan · Belum diterbitkan', 'zh-CN':'本地草稿预览 · 尚未发布', 'zh-TW':'本機草稿預覽 · 尚未發布', ja:'ローカル下書きのプレビュー · 未公開', ko:'로컬 초안 미리보기 · 게시되지 않음' },
  baselinePreview: { en:'Draft unavailable · Showing baseline instead', 'ms-MY':'Draf tiada · Paparan asas ditunjukkan', 'zh-CN':'草稿不可用 · 显示原始配置', 'zh-TW':'草稿無法使用 · 顯示原始設定', ja:'下書きを利用できないため、元の設定を表示しています', ko:'초안을 사용할 수 없어 기본 설정을 표시합니다' },
  demoPricing: { en:'Example prices are unverified · Flavours are examples too; confirm availability and price with staff before payment.', 'ms-MY':'Harga belum disahkan · Perisa juga contoh; semak stok dan harga dengan staf sebelum membayar.', 'zh-CN':'示例价格尚未确认 · 口味也是示例；付款前请向店员确认库存和价格。', 'zh-TW':'範例價格尚未確認 · 口味也是範例；付款前請向店員確認庫存及價格。', ja:'参考価格は未確認です · 種類も例です。お支払い前に在庫と価格をスタッフにご確認ください。', ko:'예시 가격은 확인되지 않았어요 · 맛도 예시이므로 결제 전 직원에게 재고와 가격을 확인해 주세요.' },
  demoPrice: { en:'Price', 'ms-MY':'Harga', 'zh-CN':'价格', 'zh-TW':'價格', ja:'価格', ko:'가격' },
  comboDrinks: { en:'Choose a combo drink', 'ms-MY':'Pilih air combo', 'zh-CN':'选择套餐饮料', 'zh-TW':'選擇組合飲料', ja:'セットのドリンクを選択', ko:'콤보 음료 선택' },
  replaceDrink: { en:'Choose one of these instead of the other drink.', 'ms-MY':'Pilih salah satu sebagai ganti air yang lain.', 'zh-CN':'选择其中一款替换其他饮料。', 'zh-TW':'選擇其中一款取代其他飲料。', ja:'他のドリンクの代わりに1つ選べます。', ko:'다른 음료 대신 하나를 선택하세요.' },
  premiumUpgrade: { en:'Premium drink prices include an upgrade charge.', 'ms-MY':'Harga air premium termasuk caj naik taraf.', 'zh-CN':'高级饮料价格包含升级费用。', 'zh-TW':'升級飲料價格包含升級費用。', ja:'プレミアムドリンクの価格には追加料金が含まれます。', ko:'프리미엄 음료 가격에는 업그레이드 요금이 포함돼요.' },
  heroAction: { en:'Choose your combo', 'ms-MY':'Pilih combo anda', 'zh-CN':'选择你的套餐', 'zh-TW':'選擇你的組合', ja:'セットを選ぶ', ko:'콤보 선택하기' },
  trustLabel: { en:'Preview prices · Confirm with staff', 'ms-MY':'Harga pratonton · Sahkan dengan staf', 'zh-CN':'示例价格 · 请向店员确认', 'zh-TW':'示例價格 · 請向店員確認', ja:'参考価格 · スタッフに確認', ko:'예시 가격 · 직원에게 확인' },
  trustDetails: { en:'Prices and availability are not final until staff confirm them. Product artwork is illustrative unless identified as an approved product image.', 'ms-MY':'Harga dan stok hanya muktamad selepas disahkan staf. Gambar produk hanyalah ilustrasi kecuali dinyatakan sebagai gambar sebenar yang diluluskan.', 'zh-CN':'价格与库存需由店员确认后才算最终结果。除非特别标注为已核准商品图片，否则图片仅供示意。', 'zh-TW':'價格與庫存需經店員確認。除非特別標示為已核准商品照片，否則圖片僅供示意。', ja:'価格と在庫はスタッフの確認後に確定します。承認済み商品写真と明記されない画像はイメージです。', ko:'가격과 재고는 직원 확인 후 확정됩니다. 승인된 상품 사진으로 표시되지 않은 이미지는 예시입니다.' },
  currencyUtility: { en:'Currency', 'ms-MY':'Mata wang', 'zh-CN':'显示货币', 'zh-TW':'顯示貨幣', ja:'表示通貨', ko:'표시 통화' },
  compactIllustration: { en:'AI preview', 'ms-MY':'Pratonton AI', 'zh-CN':'AI示意', 'zh-TW':'AI示意', ja:'AIイメージ', ko:'AI 예시' },
  includedCombo: { en:'Included in combo', 'ms-MY':'Termasuk dalam combo', 'zh-CN':'套餐内包含', 'zh-TW':'組合內包含', ja:'セットに含まれます', ko:'콤보에 포함' },
  premiumCharge: { en:'Upgrade', 'ms-MY':'Naik taraf', 'zh-CN':'升级', 'zh-TW':'升級', ja:'アップグレード', ko:'업그레이드' },
  choicesReady: { en:'Your choices', 'ms-MY':'Pilihan anda', 'zh-CN':'你的选择', 'zh-TW':'你的選擇', ja:'選んだ商品', ko:'선택한 상품' },
  priceDetails: { en:'Price details', 'ms-MY':'Butiran harga', 'zh-CN':'价格明细', 'zh-TW':'價格明細', ja:'価格の詳細', ko:'가격 상세' },
  itemPriceTerms: { en:'Prices apply only to eligible combos. Staff confirm availability and the final price.', 'ms-MY':'Harga hanya untuk combo yang layak. Staff akan sahkan stok dan harga akhir.', 'zh-CN':'价格仅适用于符合条件的套餐。最终价格和库存请向店员确认。', 'zh-TW':'價格僅適用於符合條件的組合。最終價格和庫存請向店員確認。', ja:'価格は対象セットにのみ適用されます。最終価格と在庫はスタッフにご確認ください。', ko:'가격은 해당 콤보에만 적용됩니다. 최종 가격과 재고는 직원에게 확인하세요.' },
  switchPromo: { en:'Switch to {name}', 'ms-MY':'Tukar ke {name}', 'zh-CN':'切换到 {name}', 'zh-TW':'切換至 {name}', ja:'{name} に切り替える', ko:'{name}(으)로 변경' },
  switchPrompt: { en:'Switch to {name}? Your current selections will be cleared.', 'ms-MY':'Tukar ke {name}? Pilihan semasa akan dikosongkan.', 'zh-CN':'切换到 {name}？当前选择将被清除。', 'zh-TW':'切換至 {name}？目前選項將會清除。', ja:'{name} に切り替えますか？現在の選択は消去されます。', ko:'{name}(으)로 변경할까요? 현재 선택이 지워집니다.' },
  chooseVariant: { en:'Choose a flavour', 'ms-MY':'Pilih perisa', 'zh-CN':'选择口味', 'zh-TW':'選擇口味', ja:'種類を選択', ko:'맛 선택' },
  closeVariant: { en:'Close flavour choices', 'ms-MY':'Tutup pilihan perisa', 'zh-CN':'关闭口味选择', 'zh-TW':'關閉口味選擇', ja:'種類の選択を閉じる', ko:'맛 선택 닫기' }
};
const experienceCopy = (key) => LOCAL_PERSONALITIES[state.language]?.experience?.[key] ?? BASE_EXPERIENCE_COPY[key]?.[state.language] ?? BASE_EXPERIENCE_COPY[key]?.en ?? key;
const discoveryCopy = (key) => DISCOVERY_COPY[state.language]?.[key] ?? DISCOVERY_COPY.en[key] ?? key;
const handoffCopy = (key) => CASHIER_HANDOFF_COPY[state.language]?.[key] ?? CASHIER_HANDOFF_COPY.en[key] ?? key;
const voiceCopy = (key) => VOICE_COPY[state.language]?.[key] ?? VOICE_COPY.en[key] ?? key;
const voiceModeCopy = (key) => VOICE_MODE_COPY[state.language]?.[key] ?? VOICE_MODE_COPY.en[key] ?? key;
const savedComboCopy = (key) => SAVED_COMBO_COPY[state.language]?.[key] ?? SAVED_COMBO_COPY.en?.[key] ?? key;
const productText = (item) => {
  if (!item) return { name: '', detail: '', original: '' };
  const managed = item.translations?.[state.language];
  const local = CASUAL_PRODUCT_COPY[item.id]?.[state.language] || PRODUCT_COPY[item.id]?.[state.language];
  const name = managed?.name || local?.name || item.name;
  const detail = managed?.detail || local?.detail || PRODUCT_DESCRIPTION_COPY[item.id]?.[state.language] || item.detail || '';
  return { name, detail, original: name !== item.name ? item.name : '' };
};

function discoveryCatalog() {
  const entries = new Map();
  const promotionIds = Object.keys(PROMOTIONS);
  for (const promotionId of promotionIds) {
    const current = promotionView(promotionId);
    if (!current) continue;
    const groups = [
      { role: 'food', kind: 'food', items: current.foods || [] },
      { role: 'includedDrink', kind: 'drinks', items: current.drinks || [] },
      { role: 'premiumReplacement', kind: 'drinks', items: current.premiumDrinks || [] },
      { role: 'optionalSide', kind: 'snacks', items: current.sideSnacks || [] },
    ];
    for (const group of groups) {
      for (const item of group.items) {
        const key = `${group.role}:${item.id}`;
        if (!entries.has(key)) entries.set(key, { key, item, role: group.role, kind: group.kind, contexts: [] });
        const entry = entries.get(key);
        if (!entry.contexts.some((context) => context.promotionId === promotionId)) {
          entry.contexts.push({ promotionId, promotionName: current.name, role: group.role });
        }
        if (!entry.item.image && item.image) entry.item = item;
      }
    }
  }
  return [...entries.values()].sort((a,b) => {
    const rank = {food:0,drinks:1,snacks:2};
    return rank[a.kind] - rank[b.kind] || productText(a.item).name.localeCompare(productText(b.item).name, state.language);
  });
}

function discoveryRoleLabel(role) {
  if (role === 'food') return discoveryCopy('food');
  if (role === 'includedDrink') return discoveryCopy('included');
  if (role === 'premiumReplacement') return discoveryCopy('premium');
  return discoveryCopy('side');
}

function quickPickCopy(key) {
  const copy = QUICK_PICK_COPY[state.language] || QUICK_PICK_COPY.en;
  const value = copy[key] || QUICK_PICK_COPY.en[key];
  return typeof value === 'string' ? value : '';
}

function quickPickTagLabel(tag) {
  const copy = QUICK_PICK_COPY[state.language] || QUICK_PICK_COPY.en;
  return copy.tags?.[tag] || QUICK_PICK_COPY.en.tags[tag] || tag;
}

function quickPickCandidates(promotion, step) {
  return getQuickPickCandidates(promotion, step);
}

function quickPickIsAvailable(promotion, step) {
  if (STORE_CONFIG?.customerExperience?.quickPick?.enabled !== true) return false;
  return getQuickPickPreferences(quickPickCandidates(promotion, step)).length > 0;
}

function renderQuickPickDialogContent(promotion, step) {
  const candidates = quickPickCandidates(promotion, step);
  const preferences = getQuickPickPreferences(candidates);
  const selected = preferences.includes(quickPickDialogState?.preference) ? quickPickDialogState.preference : '';
  const matches = selected ? getQuickPickMatches(candidates, selected) : [];
  const results = matches.map(({ item, role }) => {
    const copy = productText(item);
    const roleLabel = discoveryRoleLabel(role);
    const imageDisclosure = item.imageKind === 'illustration'
      ? `<span class="quick-pick-image-note">${escapeHtml(discoveryCopy('illustration'))}</span>`
      : item.imageKind === 'category' ? `<span class="quick-pick-image-note">${escapeHtml(experienceCopy('categoryImage'))}</span>` : '';
    return `<article class="quick-pick-result">
      <div class="quick-pick-result-media">${discoveryThumb(item, copy.name)}${imageDisclosure}</div>
      <div class="quick-pick-result-copy"><span class="quick-pick-result-role">${escapeHtml(roleLabel)}</span><h3>${escapeHtml(copy.name)}</h3>${copy.detail ? `<p>${escapeHtml(copy.detail)}</p>` : ''}<p class="quick-pick-match-reason">${escapeHtml(quickPickCopy('reason'))}: ${escapeHtml(quickPickTagLabel(selected))}</p>
        <button type="button" class="quick-pick-choose" data-action="quick-pick-select" data-item-id="${escapeHtml(item.id)}" data-role="${escapeHtml(role)}" aria-label="${escapeHtml(quickPickCopy('choose'))}: ${escapeHtml(copy.name)}">${escapeHtml(quickPickCopy('choose'))}</button>
      </div>
    </article>`;
  }).join('');
  const preferenceButtons = preferences.map((tag) => `<button type="button" class="quick-pick-preference" data-action="quick-pick-filter" data-preference="${escapeHtml(tag)}" data-selected-preference="${selected === tag}" aria-pressed="${selected === tag}">${escapeHtml(quickPickTagLabel(tag))}</button>`).join('');
  const emptyResults = selected
    ? `<p class="quick-pick-empty" role="status">${escapeHtml(quickPickCopy('noMatches'))}</p>`
    : `<p class="quick-pick-empty">${escapeHtml(quickPickCopy('selectPreference'))}</p>`;
  return `<div class="quick-pick-dialog-shell">
    <div class="quick-pick-dialog-top"><span>${escapeHtml(quickPickCopy(step === 0 ? 'openFood' : 'openDrink'))}</span><button type="button" class="quick-pick-close" data-action="quick-pick-close" aria-label="${escapeHtml(quickPickCopy('close'))}">×</button></div>
    <h2 id="quickPickTitle">${escapeHtml(quickPickCopy('title'))}</h2><p class="quick-pick-dialog-prompt">${escapeHtml(quickPickCopy('prompt'))}</p>
    <div class="quick-pick-preferences" role="group" aria-label="${escapeHtml(quickPickCopy('selectPreference'))}">${preferenceButtons}</div>
    <div class="quick-pick-results" aria-live="polite" aria-atomic="true">${results || emptyResults}</div>
    <button type="button" class="quick-pick-browse-all" data-action="quick-pick-browse">${escapeHtml(quickPickCopy('browseAll'))}</button>
  </div>`;
}

function renderQuickPickEntry(promotion, step) {
  if (!quickPickIsAvailable(promotion, step)) return '';
  const label = quickPickCopy(step === 0 ? 'openFood' : 'openDrink');
  return `<button type="button" class="quick-pick-entry" data-action="open-quick-pick" data-step="${step}" aria-haspopup="dialog" aria-controls="quickPickDialog">✦ ${escapeHtml(label)}</button>`;
}

function renderQuickPickDialog(promotion, step) {
  if (!quickPickIsAvailable(promotion, step)) return '';
  return `<dialog class="quick-pick-dialog" id="quickPickDialog" aria-labelledby="quickPickTitle">${renderQuickPickDialogContent(promotion, step)}</dialog>`;
}

function discoveryThumb(item, alt = '') {
  const fallbackIcon = item?.icon || (item?.category === 'drinks' ? '🥤' : item?.category === 'snacks' ? '🍪' : '🍽️');
  if (item?.image) return `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(alt)}" data-fallback-icon="${escapeHtml(fallbackIcon)}" loading="lazy">`;
  return `<span class="discovery-emoji" aria-hidden="true">${escapeHtml(fallbackIcon)}</span>`;
}

function renderDiscoveryCard(entry) {
  const copy = productText(entry.item);
  const promoLabels = entry.contexts.map((context) => context.promotionName).join(' · ');
  const searchText = [copy.name, copy.detail, copy.original, entry.item.name, entry.item.detail, promoLabels].filter(Boolean).join(' ');
  const imageDisclosure = entry.item.imageKind === 'illustration'
    ? `<span class="discovery-image-note">${escapeHtml(discoveryCopy('illustration'))}</span>`
    : entry.item.imageKind === 'category' ? `<span class="discovery-image-note">${escapeHtml(experienceCopy('categoryImage'))}</span>` : '';
  return `<article class="discovery-card" data-discovery-card data-voice-asset-id="product_${escapeHtml(entry.item.id)}" data-kind="${entry.kind}" data-promotions="${entry.contexts.map((context) => context.promotionId).join(' ')}" data-search="${escapeHtml(searchText)}">
    <div class="discovery-card-media">${discoveryThumb(entry.item, copy.name)}${imageDisclosure}<span class="discovery-category">${escapeHtml(discoveryRoleLabel(entry.role))}</span></div>
    <div class="discovery-card-body"><h3>${escapeHtml(copy.name)}</h3>${copy.original ? `<small class="discovery-original">${escapeHtml(copy.original)}</small>` : ''}<p>${escapeHtml(copy.detail || '')}</p><div class="discovery-card-meta"><span>${escapeHtml(discoveryCopy('eligibleIn'))}</span><strong>${escapeHtml(promoLabels)}</strong></div><button type="button" class="discovery-detail-button" aria-label="${escapeHtml(discoveryCopy('details'))}: ${escapeHtml(copy.name)}" data-voice-readable-control data-action="discovery-details" data-discovery-key="${escapeHtml(entry.key)}">${escapeHtml(discoveryCopy('details'))}<span aria-hidden="true">↗</span></button></div>
  </article>`;
}

function renderProductDiscovery() {
  const entries = discoveryCatalog();
  const cards = entries.map(renderDiscoveryCard).join('');
  const categoryOptions = [
    ['all', discoveryCopy('all')], ['food', discoveryCopy('food')], ['drinks', discoveryCopy('drinks')], ['snacks', discoveryCopy('snacks')],
  ].map(([value,label]) => `<option value="${value}" ${discoveryState.category === value ? 'selected' : ''}>${escapeHtml(label)}</option>`).join('');
  const promoOptions = [
    ['all', discoveryCopy('allPromos')], ['7savers', discoveryCopy('savers')], ['7meals', discoveryCopy('meals')],
  ].map(([value,label]) => `<option value="${value}" ${discoveryState.promotion === value ? 'selected' : ''}>${escapeHtml(label)}</option>`).join('');
  return `<section class="product-discovery" data-voice-asset-id="discovery_intro" aria-labelledby="discoveryHeading">
    <div class="discovery-heading"><div><span class="section-kicker">STORE 3331 · DISCOVER</span><h2 id="discoveryHeading">${escapeHtml(discoveryCopy('title'))}</h2><p>${escapeHtml(discoveryCopy('intro'))}</p></div><span class="discovery-count" data-discovery-count aria-live="polite">${escapeHtml(discoveryCopy('resultCount').replace('{count}', String(entries.length)))}</span></div>
    <details class="discovery-browser" id="discoveryBrowser"><summary><span class="discovery-summary-icon" aria-hidden="true">⌕</span><span>${escapeHtml(discoveryCopy('browse'))}</span><span class="discovery-summary-arrow" aria-hidden="true">＋</span></summary>
      <div class="discovery-tools"><label class="discovery-search"><span>${escapeHtml(discoveryCopy('search'))}</span><input type="search" id="discoverySearch" autocomplete="off" placeholder="${escapeHtml(discoveryCopy('searchPlaceholder'))}" value="${escapeHtml(discoveryState.query)}"></label>
        <label class="discovery-filter"><span>${escapeHtml(discoveryCopy('category'))}</span><select id="discoveryCategory">${categoryOptions}</select></label>
        <label class="discovery-filter"><span>${escapeHtml(discoveryCopy('promotion'))}</span><select id="discoveryPromotion">${promoOptions}</select></label>
      </div>
      <div class="discovery-grid" id="discoveryGrid">${cards}</div>
      <p class="discovery-empty" id="discoveryEmpty" hidden>${escapeHtml(discoveryCopy('noResults'))}</p>
      <p class="discovery-availability">${escapeHtml(discoveryCopy('availabilityNote'))}</p>
    </details>
    <dialog class="discovery-dialog" id="discoveryDialog" aria-labelledby="discoveryDialogTitle"></dialog>
  </section>`;
}

function updateDiscoveryFilters() {
  const grid = app.querySelector('#discoveryGrid');
  if (!grid) return;
  const query = String(discoveryState.query || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  let visible = 0;
  for (const card of grid.querySelectorAll('[data-discovery-card]')) {
    const name = String(card.dataset.search || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    const queryMatch = !query || name.includes(query);
    const categoryMatch = discoveryState.category === 'all' || card.dataset.kind === discoveryState.category;
    const promoMatch = discoveryState.promotion === 'all' || (card.dataset.promotions || '').split(' ').includes(discoveryState.promotion);
    const show = queryMatch && categoryMatch && promoMatch;
    card.hidden = !show;
    if (show) visible += 1;
  }
  const count = app.querySelector('[data-discovery-count]');
  if (count) count.textContent = discoveryCopy('resultCount').replace('{count}', String(visible));
  const empty = app.querySelector('#discoveryEmpty');
  if (empty) empty.hidden = visible > 0;
}

function showDiscoveryDetails(key, trigger = document.activeElement) {
  const entry = discoveryCatalog().find((candidate) => candidate.key === key);
  const dialog = app.querySelector('#discoveryDialog');
  if (!entry || !dialog) return;
  const copy = productText(entry.item);
  const promoButtons = entry.contexts.map((context) => `<button type="button" class="primary-button discovery-use-button" data-action="discovery-use" data-voice-readable-control data-voice-asset-id="product_${escapeHtml(entry.item.id)}" data-promotion-id="${escapeHtml(context.promotionId)}" data-role="${escapeHtml(context.role)}" data-item-id="${escapeHtml(entry.item.id)}">${escapeHtml(discoveryCopy('useCombo'))} · ${escapeHtml(context.promotionName)}</button>`).join('');
  voiceCompanion.stop();
  discoveryReturnFocus = trigger;
  dialog.addEventListener('close', () => { if (discoveryReturnFocus?.isConnected) discoveryReturnFocus.focus({ preventScroll: true }); discoveryReturnFocus = null; }, { once: true });
  dialog.innerHTML = `<div class="discovery-dialog-shell"><div class="discovery-dialog-top"><span>${escapeHtml(discoveryRoleLabel(entry.role))}</span><button type="button" class="discovery-dialog-close" data-action="discovery-close" aria-label="${escapeHtml(discoveryCopy('close'))}">×</button></div><div class="discovery-dialog-media">${discoveryThumb(entry.item, copy.name)}${entry.item.imageKind === 'illustration' ? `<small>${escapeHtml(discoveryCopy('illustration'))}</small>` : ''}</div><div class="discovery-dialog-copy" data-voice-asset-id="product_${escapeHtml(entry.item.id)}"><h2 id="discoveryDialogTitle">${escapeHtml(copy.name)}</h2>${copy.original ? `<p class="discovery-original">${escapeHtml(discoveryCopy('officialName'))}: ${escapeHtml(copy.original)}</p>` : ''}<p>${escapeHtml(copy.detail || '')}</p><div class="discovery-dialog-context"><small>${escapeHtml(discoveryCopy('eligibleIn'))}</small><strong>${escapeHtml(entry.contexts.map((context) => context.promotionName).join(' · '))}</strong></div><p class="discovery-availability">${escapeHtml(discoveryCopy('availabilityNote'))}</p>${voiceControlsMarkup(`product_${entry.item.id}`)}<div class="discovery-dialog-actions">${promoButtons}</div></div></div>`;
  if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open','');
  updateVoiceControls();
}

function useDiscoveryProduct(promotionId, role, itemId) {
  const current = promotionView(promotionId);
  if (!current) return;
  const groups = { food: current.foods, includedDrink: current.drinks, premiumReplacement: current.premiumDrinks, optionalSide: current.sideSnacks };
  if (!(groups[role] || []).some((item) => item.id === itemId)) return;
  state.promotionId = promotionId;
  state.page = 'builder';
  resetSelection();
  if (role === 'food') state.foodId = itemId;
  if (role === 'includedDrink') { state.drinkId = itemId; state.drinkIsPremium = false; }
  if (role === 'premiumReplacement') { state.drinkId = itemId; state.drinkIsPremium = true; }
  if (role === 'optionalSide') state.sideId = itemId;
  state.step = 0;
  pushRoute();
  render();
  if (!reducedMotionEnabled() && !accessibilityPreferences.simpleMode) window.immersiveMotion?.transition(promotionId, current.name);
  focusPageHeading();
  scrollToTop();
}

function discoveryVoiceText(key) {
  const entry = discoveryCatalog().find((candidate) => candidate.key === key);
  if (!entry) return voiceScreenText();
  const copy = productText(entry.item);
  return [copy.name, copy.detail, discoveryRoleLabel(entry.role), `${discoveryCopy('eligibleIn')} ${entry.contexts.map((context) => context.promotionName).join(', ')}`, discoveryCopy('availabilityNote')].filter(Boolean).join('. ');
}

function voiceScreenText() {
  const p = state.promotionId ? promo() : null;
  if (state.page === 'home') {
    return [t('welcome'), t('intro'), t('helpTitle'), t('helpStep1'), t('helpStep2'), t('helpStep3'),
      ...Object.values(PROMOTIONS).map((promotion) => `${promotion.name}. ${promotion.offer || ''}`),
      discoveryCopy('title'), discoveryCopy('intro')].filter(Boolean).join('. ');
  }
  if (!p) return t('intro');
  if (state.page === 'cashier') {
    return [t('cashierTitle'), `${t('selectedFood')}: ${productText(foodChoice()).name}`, `${t('selectedDrink')}: ${productText(drinkChoice()).name}`, `${t('selectedSide')}: ${productText(sideChoice()).name || t('noSide')}`, `${priceCopy().estimated}: ${moneyOrPending(total())}`, t('cashierHint'), discoveryCopy('availabilityNote')].join('. ');
  }
  if (state.step === 0) return [`${p.name} ${p.version}`, t('chooseFood'), t('chooseFoodHint'), ...(p.foods || []).map((item) => `${productText(item).name}. ${productText(item).detail}`), t('tapHint')].join('. ');
  if (state.step === 1) return [`${p.name} ${p.version}`, t('chooseDrink'), t('chooseDrinkHint'), ...(p.drinks || []).map((item) => `${productText(item).name}. ${productText(item).detail}`), ...(p.premiumDrinks || []).map((item) => `${productText(item).name}. ${productText(item).detail}`), t('tapHint')].join('. ');
  return [`${p.name} ${p.version}`, t('addOnsTitle'), t('addOnsHint'), ...(p.sideSnacks || []).map((item) => `${productText(item).name}. ${productText(item).detail}`), t('showCashier'), t('cashierHint')].join('. ');
}

function voiceControlsMarkup(assetId = '') {
  if (VOICE_COMPANION_DEFERRED) return '';
  const current = voiceCompanion.state;
  const active = ['loading','playing','paused'].includes(current) && (!assetId || voiceCompanion.currentAssetId === assetId);
  const buttonLabel = current === 'paused' && active ? voiceCopy('resume') : active ? voiceCopy('pause') : voiceCopy('listen');
  const status = current === 'loading' ? voiceModeCopy('audioLoading') : current === 'playing' ? voiceModeCopy('audioPlaying') : current === 'paused' ? voiceModeCopy('audioPaused') : current === 'finished' ? voiceModeCopy('audioFinished') : current === 'unavailable' ? voiceModeCopy('audioUnavailable') : current === 'error' || current === 'manifest-unavailable' ? voiceModeCopy('audioUnavailable') : '';
  return `<div class="voice-controls" data-voice-controls data-voice-asset-id="${escapeHtml(assetId)}"><button type="button" class="voice-read-button" data-action="voice-toggle" data-voice-asset-id="${escapeHtml(assetId)}" ${active ? '' : ''} aria-label="${escapeHtml(buttonLabel)}"><span aria-hidden="true">${active ? 'Ⅱ' : '◖))'}</span><span data-voice-label>${escapeHtml(buttonLabel)}</span></button><button type="button" class="voice-stop-button" data-action="voice-stop" ${active ? '' : 'hidden'}>${escapeHtml(voiceCopy('stop'))}</button><span class="voice-live" data-voice-status role="status" aria-live="polite">${escapeHtml(status)}</span></div>`;
}

function updateVoiceControls() {
  for (const controls of app.querySelectorAll('[data-voice-controls]')) {
    const toggle = controls.querySelector('[data-action="voice-toggle"]');
    const stop = controls.querySelector('[data-action="voice-stop"]');
    const label = controls.querySelector('[data-voice-label]');
    const status = controls.querySelector('[data-voice-status]');
    const assetId = toggle?.dataset.voiceAssetId || controls.dataset.voiceAssetId || '';
    const active = ['loading','playing','paused'].includes(voiceCompanion.state) && (!assetId || voiceCompanion.currentAssetId === assetId);
    if (label) label.textContent = voiceCompanion.state === 'paused' && active ? voiceCopy('resume') : active ? voiceCopy('pause') : voiceCopy('listen');
    if (toggle) {
      toggle.setAttribute('aria-label', label?.textContent || voiceCopy('listen'));
      toggle.setAttribute('aria-pressed', String(active));
      toggle.querySelector('[aria-hidden="true"]')?.replaceChildren(document.createTextNode(active ? 'Ⅱ' : '◖))'));
    }
    if (stop) stop.hidden = !active;
    if (status) status.textContent = voiceStatusText();
  }
  const readPage = app.querySelector('#voiceReadEntire');
  const touch = app.querySelector('#voiceTouchToggle');
  const stopAll = app.querySelector('#voiceStopAll');
  const modeStatus = app.querySelector('#voiceModeStatus');
  if (touch) {
    touch.setAttribute('aria-pressed', String(voiceCompanion.touchMode));
    touch.textContent = voiceCompanion.touchMode ? voiceModeCopy('touchOn') : voiceModeCopy('touchRead');
  }
  if (stopAll) stopAll.hidden = !['loading','playing','paused'].includes(voiceCompanion.state);
  if (readPage) readPage.disabled = !voiceCompanion.audio;
  if (modeStatus) modeStatus.textContent = voiceStatusText() || (voiceCompanion.touchMode ? voiceModeCopy('audioUnavailable') : voiceModeCopy('modeHint'));
}

function voiceStatusText() {
  if (voiceCompanion.state === 'loading') return voiceModeCopy('audioLoading');
  if (voiceCompanion.state === 'playing') return voiceModeCopy('audioPlaying');
  if (voiceCompanion.state === 'paused') return voiceModeCopy('audioPaused');
  if (voiceCompanion.state === 'finished') return voiceCompanion.detail?.startsWith('some-audio-unavailable:') ? voiceModeCopy('audioPartial') : voiceModeCopy('audioFinished');
  if (['unavailable','error','manifest-unavailable','unsupported'].includes(voiceCompanion.state)) return voiceModeCopy('audioUnavailable');
  return '';
}

function visibleVoiceAssetIds() {
  const elements = [...app.querySelectorAll('[data-voice-asset-id]')];
  const ids = [];
  const seen = new Set();
  for (const element of elements) {
    if (element.matches('[data-voice-controls], [data-action^="voice-"]')) continue;
    if (element.closest('[hidden], dialog:not([open]), details:not([open]), [aria-hidden="true"]')) continue;
    const style = getComputedStyle(element);
    if (style.display === 'none' || style.visibility === 'hidden') continue;
    const id = element.dataset.voiceAssetId;
    if (id && !seen.has(id)) { seen.add(id); ids.push(id); }
  }
  return ids;
}

function voiceModeToolbar() {
  if (VOICE_COMPANION_DEFERRED) return '';
  return `<section class="voice-mode-toolbar" aria-label="${escapeHtml(voiceModeCopy('readPage'))}">
    <div class="voice-mode-actions">
      <button type="button" id="voiceReadEntire" class="voice-mode-button voice-mode-button-primary" data-action="voice-read-page">▶ ${escapeHtml(voiceModeCopy('readPage'))}</button>
      <button type="button" id="voiceTouchToggle" class="voice-mode-button" data-action="voice-touch-toggle" aria-pressed="${voiceCompanion.touchMode}">${escapeHtml(voiceCompanion.touchMode ? voiceModeCopy('touchOn') : voiceModeCopy('touchRead'))}</button>
      <button type="button" id="voiceStopAll" class="voice-mode-stop" data-action="voice-stop" hidden>${escapeHtml(voiceModeCopy('stopReading'))}</button>
    </div>
    <small id="voiceModeStatus" role="status" aria-live="polite">${escapeHtml(voiceStatusText() || voiceModeCopy('modeHint'))}</small>
  </section>`;
}

if (VOICE_COMPANION_DEFERRED) voiceCompanion.setTouchMode(false);
voiceCompanion.onState = () => updateVoiceControls();
voiceCompanion.ready.then(() => updateVoiceControls());
const announce = (message) => {
  state.liveMessage = message;
  const live = document.querySelector('#globalLiveRegion');
  if (live && message) live.textContent = message;
};

function accessibilityCopy() { return ACCESSIBILITY_COPY[state.language] || ACCESSIBILITY_COPY.en; }
function refreshAccessibilityCopy() {
  const copy = accessibilityCopy();
  const text = {
    accessibilityTitle: copy.title, accessibilityIntro: copy.intro,
    a11yTextSizeLabel: copy.textSize,
    a11yHighContrastLabel: copy.highContrast, a11yHighContrastHint: copy.highContrastHint,
    a11ySimpleModeLabel: copy.simpleMode, a11ySimpleModeHint: copy.simpleModeHint,
    a11yReduceMotionLabel: copy.reduceMotion, a11yReduceMotionHint: copy.reduceMotionHint,
    accessibilityReset: copy.reset,
  };
  for (const [id, value] of Object.entries(text)) {
    const node = document.getElementById(id);
    if (node) node.textContent = value;
  }
  const trigger = document.getElementById('accessibilityOpen');
  if (trigger) { trigger.setAttribute('aria-label', copy.open); trigger.title = copy.open; }
  const skip = document.querySelector('.skip-link');
  if (skip) skip.textContent = copy.skip;
  const brandHome = document.getElementById('brandHome');
  if (brandHome && copy.home) brandHome.setAttribute('aria-label', copy.home);
  const offlineStatus = document.getElementById('offlineCompanionBar');
  if (offlineStatus && copy.offlineStatus) offlineStatus.setAttribute('aria-label', copy.offlineStatus);
  const size = document.getElementById('a11yTextSize');
  if (size) {
    size.setAttribute('aria-label', copy.textSize);
    const options = size.options;
    [copy.normal, copy.large, copy.larger].forEach((label, index) => { if (options[index]) options[index].textContent = label; });
  }
  const close = document.getElementById('accessibilityClose');
  if (close) close.setAttribute('aria-label', copy.close);
  syncAccessibilityControls();
}
function syncAccessibilityControls() {
  const size = document.getElementById('a11yTextSize');
  const contrast = document.getElementById('a11yHighContrast');
  const simple = document.getElementById('a11ySimpleMode');
  const motion = document.getElementById('a11yReduceMotion');
  if (size) size.value = accessibilityPreferences.textSize;
  if (contrast) contrast.checked = accessibilityPreferences.highContrast;
  if (simple) simple.checked = accessibilityPreferences.simpleMode;
  if (motion) motion.checked = reducedMotionEnabled();
}
function updateAccessibilityPreferences(announceUpdate = true) {
  applyAccessibilityPreferences(accessibilityPreferences);
  window.dispatchEvent(new CustomEvent('companion:accessibility', { detail: { ...accessibilityPreferences, reduceMotion: reducedMotionEnabled() } }));
  if (reducedMotionEnabled()) window.immersiveMotion?.clearTransition();
  const saved = saveAccessibilityPreferences(accessibilityPreferences);
  syncAccessibilityControls();
  if (state.page === 'home') {
    if (reducedMotionEnabled() || accessibilityPreferences.simpleMode) stopPromoMixRotation();
    else requestAnimationFrame(startPromoMixRotation);
  }
  if (announceUpdate) {
    const status = document.getElementById('accessibilityStatus');
    const message = saved ? accessibilityCopy().saved : accessibilityCopy().sessionOnly;
    if (status) status.textContent = message;
    announce(message);
  }
}
function setupAccessibilitySettings() {
  const dialog = document.getElementById('accessibilityDialog');
  const trigger = document.getElementById('accessibilityOpen');
  const close = document.getElementById('accessibilityClose');
  const size = document.getElementById('a11yTextSize');
  const contrast = document.getElementById('a11yHighContrast');
  const simple = document.getElementById('a11ySimpleMode');
  const motion = document.getElementById('a11yReduceMotion');
  const reset = document.getElementById('accessibilityReset');
  trigger?.addEventListener('click', () => {
    accessibilityReturnFocus = trigger;
    refreshAccessibilityCopy();
    if (dialog?.showModal) dialog.showModal();
    else dialog?.setAttribute('open', '');
    requestAnimationFrame(() => size?.focus({ preventScroll: true }));
  });
  const returnFocus = () => {
    if (accessibilityReturnFocus?.isConnected) accessibilityReturnFocus.focus({ preventScroll: true });
    accessibilityReturnFocus = null;
  };
  close?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('close', returnFocus);
  dialog?.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  size?.addEventListener('change', () => {
    accessibilityPreferences.textSize = ['normal','large','larger'].includes(size.value) ? size.value : 'normal';
    updateAccessibilityPreferences();
  });
  contrast?.addEventListener('change', () => { accessibilityPreferences.highContrast = contrast.checked; updateAccessibilityPreferences(); });
  simple?.addEventListener('change', () => { accessibilityPreferences.simpleMode = simple.checked; updateAccessibilityPreferences(); });
  motion?.addEventListener('change', () => { accessibilityPreferences.reduceMotion = motion.checked; updateAccessibilityPreferences(); });
  reset?.addEventListener('click', () => {
    accessibilityPreferences = { ...ACCESSIBILITY_DEFAULTS };
    updateAccessibilityPreferences();
  });
  const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  motionQuery?.addEventListener?.('change', () => {
    if (accessibilityPreferences.reduceMotion === null) {
      applyAccessibilityPreferences(accessibilityPreferences);
      syncAccessibilityControls();
      window.dispatchEvent(new CustomEvent('companion:accessibility', { detail: { ...accessibilityPreferences, reduceMotion: reducedMotionEnabled() } }));
      if (state.page === 'home') {
        if (reducedMotionEnabled() || accessibilityPreferences.simpleMode) stopPromoMixRotation();
        else requestAnimationFrame(startPromoMixRotation);
      }
    }
  });
  refreshAccessibilityCopy();
}
const routeStepNames = ['food', 'drink', 'extras'];
function routeForState() {
  if (state.page === 'handoff' && state.handoffRouteHash) return state.handoffRouteHash;
  if (state.page === 'home' || !state.promotionId) return '#home';
  if (state.page === 'cashier') return `#${state.promotionId}/cashier`;
  return `#${state.promotionId}/${routeStepNames[state.step] || 'food'}`;
}
function pushRoute(replace = false) {
  const nextHash = routeForState();
  if (window.location.hash === nextHash) return;
  const url = `${window.location.pathname}${window.location.search}${nextHash}`;
  try {
    window.history[replace ? 'replaceState' : 'pushState']({ companionRoute: nextHash }, '', url);
  } catch {
    // Opaque-origin previews cannot use History API; in-app navigation remains available.
    // Static HTTP/HTTPS deployments retain full hash and browser-back navigation.
  }
}
function restoreRouteFromLocation(initial = false) {
  const raw = window.location.hash.replace(/^#/, '');
  if (raw.startsWith('handoff/')) {
    state.page = 'handoff';
    state.handoffRouteHash = `#${raw}`;
    state.handoffPayload = null;
    state.handoffSelection = [];
    state.handoffError = '';
    try {
      const payload = parseCustomerHandoffRoute(window.location.hash);
      const promotion = promotionView(payload.promotionId);
      if (!promotion) throw new Error('This selection refers to a promotion that is not available.');
      const roleItems = {
        food: promotion.foods,
        includedDrink: promotion.drinks,
        premiumReplacement: promotion.premiumDrinks,
        optionalSide: promotion.sideSnacks,
      };
      state.handoffSelection = payload.items.map(({ role, id }) => {
        const item = roleItems[role]?.find((candidate) => candidate.id === id);
        if (!item) throw new Error('A selected item is no longer available in this catalogue. Ask the customer to create a fresh code.');
        return { role, item };
      });
      state.handoffPayload = payload;
    } catch (error) {
      state.handoffError = error.message || 'This customer selection link could not be opened.';
    }
    return;
  }
  state.handoffRouteHash = '';
  state.handoffPayload = null;
  state.handoffSelection = [];
  state.handoffError = '';
  if (!raw || raw === 'home') {
    // An installed PWA may reopen at its start_url without the previous route hash.
    // Preserve a still-valid tab-scoped combo session instead of silently clearing it.
    if (initial && customerSessionRestored && state.promotionId && state.page !== 'home') return;
    const draft = currentDraft();
    if (draft) {
      resumeDraft = draft;
      clearActiveDraft();
    }
    state.page = 'home';
    return;
  }
  const [promotionId, destination] = raw.split('/');
  if (!PROMOTIONS[promotionId]) {
    const draft = currentDraft();
    if (draft) resumeDraft = draft;
    clearActiveDraft();
    state.page = 'home';
    pushRoute(true);
    return;
  }
  if (resumeDraft?.promotionId === promotionId) {
    applyDraft(resumeDraft);
    resumeDraft = null;
  } else if (state.promotionId && state.promotionId !== promotionId) {
    clearActiveDraft();
  }
  const canRestoreCashier = state.promotionId === promotionId && Boolean(state.foodId && state.drinkId);
  state.promotionId = promotionId;
  if (destination === 'cashier') {
    // Restore a cashier handoff when navigating within this session; a direct URL has no selection state.
    if (canRestoreCashier) { state.page = 'cashier'; state.step = 2; }
    else { state.page = 'builder'; state.step = 0; }
  } else {
    state.page = 'builder';
    state.step = Math.max(0, routeStepNames.indexOf(destination));
  }
}

const foodChoice = () => promo()?.foods.find((item) => item.id === state.foodId) ?? null;
const drinkChoice = () => {
  const p = promo();
  if (!p) return null;
  const list = state.drinkIsPremium ? p.premiumDrinks : p.drinks;
  return list.find((item) => item.id === state.drinkId) ?? null;
};
const sideChoice = () => promo()?.sideSnacks.find((item) => item.id === state.sideId) ?? null;
const itemPriceBadge = (p, role, id) => {
  const entry = p?.pricing?.itemPrices?.[role]?.[id];
  if (p?.pricing?.model === 'combo_remainder' && (role === 'includedDrink' || role === 'premiumReplacement')) {
    const amount = getComboRemainderDrinkPrice(p.pricing, state.foodId, role, id);
    return Number.isSafeInteger(amount) ? { ...entry, promoPriceSen: amount } : null;
  }
  if (p?.pricing?.model === 'combo_remainder' && role === 'optionalSide') {
    const amount = getComboSidePrice(p.pricing, id);
    return Number.isSafeInteger(amount) ? { ...entry, promoPriceSen: amount } : null;
  }
  return Number.isSafeInteger(entry?.promoPriceSen) ? entry : null;
};
const hasItemPrices = (p) => ['item_based', 'combo_remainder'].includes(p?.pricing?.model);
const pricingResult = () => {
  if (!state.promotionId || !STORE_CONFIG) return { ok:false, error:'Pricing configuration is not loaded.', totalSen:null, lines:[] };
  return calculatePromotionPrice(STORE_CONFIG, state.promotionId, {
    foodId: state.foodId,
    drinkId: state.drinkId,
    drinkRole: state.drinkIsPremium ? 'premiumReplacement' : 'includedDrink',
    sideId: state.sideId,
  }, { allowUnapprovedComparison: pricingDemo });
};
const total = () => {
  const p = STORE_CONFIG?.promotions?.[state.promotionId];
  if (hasItemPrices(p) && state.foodId && (state.page === 'builder' && state.step === 0 || !state.drinkId)) {
    return p.pricing.itemPrices?.food?.[state.foodId]?.promoPriceSen ?? null;
  }
  const result = pricingResult();
  if (result.ok) return result.totalSen;
  // Fixed-price combos can show their clearly labelled base combo price before all choices are made.
  if (p?.pricing?.model === 'fixed_combo' && Number.isSafeInteger(p.pricing.comboPriceSen)) return p.pricing.comboPriceSen;
  return null;
};
const priceCopy = () => {
  const copies = {
    included: { en:'Included', 'ms-MY':'Dah termasuk', 'zh-CN':'套餐已包含', 'zh-TW':'組合已包含', ja:'セットに含まれます', ko:'콤보에 포함' },
    adds: { en:'Adds', 'ms-MY':'Tambah', 'zh-CN':'另加', 'zh-TW':'另加', ja:'追加', ko:'추가' },
    combo: { en:'Fixed combo price', 'ms-MY':'Harga combo', 'zh-CN':'套餐固定价', 'zh-TW':'組合固定價', ja:'セット価格', ko:'콤보 고정 가격' },
    deal: { en:'Offer price', 'ms-MY':'Harga promosi', 'zh-CN':'优惠价', 'zh-TW':'優惠價', ja:'特別価格', ko:'행사 가격' },
    pending: { en:'Choose food + drink', 'ms-MY':'Pilih makanan + air', 'zh-CN':'选择食物和饮料', 'zh-TW':'選擇食物和飲料', ja:'フードとドリンクを選択', ko:'음식과 음료를 선택하세요' },
    comboOnly: { en:'This component price applies only with this eligible combo.', 'ms-MY':'Harga item ni khas bila ambil combo yang layak ya.', 'zh-CN':'此商品价格仅适用于符合条件的套餐。', 'zh-TW':'此商品價格僅適用於符合條件的組合。', ja:'この商品価格は対象セットと一緒に選んだ場合のみ適用されます。', ko:'이 상품 가격은 해당 콤보를 함께 선택할 때만 적용돼요.' },
    reducedFrom: { en:'Reduced from', 'ms-MY':'Turun daripada', 'zh-CN':'原价', 'zh-TW':'原價', ja:'通常価格', ko:'정상가' },
    comboIncluded: { en:'Included in the fixed combo price.', 'ms-MY':'Dah termasuk dalam harga combo.', 'zh-CN':'已包含在套餐固定价格中。', 'zh-TW':'已包含在組合固定價格中。', ja:'セット価格に含まれています。', ko:'콤보 가격에 포함돼 있어요.' },
    comboFixed: { en:'One fixed price covers the selected food and included drink.', 'ms-MY':'Satu harga combo cover makanan + air yang termasuk.', 'zh-CN':'固定套餐价已包含所选食物和饮料。', 'zh-TW':'固定組合價已包含所選食物和飲料。', ja:'選んだフードと対象ドリンクはセットの固定価格に含まれます。', ko:'선택한 음식과 포함 음료는 콤보 고정 가격에 포함돼요.' },
    premiumReplacementNote: { en:'Replaces the included drink; this is the extra charge.', 'ms-MY':'Ganti air yang termasuk; ini caj tambahan ya.', 'zh-CN':'此饮料替换套餐内饮料，并产生额外费用。', 'zh-TW':'此飲料取代組合內飲料，需另付費用。', ja:'セット対象ドリンクとの交換です。こちらは追加料金です。', ko:'기본 포함 음료 대신 선택한 음료이며 추가 요금이 있어요.' },
    sideChargeNote: { en:'Optional side add-on.', 'ms-MY':'Snek tambahan pilihan.', 'zh-CN':'可选加购小食。', 'zh-TW':'可選加購點心。', ja:'任意のサイド追加です。', ko:'선택 추가 사이드 메뉴예요.' },
    unavailable: { en:'Price details need store confirmation.', 'ms-MY':'Harga pilihan ni belum disahkan. Tanya staff dulu ya.', 'zh-CN':'此选择的价格尚未确认，请咨询店员。', 'zh-TW':'此選項價格尚未確認，請洽詢店員。', ja:'この選択の価格は未確認です。スタッフにご確認ください。', ko:'이 선택의 가격은 아직 확인되지 않았어요. 직원에게 확인해 주세요.' },
    savings: { en:'Estimated saving', 'ms-MY':'Anggaran jimat', 'zh-CN':'预计节省', 'zh-TW':'預計節省', ja:'お得額の目安', ko:'예상 절약 금액' },
    regular: { en:'Regular price', 'ms-MY':'Harga biasa', 'zh-CN':'原价', 'zh-TW':'原價', ja:'通常価格', ko:'정상 가격' },
    estimated: { en:'Estimated total', 'ms-MY':'Anggaran total', 'zh-CN':'预估总价', 'zh-TW':'預估總價', ja:'お見積り合計', ko:'예상 합계' },
    unapproved: { en:'Preview estimate — ask staff to confirm today’s price.', 'ms-MY':'Harga preview dulu ya — confirm harga current dengan staff.', 'zh-CN':'此价格仅供预览，请向店员确认当前价格。', 'zh-TW':'此價格僅供預覽，請向店員確認目前價格。', ja:'表示価格はプレビュー用です。現在の価格はスタッフにご確認ください。', ko:'표시 가격은 미리보기용이에요. 현재 가격은 직원에게 확인해 주세요.' },
  };
  return { ...Object.fromEntries(Object.entries(copies).map(([key, values]) => [key, values[state.language] || values.en])), ...(LOCAL_PERSONALITIES[state.language]?.price || {}) };
};
const priceApprovalNote = (promotion) => pricingDemo ? experienceCopy('demoPricing') : promotion?.pricing?.approvalStatus === 'approved' ? '' : priceCopy().unapproved;
const priceLineNote = (line, result) => {
  const copy = priceCopy();
  if (result.model === 'item_based' || result.model === 'combo_remainder') {
    if ((result.approvalStatus === 'approved' || pricingDemo) && Number.isSafeInteger(line.regularPriceSen) && line.regularPriceSen > line.amountSen) return `${copy.reducedFrom} ${money(line.regularPriceSen)} · ${copy.comboOnly}`;
    return copy.comboOnly;
  }
  if (line.type === 'combo') return copy.comboFixed;
  if (line.type === 'included') return copy.comboIncluded;
  if (line.role === 'premiumReplacement') return copy.premiumReplacementNote;
  if (line.role === 'optionalSide') return copy.sideChargeNote;
  return '';
};

const currencyCopy = () => CURRENCY_UI_COPY[state.language] || CURRENCY_UI_COPY.en;

function currencyFreshnessLabel() {
  const copy = currencyCopy();
  if (state.currency === 'MYR') return copy.myr;
  if (!currencyRates) return currencyRatesFinished ? copy.unavailable : copy.loading;
  const freshnessKey = currencyRates.freshness || getCurrencyFreshness(currencyRates.ageDays);
  return copy[freshnessKey] || copy.stale;
}

function currencyStatus() {
  const copy = currencyCopy();
  if (state.currency === 'MYR') return copy.myr;
  if (!currencyRates) return copy.note;
  const source = copy[currencyRates.source] || copy.offline;
  const rateDate = formatCurrencyRateDate(currencyRates.date, state.language);
  const checkedAt = formatCurrencyCheckedAt(currencyRates.fetchedAt, state.language);
  const meta = `${copy.asOf}: ${rateDate}${checkedAt ? ` · ${copy.checked}: ${checkedAt}` : ''}`;
  return `${source} · ${meta} · ${copy.note}`;
}

function currencySourceMarkup() {
  const copy = currencyCopy();
  return currencyRates?.source === 'offline'
    ? `<span class="currency-source-unknown">${escapeHtml(copy.sourceUnknown)}</span>`
    : `<a href="https://github.com/fawazahmed0/exchange-api" target="_blank" rel="noopener noreferrer">${escapeHtml(copy.source)}</a>`;
}

function currencyToolbar() {
  const copy = currencyCopy();
  return `<details class="currency-toolbar"><summary><span class="utility-icon" aria-hidden="true">$</span><span>${escapeHtml(experienceCopy('currencyUtility'))}</span><strong>${escapeHtml(state.currency)}</strong></summary><div class="currency-toolbar-panel"><label for="currencySelect">${escapeHtml(copy.label)}</label>
    <select id="currencySelect">${CURRENCY_CODES.map((code) => `<option value="${code}" ${state.currency === code ? 'selected' : ''}>${code}</option>`).join('')}</select>
    <div class="currency-rate-meta"><span id="currencyFreshness" class="currency-freshness" data-level="${currencyRates?.freshness || (currencyRatesFinished ? 'unavailable' : 'loading')}">${escapeHtml(currencyFreshnessLabel())}</span><small id="currencyStatus" role="status" aria-live="polite">${escapeHtml(currencyStatus())}</small></div>
    <div class="currency-refresh-row"><button type="button" id="currencyRefresh" data-action="refresh-currency" ${currencyRatesRefreshing ? 'disabled' : ''}>${escapeHtml(currencyRatesRefreshing ? copy.refreshing : copy.refresh)}</button><span id="currencySourceAttribution">${currencySourceMarkup()}</span></div>
  </div></details>`;
}

function currencySmall(sen) {
  return Number.isSafeInteger(sen) && sen >= 0 ? `<span class="currency-estimate" data-fx-sen="${sen}" hidden></span>` : '';
}

function trustUtility() {
  const promotions = state.promotionId ? [promo()] : Object.keys(PROMOTIONS).map(promotionView);
  const trustNote = promotions.map(priceApprovalNote).find(Boolean);
  if (!trustNote) return '';
  return `<details class="trust-utility"><summary><span class="trust-mark" aria-hidden="true">i</span><span>${escapeHtml(experienceCopy('trustLabel'))}</span><span class="trust-more" aria-hidden="true">+</span></summary><p>${escapeHtml(trustNote)} ${escapeHtml(experienceCopy('trustDetails'))}</p></details>`;
}

function experienceUtilities() {
  if (state.page === 'cashier') return voiceModeToolbar();
  return `<div class="experience-utilities">${voiceModeToolbar()}${trustUtility()}${currencyToolbar()}</div>`;
}

function refreshCurrencyDisplay() {
  const status = app.querySelector('#currencyStatus');
  if (status) status.textContent = currencyStatus();
  const freshness = app.querySelector('#currencyFreshness');
  if (freshness) {
    freshness.textContent = currencyFreshnessLabel();
    freshness.dataset.level = state.currency === 'MYR' ? 'settlement' : currencyRates?.freshness || (currencyRatesFinished ? 'unavailable' : 'loading');
  }
  const sourceAttribution = app.querySelector('#currencySourceAttribution');
  if (sourceAttribution) sourceAttribution.innerHTML = currencySourceMarkup();
  const refreshButton = app.querySelector('#currencyRefresh');
  if (refreshButton) {
    refreshButton.disabled = currencyRatesRefreshing;
    refreshButton.textContent = currencyRatesRefreshing ? currencyCopy().refreshing : currencyCopy().refresh;
    refreshButton.setAttribute('aria-busy', String(currencyRatesRefreshing));
  }
  for (const element of app.querySelectorAll('[data-fx-sen]')) {
    const formatted = formatApproximateCurrency(Number(element.dataset.fxSen), state.currency, state.language, currencyRates);
    element.textContent = formatted ? `≈ ${formatted}` : '';
    element.hidden = !formatted;
  }
}

async function requestCurrencyRates(force = false) {
  if (currencyRatesPromise) return currencyRatesPromise;
  if (!force && currencyRatesRequested) return currencyRates;
  currencyRatesRequested = true;
  currencyRatesRefreshing = true;
  refreshCurrencyDisplay();
  currencyRatesPromise = loadCurrencyRates((rates) => {
    currencyRates = rates;
    refreshCurrencyDisplay();
  }, { force });
  try {
    const result = await currencyRatesPromise;
    currencyRates = result || currencyRates;
    currencyRatesFinished = true;
    return currencyRates;
  } catch (error) {
    currencyRatesFinished = true;
    console.error('Currency rates could not be displayed:', error);
    return currencyRates;
  } finally {
    currencyRatesRefreshing = false;
    currencyRatesPromise = null;
    refreshCurrencyDisplay();
  }
}

function ensureCurrencyRates() {
  if (state.currency === 'MYR' || currencyRatesRequested) return;
  void requestCurrencyRates(false);
}

function priceBadgeMarkup(badge) {
  if (typeof badge === 'string') return escapeHtml(badge);
  if (badge.upgrade) {
    const showRegular = (pricingDemo || promo()?.pricing?.approvalStatus === 'approved') && Number.isSafeInteger(badge.regularPriceSen);
    return `${pricingDemo ? `<span class="price-demo-label">${escapeHtml(experienceCopy('demoPrice'))}</span>` : ''}${showRegular ? `<span class="price-regular">${escapeHtml(priceCopy().regular)} <s>${money(badge.regularPriceSen)}</s></span>` : ''}<span class="price-current">${escapeHtml(experienceCopy('premiumCharge'))} +${money(badge.chargeSen)}</span>`;
  }
  if (badge.included) {
    const showRegular = (pricingDemo || promo()?.pricing?.approvalStatus === 'approved') && Number.isSafeInteger(badge.regularPriceSen);
    const showComponent = Number.isSafeInteger(badge.promoPriceSen);
    return `${pricingDemo ? `<span class="price-demo-label">${escapeHtml(experienceCopy('demoPrice'))}</span>` : ''}${showRegular ? `<span class="price-regular">${escapeHtml(priceCopy().regular)} <s>${money(badge.regularPriceSen)}</s></span>` : ''}${showComponent ? `<span class="price-current">${money(badge.promoPriceSen)}</span>` : ''}<span class="price-included">${escapeHtml(experienceCopy('includedCombo'))}</span>${showComponent ? currencySmall(badge.promoPriceSen) : ''}`;
  }
  const compare = (pricingDemo || promo()?.pricing?.approvalStatus === 'approved') && Number.isSafeInteger(badge.regularPriceSen) && badge.regularPriceSen > badge.promoPriceSen;
  return `${pricingDemo ? `<span class="price-demo-label">${escapeHtml(experienceCopy('demoPrice'))}</span>` : ''}${compare ? `<span class="price-regular">${escapeHtml(priceCopy().regular)} <s>${money(badge.regularPriceSen)}</s></span>` : ''}<span class="price-current">${money(badge.promoPriceSen)}</span>${currencySmall(badge.promoPriceSen)}`;
}

function syncLanguagePickerCopy() {
  const label = document.querySelector('#languageLabel');
  const currentLabel = document.querySelector('#languageCurrentLabel');
  const language = LANGUAGES.find((item) => item.id === state.language);
  const nativeLabel = LOCAL_PERSONALITIES[state.language]?.nativeLabel || language?.label || state.language;
  const localizedLabel = t('language');
  if (label) label.textContent = localizedLabel;
  if (currentLabel) currentLabel.textContent = nativeLabel;
  if (languagePickerTrigger) {
    const accessibleName = `${localizedLabel}: ${nativeLabel}`;
    languagePickerTrigger.setAttribute('aria-label', accessibleName);
    languagePickerTrigger.title = accessibleName;
  }
}

function openLanguagePicker(initialLocale = state.language, dismissible = false) {
  return openLanguageEntry({
    languages: LANGUAGES,
    personalities: LOCAL_PERSONALITIES,
    copy: LANGUAGE_ENTRY_COPY,
    initialLocale,
    fontProfiles: FONT_REGISTRY,
    applyFont: applyLocaleFont,
    dismissible,
  });
}

function setupLanguageSelect() {
  languageSelect.innerHTML = LANGUAGES.map((l) => `<option value="${l.id}">${l.label}</option>`).join('');
  languageSelect.value = state.language;
  syncLanguagePickerCopy();
  languageSelect.addEventListener('change', () => {
    const previousScroll = window.scrollY;
    voiceCompanion.stop();
    state.language = languageSelect.value;
    syncLanguagePickerCopy();
    if (!state.currencyManuallySelected) state.currency = DEFAULT_CURRENCY;
    document.documentElement.lang = state.language;
    state.liveMessage = selectionAnnouncement();
    try { window.localStorage.setItem('store3331-tourist-language', state.language); } catch { /* Selection still works without storage. */ }
    // Language changes update copy only. Promotion, step and selected items remain untouched.
    render();
    if (!reducedMotionEnabled() && !accessibilityPreferences.simpleMode) {
      window.immersiveMotion?.transition(state.promotionId, languageSelect.selectedOptions[0].textContent, 'locale');
      window.immersiveMotion?.screen(app);
    }
    requestAnimationFrame(() => window.scrollTo({ top: previousScroll, behavior: 'auto' }));
  });
  document.documentElement.lang = state.language;
}

function setupLanguagePickerTrigger() {
  languagePickerTrigger?.addEventListener('click', async () => {
    languagePickerTrigger.disabled = true;
    try {
      const selectedLanguage = await openLanguagePicker(state.language, true);
      if (!LANGUAGES.some((language) => language.id === selectedLanguage) || selectedLanguage === state.language) return;
      languageSelect.value = selectedLanguage;
      languageSelect.dispatchEvent(new Event('change', { bubbles: true }));
    } finally {
      languagePickerTrigger.disabled = false;
      languagePickerTrigger.focus({ preventScroll: true });
    }
  });
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function scrollToTop() {
  const reduceMotion = reducedMotionEnabled();
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
}
function focusPageHeading() {
  const target = state.page === 'home'
    ? app.querySelector('#homeTitle')
    : state.page === 'cashier'
      ? app.querySelector('#pageTitle')
      : app.querySelector('.content-panel h2');
  if (!target) return;
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  try { target.focus({ preventScroll: true }); } catch { target.focus(); }
}

function resetSelection() {
  state.liveMessage = '';
  state.foodId = null;
  state.drinkId = null;
  state.drinkIsPremium = false;
  state.sideId = null;
  state.step = 0;
}

function openPromotion(id) {
  state.handoffFocus = false;
  resumeDraft = null;
  state.promotionId = id;
  state.page = 'builder';
  window.dispatchEvent(new CustomEvent('touristjourney:reset', { detail: { promotionId: id } }));
  resetSelection();
  pushRoute();
  render();
  if (!reducedMotionEnabled() && !accessibilityPreferences.simpleMode) window.immersiveMotion?.transition(id, promo().name);
  focusPageHeading();
  scrollToTop();
}

function backHome() {
  state.handoffFocus = false;
  state.handoffRouteHash = '';
  state.handoffPayload = null;
  state.handoffSelection = [];
  state.handoffError = '';
  const draft = currentDraft();
  if (draft) resumeDraft = draft;
  clearActiveDraft();
  state.page = 'home';
  pushRoute();
  render();
  if (!reducedMotionEnabled() && !accessibilityPreferences.simpleMode) {
    const localeProfile = LOCAL_PERSONALITIES[state.language] || LOCAL_PERSONALITIES.en;
    const localeCopy = LANGUAGE_ENTRY_COPY[state.language] || LANGUAGE_ENTRY_COPY.en;
    window.immersiveMotion?.transition(
      state.language,
      localeCopy.welcome,
      'locale',
      localeProfile.nativeLabel || state.language
    );
  }
  focusPageHeading();
  scrollToTop();
}

function resumeCombo() {
  if (!resumeDraft) return;
  applyDraft(resumeDraft);
  resumeDraft = null;
  state.page = 'builder';
  state.handoffFocus = false;
  pushRoute();
  render();
  focusPageHeading();
  scrollToTop();
}

function discardResumeCombo() {
  const promotionId = resumeDraft?.promotionId;
  resumeDraft = null;
  clearActiveDraft();
  if (promotionId && promotionView(promotionId)) {
    openPromotion(promotionId);
    return;
  }
  state.page = 'home';
  pushRoute();
  render();
  focusPageHeading();
}

function focusSelected(group, id) {
  const parentId = STORE_CONFIG?.products?.find((item) => item.id === id)?.variantGroupId;
  const selected = [...app.querySelectorAll('[data-group][data-option]')].find((el) => el.dataset.group === group && el.dataset.option === id)
    || [...app.querySelectorAll('[data-variant-group]')].find((el) => el.dataset.variantGroup === parentId && el.dataset.variantRole === group);
  if (selected) { try { selected.focus({ preventScroll: true }); } catch { selected.focus(); } }
}
function selectFood(id) { state.foodId = id; announce(a11y('announce').replace('{name}', productText(foodChoice()).name)); render(true); focusSelected('food', id); }
function selectDrink(id, premium = false) { state.drinkId = id; state.drinkIsPremium = premium; announce(a11y('announce').replace('{name}', productText(drinkChoice()).name)); render(true); focusSelected(premium ? 'premium' : 'drink', id); }
function selectSide(id) { state.sideId = id; announce(a11y('announce').replace('{name}', productText(sideChoice()).name)); render(true); focusSelected('side', id); }

function selectionAnnouncement() {
  const selectedItems = [foodChoice(), drinkChoice(), sideChoice()].filter(Boolean);
  return selectedItems.length
    ? a11y('announce').replace('{name}', selectedItems.map((item) => productText(item).name).join(' · '))
    : a11y('selectionNone');
}

function selectionSummary() {
  const selected = [foodChoice(), drinkChoice(), sideChoice()].filter(Boolean).map((item) => productText(item).name);
  return selected.length ? selected.join(' · ') : t('selectionEmpty');
}

function productMiniature(item) {
  const icon = escapeHtml(item.icon || '🍽️');
  return `<span class="selection-thumb${item.image ? '' : ' image-failed'}" data-fallback="${icon}" aria-hidden="true">${item.image ? `<img src="${escapeHtml(item.image)}" alt="" loading="lazy">` : ''}</span>`;
}

function customerSelectionQr(url) {
  try {
    if (!window.bwipjs?.toSVG) throw new Error('QR renderer is unavailable.');
    const svg = window.bwipjs.toSVG({
      bcid: 'qrcode',
      text: url,
      scale: 5,
      eclevel: 'M',
      padding: 3,
    });
    return `<a class="customer-selection-qr-image" href="${escapeHtml(url)}" target="_blank" rel="noopener" aria-label="${escapeHtml(handoffCopy('customerQrLink'))}">${svg}</a>`;
  } catch (error) {
    return `<p class="customer-selection-qr-error" role="alert">QR could not be generated: ${escapeHtml(error.message || String(error))}</p>`;
  }
}

function imageDisclosure(item) {
  if (!item.image) return '';
  if (item.imageKind === 'illustration') return experienceCopy('compactIllustration');
  if (item.imageKind === 'category') return experienceCopy('categoryImage');
  return '';
}

function componentPriceData(role, item) {
  if (!item) return null;
  const result = pricingResult();
  const line = result.ok ? result.lines.find((entry) => entry.productId === item.id && (!role || entry.role === role)) : null;
  if (line) return {amountSen:line.amountSen, regularPriceSen:line.regularPriceSen};
  const entry = itemPriceBadge(promo(), role, item.id);
  return entry ? {amountSen:entry.promoPriceSen, regularPriceSen:entry.regularPriceSen} : null;
}

function componentPriceMarkup(role, item) {
  const price = componentPriceData(role, item);
  if (!price || !Number.isSafeInteger(price.amountSen)) return '';
  const hasRegular = Number.isSafeInteger(price.regularPriceSen);
  const isDiscounted = hasRegular && price.regularPriceSen > price.amountSen;
  return `<span class="component-price"><span class="component-price-regular">${escapeHtml(priceCopy().regular)} ${hasRegular ? `<${isDiscounted ? 's' : 'b'}>${money(price.regularPriceSen)}</${isDiscounted ? 's' : 'b'}>` : '—'}</span><strong><span>${escapeHtml(t('basePrice'))}</span>${money(price.amountSen)}</strong></span>`;
}

function selectionRecap() {
  const choices = [
    { item: foodChoice(), role: 'food', priceRole: 'food', label: t('selectedFood'), step: 0 },
    ...(state.step === 2 ? [{ item: drinkChoice(), role: 'drink', priceRole: state.drinkIsPremium ? 'premiumReplacement' : 'includedDrink', label: t('selectedDrink'), step: 1 }] : []),
  ].filter((choice) => choice.item);
  if (!choices.length) return '';
  return `<div class="selection-recap">${choices.map(({item, role, priceRole, label, step}) => {
    const copy = productText(item);
    return `<button type="button" class="selection-recap-card" data-voice-asset-id="product_${escapeHtml(item.id)}" data-voice-readable-control data-action="goto-step" data-step="${step}" data-selection-role="${role}">
      ${productMiniature(item)}<span class="selection-recap-copy"><span class="selection-recap-label">${escapeHtml(label)}</span><strong>${escapeHtml(copy.name)}</strong>${componentPriceMarkup(priceRole,item)}</span><span class="selection-recap-edit">${escapeHtml(t('edit'))}</span>
    </button>`;
  }).join('')}</div>`;
}

function optionCard(item, selected, onClick, badge = '') {
  const copy = productText(item);
  const thumb = item.image
    ? `<div class="product-thumb" data-fallback="${escapeHtml(item.icon || '🍽️')}"><img src="${escapeHtml(item.image)}" alt="" loading="lazy"></div>`
    : `<div class="product-thumb emoji" aria-hidden="true">${item.icon || '🍽️'}</div>`;
  const detailId = `detail-${escapeHtml(item.id)}-${escapeHtml(onClick.group)}`;
  return `<button type="button" class="product-card ${selected ? 'selected' : ''}" data-voice-asset-id="product_${escapeHtml(item.id)}" data-voice-readable-control aria-pressed="${selected}" aria-describedby="${detailId}" data-option="${escapeHtml(item.id)}" data-group="${escapeHtml(onClick.group)}">
      ${thumb}
      <span class="product-name">${escapeHtml(copy.name)}</span>
      ${copy.original ? `<span class="product-original">${escapeHtml(copy.original)}</span>` : ''}
      <span class="product-detail" id="${detailId}">${escapeHtml(item.groupDetail || copy.detail)}${item.imageKind === 'category' ? ` · ${escapeHtml(experienceCopy('categoryImage'))}` : ''}</span>
      ${item.image && item.imageKind === 'illustration' ? `<span class="image-disclosure" title="${escapeHtml(experienceCopy('illustrationImage'))}">${escapeHtml(experienceCopy('compactIllustration'))}</span>` : ''}
      ${badge ? `<span class="price-tag">${priceBadgeMarkup(badge)}</span>` : ''}
      <span class="sr-only">${escapeHtml(selected ? a11y('selected') : a11y('notSelected'))}</span>
    </button>`;
}

function listCard(item, selected, group, badge = '', foreignAmount = null) {
  const copy = productText(item);
  const detailId = `list-detail-${escapeHtml(item.id)}-${escapeHtml(group)}`;
  const icon = escapeHtml(item.icon || '🍽️');
  const thumb = item.image ? `<img src="${escapeHtml(item.image)}" alt="" loading="lazy">` : icon;
  return `<button type="button" class="list-card ${selected ? 'selected' : ''}" data-voice-asset-id="product_${escapeHtml(item.id)}" data-voice-readable-control data-option="${escapeHtml(item.id)}" data-group="${group}" aria-pressed="${selected}" aria-describedby="${detailId}">
    <span class="list-icon" data-fallback="${icon}" aria-hidden="true">${thumb}</span>
    <span class="list-copy"><strong>${escapeHtml(copy.name)}</strong>${copy.original ? `<em>${escapeHtml(copy.original)}</em>` : ''}<small id="${detailId}">${escapeHtml(item.groupDetail || copy.detail)}${item.imageKind === 'category' ? ` · ${escapeHtml(experienceCopy('categoryImage'))}` : ''}${typeof badge === 'string' && badge ? ` · ${escapeHtml(badge)}` : ''}</small>${item.image && item.imageKind === 'illustration' ? `<span class="image-disclosure" title="${escapeHtml(experienceCopy('illustrationImage'))}">${escapeHtml(experienceCopy('compactIllustration'))}</span>` : ''}${badge && typeof badge !== 'string' ? `<span class="price-tag">${priceBadgeMarkup(badge)}</span>` : currencySmall(foreignAmount)}</span>
    <span class="radio-dot" aria-hidden="true">${selected ? '✓' : ''}</span>
    <span class="sr-only">${escapeHtml(selected ? a11y('selected') : a11y('notSelected'))}</span>
  </button>`;
}

function groupedCards(items, group, role, list = false) {
  const grouped = new Map();
  for (const item of items) {
    const key = item.variantGroupId || item.id;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(item);
  }
  const selectedId = group === 'food' ? state.foodId : group === 'side' ? state.sideId : state.drinkId;
  return [...grouped].map(([key, variants]) => {
    const groupedItem = variants[0].variantGroupId;
    const selected = variants.some((item) => item.id === selectedId) && (group !== 'drink' || !state.drinkIsPremium) && (group !== 'premium' || state.drinkIsPremium);
    if (!groupedItem) {
      const item = variants[0];
      const p = promo();
      const fixedIncludedDrink = group === 'drink' && ['fixed_combo', 'combo_remainder'].includes(p?.pricing?.model);
      const fixedPremiumDrink = group === 'premium' && (p?.pricing?.model === 'fixed_combo' || p?.pricing?.model === 'combo_remainder' && p.pricing?.premiumPricingMode === 'common');
      const itemEntry = itemPriceBadge(p, role, item.id);
      const badge = fixedIncludedDrink ? itemEntry ? {included:true,regularPriceSen:itemEntry.regularPriceSen,promoPriceSen:itemEntry.promoPriceSen} : experienceCopy('includedCombo')
        : fixedPremiumDrink ? {upgrade:true,chargeSen:p.pricing.premiumReplacementChargeSen,regularPriceSen:itemEntry?.regularPriceSen}
        : hasItemPrices(p) ? itemPriceBadge(p, role, item.id)
        : group === 'drink' ? experienceCopy('includedCombo')
        : group === 'food' ? ''
        : `+${money(group === 'side' ? p.pricing?.optionalSideChargeSen : p.pricing?.premiumReplacementChargeSen)}`;
      return list ? listCard(item, selected, group, badge, promo().pricing?.model === 'fixed_combo' ? (group === 'side' ? promo().pricing.optionalSideChargeSen : promo().pricing.premiumReplacementChargeSen) : null) : optionCard(item, selected, {group}, badge);
    }
    const parent = STORE_CONFIG.products.find((item) => item.id === key);
    if (!parent) return '';
    const chosen = variants.find((variant) => variant.id === selectedId);
    const item = { ...parent, image: resolveProductImage(selected && chosen ? chosen : parent), imageKind: selected && chosen ? chosen.imageKind : parent.imageKind, groupDetail: selected && chosen ? productText(chosen).name : `${experienceCopy('chooseVariant')} · ${variants.length} ${t('options')}` };
    const markup = list ? listCard(item, selected, group) : optionCard(item, selected, {group});
    return markup.replace(`aria-pressed="${selected}"`, 'aria-haspopup="dialog"').replace(`data-option="${escapeHtml(key)}" data-group="${group}"`, `data-action="open-variants" data-variant-group="${escapeHtml(key)}" data-variant-role="${group}"`);
  }).join('');
}

function openVariants(groupId, group) {
  const p = promo();
  const roles = {food:['foods','food'], drink:['drinks','includedDrink'], premium:['premiumDrinks','premiumReplacement'], side:['sideSnacks','optionalSide']};
  const mapping = roles[group];
  if (!mapping) return;
  const variants = p[mapping[0]].filter((item) => item.variantGroupId === groupId);
  const parent = STORE_CONFIG.products.find((item) => item.id === groupId);
  if (!parent || !variants.length) return;
  const selectedId = group === 'food' ? state.foodId : group === 'side' ? state.sideId : state.drinkId;
  const selectedMatches = group === 'premium' ? state.drinkIsPremium : group !== 'drink' || !state.drinkIsPremium;
  const cards = variants.map((item) => {
    const fixedIncludedDrink = group === 'drink' && ['fixed_combo', 'combo_remainder'].includes(p.pricing?.model);
    const fixedPremiumDrink = group === 'premium' && (p.pricing?.model === 'fixed_combo' || p.pricing?.model === 'combo_remainder' && p.pricing?.premiumPricingMode === 'common');
    const itemEntry = itemPriceBadge(p, mapping[1], item.id);
    const badge = fixedIncludedDrink ? itemEntry ? {included:true,regularPriceSen:itemEntry.regularPriceSen,promoPriceSen:itemEntry.promoPriceSen} : experienceCopy('includedCombo')
      : fixedPremiumDrink ? {upgrade:true,chargeSen:p.pricing.premiumReplacementChargeSen,regularPriceSen:itemEntry?.regularPriceSen}
      : hasItemPrices(p) ? itemPriceBadge(p, mapping[1], item.id)
      : group === 'drink' ? experienceCopy('includedCombo')
      : group === 'food' ? ''
      : `+${money(group === 'side' ? p.pricing.optionalSideChargeSen : p.pricing.premiumReplacementChargeSen)}`;
    return optionCard(item, selectedMatches && selectedId === item.id, {group}, badge);
  }).join('');
  app.insertAdjacentHTML('beforeend', `<dialog class="variant-dialog" aria-labelledby="variantTitle"><div class="variant-sheet"><div class="variant-heading"><div><p>${escapeHtml(experienceCopy('chooseVariant'))}</p><h2 id="variantTitle">${escapeHtml(productText(parent).name)}</h2></div><button type="button" class="help-close" data-action="close-variants" aria-label="${escapeHtml(experienceCopy('closeVariant'))}">×</button></div><div class="option-grid">${cards}</div></div></dialog>`);
  const dialog = app.querySelector('.variant-dialog');
  dialog.addEventListener('close', () => { dialog.remove(); app.querySelector(`[data-variant-group="${CSS.escape(groupId)}"][data-variant-role="${group}"]`)?.focus({preventScroll:true}); }, {once:true});
  dialog.showModal();
}

function helpDialog() {
  return `<dialog class="help-dialog" id="helpDialog" aria-labelledby="helpTitle">
    <div class="help-sheet" data-voice-asset-id="help_steps">
      <div class="help-sheet-head"><span class="help-kicker">STORE 3331 · TOURIST GUIDE</span><button type="button" class="help-close" data-action="close-help" aria-label="${escapeHtml(experienceCopy('closeHelp'))}">×</button></div>
      <h2 id="helpTitle">${escapeHtml(t('helpTitle'))}</h2>
      <div class="help-step"><span>01</span><div><strong>${escapeHtml(t('food'))}</strong><p>${escapeHtml(t('helpStep1'))}</p></div></div>
      <div class="help-step"><span>02</span><div><strong>${escapeHtml(t('drink'))}</strong><p>${escapeHtml(t('helpStep2'))}</p></div></div>
      <div class="help-step"><span>03</span><div><strong>${escapeHtml(t('showCashier'))}</strong><p>${escapeHtml(t('helpStep3'))}</p></div></div>
      <button type="button" class="primary-button" data-action="close-help">${escapeHtml(t('helpClose'))}</button>
    </div>
  </dialog>`;
}

function showHelp(trigger = document.activeElement) {
  const dialog = document.querySelector('#helpDialog');
  helpReturnFocus = trigger;
  if (dialog?.showModal) dialog.showModal();
  else if (dialog) dialog.setAttribute('open', '');
}

function hideHelp() {
  const dialog = document.querySelector('#helpDialog');
  if (dialog?.close) dialog.close();
  else dialog?.removeAttribute('open');
  if (helpReturnFocus?.isConnected) helpReturnFocus.focus({ preventScroll: true });
  helpReturnFocus = null;
}

function stopPromoMixRotation() {
  if (promoMixRotationTimer) window.clearInterval(promoMixRotationTimer);
  promoMixRotationTimer = null;
}

function startPromoMixRotation() {
  stopPromoMixRotation();
  if (state.page !== 'home' || reducedMotionEnabled() || accessibilityPreferences.simpleMode) return;
  const carousels = [...app.querySelectorAll('[data-promo-mixes]')];
  const heroCarousels = [...app.querySelectorAll('[data-hero-mixes]')];
  if (!carousels.length && !heroCarousels.length) return;
  carousels.forEach((carousel) => {
    const images = JSON.parse(carousel.dataset.promoMixes || '[]');
    images.forEach((src) => { const preload = new Image(); preload.src = src; });
  });
  heroCarousels.forEach((carousel) => {
    const sets = JSON.parse(carousel.dataset.heroMixes || '[]');
    sets.slice(0, 3).forEach((set) => {
      [set.foodImage, set.drinkImage].forEach((src) => { const preload = new Image(); preload.src = src; });
    });
  });
  const advance = () => {
    if (document.hidden) return;
    for (const carousel of carousels) {
      if (!carousel.isConnected) continue;
      const images = JSON.parse(carousel.dataset.promoMixes || '[]');
      if (images.length < 2) continue;
      const image = carousel.querySelector('.promo-preview');
      if (!image || image.classList.contains('is-switching')) continue;
      const nextIndex = (Number(carousel.dataset.promoIndex || 0) + 1) % images.length;
      image.classList.add('is-switching');
      window.setTimeout(() => {
        if (!image.isConnected) return;
        image.src = images[nextIndex];
        carousel.dataset.promoIndex = String(nextIndex);
        carousel.querySelectorAll('.promo-mix-dot').forEach((dot, index) => dot.classList.toggle('active', index === nextIndex));
        requestAnimationFrame(() => image.classList.remove('is-switching'));
      }, 190);
    }
    for (const carousel of heroCarousels) {
      if (!carousel.isConnected) continue;
      const sets = JSON.parse(carousel.dataset.heroMixes || '[]');
      if (sets.length < 2) continue;
      const images = [...carousel.querySelectorAll('.hero-preview')];
      const label = carousel.querySelector('.hero-art-promo');
      if (images.length < 2 || images.some((image) => image.classList.contains('is-switching'))) continue;
      const currentIndex = Number(carousel.dataset.heroIndex || 0);
      let nextIndex = currentIndex + 1;
      if (nextIndex >= sets.length) {
        const previousSet = sets[currentIndex];
        const reshuffled = shuffled(sets);
        if (reshuffled.length > 1 && reshuffled[0]?.key === previousSet?.key) {
          [reshuffled[0], reshuffled[1]] = [reshuffled[1], reshuffled[0]];
        }
        sets.splice(0, sets.length, ...reshuffled);
        carousel.dataset.heroMixes = JSON.stringify(sets);
        nextIndex = 0;
      }
      const nextSet = sets[nextIndex];
      images.forEach((image) => image.classList.add('is-switching'));
      window.setTimeout(() => {
        if (!carousel.isConnected) return;
        images[0].src = nextSet.foodImage;
        images[1].src = nextSet.drinkImage;
        carousel.dataset.heroIndex = String(nextIndex);
        if (label) label.textContent = nextSet.label;
        const dots = [...carousel.querySelectorAll('.hero-mix-dot')];
        dots.forEach((dot, index) => dot.classList.toggle('active', index === nextIndex % dots.length));
        const followingSet = sets[(nextIndex + 1) % sets.length];
        [followingSet?.foodImage, followingSet?.drinkImage].forEach((src) => {
          if (src) { const preload = new Image(); preload.src = src; }
        });
        requestAnimationFrame(() => images.forEach((image) => image.classList.remove('is-switching')));
      }, 190);
    }
  };
  promoMixRotationTimer = window.setInterval(advance, 4100);
}

function renderResumeCombo() {
  if (!resumeDraft) return '';
  const promotion = promotionView(resumeDraft.promotionId);
  if (!promotion) return '';
  const selectedItems = [
    promotion.foods.find((item) => item.id === resumeDraft.foodId),
    (resumeDraft.drinkIsPremium ? promotion.premiumDrinks : promotion.drinks).find((item) => item.id === resumeDraft.drinkId),
    promotion.sideSnacks.find((item) => item.id === resumeDraft.sideId),
  ].filter(Boolean).map((item) => productText(item).name);
  const hasSavedPick = Boolean(resumeDraft.foodId || resumeDraft.drinkId || resumeDraft.sideId);
  if (!hasSavedPick) return '';
  const summary = selectedItems.length ? selectedItems.join(' · ') : savedComboCopy('noPicks');
  const continueArrow = ['ar', 'ur-PK'].includes(state.language) ? '←' : '→';
  return `
    <section class="resume-combo" aria-labelledby="resumeComboTitle">
      <div class="resume-combo-copy">
        <span class="mini-eyebrow">${escapeHtml(savedComboCopy('eyebrow'))}</span>
        <h2 id="resumeComboTitle">${escapeHtml(savedComboCopy('title'))}</h2>
        <p class="resume-combo-summary"><strong class="resume-combo-brand">${promotionLogoMarkup(promotion, 'resume-combo-logo')}<span class="sr-only">${escapeHtml(promotion.name)}</span><span>${escapeHtml(promotion.version)}</span></strong><span aria-hidden="true"> · </span>${escapeHtml(summary)}</p>
        <p class="resume-combo-note">${escapeHtml(savedComboCopy('note'))}</p>
      </div>
      <div class="resume-combo-actions">
        <button type="button" class="primary-button" data-action="resume-combo">${escapeHtml(savedComboCopy('continue'))}<span aria-hidden="true">${continueArrow}</span></button>
        <button type="button" class="secondary-button" data-action="discard-resume-combo">${escapeHtml(savedComboCopy('startFresh'))}</button>
      </div>
    </section>`;
}

function renderQuickFlow() {
  const steps = [
    { title: t('choosePromo'), detail: t('start') },
    { title: `${t('food')} + ${t('drink')}`, detail: `${t('chooseFood')} · ${t('chooseDrink')}` },
    { title: t('showCashier'), detail: t('helpStep3') },
  ];
  return `
    <section class="quick-flow" aria-labelledby="quickFlowHeading">
      <div class="quick-flow-head">
        <div><span class="mini-eyebrow">${escapeHtml(t('help'))}</span><h2 id="quickFlowHeading">${escapeHtml(t('helpTitle'))}</h2></div>
      </div>
      <ol class="quick-flow-grid">
        ${steps.map(({ title, detail }, index) => `<li class="quick-flow-item"><span aria-hidden="true">${String(index + 1).padStart(2, '0')}</span><strong>${escapeHtml(title)}</strong><small>${escapeHtml(detail)}</small></li>`).join('')}
      </ol>
    </section>`;
}

function renderHome() {
  const meals = promotionView('7meals');
  const savers = promotionView('7savers');
  const promotions = { '7meals': meals, '7savers': savers };
  const heroCopy = homeHeroPhrase(state.language);
  const heroSets = Object.values(promotions).flatMap((promotion) => {
    const drinks = [...promotion.drinks, ...promotion.premiumDrinks].filter((item) => item.image);
    return promotion.foods.filter((item) => item.image).flatMap((food) => drinks.map((drink) => ({
      key: `${promotion.id}:${food.id}:${drink.id}`,
      label: `${promotion.name} ${promotion.version}`,
      foodImage: food.image,
      drinkImage: drink.image,
      illustration: food.imageKind === 'illustration' || drink.imageKind === 'illustration',
    })));
  });
  const availableHeroSets = shuffled(heroSets);
  const initialHeroIndex = 0;
  const heroSet = availableHeroSets[initialHeroIndex] || null;
  const heroFood = heroSet ? { image: heroSet.foodImage, imageKind: heroSet.illustration ? 'illustration' : '' } : null;
  const heroDrink = heroSet ? { image: heroSet.drinkImage, imageKind: heroSet.illustration ? 'illustration' : '' } : null;
  const heroItems = [heroFood, heroDrink].filter(Boolean);
  const heroImageLabel = heroItems.some((item) => item.imageKind === 'illustration') ? experienceCopy('illustrationImage')
    : heroItems.some((item) => item.imageKind === 'category') ? experienceCopy('categoryImage') : '';
  const heroImage = (item) => item ? `<img class="hero-preview" src="${escapeHtml(item.image)}" alt="" loading="eager">` : '<span>🍽️</span>';
  const cards = Object.keys(PROMOTIONS).map((id) => {
    const p = promotionView(id);
    const featured = p.foods.find((item) => item.image) || p.foods[0];
    const managedFeatured = featured?.imageKind === 'illustration'
      && featured.image === `assets/catalog/promotions/${id}/products/${featured.image.split('/').pop()}`;
    const artwork = managedFeatured ? (PROMO_MIXES[id] || []).filter((mix) =>
      p.foods.some((item) => (item.id === mix.food || item.variantGroupId === mix.food) && item.image.endsWith(`/products/${mix.food}.webp`) && item.imageKind === 'illustration')
      && [...p.drinks, ...p.premiumDrinks].some((item) => (item.id === mix.drink || item.variantGroupId === mix.drink) && item.image.endsWith(`/products/${mix.drink}.webp`) && item.imageKind === 'illustration')) : [];
    const mixImages = artwork.map((mix) => mix.image);
    const useArtwork = mixImages.length > 0;
    const initialIndex = useArtwork ? Math.floor(Math.random() * mixImages.length) : 0;
    const image = useArtwork ? mixImages[initialIndex] : featured?.image || '';
    const imageAlt = useArtwork ? '' : featured ? productText(featured).name : p.name;
    const imageLabel = useArtwork || featured?.imageKind === 'illustration' ? experienceCopy('illustrationImage')
      : featured?.imageKind === 'category' ? experienceCopy('categoryImage') : '';
    return `
      <article class="promo-card promo-card-${id}" data-voice-asset-id="promo_${id}">
        <div class="promo-media ${image ? '' : 'image-failed'}" ${useArtwork ? `data-promo-mixes="${escapeHtml(JSON.stringify(mixImages))}" data-promo-index="${initialIndex}"` : ''}>
          ${image ? `<img class="promo-preview" src="${escapeHtml(image)}" alt="${escapeHtml(imageAlt)}" loading="lazy">` : ''}
          <span class="promo-media-label">${escapeHtml(p.name)} · ${escapeHtml(p.version)}</span>
          ${useArtwork ? `<span class="promo-mix-dots" aria-hidden="true">${mixImages.map((_, index) => `<b class="promo-mix-dot ${index===initialIndex?'active':''}"></b>`).join('')}</span>` : ''}
          ${imageLabel ? `<span class="promo-image-label">${escapeHtml(imageLabel)}</span>` : ''}
          ${p.promotionBadge ? `<span class="promo-tag">${escapeHtml(t('upTo30'))}</span>` : ''}
        </div>
        <div class="promo-body">
          <div class="promo-title-line"><h3>${promotionLogoMarkup(p, 'promo-brand-logo')}<span class="sr-only">${escapeHtml(p.name)}</span><span>${escapeHtml(p.version)}</span></h3></div>
          <div class="promo-price-row"><div><small>${escapeHtml(t('basePrice'))}</small><div class="promo-price ${p.pricing?.model === 'item_based' ? 'promo-price--pending' : ''}">${p.pricing?.model !== 'item_based' ? money(p.pricing.comboPriceSen) : escapeHtml(priceCopy().pending)}</div>${p.pricing?.model !== 'item_based' ? currencySmall(p.pricing.comboPriceSen) : ''}</div><span class="promo-includes"><b>1</b> ${escapeHtml(t('food'))}<i aria-hidden="true">+</i><b>1</b> ${escapeHtml(t('drink'))}</span></div>
          ${priceApprovalNote(p) ? `<span class="promo-trust-chip"><span aria-hidden="true">i</span>${escapeHtml(experienceCopy('trustLabel'))}</span>` : ''}
          <button class="primary-button" data-voice-readable-control data-action="open-promo" data-id="${escapeHtml(p.id)}"><span>${escapeHtml(t('start'))}</span><span aria-hidden="true">→</span></button>
          <a class="poster-link" href="${escapeHtml(p.poster)}" target="_blank" rel="noopener"><span aria-hidden="true">↗</span>${escapeHtml(t('originalPoster'))}</a>
        </div>
      </article>`;
  }).join('');

  app.innerHTML = `
    <div class="home-page">
      <section class="hero screen-enter" data-voice-asset-id="home_hero" aria-labelledby="homeTitle">
        <div class="hero-content">
          <div class="eyebrow"><span class="eyebrow-rule"></span>STORE 3331 · ${escapeHtml(homeCopy('eyebrow'))}</div>
          <h1 id="homeTitle">${escapeHtml(heroCopy.headline)}</h1>
          <p>${escapeHtml(heroCopy.supportingLine)}</p>
          <div class="hero-actions">
            <button type="button" class="hero-primary" data-action="scroll-combos">${escapeHtml(experienceCopy('heroAction'))}<span aria-hidden="true">→</span></button>
            <button type="button" class="tourist-mode-open" id="touristModeOpen" data-action="open-tourist-mode">I'm New Here!</button>
            ${voiceControlsMarkup('home_hero')}
          </div>
          <div class="hero-foot"><span class="hero-foot-mark" aria-hidden="true">✓</span><span>${escapeHtml(homeCopy('noApp'))}</span></div>
          ${heroImageLabel ? `<small class="hero-image-note">${escapeHtml(heroImageLabel)}</small>` : ''}
        </div>
        <div class="hero-art" aria-hidden="true" ${availableHeroSets.length > 1 ? `data-hero-mixes="${escapeHtml(JSON.stringify(availableHeroSets))}" data-hero-index="${initialHeroIndex}"` : ''}>
          <div class="hero-art-orbit"></div>
          <div class="hero-art-panel hero-art-panel-main" data-fallback="🍽️">${heroImage(heroFood)}</div>
          <div class="hero-art-panel hero-art-panel-small" data-fallback="🥤">${heroImage(heroDrink)}</div>
          ${heroSet ? `<span class="hero-art-promo">${escapeHtml(heroSet.label)}</span>` : ''}
          ${availableHeroSets.length > 1 ? `<span class="hero-mix-dots">${Array.from({length: Math.min(6, availableHeroSets.length)}, (_, index) => `<b class="hero-mix-dot ${index === 0 ? 'active' : ''}"></b>`).join('')}</span>` : ''}
          <div class="hero-art-note"><span>01</span><small>${escapeHtml(t('showCashier'))}</small></div>
        </div>
      </section>

      ${renderResumeCombo()}
      ${renderQuickFlow()}

      <section class="promotion-section" data-voice-asset-id="home_promotions_intro" aria-labelledby="promotionHeading">
        <div class="section-head"><div><span class="section-kicker">STORE 3331</span><h2 id="promotionHeading">${escapeHtml(t('choosePromo'))}</h2><p class="locale-commerce-cue">${escapeHtml(experienceCopy('commerceCue'))}</p></div><span class="section-aside">${escapeHtml(homeCopy('originalNote'))}</span></div>
        <div class="promo-grid">${cards}</div>
      </section>

      ${renderProductDiscovery()}

      <aside class="home-note"><span class="home-note-icon" aria-hidden="true">i</span><p><strong>${escapeHtml(homeCopy('noteTitle'))}</strong> ${escapeHtml(homeCopy('noteText'))}</p></aside>
      ${helpDialog()}
    </div>
  `;
}

function stepperHtml() {
  const labels = [t('food'), t('drink'), t('extras'), t('showCashier')];
  return `<div class="stepper" role="group" aria-label="${escapeHtml(a11y('stepper'))}">${labels.map((label, i) => {
    const cls = i === state.step ? 'active' : (i < state.step ? 'done' : '');
    const last = i === 3;
    return `<button type="button" class="step-chip ${cls} ${last ? 'step-chip-finish' : ''}" ${last ? '' : `data-action="goto-step" data-step="${i}"`} ${last || i > state.step ? 'disabled' : ''} aria-current="${i === state.step ? 'step' : 'false'}"><span>${last ? '✓' : `0${i + 1}`}</span><strong>${escapeHtml(label)}</strong></button>`;
  }).join('')}</div>`;
}

function renderFoodStep(p) {
  const items = groupedCards(p.foods, 'food', 'food');
  return `<section class="content-panel" data-voice-asset-id="builder_food_options">
    <div class="panel-heading"><div><span class="panel-kicker">01</span><h2>${escapeHtml(t('chooseFood'))}</h2></div><span class="required-chip">${escapeHtml(t('foodStep'))}</span></div>
    <p class="panel-hint">${escapeHtml(t('chooseFoodHint'))}</p>
    ${renderQuickPickEntry(p, 0)}
    <div class="option-grid">${items}</div>
  </section>`;
}

function renderDrinkStep(p) {
  const base = groupedCards(p.drinks, 'drink', 'includedDrink');
  let premium = '';
  if (p.premiumDrinks.length) {
    const commonUpgrade = p.pricing?.model === 'fixed_combo' || p.pricing?.model === 'combo_remainder' && p.pricing.premiumPricingMode === 'common';
    premium = `<div class="group-label"><span>${escapeHtml(t('premium'))}</span><small>${commonUpgrade ? `${escapeHtml(priceCopy().adds)} ${money(p.pricing.premiumReplacementChargeSen)}` : escapeHtml(p.pricing?.model === 'combo_remainder' ? experienceCopy('premiumUpgrade') : priceCopy().comboOnly)}</small></div>
      <p class="panel-hint">${escapeHtml(experienceCopy('replaceDrink'))}</p>
      <div class="list-options">${groupedCards(p.premiumDrinks, 'premium', 'premiumReplacement', true)}</div>`;
  }
  return `<section class="content-panel" data-voice-asset-id="builder_drink_options">
    <div class="panel-heading"><div><span class="panel-kicker">02</span><h2>${escapeHtml(t('chooseDrink'))}</h2></div><span class="required-chip">${escapeHtml(t('drinkStep'))}</span></div>
    <p class="panel-hint">${escapeHtml(t('chooseDrinkHint'))}</p>
    ${renderQuickPickEntry(p, 1)}
    ${selectionRecap()}
    <div class="group-label"><span>${escapeHtml(hasItemPrices(p) ? experienceCopy('comboDrinks') : t('included'))}</span><small>${p.drinks.length} ${escapeHtml(t('options'))}</small></div>
    <div class="option-grid">${base}</div>
    ${premium}
  </section>`;
}

function renderExtrasStep(p) {
  const snackList = groupedCards(p.sideSnacks, 'side', 'optionalSide', true);
  return `<section class="content-panel" data-voice-asset-id="builder_extras_options">
    <div class="panel-heading"><div><span class="panel-kicker">03</span><h2>${escapeHtml(t('addOnsTitle'))}</h2></div><span class="optional-chip">${escapeHtml(t('extrasStep'))}</span></div>
    <p class="panel-hint">${escapeHtml(t('addOnsHint'))}</p>
    ${selectionRecap()}
    <a class="source-link" href="${escapeHtml(p.poster)}" target="_blank" rel="noopener">↗ ${escapeHtml(t('originalPoster'))}</a>
    <div class="group-label"><span>${escapeHtml(t('sideSnack'))}</span><small>${p.pricing?.model === 'fixed_combo' || p.pricing?.model === 'combo_remainder' && p.pricing.sidePricingMode === 'common' && Number.isSafeInteger(p.pricing.optionalSideChargeSen) ? `${escapeHtml(priceCopy().adds)} ${money(p.pricing.optionalSideChargeSen)}` : escapeHtml(priceCopy().adds)}</small></div>
    <div class="list-options">${snackList}</div>
    <button type="button" class="ghost-button" style="width:100%;margin-top:10px" data-action="no-side">${escapeHtml(t('noThanks'))}</button>
  </section>`;
}

function buildHandoffSummaryText() {
  const p = promo();
  const result = pricingResult();
  if (!p || !result.ok || !Number.isSafeInteger(result.totalSen)) return '';
  const lines = [
    `7-ELEVEN · STORE 3331`,
    `${p.name} ${p.version}`,
    `${handoffCopy('itemsHeading')}:`,
    `${t('selectedFood')}: ${productText(foodChoice()).name || '-'}`,
    `${t('selectedDrink')}: ${productText(drinkChoice()).name || '-'}`,
    `${t('selectedSide')}: ${productText(sideChoice()).name || t('noSide')}`,
    ...result.lines.map((line) => {
      const label = line.type === 'combo' ? priceCopy().combo
        : line.role === 'food' ? t('selectedFood')
        : line.role === 'includedDrink' || line.role === 'premiumReplacement' ? t('selectedDrink')
        : line.role === 'optionalSide' ? t('selectedSide') : line.label;
      const amount = line.type === 'included' ? experienceCopy('includedCombo') : money(line.amountSen);
      return `${label}: ${amount}`;
    }),
    `${handoffCopy('shownTotal')}: ${money(result.totalSen)}`,
    `${handoffCopy('notOrder')}`,
    `${handoffCopy('cashierReminder')}`,
  ];
  return lines.join('\n');
}

async function copyHandoffSummary() {
  const text = buildHandoffSummaryText();
  if (!text) return false;
  try {
    if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return true; }
  } catch { /* use the legacy fallback */ }
  try {
    const field = document.createElement('textarea');
    field.value = text; field.setAttribute('readonly', '');
    field.style.position = 'fixed'; field.style.opacity = '0'; field.style.pointerEvents = 'none';
    document.body.appendChild(field); field.select();
    const copied = document.execCommand('copy'); field.remove();
    return copied;
  } catch { return false; }
}

function setHandoffFeedback(message) {
  const status = app.querySelector('#handoffActionStatus');
  if (status) status.textContent = message;
  announce(message);
}

function renderCashier(p) {
  const food = foodChoice();
  const drink = drinkChoice();
  const side = sideChoice();
  const result = pricingResult();
  if (!result.ok) {
    return `<section class="summary-card summary-error"><div class="summary-head"><span>7-ELEVEN · ${p.name.toUpperCase()}</span><span>STORE 3331</span></div><h2>${escapeHtml(priceCopy().unavailable)}</h2><p>${escapeHtml(result.error)}</p></section>`;
  }
  const amountForLine = (line) => {
    if (line.type === 'included') return experienceCopy('includedCombo');
    if (line.type === 'combo') return money(line.amountSen);
    return result.model === 'item_based' || result.model === 'combo_remainder' ? money(line.amountSen) : `+${money(line.amountSen)}`;
  };
  const priceBreakdown = result.lines.map((line) => {
    const item = line.productId ? [food, drink, side].find((choice) => choice?.id === line.productId) : null;
    const copy = item ? productText(item) : { name: line.label, detail: line.detail };
    const note = priceLineNote(line, result);
    return `<div class="summary-line"><div><small>${escapeHtml(line.role === 'food' ? t('selectedFood') : line.role === 'includedDrink' || line.role === 'premiumReplacement' ? t('selectedDrink') : line.role === 'optionalSide' ? t('selectedSide') : priceCopy().combo)}</small><strong>${escapeHtml(copy.name)}</strong>${note ? `<small>${escapeHtml(note)}</small>` : ''}</div><span class="amount">${escapeHtml(amountForLine(line))}</span></div>`;
  }).join('');
  const regular = result.regularTotalSen !== null ? `<div class="summary-line"><div><small>${escapeHtml(priceCopy().regular)}</small><strong>${escapeHtml(priceCopy().estimated)}</strong></div><span class="amount">${money(result.regularTotalSen)}</span></div>` : '';
  const savings = result.savingsSen !== null && result.savingsSen > 0 ? `<div class="summary-line savings-line"><div><small>${escapeHtml(priceCopy().savings)}</small><strong>${escapeHtml(t('extrasTotal'))}</strong></div><span class="amount">${money(result.savingsSen)}</span></div>` : '';
  const selectedItems = [
    { item: food, label: t('selectedFood'), role:'food' },
    { item: drink, label: t('selectedDrink'), role:state.drinkIsPremium ? 'premiumReplacement' : 'includedDrink' },
    { item: side, label: t('selectedSide'), role:'optionalSide' },
  ];
  const handoffItems = selectedItems.filter(({ item }) => item).map(({ item, role }) => ({ role, id: item.id }));
  const handoffPayload = createCustomerHandoffPayload({
    promotionId: p.id,
    configVersion: STORE_CONFIG?.configVersion || 'unknown',
    items: handoffItems,
  });
  const customerUrl = customerHandoffUrl(window.location.href, handoffPayload);
  const customerQr = customerSelectionQr(customerUrl);
  const cashierItemValue = (role, item) => {
    if (!item) return escapeHtml(t('noSide'));
    const line = result.lines.find((candidate) => candidate.productId === item.id && candidate.role === role);
    if (!line) return '';
    if (line.type === 'included') return `<span class="handoff-included-value">${escapeHtml(experienceCopy('includedCombo'))}</span>`;
    if (!Number.isSafeInteger(line.amountSen)) return '';
    const showRegular = (result.approvalStatus === 'approved' || pricingDemo)
      && Number.isSafeInteger(line.regularPriceSen)
      && line.regularPriceSen > line.amountSen;
    const original = showRegular
      ? `<span class="cashier-item-original"><small>${escapeHtml(priceCopy().regular)}</small><s>${escapeHtml(money(line.regularPriceSen))}</s></span>`
      : '';
    const currentLabel = showRegular ? `<small>${escapeHtml(priceCopy().deal)}</small>` : '';
    return `<span class="cashier-item-prices">${original}<span class="cashier-item-current">${currentLabel}<strong>${escapeHtml(money(line.amountSen))}</strong></span>${currencySmall(line.amountSen)}</span>`;
  };
  const choices = selectedItems.map(({ item, label, role }) => {
    const copy = item ? productText(item) : { name: t('noSide') };
    return `<div class="cashier-choice summary-line"${item ? ` data-product-id="${escapeHtml(item.id)}" data-voice-asset-id="product_${escapeHtml(item.id)}"` : ''}>
      ${item ? productMiniature(item) : '<span class="selection-thumb cashier-empty" aria-hidden="true">—</span>'}
      <span class="cashier-choice-copy"><small>${escapeHtml(label)}</small><strong>${escapeHtml(copy.name)}</strong>${item?.imageKind === 'illustration' ? `<span class="cashier-image-note">${escapeHtml(experienceCopy('compactIllustration'))}</span>` : ''}</span>
      <span class="cashier-choice-value">${cashierItemValue(role,item)}</span>
    </div>`;
  }).join('');
  return `<div class="handoff-topline"><span class="handoff-ready-mark"><span aria-hidden="true">✓</span>${escapeHtml(handoffCopy('ready'))}</span><span class="handoff-store-label">7-ELEVEN · STORE 3331</span></div>
  <section class="summary-card handoff-ticket" data-voice-asset-id="cashier_summary">
    <div class="summary-head"><span>7-ELEVEN · ${p.name.toUpperCase()}</span><span>STORE 3331</span></div>
    <div class="summary-total"><div><small>${escapeHtml(handoffCopy('shownTotal'))}</small><div class="summary-price">${money(result.totalSen)}</div>${currencySmall(result.totalSen)}</div><span class="summary-ready"><span aria-hidden="true">✓</span>${escapeHtml(t('cashierTitle'))}</span></div>
    <button class="primary-button handoff-present-action" data-action="present-handoff">${escapeHtml(handoffCopy('focus'))}</button>
    <div class="cashier-choices-head"><span>${escapeHtml(handoffCopy('itemsHeading'))}</span><small>${escapeHtml(p.name)} ${escapeHtml(p.version)}</small></div>
    <div class="cashier-choices">${choices}</div>
    <section class="customer-selection-qr" aria-labelledby="customerSelectionQrTitle">
      <div><h3 id="customerSelectionQrTitle">${escapeHtml(handoffCopy('customerQrTitle'))}</h3><p>${escapeHtml(handoffCopy('customerQrDescription'))}</p></div>
      ${customerQr}
      <a class="customer-selection-link" href="${escapeHtml(customerUrl)}" target="_blank" rel="noopener">${escapeHtml(handoffCopy('customerQrLink'))}</a>
    </section>
    <details class="cashier-price-details"><summary>${escapeHtml(experienceCopy('priceDetails'))}<span aria-hidden="true">+</span></summary><div>${priceBreakdown}${regular}${savings}</div></details>
    ${priceApprovalNote(p) ? `<p class="pricing-status-note">${escapeHtml(priceApprovalNote(p))}</p>` : ''}
    <div class="cashier-callout"><strong>${escapeHtml(t('showCashier'))}</strong><small>${escapeHtml(handoffCopy('cashierReminder'))}</small></div>
    <p class="handoff-not-an-order">${escapeHtml(handoffCopy('notOrder'))}</p>
  </section>
  <section class="handoff-verification" aria-labelledby="handoffCheckTitle">
    <h2 id="handoffCheckTitle">${escapeHtml(handoffCopy('cashierCheck'))}</h2>
    <div class="handoff-check-grid">
      <div class="handoff-check-item"><span aria-hidden="true">01</span><p>${escapeHtml(handoffCopy('checkItems'))}</p></div>
      <div class="handoff-check-item"><span aria-hidden="true">02</span><p>${escapeHtml(handoffCopy('checkStock'))}</p></div>
      <div class="handoff-check-item"><span aria-hidden="true">03</span><p>${escapeHtml(handoffCopy('checkPrice'))}</p></div>
    </div>
  </section>
  <div class="cashier-actions handoff-actions">
    <button class="secondary-button" data-action="share-handoff">${escapeHtml(handoffCopy('share'))}</button>
    <button class="secondary-button" data-action="copy-order">${escapeHtml(t('copySummary'))}</button>
    <button class="secondary-button" data-action="print-handoff">${escapeHtml(handoffCopy('print'))}</button>
    <button class="ghost-button" data-action="edit-combo">${escapeHtml(t('edit'))}</button>
    <button class="ghost-button" data-action="new-combo">${escapeHtml(t('startOver'))}</button>
    <a class="cashier-poster-link" href="${p.poster}" target="_blank" rel="noopener">↗ ${escapeHtml(t('originalPoster'))}</a>
    <p class="handoff-action-status" id="handoffActionStatus" role="status" aria-live="polite"></p>
  </div>
  <button class="handoff-focus-exit" type="button" data-action="exit-handoff-focus">${escapeHtml(handoffCopy('exitFocus'))}</button>
  <p class="price-disclaimer">${escapeHtml(hasItemPrices(p) ? experienceCopy('itemPriceTerms') : t('priceNote'))}</p>`;
}

function renderCustomerSelection() {
  if (state.handoffError || !state.handoffPayload) {
    return `<section class="customer-handoff-screen customer-handoff-error"><span class="customer-handoff-kicker">STORE 3331 · CUSTOMER LIST</span><h1 id="pageTitle" tabindex="-1">This selection link cannot be used</h1><p role="alert">${escapeHtml(state.handoffError || 'The selection information is missing.')}</p><button class="primary-button" data-action="home">Back to the guide</button></section>`;
  }
  const selectionByRole = new Map(state.handoffSelection.map(({ role, item }) => [role, item]));
  const drinkIsPremium = selectionByRole.has('premiumReplacement');
  const handoffPricing = calculatePromotionPrice(STORE_CONFIG, state.handoffPayload.promotionId, {
    foodId: selectionByRole.get('food')?.id,
    drinkId: (drinkIsPremium ? selectionByRole.get('premiumReplacement') : selectionByRole.get('includedDrink'))?.id,
    drinkRole: drinkIsPremium ? 'premiumReplacement' : 'includedDrink',
    sideId: selectionByRole.get('optionalSide')?.id,
  }, { allowUnapprovedComparison: pricingDemo });
  const currentVersion = STORE_CONFIG?.configVersion || '';
  const staleNotice = state.handoffPayload.configVersion !== currentVersion
    ? '<p class="customer-handoff-stale" role="status">The catalogue has changed since this list was made. Please confirm each item with staff.</p>'
    : '';
  const itemRows = state.handoffSelection.map(({ role, item }) => {
    const roleLabel = role === 'food' ? t('selectedFood')
      : role === 'optionalSide' ? t('selectedSide')
        : t('selectedDrink');
    const text = productText(item);
    const priceLine = handoffPricing.ok
      ? handoffPricing.lines.find((line) => line.productId === item.id && line.role === role)
      : null;
    let priceMarkup = '';
    if (priceLine?.type === 'included') {
      priceMarkup = `<span class="handoff-included-value">${escapeHtml(experienceCopy('includedCombo'))}</span>`;
    } else if (priceLine && Number.isSafeInteger(priceLine.amountSen)) {
      const showRegular = (handoffPricing.approvalStatus === 'approved' || pricingDemo)
        && Number.isSafeInteger(priceLine.regularPriceSen)
        && priceLine.regularPriceSen > priceLine.amountSen;
      const original = showRegular
        ? `<span class="cashier-item-original"><small>${escapeHtml(priceCopy().regular)}</small><s>${escapeHtml(money(priceLine.regularPriceSen))}</s></span>`
        : '';
      const currentLabel = showRegular ? `<small>${escapeHtml(priceCopy().deal)}</small>` : '';
      priceMarkup = `<span class="cashier-item-prices">${original}<span class="cashier-item-current">${currentLabel}<strong>${escapeHtml(money(priceLine.amountSen))}</strong></span>${currencySmall(priceLine.amountSen)}</span>`;
    } else {
      priceMarkup = `<span class="customer-handoff-price-unavailable">${escapeHtml(priceCopy().unavailable)}</span>`;
    }
    return `<li class="cashier-choice summary-line" data-product-id="${escapeHtml(item.id)}" data-role="${escapeHtml(role)}">
      ${productMiniature(item)}
      <span class="cashier-choice-copy"><small>${escapeHtml(roleLabel)}</small><strong>${escapeHtml(text.name)}</strong>${item.imageKind === 'illustration' ? `<span class="cashier-image-note">${escapeHtml(experienceCopy('compactIllustration'))}</span>` : ''}</span>
      <span class="cashier-choice-value">${priceMarkup}</span>
    </li>`;
  }).join('');
  return `<section class="customer-handoff-screen" aria-labelledby="pageTitle">
    <span class="customer-handoff-kicker">7-ELEVEN · STORE 3331</span>
    <h1 id="pageTitle" tabindex="-1">${escapeHtml(handoffCopy('itemsHeading'))}</h1>
    <p class="customer-handoff-description">${escapeHtml(handoffCopy('notOrder'))}</p>
    ${staleNotice}
    <ul class="cashier-choices customer-handoff-items">${itemRows}</ul>
    <p class="customer-handoff-notice">${escapeHtml(handoffCopy('cashierReminder'))}</p>
    <button class="primary-button" data-action="home">Back to the guide</button>
  </section>`;
}

function renderBuilder() {
  const p = promo();
  if (!p) return backHome();
  if (state.page === 'cashier') {
    app.innerHTML = `<div class="cashier-intro screen-enter" data-voice-asset-id="cashier_handoff"><button class="back-link" data-action="edit-combo">← ${escapeHtml(t('edit'))}</button><div><span>STORE 3331 · ${escapeHtml(experienceCopy('choicesReady'))}</span><h1 id="pageTitle" tabindex="-1">${escapeHtml(t('cashierTitle'))}</h1>${voiceControlsMarkup('cashier_summary')}</div></div>${renderCashier(p)}<div class="sr-only" role="status" aria-live="polite">${escapeHtml(state.liveMessage)}</div>${helpDialog()}`;
    return;
  }
  const headings = [t('foodStep'), t('drinkStep'), t('extrasStep')];
  const otherPromotion = Object.keys(PROMOTIONS).find((id) => id !== p.id);
  const panel = state.step === 0 ? renderFoodStep(p) : state.step === 1 ? renderDrinkStep(p) : renderExtrasStep(p);
  const quickPickDialog = state.step < 2 ? renderQuickPickDialog(p, state.step) : '';
  const isValid = state.step === 0 ? !!state.foodId : state.step === 1 ? !!state.drinkId : true;
  const nextLabel = state.step === 2 ? t('showCashier') : t('continue');
  app.innerHTML = `
    <div class="builder-top screen-enter" data-voice-asset-id="builder_${routeStepNames[state.step] || 'food'}_intro">
      <button class="back-link" data-action="home">← ${escapeHtml(t('choosePromo'))}</button>
      <div class="builder-heading"><div><h1 class="builder-brand-heading">${promotionLogoMarkup(p, 'builder-brand-logo')}<span class="sr-only">${escapeHtml(p.name)}</span><span class="builder-brand-version">${escapeHtml(p.version)}</span></h1><p>1 ${escapeHtml(t('food').toLowerCase())} + 1 ${escapeHtml(t('drink').toLowerCase())}${p.promotionBadge ? ` · ${escapeHtml(t('upTo30'))}` : ''}</p></div><div class="price-pill"><small>${p.pricing?.model === 'fixed_combo' ? escapeHtml(t('basePrice')) : escapeHtml(priceCopy().estimated)}</small><strong>${p.pricing?.model === 'fixed_combo' ? money(p.pricing.comboPriceSen) : total() === null ? escapeHtml(priceCopy().pending) : money(total())}</strong>${currencySmall(total())}</div></div>
      <button type="button" class="help-inline" data-action="open-help">ⓘ ${escapeHtml(t('help'))}</button>
      ${voiceControlsMarkup(`builder_${routeStepNames[state.step] || 'food'}_intro`)}
      ${otherPromotion ? `<button type="button" class="help-inline switch-promo" data-action="switch-promo" data-id="${escapeHtml(otherPromotion)}">↗ ${escapeHtml(experienceCopy('switchPromo').replace('{name}', promotionView(otherPromotion).name))}</button>` : ''}
    </div>
    ${stepperHtml()}
    <div class="tap-guidance" role="note"><span class="tap-guidance-icon">☝</span><span>${escapeHtml(t('tapHint'))}</span></div>
    ${panel}
    ${quickPickDialog}
    <div class="sticky-action"><div class="sticky-inner"><div class="sticky-total"><small>${escapeHtml(priceCopy().estimated)}</small><strong>${moneyOrPending(total())}</strong>${currencySmall(total())}</div><div class="sticky-selection"><span class="sticky-selection-state">${state.foodId ? '✓' : '○'} ${escapeHtml(t('food'))}</span><span class="sticky-selection-state">${state.drinkId ? '✓' : '○'} ${escapeHtml(t('drink'))}</span><small>${escapeHtml(selectionSummary())}</small></div><button class="primary-button" data-action="next" ${!isValid ? 'disabled' : ''}>${escapeHtml(nextLabel)} →</button></div></div>
    <div class="sr-only" role="status" aria-live="polite" aria-atomic="true">${escapeHtml(state.liveMessage || selectionAnnouncement())}</div>
    ${helpDialog()}
  `;
  const quickPickDialogElement = app.querySelector('#quickPickDialog');
  quickPickDialogElement?.addEventListener('close', () => {
    quickPickDialogState = null;
    if (quickPickReturnFocus?.isConnected) quickPickReturnFocus.focus({ preventScroll: true });
    quickPickReturnFocus = null;
  });
}

function render(selectionChanged = false) {
  stopPromoMixRotation();
  stopHomeHeroPhraseRotation();
  const screen = `${state.page}:${state.promotionId || ''}:${state.step}`;
  const screenChanged = app.dataset.screen !== screen;
  if (screenChanged || selectionChanged) voiceCompanion.stop();
  app.classList.toggle('screen-changed', screenChanged);
  app.classList.toggle('selection-changed', selectionChanged);
  app.dataset.screen = screen;
  languageSelect.value = state.language;
  const label = document.querySelector('#languageLabel');
  if (label) label.textContent = t('language');
  refreshAccessibilityCopy();
  document.body.dataset.culture = state.language;
  document.body.dataset.page = state.page;
  document.body.dataset.promotion = state.promotionId || 'home';
  const personality = LOCAL_PERSONALITIES[state.language] || LOCAL_PERSONALITIES.en;
  const direction = personality.direction || 'ltr';
  document.documentElement.dir = direction;
  document.body.dir = direction;
  document.body.dataset.direction = direction;
  applyLocaleFont(state.language, document.body);
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const localeColor = getComputedStyle(document.body).getPropertyValue('--locale-deep').trim();
  if (themeColor && localeColor) themeColor.content = localeColor;
  document.body.classList.toggle('cashier-mode', state.page === 'cashier');
  document.body.classList.toggle('handoff-focus', state.page === 'cashier' && state.handoffFocus);
  document.body.classList.toggle('has-builder', state.page === 'builder');
  document.documentElement.lang = state.language;
  const tagline = document.querySelector('#brandTagline');
  if (tagline) tagline.textContent = homeCopy('brandTagline');
  const footerLeft = document.querySelector('#footerLeft');
  const footerRight = document.querySelector('#footerRight');
  if (footerLeft) footerLeft.textContent = t('storePilot');
  if (footerRight) footerRight.textContent = homeCopy('originalNote');
  window.dispatchEvent(new CustomEvent('companion:locale', { detail: state.language }));
  window.dispatchEvent(new CustomEvent('companion:page', { detail: state.page }));
  if (state.page === 'handoff') app.innerHTML = renderCustomerSelection();
  else if (state.page === 'home') renderHome();
  else renderBuilder();
  if (screenChanged && !reducedMotionEnabled() && !accessibilityPreferences.simpleMode && (state.page === 'builder' || state.page === 'home')) window.immersiveMotion?.screen(app);
  app.insertAdjacentHTML('afterbegin', experienceUtilities());
  if (state.page === 'home') {
    const homeHero = app.querySelector('.home-page > .hero');
    const utilityRail = app.querySelector('.experience-utilities');
    if (homeHero && utilityRail) homeHero.after(utilityRail);
  }
  if (CONFIG_SOURCE !== 'published' && CONFIG_SOURCE !== 'pricing demo') {
    const notice = CONFIG_SOURCE === 'pricing demo' ? 'demoPricing' : CONFIG_SOURCE === 'local draft preview' ? 'draftPreview' : 'baselinePreview';
    app.insertAdjacentHTML('afterbegin', `<div class="draft-preview-notice" role="status">${escapeHtml(experienceCopy(notice))}</div>`);
  }
  refreshCurrencyDisplay();
  ensureCurrencyRates();
  updateVoiceControls();
  if (state.page === 'home') updateDiscoveryFilters();
  document.title = state.page === 'handoff'
    ? 'Customer selection · Store 3331'
    : state.promotionId ? `${promo().name} Tourist Guide · Store 3331` : '7-Eleven Tourist Companion · Store 3331';
  if (state.page === 'home') {
    requestAnimationFrame(startPromoMixRotation);
    requestAnimationFrame(startHomeHeroPhraseRotation);
  }
  saveCustomerSession();
  window.dispatchEvent(new CustomEvent('companion:state', { detail: {
    page: state.page,
    promotionId: state.promotionId,
    promotionName: state.promotionId ? (promo()?.name || state.promotionId) : null,
    step: state.step,
    foodSelected: Boolean(state.foodId),
    drinkSelected: Boolean(state.drinkId),
    sideSelected: Boolean(state.sideId),
    language: state.language,
    currency: state.currency,
    promotions: Object.keys(PROMOTIONS).map((id) => {
      const current = promotionView(id);
      return {
        id: current.id || id,
        name: current.name,
        version: current.version,
        offer: current.offer,
        foodOptions: (current.foods || []).map((item) => productText(item).name),
        includedDrinkOptions: (current.drinks || []).map((item) => productText(item).name),
        premiumDrinkOptions: (current.premiumDrinks || []).map((item) => productText(item).name),
        optionalSideOptions: (current.sideSnacks || []).map((item) => productText(item).name),
        productsByRole: {
          food: (current.foods || []).filter((item) => item.status === 'active').map((item) => ({ id:item.id, name:productText(item).name, detail:productText(item).detail, originalName:productText(item).original, image:item.image || '', imageKind:item.imageKind || 'unspecified', icon:item.icon || '', category:'food' })),
          includedDrink: (current.drinks || []).filter((item) => item.status === 'active').map((item) => ({ id:item.id, name:productText(item).name, detail:productText(item).detail, originalName:productText(item).original, image:item.image || '', imageKind:item.imageKind || 'unspecified', icon:item.icon || '', category:'drink' })),
          premiumReplacement: (current.premiumDrinks || []).filter((item) => item.status === 'active').map((item) => ({ id:item.id, name:productText(item).name, detail:productText(item).detail, originalName:productText(item).original, image:item.image || '', imageKind:item.imageKind || 'unspecified', icon:item.icon || '', category:'drink' })),
          optionalSide: (current.sideSnacks || []).filter((item) => item.status === 'active').map((item) => ({ id:item.id, name:productText(item).name, detail:productText(item).detail, originalName:productText(item).original, image:item.image || '', imageKind:item.imageKind || 'unspecified', icon:item.icon || '', category:'side' })),
        },
      };
    }),
    selectedProductIds: { food:state.foodId || '', drink:state.drinkId || '', side:state.sideId || '' },
  } }));
}

app.addEventListener('change', (event) => {
  if (event.target.id !== 'currencySelect' || !CURRENCY_CODES.includes(event.target.value)) return;
  state.currency = event.target.value;
  state.currencyManuallySelected = true;
  render();
  app.querySelector('#currencySelect')?.focus({ preventScroll: true });
});

app.addEventListener('error', (event) => {
  if (event.target instanceof HTMLImageElement) {
    const holder = event.target.closest('.product-thumb, .list-icon, .selection-thumb, .promo-media, .hero-art-panel, .discovery-card-media, .discovery-dialog-media');
    if (holder) {
      holder.classList.add('image-failed');
      if (holder.matches('.discovery-card-media, .discovery-dialog-media')) {
        const fallback = document.createElement('span');
        fallback.className = 'discovery-emoji';
        fallback.setAttribute('aria-hidden', 'true');
        fallback.textContent = event.target.dataset.fallbackIcon || '🍽️';
        holder.prepend(fallback);
      }
      event.target.remove();
    }
  }
}, true);

app.addEventListener('input', (event) => {
  if (event.target.id === 'discoverySearch') {
    discoveryState.query = event.target.value;
    updateDiscoveryFilters();
  }
});
app.addEventListener('change', (event) => {
  if (event.target.id === 'discoveryCategory') { discoveryState.category = event.target.value; updateDiscoveryFilters(); }
  if (event.target.id === 'discoveryPromotion') { discoveryState.promotion = event.target.value; updateDiscoveryFilters(); }
});

app.addEventListener('pointerup', (event) => {
  if (VOICE_COMPANION_DEFERRED || !voiceCompanion.touchMode) return;
  const target = event.target.closest('[data-voice-asset-id]');
  if (!target || event.target.closest('button, a, input, select, textarea, summary, [role="button"], [data-action]')) return;
  voiceCompanion.playAsset(target.dataset.voiceAssetId, state.language);
});

app.addEventListener('click', (event) => {
  if (VOICE_COMPANION_DEFERRED || !voiceCompanion.touchMode) return;
  const readableControl = event.target.closest('[data-voice-readable-control]');
  if (!readableControl) return;
  const target = readableControl.closest('[data-voice-asset-id]') || readableControl;
  const assetId = target.dataset.voiceAssetId || readableControl.dataset.voiceAssetId;
  if (assetId) queueMicrotask(() => { if (voiceCompanion.touchMode) voiceCompanion.playAsset(assetId, state.language); });
}, true);

app.addEventListener('click', (event) => {
  if (event.target?.id === 'quickPickDialog') {
    if (event.target.open) event.target.close();
    return;
  }
  const actionEl = event.target.closest('[data-action]');
  if (actionEl) {
    const action = actionEl.dataset.action;
    if (action === 'open-promo') openPromotion(actionEl.dataset.id);
    if (action === 'scroll-combos') {
      const target = document.querySelector('.promotion-section');
      const heading = document.querySelector('#promotionHeading');
      heading?.setAttribute('tabindex', '-1');
      target?.scrollIntoView({ behavior: reducedMotionEnabled() ? 'auto' : 'smooth', block: 'start' });
      heading?.focus({ preventScroll: true });
    }
    if (action === 'switch-promo') {
      const target = promotionView(actionEl.dataset.id);
      if (target && (!(state.foodId || state.drinkId || state.sideId) || window.confirm(experienceCopy('switchPrompt').replace('{name}', target.name)))) openPromotion(target.id);
    }
    if (action === 'voice-toggle') voiceCompanion.toggleAsset(actionEl.dataset.voiceAssetId, state.language);
    if (action === 'voice-read-page') voiceCompanion.playQueue(visibleVoiceAssetIds(), state.language);
    if (action === 'voice-touch-toggle') { voiceCompanion.setTouchMode(!voiceCompanion.touchMode); updateVoiceControls(); }
    if (action === 'voice-stop') voiceCompanion.stop();
    if (action === 'refresh-currency') { void requestCurrencyRates(true); }
    if (action === 'discovery-details') showDiscoveryDetails(actionEl.dataset.discoveryKey, actionEl);
    if (action === 'discovery-close') app.querySelector('#discoveryDialog')?.close();
    if (action === 'discovery-use') {
      app.querySelector('#discoveryDialog')?.close();
      useDiscoveryProduct(actionEl.dataset.promotionId, actionEl.dataset.role, actionEl.dataset.itemId);
    }
    if (action === 'open-quick-pick') {
      const step = Number(actionEl.dataset.step);
      const currentPromotion = promo();
      const dialog = app.querySelector('#quickPickDialog');
      if (!dialog || (step !== 0 && step !== 1) || state.page !== 'builder' || state.step !== step || !quickPickIsAvailable(currentPromotion, step)) return;
      quickPickDialogState = { step, preference: '' };
      quickPickReturnFocus = actionEl;
      dialog.innerHTML = renderQuickPickDialogContent(currentPromotion, step);
      dialog.showModal();
      dialog.querySelector('.quick-pick-preference, [data-action="quick-pick-browse"]')?.focus({ preventScroll: true });
    }
    if (action === 'quick-pick-filter') {
      const step = quickPickDialogState?.step;
      const currentPromotion = promo();
      if (step === undefined || !getQuickPickPreferences(quickPickCandidates(currentPromotion, step)).includes(actionEl.dataset.preference)) return;
      quickPickDialogState.preference = actionEl.dataset.preference;
      const dialog = app.querySelector('#quickPickDialog');
      if (!dialog?.open) return;
      dialog.innerHTML = renderQuickPickDialogContent(currentPromotion, step);
      dialog.querySelector('[data-selected-preference="true"]')?.focus({ preventScroll: true });
    }
    if (action === 'quick-pick-select') {
      const step = quickPickDialogState?.step;
      const currentPromotion = promo();
      if (step === undefined || state.page !== 'builder' || state.step !== step) return;
      const candidate = getQuickPickMatches(quickPickCandidates(currentPromotion, step), quickPickDialogState.preference)
        .find(({ item, role }) => item.id === actionEl.dataset.itemId && role === actionEl.dataset.role);
      if (!candidate) return;
      app.querySelector('#quickPickDialog')?.close();
      if (candidate.role === 'food') selectFood(candidate.item.id);
      else selectDrink(candidate.item.id, candidate.role === 'premiumReplacement');
    }
    if (action === 'quick-pick-close') app.querySelector('#quickPickDialog')?.close();
    if (action === 'quick-pick-browse') {
      const step = quickPickDialogState?.step;
      app.querySelector('#quickPickDialog')?.close();
      window.setTimeout(() => {
        const selector = step === 0 ? '[data-group="food"]' : '[data-group="drink"], [data-group="premium"]';
        app.querySelector(selector)?.focus({ preventScroll: true });
      }, 0);
    }
    if (action === 'open-help') showHelp(actionEl);
    if (action === 'resume-combo') resumeCombo();
    if (action === 'discard-resume-combo') discardResumeCombo();
    if (action === 'open-tourist-mode') window.dispatchEvent(new CustomEvent('touristmode:open', { detail: { trigger: actionEl } }));
    if (action === 'close-help') hideHelp();
    if (action === 'open-variants') openVariants(actionEl.dataset.variantGroup, actionEl.dataset.variantRole);
    if (action === 'close-variants') app.querySelector('.variant-dialog')?.close();
    if (action === 'home') backHome();
    if (action === 'next') {
      if (state.step === 0 && state.foodId) state.step = 1;
      else if (state.step === 1 && state.drinkId) state.step = 2;
      else if (state.step === 2) { const check = pricingResult(); if (check.ok) state.page = 'cashier'; else announce(check.error); }
      pushRoute();
      render();
      focusPageHeading();
      scrollToTop();
    }
    if (action === 'goto-step') { const target = Number(actionEl.dataset.step); if (target <= state.step && target >= 0 && target <= 2) { state.step = target; state.page = 'builder'; pushRoute(); render(); focusPageHeading(); scrollToTop(); } }
    if (action === 'no-side') { state.sideId = null; render(); app.querySelector('[data-action=\"no-side\"]')?.focus(); }
    if (action === 'present-handoff') {
      state.handoffFocus = true;
      document.body.classList.add('handoff-focus');
      const priceDetails = app.querySelector('.cashier-price-details');
      if (priceDetails) priceDetails.open = true;
      window.scrollTo({ top: 0, behavior: reducedMotionEnabled() ? 'auto' : 'smooth' });
      app.querySelector('[data-action="exit-handoff-focus"]')?.focus({ preventScroll: true });
    }
    if (action === 'exit-handoff-focus') {
      state.handoffFocus = false;
      document.body.classList.remove('handoff-focus');
      app.querySelector('[data-action="present-handoff"]')?.focus({ preventScroll: true });
    }
    if (action === 'print-handoff') window.print();
    if (action === 'copy-order') {
      const copyButton = app.querySelector('[data-action="copy-order"]');
      copyHandoffSummary().then((copied) => {
        if (copyButton) {
          const original = t('copySummary');
          copyButton.textContent = copied ? t('copied') : t('copyUnavailable');
          window.setTimeout(() => { if (copyButton.isConnected) copyButton.textContent = original; }, 1800);
        }
        setHandoffFeedback(copied ? handoffCopy('copied') : handoffCopy('copyFailed'));
      });
    }
    if (action === 'share-handoff') {
      const text = buildHandoffSummaryText();
      if (navigator.share && text) {
        navigator.share({ title: `Store 3331 · ${promo()?.name || 'Combo'}`, text })
          .then(() => setHandoffFeedback(handoffCopy('shared')))
          .catch((error) => { if (error?.name !== 'AbortError') setHandoffFeedback(handoffCopy('copyFailed')); });
      } else {
        copyHandoffSummary().then((copied) => setHandoffFeedback(copied ? handoffCopy('copied') : handoffCopy('copyFailed')));
      }
    }
    if (action === 'new-combo') { state.handoffFocus = false; resetSelection(); state.page = 'builder'; pushRoute(); render(); focusPageHeading(); scrollToTop(); }
    if (action === 'edit-combo') { state.handoffFocus = false; state.page = 'builder'; state.step = 0; pushRoute(); render(); focusPageHeading(); scrollToTop(); }
    return;
  }
  const card = event.target.closest('[data-group][data-option]');
  if (!card) return;
  const { group, option } = card.dataset;
  if (group === 'food') selectFood(option);
  if (group === 'drink') selectDrink(option, false);
  if (group === 'premium') selectDrink(option, true);
  if (group === 'side') selectSide(option);
});

window.getStore3331TouristModePromotions = () => Object.keys(PROMOTIONS).map((id) => {
  const current = promotionView(id);
  return { id, name: current.name, version: current.version };
});
window.addEventListener('touristmode:select-combo', (event) => {
  const promotionId = event.detail?.promotionId;
  if (!PROMOTIONS[promotionId]) return;
  openPromotion(promotionId);
});

window.addEventListener('touristjourney:open-promotion', (event) => {
  const promotionId = event.detail?.promotionId;
  if (!PROMOTIONS[promotionId]) return;
  openPromotion(promotionId);
});

window.addEventListener('touristjourney:select-product', (event) => {
  const request = event.detail || {};
  const promotionId = request.promotionId;
  const role = request.role;
  const itemId = request.productId;
  if (!PROMOTIONS[promotionId] || !['food','includedDrink','premiumReplacement','optionalSide'].includes(role) || typeof itemId !== 'string') return;
  const current = promotionView(promotionId);
  const groups = { food:current?.foods, includedDrink:current?.drinks, premiumReplacement:current?.premiumDrinks, optionalSide:current?.sideSnacks };
  if (!(groups[role] || []).some(item => item.id === itemId && item.status === 'active')) return;
  const sameBuilder = state.page === 'builder' && state.promotionId === promotionId;
  const hasSelection = Boolean(state.foodId || state.drinkId || state.sideId);
  if (hasSelection && !sameBuilder && request.confirmed !== true) return;
  if (sameBuilder) {
    if (role === 'food') selectFood(itemId);
    else if (role === 'includedDrink') selectDrink(itemId, false);
    else if (role === 'premiumReplacement') selectDrink(itemId, true);
    else selectSide(itemId);
  } else {
    useDiscoveryProduct(promotionId, role, itemId);
  }
  request.accepted = true;
});

window.addEventListener('touristjourney:home', () => backHome());

window.addEventListener('popstate', () => {
  window.immersiveMotion?.clearTransition();
  restoreRouteFromLocation(true);
  render();
  focusPageHeading();
});

brandHome.addEventListener('click', (event) => {
  event.preventDefault();
  backHome();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { stopPromoMixRotation(); stopHomeHeroPhraseRotation(); voiceCompanion.stop(); }
  else if (state.page === 'home') { startPromoMixRotation(); startHomeHeroPhraseRotation(); }
});

async function loadStoreConfig() {
  const query = new URLSearchParams(window.location.search);
  if (query.get('studioPreview') === '1') {
    CONFIG_SOURCE = 'baseline preview';
    try {
      const stored = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        const draftConfig = parsed.config || parsed;
        if (validateStoreConfig(draftConfig).ok) { CONFIG_SOURCE = 'local draft preview'; return draftConfig; }
      }
    } catch (error) { console.warn('Draft preview could not be loaded:', error); }
  }
  const response = await fetch('./store-config.json', { cache: 'no-store' });
  if (!response.ok) throw new Error(`Pricing configuration could not be loaded (${response.status}).`);
  const config = await response.json();
  const validation = validateStoreConfig(config);
  if (!validation.ok) throw new Error(validation.errors.join(' '));
  const allPromotionsUnapproved = Object.values(config.promotions).every((promotion) => promotion.pricing?.approvalStatus !== 'approved');
  if (demoAllowed && (staffQuery.get('pricingDemo') === '1' || allPromotionsUnapproved)) {
    const { createPricingDemo, addVariantExamples } = await import('./pricing-demo.js?v=priced-variants-2');
    const demo = addVariantExamples(createPricingDemo(config));
    const demoValidation = validateStoreConfig(demo);
    if (!demoValidation.ok) throw new Error(demoValidation.errors.join(' '));
    pricingDemo = true;
    CONFIG_SOURCE = 'pricing demo';
    return demo;
  }
  return config;
}

async function initializeApp() {
  try {
    // Show the language entry immediately; do not wait for catalog/config fetches.
    // The previous locale is preselected, but the visitor must confirm explicitly.
    const selectedLanguage = await openLanguagePicker();
    if (LANGUAGES.some((language) => language.id === selectedLanguage)) state.language = selectedLanguage;
    try { window.localStorage.setItem('store3331-tourist-language', state.language); } catch { /* Current session still uses the selected locale. */ }
    document.documentElement.classList.remove('language-entry-pending');

    STORE_CONFIG = await loadStoreConfig();
    restoreCustomerSession();
    // Session restore preserves the shopping journey, but the visitor's explicit
    // language choice in this entry screen takes precedence over an older session.
    state.language = selectedLanguage;
    if (!state.currencyManuallySelected) state.currency = DEFAULT_CURRENCY;
    setupLanguageSelect();
    setupLanguagePickerTrigger();
    setupAccessibilitySettings();

    restoreRouteFromLocation();
    pushRoute(true);
    render();
    saveCustomerSession();
    if (CONFIG_SOURCE === 'local draft preview') document.body.dataset.previewDraft = 'true';
  } catch (error) {
    console.error(error);
    document.documentElement.classList.remove('language-entry-pending');
    const entryDialog = document.querySelector('#languageEntryDialog');
    if (entryDialog?.open && typeof entryDialog.close === 'function') entryDialog.close();
    app.innerHTML = `<section class="content-panel"><h1>Guide configuration unavailable</h1><p>${escapeHtml(error.message)}</p><p>Open this folder through HTTPS or a local web server and check that <code>store-config.json</code> is present.</p></section>`;
  }
}

installCinematicLanguageEntry();
initializeApp();
