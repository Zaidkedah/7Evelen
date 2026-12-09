/**
 * Store 3331 — Cinematic theme registry
 * C0–C2.1.0
 *
 * Presentation metadata only. No product, price, promotion eligibility,
 * navigation, persistence, media fetching or customer-state behavior.
 */

export const CINEMATIC_FOUNDATION_VERSION = "C0-C2.1.0";

const BASE_PALETTE = Object.freeze({
  accent: "#17613f",
  deep: "#123e31",
  glow: "#d3ebcd",
  canvas: "#f3f6ed",
});

const LOCALE_PALETTES = Object.freeze({
  "ms-MY": Object.freeze({
    accent: "#4a6128",
    deep: "#263d20",
    glow: "#e9edc9",
    canvas: "#f7f7eb",
  }),
  "zh-CN": Object.freeze({
    accent: "#963b2b",
    deep: "#68291f",
    glow: "#f5dfd4",
    canvas: "#fbf4ef",
  }),
  "zh-TW": Object.freeze({
    accent: "#21655f",
    deep: "#174542",
    glow: "#d6ebe6",
    canvas: "#f0f7f3",
  }),
  ar: Object.freeze({
    accent: "#8d5736",
    deep: "#5e3928",
    glow: "#ead9be",
    canvas: "#f7f2e8",
  }),
  fr: Object.freeze({
    accent: "#526b83",
    deep: "#354a60",
    glow: "#dce5eb",
    canvas: "#f4f1e9",
  }),
  ja: Object.freeze({
    accent: "#3c5985",
    deep: "#23395e",
    glow: "#dce5f3",
    canvas: "#f1f4f9",
  }),
  ko: Object.freeze({
    accent: "#6b4c7b",
    deep: "#473354",
    glow: "#ebdff0",
    canvas: "#f8f3f8",
  }),
});

const LOCALES = Object.freeze({
  en: { label: "English", theme: "forest-editorial", motion: "float", direction: "ltr" },
  "ms-MY": { label: "Bahasa Melayu", theme: "kampung-contemporary", motion: "kopitiam-bob", direction: "ltr" },
  "zh-CN": { label: "简体中文", theme: "contemporary-heritage", motion: "ink-drift", direction: "ltr" },
  "zh-TW": { label: "繁體中文", theme: "taipei-island-modern", motion: "bokeh-pulse", direction: "ltr" },
  ja: { label: "日本語", theme: "tokyo-minimal", motion: "fall-sway", direction: "ltr" },
  ko: { label: "한국어", theme: "seoul-contemporary", motion: "cafe-twinkle", direction: "ltr" },
  "bn-BD": { label: "বাংলা · Bengali", theme: "dhaka-art-modern", motion: "float", direction: "ltr" },
  "id-ID": { label: "Bahasa Indonesia", theme: "nusantara-modern", motion: "float", direction: "ltr" },
  "ne-NP": { label: "नेपाली · Nepali", theme: "himalayan-everyday", motion: "float", direction: "ltr" },
  "my-MM": { label: "မြန်မာ · Burmese", theme: "yangon-lacquer-modern", motion: "float", direction: "ltr" },
  "ta-IN": { label: "தமிழ் · Tamil", theme: "tamil-kolam-modern", motion: "float", direction: "ltr" },
  "hi-IN": { label: "हिन्दी · Hindi", theme: "indian-urban-bazaar", motion: "float", direction: "ltr" },
  "ur-PK": { label: "اردو · Urdu", theme: "lahore-literary-modern", motion: "float", direction: "rtl" },
  "fil-PH": { label: "Filipino · Taglish", theme: "manila-street-everyday", motion: "float", direction: "ltr" },
  "th-TH": { label: "ไทย · Thai", theme: "bangkok-modern-market", motion: "float", direction: "ltr" },
  "vi-VN": { label: "Tiếng Việt", theme: "saigon-urban-everyday", motion: "float", direction: "ltr" },
  "si-LK": { label: "සිංහල · Sinhala", theme: "sri-lankan-island-modern", motion: "float", direction: "ltr" },
  "km-KH": { label: "ខ្មែរ · Khmer", theme: "khmer-contemporary", motion: "float", direction: "ltr" },
  ar: { label: "العربية · Arabic", theme: "arabesque-modern", motion: "float", direction: "rtl" },
  fr: { label: "Français", theme: "parisian-cafe-editorial", motion: "float", direction: "ltr" },
});

