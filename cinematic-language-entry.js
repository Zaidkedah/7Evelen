/**
 * STORE 3331 — CINEMATIC LANGUAGE ENTRY ADAPTER
 * C3.0.0
 *
 * Hooks into the existing language-entry.js custom event:
 *   document.dispatchEvent(new CustomEvent("companion:language-preview", ...))
 *
 * This adapter never owns selection, storage, navigation, locale copy, font
 * loading, promotion state or the explicit Continue gate.
 */

const DEFAULT_DIALOG_SELECTOR = "#languageEntryDialog";

export function installCinematicLanguageEntry({
  doc = globalThis.document,
  dialog = doc?.querySelector?.(DEFAULT_DIALOG_SELECTOR),
  win = globalThis.window,
} = {}) {
  if (!doc || !dialog || !dialog.classList || !dialog.dataset) {
    return () => false;
  }

  dialog.classList.add("cinematic-language-entry");

  const activeAnimations = new Set();
  let disposed = false;

  const isMotionSuppressed = () => {
    const html = doc.documentElement;
    const forcedColors = Boolean(win?.matchMedia?.("(forced-colors: active)")?.matches);
    const reduced = Boolean(win?.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);
    return (
      reduced ||
      forcedColors ||
      doc.hidden === true ||
      html?.dataset?.a11yReduceMotion === "true" ||
      html?.dataset?.a11ySimple === "true"
    );
  };

  const cancelAnimations = () => {
    for (const animation of activeAnimations) {
      try { animation.cancel(); } catch { /* Old browser animation implementation. */ }
    }
    activeAnimations.clear();
  };

  const animatePreviewCopy = () => {
    cancelAnimations();
    if (isMotionSuppressed()) return;
    if (typeof win?.Element !== "function" && typeof Element !== "function") return;

    const targets = [
      dialog.querySelector(".language-entry-welcome h1"),
      dialog.querySelector(".language-entry-welcome p"),
      dialog.querySelector(".language-entry-native-pill"),
    ].filter(Boolean);

    for (const [index, element] of targets.entries()) {
      if (typeof element.animate !== "function") continue;
      try {
        const animation = element.animate(
          [
            { opacity: 0.72, transform: "translate3d(0, 5px, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ],
          {
            duration: 190,
            delay: index * 22,
            easing: "cubic-bezier(.2, .7, .2, 1)",
            fill: "none",
          },
        );
        activeAnimations.add(animation);
        animation.addEventListener?.("finish", () => activeAnimations.delete(animation), { once: true });
        animation.addEventListener?.("cancel", () => activeAnimations.delete(animation), { once: true });
      } catch {
        // The language picker must work unchanged when Web Animations are absent.
      }
    }
  };

  const onLanguagePreview = (event) => {
    const detail = event?.detail || {};
    const locale = typeof detail.locale === "string" ? detail.locale : "";
    if (!locale || disposed) return;

    dialog.dataset.cinematicLocale = locale;
    if (typeof detail.theme === "string" && detail.theme) {
      dialog.dataset.cinematicTheme = detail.theme;
    } else {
      delete dialog.dataset.cinematicTheme;
    }
    animatePreviewCopy();
  };

  const onVisibilityChange = () => {
    if (doc.hidden || isMotionSuppressed()) cancelAnimations();
  };

  doc.addEventListener("companion:language-preview", onLanguagePreview);
  doc.addEventListener("visibilitychange", onVisibilityChange);
  win?.addEventListener?.("pagehide", dispose, { once: true });

  function dispose() {
    if (disposed) return;
    disposed = true;
    cancelAnimations();
    doc.removeEventListener("companion:language-preview", onLanguagePreview);
    doc.removeEventListener("visibilitychange", onVisibilityChange);
    win?.removeEventListener?.("pagehide", dispose);
    dialog.classList.remove("cinematic-language-entry");
    delete dialog.dataset.cinematicLocale;
    delete dialog.dataset.cinematicTheme;
  }

  return dispose;
}
