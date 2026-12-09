/* STORE 3331 — Global Typography Registry v1.8.7
 * One explicit, offline-ready typography profile and distinct font family for every customer locale.
 * Script-specific locales lead with a locally bundled family covering their writing system;
 * each Latin-script locale also has its own selected family and local font assets.
 */
export const FONT_REGISTRY_VERSION = 'v1.8.7-global-typography-2';

const profiles = {
  en: {
    id: 'en', label: 'English', script: 'Latin', family: 'Inter',
    ui: 'Inter, "Segoe UI", Arial, sans-serif', display: 'Inter, "Segoe UI", Arial, sans-serif', numeric: 'Inter, "Segoe UI", Arial, sans-serif',
    bodyLineHeight: 1.52, headingLineHeight: 1.12, headingTracking: '-0.025em', direction: 'ltr', assets: ['assets/vendor/fonts/locale-profiles/inter/inter-400.woff2','assets/vendor/fonts/locale-profiles/inter/inter-500.woff2','assets/vendor/fonts/locale-profiles/inter/inter-600.woff2','assets/vendor/fonts/locale-profiles/inter/inter-700.woff2']
  },
  'ms-MY': {
    id: 'ms-MY', label: 'BM · KL Santai', script: 'Latin', family: 'Plus Jakarta Sans',
    ui: '"Plus Jakarta Sans Variable", Inter, "Segoe UI", sans-serif', display: '"Plus Jakarta Sans Variable", Inter, sans-serif', numeric: '"Plus Jakarta Sans Variable", Inter, sans-serif',
    bodyLineHeight: 1.55, headingLineHeight: 1.12, headingTracking: '-0.02em', direction: 'ltr', assets: ['assets/vendor/fonts/plus-jakarta-sans/index.css']
  },
  'zh-CN': {
    id: 'zh-CN', label: '简体中文', script: 'Han (Simplified)', family: 'Noto Sans SC',
    ui: '"Noto Sans SC Variable", Inter, "Microsoft YaHei", sans-serif', display: '"Noto Sans SC Variable", Inter, sans-serif', numeric: '"Noto Sans SC Variable", Inter, sans-serif',
    bodyLineHeight: 1.72, headingLineHeight: 1.42, headingTracking: '0', direction: 'ltr', assets: ['assets/vendor/fonts/noto-sans-sc/index.css']
  },
  'zh-TW': {
    id: 'zh-TW', label: '繁體中文', script: 'Han (Traditional)', family: 'Noto Sans TC',
    ui: '"Noto Sans TC Variable", Inter, "Microsoft JhengHei", sans-serif', display: '"Noto Sans TC Variable", Inter, sans-serif', numeric: '"Noto Sans TC Variable", Inter, sans-serif',
    bodyLineHeight: 1.72, headingLineHeight: 1.42, headingTracking: '0', direction: 'ltr', assets: ['assets/vendor/fonts/noto-sans-tc/index.css']
  },
  ja: {
    id: 'ja', label: '日本語', script: 'Japanese', family: 'Noto Sans JP',
    ui: '"Noto Sans JP Variable", Inter, "Yu Gothic", sans-serif', display: '"Noto Sans JP Variable", Inter, sans-serif', numeric: '"Noto Sans JP Variable", Inter, sans-serif',
    bodyLineHeight: 1.72, headingLineHeight: 1.42, headingTracking: '0', direction: 'ltr', assets: ['assets/vendor/fonts/noto-sans-jp/index.css']
  },
  ko: {
    id: 'ko', label: '한국어', script: 'Hangul', family: 'Noto Sans KR',
    ui: '"Noto Sans KR Variable", Inter, "Malgun Gothic", sans-serif', display: '"Noto Sans KR Variable", Inter, sans-serif', numeric: '"Noto Sans KR Variable", Inter, sans-serif',
    bodyLineHeight: 1.68, headingLineHeight: 1.38, headingTracking: '0', direction: 'ltr', assets: ['assets/vendor/fonts/noto-sans-kr/index.css']
  },
  'bn-BD': {
    id: 'bn-BD', label: 'বাংলা · Bengali', script: 'Bengali', family: 'Noto Sans Bengali UI',
    ui: '"Noto Sans Bengali UI", Inter, "Nirmala UI", sans-serif', display: '"Noto Sans Bengali UI", Inter, sans-serif', numeric: '"Noto Sans Bengali UI", Inter, sans-serif',
    bodyLineHeight: 1.86, headingLineHeight: 1.52, headingTracking: '0', direction: 'ltr', assets: ['assets/vendor/fonts/locale-profiles/noto-sans-bengali/noto-sans-bengali-400.woff2','assets/vendor/fonts/locale-profiles/noto-sans-bengali/noto-sans-bengali-700.woff2']
  },
  'id-ID': {
    id: 'id-ID', label: 'Bahasa Indonesia', script: 'Latin', family: 'Noto Sans',
    ui: '"Noto Sans ID", Inter, "Segoe UI", sans-serif', display: '"Noto Sans ID", Inter, sans-serif', numeric: '"Noto Sans ID", Inter, sans-serif',
    bodyLineHeight: 1.56, headingLineHeight: 1.14, headingTracking: '-0.012em', direction: 'ltr', assets: ['assets/vendor/fonts/locale-profiles/noto-sans-id/noto-sans-id-400.woff2','assets/vendor/fonts/locale-profiles/noto-sans-id/noto-sans-id-500.woff2','assets/vendor/fonts/locale-profiles/noto-sans-id/noto-sans-id-600.woff2','assets/vendor/fonts/locale-profiles/noto-sans-id/noto-sans-id-700.woff2']
  },
  'ne-NP': {
    id: 'ne-NP', label: 'नेपाली · Nepali', script: 'Devanagari', family: 'Noto Sans Devanagari',
    ui: '"Noto Sans Devanagari", Inter, "Nirmala UI", sans-serif', display: '"Noto Sans Devanagari", Inter, sans-serif', numeric: '"Noto Sans Devanagari", Inter, sans-serif',
    bodyLineHeight: 1.88, headingLineHeight: 1.55, headingTracking: '0', direction: 'ltr', assets: ['assets/vendor/fonts/locale-profiles/noto-sans-devanagari-nepali/noto-sans-devanagari-nepali-400.woff2','assets/vendor/fonts/locale-profiles/noto-sans-devanagari-nepali/noto-sans-devanagari-nepali-500.woff2','assets/vendor/fonts/locale-profiles/noto-sans-devanagari-nepali/noto-sans-devanagari-nepali-600.woff2','assets/vendor/fonts/locale-profiles/noto-sans-devanagari-nepali/noto-sans-devanagari-nepali-700.woff2']
  },
  'my-MM': {
    id: 'my-MM', label: 'မြန်မာ · Burmese', script: 'Myanmar', family: 'Noto Sans Myanmar UI',
    ui: '"Noto Sans Myanmar UI", Inter, "Myanmar Text", sans-serif', display: '"Noto Sans Myanmar UI", Inter, sans-serif', numeric: '"Noto Sans Myanmar UI", Inter, sans-serif',
    bodyLineHeight: 1.95, headingLineHeight: 1.6, headingTracking: '0', direction: 'ltr', assets: ['assets/vendor/fonts/locale-profiles/noto-sans-myanmar/noto-sans-myanmar-400.woff2','assets/vendor/fonts/locale-profiles/noto-sans-myanmar/noto-sans-myanmar-700.woff2']
  },
  'ta-IN': {
    id: 'ta-IN', label: 'தமிழ் · Tamil', script: 'Tamil', family: 'Noto Sans Tamil UI',
    ui: '"Noto Sans Tamil UI", Inter, "Latha", sans-serif', display: '"Noto Sans Tamil UI", Inter, sans-serif', numeric: '"Noto Sans Tamil UI", Inter, sans-serif',
    bodyLineHeight: 1.88, headingLineHeight: 1.55, headingTracking: '0', direction: 'ltr', assets: ['assets/vendor/fonts/locale-profiles/noto-sans-tamil/noto-sans-tamil-400.woff2','assets/vendor/fonts/locale-profiles/noto-sans-tamil/noto-sans-tamil-700.woff2']
  },
  'hi-IN': {
    id: 'hi-IN', label: 'हिन्दी · Hindi', script: 'Devanagari', family: 'Noto Sans Devanagari UI',
    ui: '"Noto Sans Devanagari UI", Inter, "Nirmala UI", sans-serif', display: '"Noto Sans Devanagari UI", Inter, sans-serif', numeric: '"Noto Sans Devanagari UI", Inter, sans-serif',
    bodyLineHeight: 1.88, headingLineHeight: 1.55, headingTracking: '0', direction: 'ltr', assets: ['assets/vendor/fonts/locale-profiles/noto-sans-devanagari/noto-sans-devanagari-400.woff2','assets/vendor/fonts/locale-profiles/noto-sans-devanagari/noto-sans-devanagari-700.woff2']
  },
  'ur-PK': {
    id: 'ur-PK', label: 'اردو · Urdu', script: 'Arabic / Nastaliq', family: 'Noto Nastaliq Urdu',
    ui: 'Inter, "Segoe UI", Tahoma, "Noto Naskh Arabic", sans-serif', display: '"Noto Nastaliq Urdu", "Noto Naskh Arabic", serif', numeric: 'Inter, "Segoe UI", Tahoma, Arial, sans-serif',
    bodyLineHeight: 1.7, headingLineHeight: 1.75, headingTracking: '0', direction: 'rtl', assets: ['assets/vendor/fonts/locale-profiles/noto-nastaliq-urdu/noto-nastaliq-urdu-400.woff2','assets/vendor/fonts/locale-profiles/noto-nastaliq-urdu/noto-nastaliq-urdu-700.woff2']
  },
  'fil-PH': {
    id: 'fil-PH', label: 'Filipino · Taglish', script: 'Latin', family: 'Lato',
    ui: 'Lato, Inter, "Segoe UI", sans-serif', display: 'Lato, Inter, sans-serif', numeric: 'Lato, Inter, sans-serif',
    bodyLineHeight: 1.56, headingLineHeight: 1.14, headingTracking: '-0.012em', direction: 'ltr', assets: ['assets/vendor/fonts/locale-profiles/lato/lato-400.woff2','assets/vendor/fonts/locale-profiles/lato/lato-500.woff2','assets/vendor/fonts/locale-profiles/lato/lato-600.woff2','assets/vendor/fonts/locale-profiles/lato/lato-700.woff2']
  },
  'th-TH': {
    id: 'th-TH', label: 'ไทย · Thai', script: 'Thai', family: 'Noto Sans Thai UI',
    ui: '"Noto Sans Thai UI", Inter, "Leelawadee UI", sans-serif', display: '"Noto Sans Thai UI", Inter, sans-serif', numeric: '"Noto Sans Thai UI", Inter, sans-serif',
    bodyLineHeight: 1.92, headingLineHeight: 1.6, headingTracking: '0', direction: 'ltr', assets: ['assets/vendor/fonts/locale-profiles/noto-sans-thai/noto-sans-thai-400.woff2','assets/vendor/fonts/locale-profiles/noto-sans-thai/noto-sans-thai-700.woff2']
  },
  'vi-VN': {
    id: 'vi-VN', label: 'Tiếng Việt', script: 'Latin / Vietnamese', family: 'Roboto',
    ui: 'Roboto, Inter, "Segoe UI", Arial, sans-serif', display: 'Roboto, Inter, sans-serif', numeric: 'Roboto, Inter, sans-serif',
    bodyLineHeight: 1.62, headingLineHeight: 1.18, headingTracking: '-0.012em', direction: 'ltr', assets: ['assets/vendor/fonts/locale-profiles/roboto/roboto-400.woff2','assets/vendor/fonts/locale-profiles/roboto/roboto-500.woff2','assets/vendor/fonts/locale-profiles/roboto/roboto-700.woff2']
  },
  'si-LK': {
    id: 'si-LK', label: 'සිංහල · Sinhala', script: 'Sinhala', family: 'Noto Sans Sinhala UI',
    ui: '"Noto Sans Sinhala UI", Inter, "Iskoola Pota", sans-serif', display: '"Noto Sans Sinhala UI", Inter, sans-serif', numeric: '"Noto Sans Sinhala UI", Inter, sans-serif',
    bodyLineHeight: 1.9, headingLineHeight: 1.58, headingTracking: '0', direction: 'ltr', assets: ['assets/vendor/fonts/locale-profiles/noto-sans-sinhala/noto-sans-sinhala-400.woff2','assets/vendor/fonts/locale-profiles/noto-sans-sinhala/noto-sans-sinhala-700.woff2']
  },
  'km-KH': {
    id: 'km-KH', label: 'ភាសាខ្មែរ · Khmer', script: 'Khmer', family: 'Noto Sans Khmer UI',
    ui: '"Noto Sans Khmer UI", Inter, "Khmer OS System", sans-serif', display: '"Noto Sans Khmer UI", Inter, sans-serif', numeric: '"Noto Sans Khmer UI", Inter, sans-serif',
    bodyLineHeight: 1.95, headingLineHeight: 1.62, headingTracking: '0', direction: 'ltr', assets: ['assets/vendor/fonts/locale-profiles/noto-sans-khmer/noto-sans-khmer-400.woff2','assets/vendor/fonts/locale-profiles/noto-sans-khmer/noto-sans-khmer-700.woff2']
  },
  ar: {
    id: 'ar', label: 'العربية', script: 'Arabic', family: 'Noto Naskh Arabic',
    ui: '"Noto Naskh Arabic", "Noto Sans Arabic", Tahoma, sans-serif', display: '"Noto Naskh Arabic", "Noto Sans Arabic", serif', numeric: 'Inter, "Segoe UI", Arial, sans-serif',
    bodyLineHeight: 1.82, headingLineHeight: 1.8, headingTracking: '0', direction: 'rtl', assets: []
  },
  fr: {
    id: 'fr', label: 'Français', script: 'Latin / French', family: 'Georgia',
    ui: '"Segoe UI", Arial, sans-serif', display: 'Georgia, "Times New Roman", serif', numeric: 'Inter, "Segoe UI", Arial, sans-serif',
    bodyLineHeight: 1.58, headingLineHeight: 1.2, headingTracking: '-0.012em', direction: 'ltr', assets: []
  }
};

