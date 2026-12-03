/**
 * Webron Motion – winziges Animations-Runtime (ca. 2 KB minifiziert, 1 KB komprimiert).
 *
 * Steuert alles über data-Attribute, damit die Komponenten in jedem Projekt
 * ohne Framework funktionieren:
 *   data-reveal="up|down|left|right|scale|blur|fade|clip"  → Scroll-Reveal
 *   data-countup data-to="98" data-decimals="0"            → Zahl hochzählen
 *   class="spotlight"                                       → Lichtkegel folgt der Maus
 *   data-magnetic="0.3"                                     → Element zieht leicht zur Maus
 *
 * Respektiert prefers-reduced-motion: Inhalte erscheinen dann sofort im Endzustand.
 */

declare global {
  interface Window {
    __webronMotion?: boolean;
  }
}

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

let revealObserver: IntersectionObserver | undefined;
let countObserver: IntersectionObserver | undefined;

function setupReveal(root: ParentNode) {
  const els = root.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  revealObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        revealObserver!.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  els.forEach((el) => revealObserver!.observe(el));
}

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

export function countUp(el: HTMLElement, to: number, opts: { from?: number; duration?: number; decimals?: number } = {}) {
  const from = opts.from ?? 0;
  const decimals = opts.decimals ?? 0;
  const duration = opts.duration ?? 1600;
  const fmt = new Intl.NumberFormat('de-CH', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  if (reduceMotion()) {
    el.textContent = fmt.format(to);
    return;
  }
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    el.textContent = fmt.format(from + (to - from) * easeOutExpo(t));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function setupCountUp(root: ParentNode) {
  const els = root.querySelectorAll<HTMLElement>('[data-countup]:not([data-counted])');
  if (!els.length) return;
  countObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.dataset.counted = '';
        countUp(el, Number(el.dataset.to ?? 0), {
          decimals: Number(el.dataset.decimals ?? 0),
          duration: Number(el.dataset.duration ?? 1600),
        });
        countObserver!.unobserve(el);
      }
    },
    { threshold: 0.4 },
  );
  els.forEach((el) => countObserver!.observe(el));
}

function setupSpotlight(root: ParentNode) {
  if (!finePointer()) return;
  root.querySelectorAll<HTMLElement>('.spotlight:not([data-spot-ready])').forEach((el) => {
    el.dataset.spotReady = '';
    el.addEventListener(
      'pointermove',
      (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--spot-x', `${e.clientX - r.left}px`);
        el.style.setProperty('--spot-y', `${e.clientY - r.top}px`);
      },
      { passive: true },
    );
  });
}

function setupMagnetic(root: ParentNode) {
  if (!finePointer() || reduceMotion()) return;
  root.querySelectorAll<HTMLElement>('[data-magnetic]:not([data-mag-ready])').forEach((el) => {
    el.dataset.magReady = '';
    const strength = Number(el.dataset.magnetic || 0.3);
    el.addEventListener(
      'pointermove',
      (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * strength;
        const y = (e.clientY - (r.top + r.height / 2)) * strength;
        el.classList.add('is-magnetic');
        el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      },
      { passive: true },
    );
    el.addEventListener('pointerleave', () => {
      el.classList.remove('is-magnetic');
      el.style.translate = '';
    });
  });
}

/** Initialisiert alle Effekte innerhalb von `root`. Kann nach dem Einfügen von neuem HTML erneut aufgerufen werden. */
export function initMotion(root: ParentNode = document) {
  setupReveal(root);
  setupCountUp(root);
  setupSpotlight(root);
  setupMagnetic(root);
  window.__webronMotion = true;
}
