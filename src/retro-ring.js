/* retro-ring.js — spring 3D ring carousel + scroll reveal + ring cursor
   Plain JS, no libraries. Maths follows motion-skill slice 8 (ring) and 11 (drag/cursor).

   HTML:
   <div class="retro-ring" data-retro-ring data-autoplay="true" data-speed="5000">
     <img src="a.jpg" alt="Look 1"> <img src="b.jpg" alt="Look 2"> ...
   </div>
   <div class="retro-ring-nav">
     <button class="retro-button" data-ring-prev aria-label="Previous">‹</button>
     <div class="retro-ring-dots" data-ring-dots></div>
     <button class="retro-button" data-ring-next aria-label="Next">›</button>
   </div>
   Optional: <html data-retro-cursor>  ·  .reveal on anything you want faded in
*/
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------------- scroll reveal ---------------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-revealed'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-revealed'));
  }

  /* ---------------- ring carousel ---------------- */
  class RetroRing {
    constructor(el) {
      this.el = el;
      this.items = [...el.children];
      this.n = this.items.length;
      if (this.n < 2) return;

      this.step = (2 * Math.PI) / this.n;
      this.cur = 0; this.target = 0; this.vel = 0;
      this.K = 95; this.C = 2 * Math.sqrt(this.K);      // spring (balanced feel)
      this.raf = 0; this.last = 0;
      this.dragging = false; this.engaged = false; this.hover = false; this.visible = false;
      this.speed = +el.dataset.speed || 5000;
      this.auto = el.dataset.autoplay === 'true' && !reduce;

      el.tabIndex = 0;
      el.setAttribute('role', 'group');
      el.setAttribute('aria-roledescription', 'carousel');

      this.nav = el.parentElement;
      this.prev = this.nav.querySelector('[data-ring-prev]');
      this.next = this.nav.querySelector('[data-ring-next]');
      this.dotsBox = this.nav.querySelector('[data-ring-dots]');
      this.buildDots();
      this.bind();
      this.measure();
      this.render();
    }

    measure() {
      this.W = this.el.clientWidth;
      this.H = this.el.clientHeight;
      const phone = this.W < 560;
      this.R = this.W * (phone ? 0.5 : 0.62);
      this.P = this.W * 1.65;
    }

    wrap(d) { d = ((d % this.n) + this.n) % this.n; return d > this.n / 2 ? d - this.n : d; }
    front() { return ((Math.round(this.target) % this.n) + this.n) % this.n; }

    render() {
      for (let a = 0; a < this.n; a++) {
        const phi = this.wrap(a - this.cur) * this.step;
        const cos = Math.cos(phi);
        const z = this.R * (1 - cos);
        const persp = this.P / (this.P + z);
        const scale = persp * 1.08;
        const x = this.R * Math.sin(phi) * persp;
        const y = -(1 - persp) * this.H * 0.28;               // far ones sit higher
        const op = clamp((cos + 0.55) / 0.3, 0, 1);
        const blur = ((1 - cos) / 2) * 6.5;                   // far ones are blurrier
        const s = this.items[a].style;
        s.transform = `translate(-50%,0) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${scale.toFixed(3)})`;
        s.opacity = op.toFixed(3);
        s.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : 'none';
        s.zIndex = Math.round(persp * 100);
        const isFront = a === this.front();
        this.items[a].setAttribute('aria-hidden', isFront ? 'false' : 'true');
      }
    }

    tick = (t) => {
      const dt = Math.min((t - this.last) / 1000 || 0.016, 0.034);
      this.last = t;
      if (reduce) {
        this.cur = this.target; this.vel = 0;
      } else {
        const h = dt / 3;                                      // 3 sub-steps per frame
        for (let i = 0; i < 3; i++) {
          const acc = -this.K * (this.cur - this.target) - this.C * this.vel;
          this.vel += acc * h;
          this.cur += this.vel * h;
        }
      }
      this.render();
      const settled = Math.abs(this.cur - this.target) < 0.0005 && Math.abs(this.vel) < 0.0005;
      if (settled && !this.dragging) {
        this.cur = this.target; this.vel = 0; this.render();
        this.raf = 0;
      } else {
        this.raf = requestAnimationFrame(this.tick);
      }
    };

    kick() {
      if (!this.raf) { this.last = performance.now(); this.raf = requestAnimationFrame(this.tick); }
      this.updateDots();
    }

    go(dir) { this.target = Math.round(this.target) + dir; this.kick(); }
    goTo(i) { // shortest path to item i
      const d = this.wrap(i - Math.round(this.target));
      this.target = Math.round(this.target) + d; this.kick();
    }
    engage() { this.engaged = true; }                          // any user action stops autoplay for good

    buildDots() {
      if (!this.dotsBox) return;
      this.dotsBox.innerHTML = '';
      this.dots = this.items.map((_, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', `Show item ${i + 1}`);
        b.addEventListener('click', () => { this.engage(); this.goTo(i); });
        this.dotsBox.appendChild(b);
        return b;
      });
      this.updateDots();
    }
    updateDots() {
      if (!this.dots) return;
      const f = this.front();
      this.dots.forEach((b, i) => b.setAttribute('aria-current', i === f ? 'true' : 'false'));
    }

    bind() {
      const el = this.el;
      let sx = 0, sy = 0, sc = 0, started = false, down = false, lx = 0, lt = 0, v = 0, suppress = false;
      const pxPerItem = () => this.W * 0.28;

      el.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        down = true; started = false; sx = lx = e.clientX; sy = e.clientY; sc = this.target; lt = performance.now(); v = 0;
      });
      el.addEventListener('pointermove', (e) => {
        if (!down) return;
        const dx = e.clientX - sx, dy = e.clientY - sy;
        if (!started) {
          // starts after 8px, and only if clearly horizontal (1.2x rule)
          if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            started = true; this.dragging = true; this.engage();
            el.classList.add('is-dragging'); el.setPointerCapture(e.pointerId);
          } else if (Math.abs(dy) > 8) { down = false; return; }
        }
        if (started) {
          const now = performance.now();
          v = (e.clientX - lx) / Math.max(1, now - lt);       // px per ms
          lx = e.clientX; lt = now;
          this.target = sc - dx / pxPerItem();
          this.kick();
        }
      });
      const end = () => {
        if (!down) return;
        down = false;
        if (started) {
          suppress = true; setTimeout(() => (suppress = false), 0);
          this.dragging = false; el.classList.remove('is-dragging');
          this.target = Math.round(this.target - (v * 1000) / pxPerItem() * 0.12);   // momentum, then snap
          this.kick();
        }
      };
      el.addEventListener('pointerup', end);
      el.addEventListener('pointercancel', end);
      el.addEventListener('click', (e) => { if (suppress) { e.preventDefault(); e.stopPropagation(); } }, true);

      // trackpad: 45px threshold, 520ms lock
      let lock = false;
      el.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaX) > 45 && Math.abs(e.deltaX) > Math.abs(e.deltaY) && !lock) {
          e.preventDefault(); lock = true; setTimeout(() => (lock = false), 520);
          this.engage(); this.go(Math.sign(e.deltaX));
        }
      }, { passive: false });

      el.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); this.engage(); this.go(1); }
        if (e.key === 'ArrowLeft')  { e.preventDefault(); this.engage(); this.go(-1); }
      });
      this.prev && this.prev.addEventListener('click', () => { this.engage(); this.go(-1); });
      this.next && this.next.addEventListener('click', () => { this.engage(); this.go(1); });

      el.addEventListener('mouseenter', () => (this.hover = true));
      el.addEventListener('mouseleave', () => (this.hover = false));

      let rt;
      addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { this.measure(); this.render(); }, 100); });

      // autoplay only while visible, tab visible, not dragging, not hovered, not engaged
      if ('IntersectionObserver' in window) {
        new IntersectionObserver((es) => (this.visible = es[0].isIntersecting)).observe(el);
      } else this.visible = true;
      if (this.auto) {
        setInterval(() => {
          if (this.visible && !document.hidden && !this.dragging && !this.hover && !this.engaged) this.go(1);
        }, this.speed);
      }
    }
  }
  document.querySelectorAll('[data-retro-ring]').forEach((el) => new RetroRing(el));

  /* ---------------- ring cursor (opt-in, mouse only) ---------------- */
  if (document.documentElement.hasAttribute('data-retro-cursor') && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const wrap = document.createElement('div');
    wrap.className = 'retro-cursor';
    wrap.innerHTML = '<div class="retro-cursor-dot"></div>';
    const ringWrap = document.createElement('div');
    ringWrap.className = 'retro-cursor';
    ringWrap.innerHTML = '<div class="retro-cursor-ring"></div>';
    document.body.append(ringWrap, wrap);
    const dot = wrap, ring = ringWrap, ringEl = ring.firstChild;
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;

    addEventListener('pointermove', (e) => {
      x = e.clientX; y = e.clientY;
      dot.classList.add('is-on'); ring.classList.add('is-on');
      const t = e.target.closest ? e.target.closest('[data-cursor], [data-retro-ring], a, button, input, textarea, select') : null;
      ringEl.classList.remove('is-drag', 'is-view', 'is-link');
      if (t) {
        const kind = t.dataset && t.dataset.cursor ? t.dataset.cursor : t.hasAttribute('data-retro-ring') ? 'drag' : 'link';
        ringEl.classList.add('is-' + kind);
      }
    }, { passive: true });
    addEventListener('pointerdown', () => ringEl.classList.add('is-down'));
    addEventListener('pointerup', () => ringEl.classList.remove('is-down'));
    document.addEventListener('pointerleave', () => { dot.classList.remove('is-on'); ring.classList.remove('is-on'); });

    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;           // lerp 0.18
      dot.style.transform = `translate(${x}px,${y}px)`;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
})();