export const FONT_REGISTRY = Object.freeze(profiles);
export const FONT_REGISTRY_LOCALES = Object.freeze(Object.keys(profiles));
export const FONT_STYLESHEETS = Object.freeze([
  'assets/vendor/fonts/plus-jakarta-sans/index.css',
  'assets/vendor/fonts/noto-sans-sc/index.css',
  'assets/vendor/fonts/noto-sans-tc/index.css',
  'assets/vendor/fonts/noto-sans-jp/index.css',
  'assets/vendor/fonts/noto-sans-kr/index.css'
]);
export const FONT_ASSETS = Object.freeze([...new Set(Object.values(profiles).flatMap((item) => item.assets))]);

export function getFontProfile(locale = 'en') {
  return FONT_REGISTRY[locale] || FONT_REGISTRY.en;
}

export function applyLocaleFont(locale = 'en', target = document.body) {
  const profile = getFontProfile(locale);
  if (!target) return profile;
  target.dataset.fontProfile = profile.id;
  if (typeof document !== 'undefined' && document.documentElement && target !== document.documentElement) document.documentElement.dataset.fontProfile = profile.id;
  target.style.setProperty('--locale-font-family', profile.ui);
  target.style.setProperty('--locale-font', profile.display);
  target.style.setProperty('--font-ui-family', profile.ui);
  target.style.setProperty('--font-display-family', profile.display);
  target.style.setProperty('--font-numeric-family', profile.numeric);
  target.style.setProperty('--font-body-line-height', String(profile.bodyLineHeight));
  target.style.setProperty('--font-heading-line-height', String(profile.headingLineHeight));
  target.style.setProperty('--font-heading-tracking', profile.headingTracking);
  return profile;
}
