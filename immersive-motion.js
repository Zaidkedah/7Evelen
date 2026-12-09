(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compactScene = window.matchMedia('(max-width: 640px)');
  const forcedColors = window.matchMedia('(forced-colors: active)');
  let curtain = null;
  let timeline = null;
  let curtainFallback = null;
  let screenTween = null;
  let localeStage = document.querySelector('#lang-theme-stage');
  let localeTimeline = null;
  let localeScenesEnabled = new URLSearchParams(window.location.search).get('localeMotion') !== '0';

  if (!localeStage) {
    localeStage = document.createElement('div');
    localeStage.id = 'lang-theme-stage';
    localeStage.setAttribute('aria-hidden', 'true');
    localeStage.setAttribute('role', 'presentation');
    document.body.prepend(localeStage);
  }

  function clearTransition() {
    if (timeline) timeline.kill();
    timeline = null;
    if (curtainFallback) window.clearTimeout(curtainFallback);
    curtainFallback = null;
    if (curtain) curtain.remove();
    curtain = null;
  }

  function canAnimate() {
    return !reduced.matches && document.documentElement.dataset.a11yReduceMotion !== 'true' && document.documentElement.dataset.a11ySimple !== 'true' && !forcedColors.matches && !document.hidden && Boolean(window.gsap);
  }

  function transition(promotion, label, kind = 'promotion', eyebrow = 'STORE 3331') {
    clearTransition();
    if (!canAnimate()) return;

    curtain = document.createElement('div');
    curtain.className = `immersive-curtain immersive-curtain--${promotion || 'home'} immersive-curtain--${kind}`;
    curtain.setAttribute('aria-hidden', 'true');
    curtain.innerHTML = '<div class="curtain-panel"></div><div class="curtain-orbit"></div><div class="curtain-copy"><span></span><strong></strong><i></i></div>';
    curtain.querySelector('span').textContent = eyebrow;
    curtain.querySelector('strong').textContent = label;
    document.body.appendChild(curtain);
    const panel = curtain.querySelector('.curtain-panel');
    const orbit = curtain.querySelector('.curtain-orbit');
    const copy = curtain.querySelector('.curtain-copy');
    const gsap = window.gsap;
    const locale = kind === 'locale';
    const language = document.documentElement.lang;
    const horizontal = locale && ['zh-CN', 'zh-TW', 'ur-PK'].includes(language);
    const direction = ['zh-TW', 'ur-PK', 'ar'].includes(language) ? -1 : 1;
    const entrance = horizontal ? { xPercent: 105 * direction } : { yPercent: 105 };
    const covered = horizontal ? { xPercent: 0 } : { yPercent: 0 };
    const exit = horizontal ? { xPercent: -105 * direction } : { yPercent: -105 };
    const orbitStart = { en: -18, 'ms-MY': 16, 'zh-CN': -8, 'zh-TW': 8, ja: 0, ko: -28 }[language] ?? -18;

    timeline = gsap.timeline({ onComplete: clearTransition });
    timeline
      .fromTo(panel, entrance, { ...covered, duration: locale ? .18 : .28, ease: 'power3.inOut' })
      .fromTo(copy, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: .18, ease: 'power2.out' }, locale ? .08 : .15)
      .fromTo(orbit, { scale: .65, rotation: orbitStart, autoAlpha: 0 }, { scale: 1, rotation: 0, autoAlpha: .5, duration: .38, ease: 'power2.out' }, 0)
      .to(copy, { autoAlpha: 0, y: -14, duration: .16 }, locale ? .26 : .4)
      .to(panel, { ...exit, duration: locale ? .25 : .38, ease: 'power3.inOut' }, locale ? .3 : .43)
      .to(orbit, { autoAlpha: 0, duration: .18 }, '<');
    curtainFallback = window.setTimeout(clearTransition, locale ? 900 : 1200);
  }

  function screen(container) {
    if (screenTween) screenTween.kill();
    if (!canAnimate()) return;
    const targets = container.querySelectorAll('.hero-content, .hero-art-panel, .promo-card, .content-panel h2, .content-panel .panel-hint, .content-panel .product-card, .content-panel .list-card');
    if (!targets.length) return;
    screenTween = window.gsap.fromTo(targets, { opacity: 0, y: 12 }, {
      opacity: 1, y: 0, duration: .3, stagger: .025, ease: 'power2.out',
      clearProps: 'opacity,transform'
    });
  }

  const localeScenePresets = {
    en: {
      motion: 'float',
      desktopLimit: 5,
      mobileLimit: 3,
      markup: () => `
      <span class="lang-prop lang-ring lang-prop--1"></span>
      <span class="lang-prop lang-city-horizon lang-prop--2"></span>
      <span class="lang-prop lang-spark lang-prop--3">✦</span>
      <span class="lang-prop lang-cloud lang-prop--4"></span>
      <span class="lang-prop lang-signal lang-prop--5"><i></i><i></i><i></i></span>`,
    },
    'ms-MY': {
      motion: 'kopitiam-bob',
      desktopLimit: 5,
      mobileLimit: 3,
      markup: () => `
      <span class="lang-prop lang-kl-horizon lang-prop--1"></span>
      <span class="lang-prop lang-coffee lang-prop--2">☕</span>
      <span class="lang-prop lang-steam lang-prop--3"><i></i><i></i></span>
      <span class="lang-prop lang-tile lang-prop--4"></span>
      <span class="lang-prop lang-badge lang-prop--5">NGAM!</span>`,
    },
    'zh-CN': {
      motion: 'ink-drift',
      desktopLimit: 5,
      mobileLimit: 2,
      markup: () => `
      <span class="lang-prop lang-cloud lang-prop--1"></span>
      <span class="lang-prop lang-cloud lang-prop--2"></span>
      <span class="lang-prop lang-ink-horizon lang-prop--3"></span>
      <span class="lang-prop lang-lantern lang-prop--4"></span>
      <span class="lang-prop lang-seal lang-prop--5">福</span>`,
    },
    'zh-TW': {
      motion: 'bokeh-pulse',
      desktopLimit: 6,
      mobileLimit: 4,
      markup: () => `
      <span class="lang-prop lang-bokeh lang-prop--1"></span>
      <span class="lang-prop lang-bokeh lang-prop--2"></span>
      <span class="lang-prop lang-lantern lang-prop--3"></span>
      <span class="lang-prop lang-market-horizon lang-prop--4"></span>
      <span class="lang-prop lang-bokeh lang-prop--5"></span>
      <span class="lang-prop lang-market-wire lang-prop--6"></span>`,
    },
    ja: {
      motion: 'fall-sway',
      desktopLimit: 10,
      mobileLimit: 6,
      markup: (compact) => `${Array.from({ length: compact ? 4 : 8 }, (_, index) =>
        `<span class="lang-prop lang-petal" data-petal="${index + 1}" style="--petal-x:${7 + ((index * 17) % 84)}%;--petal-delay:${index * .9}s;--petal-shift:${(index % 2 ? 1 : -1) * (22 + index * 5)}px;--petal-size:${.72 + (index % 4) * .12}"></span>`
      ).join('')}
      <span class="lang-prop lang-konbini-moon lang-prop--5"></span>
      <span class="lang-prop lang-konbini-horizon lang-prop--6"></span>`,
    },
    ko: {
      motion: 'cafe-twinkle',
      desktopLimit: 5,
      mobileLimit: 3,
      markup: () => `
      <span class="lang-prop lang-cafe-moon lang-prop--1"></span>
      <span class="lang-prop lang-cafe-horizon lang-prop--2"></span>
      <span class="lang-prop lang-k-spark lang-prop--3">✦</span>
      <span class="lang-prop lang-k-curve lang-prop--4"></span>
      <span class="lang-prop lang-k-spark lang-prop--5">✧</span>`,
    },
    'bn-BD': {
      motion: 'float', desktopLimit: 4, mobileLimit: 2,
      markup: () => `<span class="lang-prop lang-ring lang-prop--1"></span><span class="lang-prop lang-tile lang-prop--2"></span><span class="lang-prop lang-spark lang-prop--3">✦</span><span class="lang-prop lang-wave lang-prop--4"></span>`,
    },
    'id-ID': {
      motion: 'float', desktopLimit: 4, mobileLimit: 2,
      markup: () => `<span class="lang-prop lang-cloud lang-prop--1"></span><span class="lang-prop lang-wave lang-prop--2"></span><span class="lang-prop lang-tile lang-prop--3"></span><span class="lang-prop lang-spark lang-prop--4">✧</span>`,
    },
    'ne-NP': {
      motion: 'float', desktopLimit: 4, mobileLimit: 2,
      markup: () => `<span class="lang-prop lang-ring lang-prop--1"></span><span class="lang-prop lang-city-horizon lang-prop--2"></span><span class="lang-prop lang-cloud lang-prop--3"></span><span class="lang-prop lang-spark lang-prop--4">◇</span>`,
    },
    'my-MM': {
      motion: 'float', desktopLimit: 4, mobileLimit: 2,
      markup: () => `<span class="lang-prop lang-ring lang-prop--1"></span><span class="lang-prop lang-tile lang-prop--2"></span><span class="lang-prop lang-seal lang-prop--3">✦</span><span class="lang-prop lang-cloud lang-prop--4"></span>`,
    },
    'ta-IN': {
      motion: 'float', desktopLimit: 4, mobileLimit: 2,
      markup: () => `<span class="lang-prop lang-tile lang-prop--1"></span><span class="lang-prop lang-ring lang-prop--2"></span><span class="lang-prop lang-spark lang-prop--3">✧</span><span class="lang-prop lang-wave lang-prop--4"></span>`,
    },
    'hi-IN': {
      motion: 'float', desktopLimit: 4, mobileLimit: 2,
      markup: () => `<span class="lang-prop lang-city-horizon lang-prop--1"></span><span class="lang-prop lang-tile lang-prop--2"></span><span class="lang-prop lang-spark lang-prop--3">✦</span><span class="lang-prop lang-ring lang-prop--4"></span>`,
    },
    'ur-PK': {
      motion: 'float', desktopLimit: 4, mobileLimit: 2,
      markup: () => `<span class="lang-prop lang-cloud lang-prop--1"></span><span class="lang-prop lang-wave lang-prop--2"></span><span class="lang-prop lang-spark lang-prop--3">✧</span><span class="lang-prop lang-ring lang-prop--4"></span>`,
    },
    'fil-PH': {
      motion: 'float', desktopLimit: 4, mobileLimit: 2,
      markup: () => `<span class="lang-prop lang-city-horizon lang-prop--1"></span><span class="lang-prop lang-tile lang-prop--2"></span><span class="lang-prop lang-spark lang-prop--3">✦</span><span class="lang-prop lang-wave lang-prop--4"></span>`,
    },
    'th-TH': {
      motion: 'float', desktopLimit: 4, mobileLimit: 2,
      markup: () => `<span class="lang-prop lang-ring lang-prop--1"></span><span class="lang-prop lang-cloud lang-prop--2"></span><span class="lang-prop lang-tile lang-prop--3"></span><span class="lang-prop lang-spark lang-prop--4">✧</span>`,
    },
    'vi-VN': {
      motion: 'float', desktopLimit: 4, mobileLimit: 2,
      markup: () => `<span class="lang-prop lang-wave lang-prop--1"></span><span class="lang-prop lang-city-horizon lang-prop--2"></span><span class="lang-prop lang-cloud lang-prop--3"></span><span class="lang-prop lang-spark lang-prop--4">✦</span>`,
    },
    'si-LK': {
      motion: 'float', desktopLimit: 4, mobileLimit: 2,
      markup: () => `<span class="lang-prop lang-ring lang-prop--1"></span><span class="lang-prop lang-wave lang-prop--2"></span><span class="lang-prop lang-tile lang-prop--3"></span><span class="lang-prop lang-spark lang-prop--4">✧</span>`,
    },
    'km-KH': {
      motion: 'float', desktopLimit: 4, mobileLimit: 2,
      markup: () => `<span class="lang-prop lang-tile lang-prop--1"></span><span class="lang-prop lang-ring lang-prop--2"></span><span class="lang-prop lang-city-horizon lang-prop--3"></span><span class="lang-prop lang-spark lang-prop--4">✦</span>`,
    },
  };

  function clearLocaleTheme() {
    if (!localeStage) return;
    if (window.gsap) {
      window.gsap.killTweensOf(localeStage.querySelectorAll('*'));
      window.gsap.killTweensOf(localeStage);
    }
    if (localeTimeline) localeTimeline.kill();
    localeTimeline = null;
    localeStage.dataset.motionState = 'stopped';
  }

  function animateLocaleTheme(language) {
    clearLocaleTheme();
    if (!localeScenesEnabled || !canAnimate() || !localeStage) return;
    const gsap = window.gsap;
    const preset = localeScenePresets[language] || localeScenePresets.en;
    const props = [...localeStage.querySelectorAll('.lang-prop')];
    if (!props.length) return;
    const sceneStrength = document.body.classList.contains('cashier-mode') ? .5
      : document.body.classList.contains('has-builder') ? .72
        : 1;
    localeTimeline = gsap.timeline();
    localeStage.dataset.motionState = 'running';
    localeStage.dataset.sceneStrength = String(sceneStrength);
    localeTimeline.fromTo(localeStage, { autoAlpha: 0 }, { autoAlpha: sceneStrength, duration: .35, ease: 'power2.out' });
    localeTimeline.fromTo(props,
      { autoAlpha: 0, scale: .94 },
      { autoAlpha: .14, scale: 1, duration: .34, stagger: .045, ease: 'power2.out' },
      .04);

    if (preset.motion === 'fall-sway') {
      localeStage.querySelectorAll('.lang-petal').forEach((petal, index) => {
        gsap.set(petal, { x: 0, y: -60, rotation: index * 19 });
        localeTimeline.to(petal, {
          y: window.innerHeight + 140,
          x: `+=${(index % 2 ? 1 : -1) * (24 + index * 3)}`,
          rotation: `+=${110 + index * 17}`,
          duration: 12 + index * .55,
          delay: index * .45,
          repeat: -1,
          ease: 'none',
        }, 0);
        localeTimeline.to(petal, {
          x: `+=${index % 2 ? 12 : -12}`,
          duration: 2.1 + index * .12,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }, 0);
      });
      localeTimeline.to(localeStage.querySelector('.lang-konbini-moon'), {
        y: -7,
        autoAlpha: .12,
        duration: 22,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      }, .2);
      localeTimeline.to(localeStage.querySelector('.lang-konbini-horizon'), {
        x: 8,
        autoAlpha: .1,
        duration: 27,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      }, .25);
      return;
    }

    if (preset.motion === 'bokeh-pulse') {
      const lights = props.filter((prop) => prop.classList.contains('lang-bokeh') || prop.classList.contains('lang-lantern'));
      localeTimeline.to(lights, {
        scale: (index) => .78 + (index % 3) * .08,
        autoAlpha: (index) => .12 + (index % 2) * .08,
        duration: 2.8,
        stagger: { each: .22, from: 'random' },
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      }, .05);
      const marketDepth = [...localeStage.querySelectorAll('.lang-market-horizon, .lang-market-wire')];
      if (marketDepth.length) {
        localeTimeline.to(marketDepth, {
          x: 7,
          autoAlpha: .1,
          duration: 18,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }, .25);
      }
      return;
    }

    if (preset.motion === 'ink-drift') {
      const clouds = [...localeStage.querySelectorAll('.lang-cloud')];
      localeTimeline.to(clouds, {
        x: (index) => (index % 2 ? 1 : -1) * (16 + index * 2),
        duration: (index) => 8 + index,
        stagger: .25,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      }, .05);
      const inkDepth = [...localeStage.querySelectorAll('.lang-ink-horizon, .lang-lantern, .lang-seal')];
      if (inkDepth.length) {
        localeTimeline.to(inkDepth, {
          x: (index) => index % 2 ? -5 : 5,
          y: (index) => index === 1 ? -4 : 2,
          autoAlpha: .11,
          duration: 24,
          stagger: .35,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }, .2);
      }
      return;
    }

    if (preset.motion === 'kopitiam-bob') {
      const steam = localeStage.querySelectorAll('.lang-steam');
      const bobbingProps = props.filter((prop) => !prop.classList.contains('lang-steam'));
      localeTimeline.to(props, {
        x: (index) => (index % 2 ? 4 : -4),
        y: (index) => (index % 2 ? -7 : 7),
        rotation: (index) => (index % 2 ? 2 : -2),
        duration: (index) => 4.4 + index * .35,
        stagger: .24,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      }, .25);
      localeTimeline.to(bobbingProps, { autoAlpha: .12, duration: 1.8, stagger: .2, repeat: -1, yoyo: true }, .25);
      localeTimeline.to(steam, {
        y: -24,
        autoAlpha: .03,
        duration: 3.6,
        stagger: .65,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      }, .15);
      return;
    }

    if (preset.motion === 'cafe-twinkle') {
      localeTimeline.to(localeStage.querySelectorAll('.lang-k-spark, .lang-k-curve'), {
        y: (index) => (index % 2 ? -9 : 6),
        scale: (index) => index % 2 ? .76 : 1.03,
        autoAlpha: (index) => .08 + (index % 3) * .055,
        duration: (index) => 2.8 + index * .4,
        stagger: .3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      }, .25);
      localeTimeline.to(localeStage.querySelectorAll('.lang-cafe-moon, .lang-cafe-horizon'), {
        x: (index) => index ? 6 : -5,
        y: (index) => index ? 1 : -4,
        autoAlpha: .1,
        duration: 26,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      }, .2);
      return;
    }

    localeTimeline.to(props, {
      y: (index) => (index % 2 ? -8 : 8),
      autoAlpha: .16,
      duration: (index) => 4.8 + index * .35,
      stagger: .2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    }, .05);
  }

  function syncLocaleTheme(language) {
    if (!localeScenesEnabled) {
      clearLocaleTheme();
      localeStage.dataset.disabled = 'true';
      localeStage.replaceChildren();
      return;
    }
    delete localeStage.dataset.disabled;
    const normalizedLanguage = localeScenePresets[language] ? language : 'en';
    const preset = localeScenePresets[normalizedLanguage];
    const density = compactScene.matches ? 'mobile' : 'desktop';
    const limit = compactScene.matches ? preset.mobileLimit : preset.desktopLimit;
    if (localeStage.dataset.locale === normalizedLanguage
      && localeStage.dataset.density === density
      && localeStage.querySelector('.lang-prop')) return;
    clearLocaleTheme();
    localeStage.dataset.locale = normalizedLanguage;
    localeStage.dataset.density = density;
    mountLocaleScene(preset.markup(compactScene.matches), limit);
    animateLocaleTheme(normalizedLanguage);
  }

  function mountLocaleScene(markup, limit) {
    const template = document.createElement('template');
    template.innerHTML = markup;
    const props = [...template.content.children].slice(0, limit);
    const layers = {
      sky: document.createElement('div'),
      horizon: document.createElement('div'),
      accent: document.createElement('div'),
    };
    Object.entries(layers).forEach(([name, layer]) => {
      layer.className = `locale-scene-layer locale-scene-layer--${name}`;
      layer.dataset.sceneLayer = name;
    });
    props.forEach((prop) => {
      const layerName = prop.matches('.lang-cloud, .lang-bokeh, .lang-ring, .lang-lantern, .lang-konbini-moon, .lang-cafe-moon')
        ? 'sky'
        : prop.matches('.lang-tile, .lang-line, .lang-wave, .lang-k-curve, .lang-city-horizon, .lang-kl-horizon, .lang-konbini-horizon, .lang-ink-horizon, .lang-market-horizon, .lang-market-wire, .lang-cafe-horizon')
          ? 'horizon'
          : 'accent';
      layers[layerName].appendChild(prop);
    });
    localeStage.replaceChildren(layers.sky, layers.horizon, layers.accent);
  }

  function handleMotionPreferenceChange() {
    if (!canAnimate()) {
      clearTransition();
      if (screenTween) screenTween.progress(1).kill();
      clearLocaleTheme();
    } else {
      animateLocaleTheme(localeStage.dataset.locale || document.documentElement.lang);
    }
  }

  function listenToMedia(query, handler) {
    if (query.addEventListener) query.addEventListener('change', handler);
    else query.addListener(handler);
  }

  listenToMedia(reduced, handleMotionPreferenceChange);
  listenToMedia(forcedColors, handleMotionPreferenceChange);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearTransition();
      if (screenTween) screenTween.progress(1).kill();
      clearLocaleTheme();
    } else {
      animateLocaleTheme(localeStage.dataset.locale || document.documentElement.lang);
    }
  });
  listenToMedia(compactScene, () => {
    syncLocaleTheme(localeStage.dataset.locale || document.documentElement.lang);
  });
  window.addEventListener('pagehide', () => {
    clearTransition();
    clearLocaleTheme();
    if (screenTween) screenTween.kill();
  }, { passive: true });
  window.addEventListener('companion:locale', (event) => syncLocaleTheme(event.detail));
  window.addEventListener('companion:accessibility', handleMotionPreferenceChange);
  window.addEventListener('companion:page', () => {
    if (localeScenesEnabled) animateLocaleTheme(localeStage.dataset.locale || document.documentElement.lang);
  });
  syncLocaleTheme(document.documentElement.lang || 'en');
  window.immersiveMotion = {
    transition,
    screen,
    clearTransition,
    syncLocaleTheme,
    setEnabled: (enabled) => {
      localeScenesEnabled = Boolean(enabled);
      syncLocaleTheme(localeStage.dataset.locale || document.documentElement.lang);
      return localeScenesEnabled;
    },
    diagnostics: () => {
      const props = localeStage ? [...localeStage.querySelectorAll('.lang-prop')] : [];
      return {
        locale: localeStage?.dataset.locale || null,
        density: localeStage?.dataset.density || null,
        motionState: localeStage?.dataset.motionState || 'unavailable',
        propCount: props.length,
        layerCounts: localeStage ? Object.fromEntries(
          [...localeStage.querySelectorAll('[data-scene-layer]')].map((layer) => [layer.dataset.sceneLayer, layer.childElementCount])
        ) : {},
        activeTweens: window.gsap ? window.gsap.getTweensOf(props).length : 0,
        reducedMotion: reduced.matches,
        forcedColors: forcedColors.matches,
        pageHidden: document.hidden,
        pointerEvents: localeStage ? getComputedStyle(localeStage).pointerEvents : null,
        hiddenFromAccessibility: localeStage?.getAttribute('aria-hidden') === 'true',
        enabled: localeScenesEnabled,
        sceneStrength: Number(localeStage?.dataset.sceneStrength || 0),
      };
    },
  };
})();
