// EnduNAD+ landing — progressive enhancement only. The page reads and converts without this file.
(() => {
  const d = document;
  const $$ = (sel, ctx = d) => Array.from(ctx.querySelectorAll(sel));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 1. Reveal on scroll. Opt-in happens here, not in the markup: if this file is delayed or blocked,
  //    nothing is ever hidden. The observer's first report tells us what is already on screen
  //    (shown as-is, no flash, no forced layout); only then does the hidden state switch on.
  const show = (el, animate) => {
    if (el.hasAttribute('data-draw')) el.setAttribute('data-drawn', '');
    if (!animate) return el.classList.remove('rv');
    el.classList.add('in');
    const i = parseInt(el.style.getPropertyValue('--i'), 10) || 0;
    // Drop the classes afterwards so component hover transitions take over.
    setTimeout(() => el.classList.remove('rv', 'in'), 1000 + i * 70);
  };
  let primed = false;
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting && !(!primed && e.boundingClientRect.top < 0)) continue;
        reveal.unobserve(e.target);
        show(e.target, primed);
      }
      if (!primed) {
        primed = true;
        d.documentElement.classList.add('js');
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.1 }
  );
  $$('.rv').forEach((el) => reveal.observe(el));

  // 2. Run decorative animation only while its block is on screen.
  const live = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.classList.toggle('is-live', e.isIntersecting)),
    { rootMargin: '12% 0px' }
  );
  $$('[data-live]').forEach((el) => live.observe(el));

  // 3. Nav background once the page has moved.
  const nav = d.querySelector('.nav');
  if (nav) {
    const top = d.createElement('i');
    top.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:24px;pointer-events:none';
    d.body.prepend(top);
    new IntersectionObserver(([e]) => nav.classList.toggle('is-stuck', !e.isIntersecting)).observe(top);
  }

  // 4. Mobile dock: shown whenever no primary CTA (or the footer) is on screen. A page can hold it
  //    back until the reader has passed a marker (<i data-dock-gate>), e.g. the middle of an article.
  const dock = d.querySelector('[data-dock]');
  if (dock) {
    const onScreen = new Set();
    const gate = d.querySelector('[data-dock-gate]');
    let open = !gate;
    const sync = () => dock.classList.toggle('is-on', open && onScreen.size === 0);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
      sync();
    });
    $$('[data-cta-primary], .foot').forEach((el) => io.observe(el));
    if (gate) {
      new IntersectionObserver(([e]) => {
        open = e.isIntersecting || e.boundingClientRect.top < 0;
        sync();
      }).observe(gate);
    }
  }

  const track = (event, data) => {
    (window.dataLayer = window.dataLayer || []).push(Object.assign({ event }, data));
    if (typeof window.gtag === 'function') window.gtag('event', event, data);
  };

  // 4b. Reading depth for long-form pages (<article data-read>): one event per quarter.
  const article = d.querySelector('[data-read]');
  if (article) {
    article.style.position = 'relative';
    const depth = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        depth.unobserve(e.target);
        track('read_depth', { percent: Number(e.target.dataset.p) });
      }
    });
    [25, 50, 75, 100].forEach((p) => {
      const mark = d.createElement('i');
      mark.dataset.p = p;
      mark.style.cssText = `position:absolute;left:0;top:calc(${p}% - 2px);width:1px;height:1px;pointer-events:none`;
      article.append(mark);
      depth.observe(mark);
    });
  }

  // 5. Pointer-driven 3D tilt with a light spring (decorative, so fine pointers only).
  if (fine && !reduce) {
    const spring = (apply) => {
      let x = 0, y = 0, tx = 0, ty = 0, vx = 0, vy = 0, raf = 0;
      const step = () => {
        vx = (vx + (tx - x) * 0.09) * 0.78;
        vy = (vy + (ty - y) * 0.09) * 0.78;
        x += vx;
        y += vy;
        const moving = Math.abs(vx) + Math.abs(vy) + Math.abs(tx - x) + Math.abs(ty - y) > 0.002;
        apply(x, y, !moving && !tx && !ty);
        raf = moving ? requestAnimationFrame(step) : 0;
      };
      return (nx, ny) => {
        tx = nx;
        ty = ny;
        if (!raf) raf = requestAnimationFrame(step);
      };
    };
    const track = (area, set) => {
      area.addEventListener('pointermove', (e) => {
        const r = area.getBoundingClientRect();
        set(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
      });
      area.addEventListener('pointerleave', () => set(0, 0));
    };

    const scene = d.querySelector('[data-scene]');
    const hero = d.querySelector('.hero');
    if (scene && hero) {
      track(
        hero,
        spring((x, y, rest) => {
          if (rest) {
            // Hand back to the CSS idle sway, which starts from this same neutral pose.
            scene.style.transform = '';
            scene.style.animation = '';
          } else {
            scene.style.animation = 'none';
            scene.style.transform = `rotateX(${(2 - y * 8).toFixed(2)}deg) rotateY(${(x * 16).toFixed(2)}deg)`;
          }
        })
      );
    }
    $$('[data-tilt]').forEach((el) => {
      const inner = el.querySelector('.tilt__in');
      if (!inner) return;
      track(
        el,
        spring((x, y) => {
          inner.style.transform = `rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 11).toFixed(2)}deg)`;
        })
      );
    });
  }

  // 6. Clicks: open the source list for footnote links; report CTA clicks to whatever analytics is present.
  d.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a');
    if (!a) return;
    if (a.classList.contains('ref')) {
      const list = d.querySelector('.sources__list');
      if (list) list.open = true;
    }
    const pos = a.dataset.cta;
    if (!pos) return;
    track('cta_click', { cta_position: pos, cta_url: a.href });
    if (typeof window.fbq === 'function') window.fbq('trackCustom', 'CTAClick', { position: pos });
  });
})();