const PROMOTIONS = Object.freeze({
  storefront: Object.freeze({
    id: "storefront",
    label: "Store 3331",
    pale: "#e6f1dd",
    warm: "#e7ae54",
  }),
  "7savers": Object.freeze({
    id: "7savers",
    label: "7Savers",
    pale: "#e9f4d5",
    warm: "#e5ba54",
  }),
  "7meals": Object.freeze({
    id: "7meals",
    label: "7Meals",
    pale: "#fae9d8",
    warm: "#d78a42",
  }),
});

const SUPPORTED_LOCALES = Object.freeze(Object.keys(LOCALES));

function normalizePromotion(value) {
  const key = String(value ?? "storefront").trim().toLowerCase();
  return Object.hasOwn(PROMOTIONS, key) ? key : "storefront";
}

/**
 * Resolve the visual metadata for one locale and one promotion world.
 * Unknown locales fall back to English; unknown promotion values fall back
 * to the neutral Store 3331 storefront. No font stacks are duplicated.
 */
export function resolveCinematicTheme({ locale = "en", promotion = "storefront" } = {}) {
  const requestedLocale = String(locale ?? "en").trim();
  const localeId = Object.hasOwn(LOCALES, requestedLocale) ? requestedLocale : "en";
  const localeProfile = LOCALES[localeId];
  const palette = LOCALE_PALETTES[localeId] ?? BASE_PALETTE;
  const world = PROMOTIONS[normalizePromotion(promotion)];

  const tokens = Object.freeze({
    accent: palette.accent,
    deep: palette.deep,
    glow: palette.glow,
    canvas: palette.canvas,
    worldPale: world.pale,
    worldWarm: world.warm,
  });

  return Object.freeze({
    version: CINEMATIC_FOUNDATION_VERSION,
    requestedLocale,
    locale: localeId,
    localeLabel: localeProfile.label,
    localeTheme: localeProfile.theme,
    fontProfileId: localeId,
    motionPreset: localeProfile.motion,
    direction: localeProfile.direction,
    promotion: world.id,
    promotionLabel: world.label,
    paletteStatus: LOCALE_PALETTES[localeId] ? "explicit-source-palette" : "shared-source-palette",
    tokens,
  });
}

export function getSupportedCinematicLocales() {
  return [...SUPPORTED_LOCALES];
}

/**
 * Apply only namespaced attributes/tokens to a supplied root element.
 * Returns a cleanup function that restores the exact prior values.
 */
export function applyCinematicTheme(root, options = {}) {
  if (!root || typeof root.setAttribute !== "function" || !root.style) {
    throw new TypeError("applyCinematicTheme requires a DOM-like root element.");
  }

  const theme = resolveCinematicTheme(options);
  const attributeNames = ["data-cinematic-locale", "data-cinematic-world"];
  const cssNames = [
    "--cinematic-locale-accent",
    "--cinematic-locale-deep",
    "--cinematic-locale-glow",
    "--cinematic-locale-canvas",
    "--cinematic-world-pale",
    "--cinematic-world-warm",
  ];

  const previousAttributes = new Map(
    attributeNames.map((name) => [name, root.getAttribute(name)])
  );
  const previousProperties = new Map(
    cssNames.map((name) => [name, root.style.getPropertyValue(name)])
  );

  root.setAttribute("data-cinematic-locale", theme.locale);
  root.setAttribute("data-cinematic-world", theme.promotion);
  root.style.setProperty("--cinematic-locale-accent", theme.tokens.accent);
  root.style.setProperty("--cinematic-locale-deep", theme.tokens.deep);
  root.style.setProperty("--cinematic-locale-glow", theme.tokens.glow);
  root.style.setProperty("--cinematic-locale-canvas", theme.tokens.canvas);
  root.style.setProperty("--cinematic-world-pale", theme.tokens.worldPale);
  root.style.setProperty("--cinematic-world-warm", theme.tokens.worldWarm);

  let cleaned = false;
  return () => {
    if (cleaned) return;
    cleaned = true;
    for (const [name, value] of previousAttributes) {
      if (value === null) root.removeAttribute(name);
      else root.setAttribute(name, value);
    }
    for (const [name, value] of previousProperties) {
      if (value) root.style.setProperty(name, value);
      else root.style.removeProperty(name);
    }
  };
}
