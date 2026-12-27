/* ============================================================
   作业四 · 演示引擎
   - 17 slides, 1920x1080 stage, auto-fit viewport
   - Keyboard: -> / Space / PageDown = next (or next step)
              <- / PageUp = previous (or previous step)
              Home / End, F = fullscreen
   - Shared elements: [data-shared-id] present on two slides
   - Steps: slide.steps + [data-step] elements + .is-shown
   - URL: index.html?slide=4&step=2  |  index.html?print=1
   - Debug: window.__deck.goTo(n, step) / next() / prev() / state
   ============================================================ */

const DECK = {
  _slides: [],
  define(def) {
    if (!def || typeof def.id !== 'number') {
      console.error('[DECK] invalid slide definition', def);
      return;
    }
    this._slides = this._slides.filter(s => s.id !== def.id);
    this._slides.push(def);
  }
};

(function () {
  const TOTAL = 18;
  const state = {
    current: 1,
    step: 0,
    scale: 1,
    busy: false,
    printMode: false,
    initialized: false,
  };

  let stage, fxLayer, chrome, progressFill, footPage, hint;
  const slideEls = {};       // id -> section element
  const slideDefs = {};      // id -> definition
  const historySteps = {};   // id -> last step reached
  const sharedLastSeen = {}; // shared id -> most recently shown slide id

  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const fmt2 = n => String(n).padStart(2, '0');

  function injectStyle(css, id) {
    if (!css) return;
    const el = document.createElement('style');
    el.setAttribute('data-slide-style', String(id));
    el.textContent = css;
    document.head.appendChild(el);
  }

  function buildSlides() {
    const defs = DECK._slides.slice().sort((a, b) => a.id - b.id);
    const byId = {};
    defs.forEach(d => { byId[d.id] = d; });

    for (let i = 1; i <= TOTAL; i++) {
      const def = byId[i] || {
        id: i,
        title: `Slide ${i}`,
        steps: 0,
        css: '',
        html: `<div class="slide-inner"><div class="slide-head"><div class="eyebrow">SLIDE ${fmt2(i)}</div><h1 class="slide-title">第 ${i} 页</h1></div><div class="content"></div></div>`,
      };
      def.steps = Math.max(0, parseInt(def.steps || 0, 10) || 0);
      slideDefs[i] = def;
      injectStyle(def.css, i);

      const sec = document.createElement('section');
      sec.className = 'slide';
      sec.id = 's' + fmt2(i);
      sec.dataset.slide = String(i);
      sec.innerHTML = def.html || '';
      stage.appendChild(sec);
      slideEls[i] = sec;
    }

    // fx-layer after slides, before chrome
    fxLayer = document.createElement('div');
    fxLayer.id = 'fx-layer';
    stage.appendChild(fxLayer);

    // global chrome
    chrome = document.createElement('div');
    chrome.id = 'chrome';
    chrome.innerHTML = `
      <div class="chrome-rule"></div>
      <div class="chrome-foot">
        <span class="foot-cite">Merchant, King, Nguyen &amp; Hie · Semantic design of functional de novo genes from a genomic language model · Nature 649, 749–758 (2026) · 2025-11-19 在线 · 斯坦福大学 &amp; Arc Institute</span>
        <span class="foot-page"><span id="foot-page">01</span> / ${TOTAL}</span>
      </div>
      <div class="progress"><div id="progress-fill"></div></div>
    `;
    stage.appendChild(chrome);
    progressFill = chrome.querySelector('#progress-fill');
    footPage = chrome.querySelector('#foot-page');

    hint = document.createElement('div');
    hint.id = 'hint';
    hint.textContent = '按 → 或空格开始 · ← 回看';
    stage.appendChild(hint);
  }

  function resize() {
    if (state.printMode) return;
    const s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    state.scale = s || 1;
    stage.style.transform = `translate(-50%, -50%) scale(${state.scale})`;
  }

  function applyStep(id, step) {
    const el = slideEls[id];
    const def = slideDefs[id];
    if (!el || !def) return;
    const max = def.steps || 0;
    const s = clamp(step, 0, max);
    state.step = s;
    historySteps[id] = s;
    el.dataset.step = String(s);
    el.querySelectorAll('[data-step]').forEach(node => {
      const raw = node.getAttribute('data-step');
      const n = raw === '' || raw === 'true' ? 0 : parseFloat(raw);
      if (isNaN(n)) return;
      node.classList.toggle('is-shown', n <= s);
    });
    if (typeof def.onStep === 'function') {
      try { def.onStep(el, s, max); } catch (err) { console.warn('[DECK] onStep error', err); }
    }
  }

  function updateChrome() {
    const def = slideDefs[state.current] || {};
    footPage.textContent = fmt2(state.current);
    progressFill.style.width = ((state.current - 1) / (TOTAL - 1) * 100).toFixed(2) + '%';
    chrome.classList.toggle('chrome-dark', !!def.dark);
    if (hint) hint.classList.toggle('is-hidden', state.current !== 1);
  }

  function activateSlideImmediate(id) {
    Object.keys(slideEls).forEach(k => {
      const el = slideEls[k];
      el.classList.remove('is-active', 'enter-f', 'enter-b');
    });
    const el = slideEls[id];
    el.classList.add('is-active');
    state.current = id;
    applyStep(id, state.step);
    rememberShared(id);
    updateChrome();
    try { history.replaceState(null, '', `#${id}`); } catch (e) {}
  }

  /* -------- shared element animation -------- */
  function rectInStage(el) {
    const r = el.getBoundingClientRect();
    const s = stage.getBoundingClientRect();
    const sc = state.scale || 1;
    return {
      x: (r.left - s.left) / sc,
      y: (r.top - s.top) / sc,
      w: r.width / sc,
      h: r.height / sc,
    };
  }

  function slideHasShared(slideId, sharedId) {
    const el = slideEls[slideId];
    return !!(el && el.querySelector(`[data-shared-id="${sharedId}"]`));
  }

  function rememberShared(slideId) {
    const el = slideEls[slideId];
    if (!el) return;
    el.querySelectorAll('[data-shared-id]').forEach(node => {
      const id = node.getAttribute('data-shared-id');
      if (id) sharedLastSeen[id] = slideId;
    });
  }

  function pickSharedSource(sharedId, targetId, fromId) {
    // 1) the slide we are leaving, if it carries the same element
    if (slideHasShared(fromId, sharedId)) return fromId;
    // 2) the most recent earlier slide on which the viewer saw it
    const seen = sharedLastSeen[sharedId];
    if (seen && seen !== targetId && slideHasShared(seen, sharedId)) return seen;
    // 3) fallback for direct jumps: an origin preceding the target on forward
    // navigation, or a follow-up origin when moving backward
    const forward = targetId >= fromId;
    const cands = Object.keys(slideEls).map(Number)
      .filter(n => n !== targetId && slideHasShared(n, sharedId));
    if (!cands.length) return null;
    if (forward) {
      const before = cands.filter(n => n < targetId);
      return before.length ? Math.max(...before) : null;
    }
    const after = cands.filter(n => n > targetId);
    return after.length ? Math.min(...after) : null;
  }

  function buildSharedCroppers(fromId, targetId) {
    const fromEl = slideEls[fromId];
    const toEl = slideEls[targetId];
    const pairs = [];
    const seen = new Set();
    toEl.querySelectorAll('[data-shared-id]').forEach(dst => {
      const id = dst.getAttribute('data-shared-id');
      if (!id || seen.has(id)) return;
      seen.add(id);
      const srcSlideId = pickSharedSource(id, targetId, fromId);
      if (!srcSlideId) return;
      const srcSlide = slideEls[srcSlideId];
      const src = srcSlide && srcSlide.querySelector(`[data-shared-id="${id}"]`);
      if (!src) return;
      // skip elements that are hidden by an unplayed step
      // (note: the slide root itself carries data-step as a progress marker)
      let srcStep = src.closest('[data-step]');
      if (srcStep === srcSlide) srcStep = null;
      if (srcStep && !srcStep.classList.contains('is-shown')) return;
      let dstStep = dst.closest('[data-step]');
      if (dstStep === toEl) dstStep = null;
      if (dstStep && !dstStep.classList.contains('is-shown')) return;
      if (!src.getClientRects().length || !dst.getClientRects().length) return;
      const ar = rectInStage(src);
      const br = rectInStage(dst);
      if (ar.w < 2 || ar.h < 2 || br.w < 2 || br.h < 2) return;
      pairs.push({ id, srcSlideId, srcSlide, src, dst, ar, br });
    });
    if (!pairs.length) return [];

    const croppers = [];
    pairs.forEach(({ id, srcSlide, dst, ar, br }) => {
      // clone the source slide as a style-preserving context
      const clone = srcSlide.cloneNode(true);
      clone.classList.remove('slide', 'is-active', 'enter-f', 'enter-b', 'leaving');
      clone.removeAttribute('id');
      // keep data-slide for scoping: [data-slide="N"] .foo
      clone.style.cssText = [
        'position:absolute',
        `left:${-ar.x}px`,
        `top:${-ar.y}px`,
        'width:1920px',
        'height:1080px',
        'margin:0',
        'transform:none',
        'opacity:1',
        'visibility:visible',
        'pointer-events:none',
        'background:transparent',
        'z-index:auto',
        'animation:none',
      ].join(';');

      // hide every sibling along the path from slide root to the shared element
      const targetInClone = clone.querySelector(`[data-shared-id="${id}"]`);
      if (targetInClone) {
        let node = targetInClone;
        while (node && node !== clone) {
          const parent = node.parentElement;
          if (!parent) break;
          Array.from(parent.children).forEach(sib => {
            if (sib !== node) sib.style.visibility = 'hidden';
          });
          node = parent;
        }
      }
      // also hide standalone decorative layers that are not ancestors
      clone.querySelectorAll('[data-decor]').forEach(d => { d.style.visibility = 'hidden'; });

      const cropper = document.createElement('div');
      cropper.className = 'shared-cropper';
      cropper.dataset.sharedId = id;
      cropper.style.left = ar.x + 'px';
      cropper.style.top = ar.y + 'px';
      cropper.style.width = ar.w + 'px';
      cropper.style.height = ar.h + 'px';
      cropper.appendChild(clone);
      fxLayer.appendChild(cropper);

      // temporarily hide destination element while clone travels
      const prevOpacity = dst.style.opacity;
      dst.style.opacity = '0';
      croppers.push({ cropper, dst, prevOpacity, ar, br });
    });
    return croppers;
  }

  function animateShared(croppers, direction) {
    if (!croppers || !croppers.length) return Promise.resolve();
    const DURATION = 560;
    const EASE = 'cubic-bezier(.22,.8,.24,1)';
    return new Promise(resolve => {
      let left = croppers.length;
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        resolve();
      };
      croppers.forEach(({ cropper, dst, prevOpacity, ar, br }) => {
        const dx = br.x - ar.x;
        const dy = br.y - ar.y;
        const sx = br.w / ar.w;
        const sy = br.h / ar.h;
        // 源与目标宽高比接近时，整块缩放不会压扁文字；
        // 差别大（如 475×83 卡片 → 104×64 徽章）时改为等比缩放 + 交叉淡化：
        // 克隆体只做等比缩放，到达终点前淡出，目标元素同时淡入。
        const ratioA = ar.w / ar.h;
        const ratioB = br.w / br.h;
        const distortion = Math.max(ratioA / ratioB, ratioB / ratioA);
        const keepAspect = distortion > 1.35;
        let keyframes;
        if (keepAspect) {
          // 文字不能缩太小：等比缩放因子限制在 [0.6, 1]，到位前就淡出
          const s = clamp(Math.min(sx, sy), 0.6, 1);
          // 等比缩放时克隆体中心对齐到目标中心（而非左上角对齐）
          const cx = (br.x + br.w / 2) - (ar.x + ar.w / 2);
          const cy = (br.y + br.h / 2) - (ar.y + ar.h / 2);
          keyframes = [
            { transform: 'translate(0px, 0px) scale(1, 1)', opacity: 1 },
            { transform: `translate(${cx * 0.85}px, ${cy * 0.85}px) scale(${s}, ${s})`, opacity: .6, offset: .5 },
            { transform: `translate(${cx}px, ${cy}px) scale(${s}, ${s})`, opacity: 0 },
          ];
        } else {
          keyframes = [
            { transform: 'translate(0px, 0px) scale(1, 1)' },
            { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
          ];
        }
        let anim;
        try {
          anim = cropper.animate(
            keyframes,
            { duration: DURATION, easing: EASE, fill: 'forwards' }
          );
        } catch (e) { anim = null; }
        const cleanup = () => {
          if (cropper.parentNode) cropper.parentNode.removeChild(cropper);
          dst.style.opacity = prevOpacity || '';
          left--;
          if (left <= 0) finish();
        };
        if (anim) {
          anim.onfinish = cleanup;
          anim.oncancel = cleanup;
        } else {
          setTimeout(cleanup, DURATION);
        }
        if (keepAspect) {
          // 目标元素随克隆体淡入，避免终点突变
          dst.classList.add('shared-fade-in');
          try {
            const fa = dst.animate(
              [
                { opacity: 0 },
                { opacity: 0, offset: 0.3 },
                { opacity: 1 },
              ],
              { duration: DURATION, easing: 'ease-out', fill: 'forwards' }
            );
            fa.onfinish = () => dst.classList.remove('shared-fade-in');
          } catch (e) {
            dst.classList.remove('shared-fade-in');
          }
        }
      });
      setTimeout(finish, DURATION + 80);
    });
  }

  /* -------- navigation -------- */
  function navigate(targetId, opts = {}) {
    targetId = clamp(targetId, 1, TOTAL);
    if (opts.instant) {
      state.busy = false;
      state.step = opts.step !== undefined ? opts.step : 0;
      activateSlideImmediate(targetId);
      return;
    }
    if (state.busy) return;
    if (targetId === state.current) return;

    const fromId = state.current;
    const fromEl = slideEls[fromId];
    const toEl = slideEls[targetId];
    const toDef = slideDefs[targetId];
    const direction = opts.direction !== undefined ? opts.direction : (targetId > fromId ? 1 : -1);

    let initStep;
    if (opts.step !== undefined) initStep = clamp(opts.step, 0, toDef.steps || 0);
    else initStep = direction > 0 ? 0 : (toDef.steps || 0);

    // apply target step before measuring destination rects
    applyStep(targetId, initStep);

    // build croppers while source slide is still active
    const croppers = buildSharedCroppers(fromId, targetId);

    state.busy = true;
    // switch slides
    fromEl.classList.remove('is-active', 'enter-f', 'enter-b');
    toEl.classList.remove('enter-f', 'enter-b');
    // reflow to restart slide entrance animation
    void toEl.offsetWidth;
    toEl.classList.add('is-active', direction >= 0 ? 'enter-f' : 'enter-b');
    state.current = targetId;
    state.step = initStep;
    historySteps[targetId] = initStep;
    rememberShared(targetId);
    updateChrome();
    try { history.replaceState(null, '', `#${targetId}`); } catch (e) {}
    if (hint) hint.classList.add('is-hidden');

    const settle = () => {
      state.busy = false;
    };
    if (croppers.length) {
      animateShared(croppers, direction).then(() => setTimeout(settle, 20));
      setTimeout(settle, 650);
    } else {
      setTimeout(settle, 470);
    }
  }

  function next() {
    if (state.busy) return;
    const def = slideDefs[state.current];
    if (state.step < (def.steps || 0)) {
      applyStep(state.current, state.step + 1);
      return;
    }
    if (state.current < TOTAL) navigate(state.current + 1, { direction: 1 });
  }

  function prev() {
    if (state.busy) return;
    if (state.step > 0) {
      applyStep(state.current, state.step - 1);
      return;
    }
    if (state.current > 1) navigate(state.current - 1, { direction: -1 });
  }

  /* -------- print mode -------- */
  function preparePrint() {
    state.printMode = true;
    document.body.classList.add('print-mode');
    Object.keys(slideEls).forEach(k => {
      const el = slideEls[k];
      el.classList.add('is-active');
      el.querySelectorAll('[data-step]').forEach(n => n.classList.add('is-shown'));
    });
    // close hint
    if (hint) hint.style.display = 'none';
  }

  /* -------- init -------- */
  function init() {
    if (state.initialized) return;
    state.initialized = true;
    stage = document.getElementById('stage');
    if (!stage) {
      console.error('[DECK] #stage not found');
      return;
    }
    buildSlides();
    resize();
    window.addEventListener('resize', resize);

    const params = new URLSearchParams(location.search);
    const isPrint = params.get('print') === '1' || params.get('print') === '';
    if (isPrint) {
      preparePrint();
      window.addEventListener('beforeprint', preparePrint);
      return;
    }

    // initial slide
    let start = 1;
    const qSlide = parseInt(params.get('slide') || '', 10);
    if (!isNaN(qSlide) && qSlide >= 1 && qSlide <= TOTAL) start = qSlide;
    else if (location.hash) {
      const h = parseInt(location.hash.replace('#', ''), 10);
      if (!isNaN(h) && h >= 1 && h <= TOTAL) start = h;
    }
    let startStep = 0;
    const qStep = parseInt(params.get('step') || '', 10);
    if (!isNaN(qStep) && qStep >= 0) startStep = qStep;

    state.current = start;
    state.step = startStep;
    activateSlideImmediate(start);

    // preload images (best effort)
    document.querySelectorAll('.slide img').forEach(img => {
      if (!img.getAttribute('loading')) img.loading = 'eager';
    });

    // keyboard
    window.addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const key = e.key;
      if (key === 'ArrowRight' || key === ' ' || key === 'Spacebar' || key === 'PageDown') {
        e.preventDefault();
        next();
      } else if (key === 'ArrowLeft' || key === 'PageUp') {
        e.preventDefault();
        prev();
      } else if (key === 'Home') {
        e.preventDefault();
        navigate(1, { direction: -1 });
      } else if (key === 'End') {
        e.preventDefault();
        navigate(TOTAL, { direction: 1 });
      } else if (key === 'f' || key === 'F') {
        e.preventDefault();
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen().catch(() => {});
      }
    });

    // clicks: page 17 jump nav + any [data-goto]
    stage.addEventListener('click', e => {
      const jump = e.target.closest('[data-goto]');
      if (jump) {
        const n = parseInt(jump.getAttribute('data-goto'), 10);
        if (n >= 1 && n <= TOTAL && n !== state.current) {
          navigate(n, { direction: n < state.current ? -1 : 1 });
        }
      }
    });

    window.addEventListener('beforeprint', preparePrint);
  }

  DECK.init = init;
  DECK.next = next;
  DECK.prev = prev;
  DECK.goTo = function (n, step, instant) {
    if (instant === undefined) instant = true;
    if (instant) {
      state.step = step !== undefined ? step : 0;
      activateSlideImmediate(n);
    } else {
      navigate(n, { direction: n >= state.current ? 1 : -1, step: step });
    }
  };
  DECK.state = state;
  DECK.slides = slideDefs;
  DECK.getSlides = () => Object.keys(slideEls).map(k => Number(k));
  window.__deck = DECK;
})();
