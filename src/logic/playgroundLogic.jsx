// Playground page: state and behaviour for the radio dial, shared by the desktop and mobile
// views. Ported from the Claude Design "Playground FM" prototype.
import React from 'react';
import { STATIONS } from './playgroundStations.js';
import { lockScroll, scrollToSection } from '../app/smoothScroll.js';

const F_MIN = 88;
const F_MAX = 108;
const WHEEL_STEP = 40; // px of wheel travel per 0.2 MHz nudge (trackpads send many small deltas)

const n2 = (i) => String(i + 1).padStart(2, '0');
const pct = (f) => ((f - F_MIN) / (F_MAX - F_MIN) * 100) + '%';
const clampF = (f) => Math.max(F_MIN, Math.min(F_MAX, f));

export default class PlaygroundLogic extends React.Component {
  // opens on the first station that has its visual ready (else mid-dial)
  state = { f: F_MIN, target: (STATIONS.find((d) => d.video || d.image) || { f: 96.8 }).f, band: 'All', scan: false, open: false, copied: false };
  data = STATIONS;

  componentDidMount() {
    // Glide the needle toward its target, then (while scanning) hold on each station a moment.
    this.tick = setInterval(() => {
      const s = this.state;
      if (this.drag || this.knob || s.target == null) return;
      const d = s.target - s.f;
      if (Math.abs(d) < 0.06) {
        if (s.f !== s.target) this.setState({ f: s.target });
        if (s.scan && !this.hold) this.hold = setTimeout(() => { this.hold = null; if (this.state.scan) this.seek(1); }, 2600);
        return;
      }
      this.setState({ f: +(s.f + Math.sign(d) * Math.min(Math.abs(d), Math.max(0.12, Math.abs(d) * 0.16))).toFixed(2) });
    }, 30);
    window.addEventListener('keydown', this.onKey);
    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointerup', this.onUp);
    window.addEventListener('pointercancel', this.onUp);
  }

  componentDidUpdate(_, prev) {
    if (prev.open !== this.state.open) {
      lockScroll(this.state.open);
      if (this.state.open) {
        this.returnFocus = document.activeElement;
        requestAnimationFrame(() => document.querySelector('[data-pg-close]')?.focus());
      } else this.returnFocus?.focus?.();
    }
  }

  componentWillUnmount() {
    clearInterval(this.tick); clearTimeout(this.hold); clearTimeout(this.ct); clearTimeout(this.nt);
    window.removeEventListener('keydown', this.onKey);
    window.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('pointerup', this.onUp);
    window.removeEventListener('pointercancel', this.onUp);
    this.wheelEls?.forEach((el) => el.removeEventListener('wheel', this.onWheel));
    if (this.state.open) lockScroll(false);
  }

  onKey = (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) return;
    if (e.key === 'Escape' && this.state.open) { this.setState({ open: false }); return; }
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      if (e.shiftKey || this.state.open) this.seek(dir); else this.nudge(dir * 0.2);
    }
  };

  onMove = (e) => {
    if (this.knob) {
      const df = ((e.clientX - this.knob.x) - (e.clientY - this.knob.y)) * 0.04;
      this.setState({ f: +clampF(this.knob.f + df).toFixed(2), target: null });
      return;
    }
    if (this.drag && this.bandEl) this.setFromX(e.clientX);
  };

  onUp = () => {
    if (this.knob) { this.knob = null; this.snap(); return; }
    if (!this.drag) return;
    this.drag = false;
    this.snap();
  };

  // Wheel over the dial or knob tunes instead of scrolling the page. Attached natively (not via
  // React) so it can cancel the scroll; the elements also carry data-lenis-prevent.
  onWheel = (e) => {
    e.preventDefault();
    this.wheelAcc = (this.wheelAcc || 0) + e.deltaY + e.deltaX;
    if (Math.abs(this.wheelAcc) < WHEEL_STEP) return;
    this.nudge(this.wheelAcc > 0 ? 0.2 : -0.2);
    this.wheelAcc = 0;
  };

  wheelRef = (el) => {
    this.wheelEls = this.wheelEls || new Set();
    if (!el) return;
    if (this.wheelEls.has(el)) return;
    this.wheelEls.add(el);
    el.addEventListener('wheel', this.onWheel, { passive: false });
  };

  // The band filter only narrows the line-up list; the dial always carries every station.
  inBand(d) { return this.state.band === 'All' || d.type === this.state.band; }
  live() { return this.data; }
  nearest(f) {
    let best = null, bd = 99;
    this.live().forEach((d) => { const x = Math.abs(d.f - f); if (x < bd) { bd = x; best = d; } });
    return { d: best, dist: bd };
  }
  setFromX(x) {
    const r = this.bandEl.getBoundingClientRect();
    const f = clampF(F_MIN + (x - r.left) / r.width * (F_MAX - F_MIN));
    this.setState({ f: +f.toFixed(2), target: null });
  }
  snap() { const n = this.nearest(this.state.f); if (n.d && n.dist < 0.9) this.setState({ target: n.d.f }); }
  nudge(df) {
    const f = clampF(+(this.state.f + df).toFixed(1));
    clearTimeout(this.hold); this.hold = null;
    this.setState({ f, target: null, scan: false });
    clearTimeout(this.nt); this.nt = setTimeout(() => this.snap(), 650);
  }
  seek(dir) {
    const L = this.live(); if (!L.length) return;
    const base = this.state.target ?? this.state.f;
    let nx = dir > 0 ? L.find((d) => d.f > base + 0.05) : [...L].reverse().find((d) => d.f < base - 0.05);
    if (!nx) nx = dir > 0 ? L[0] : L[L.length - 1];
    clearTimeout(this.hold); this.hold = null;
    this.setState({ target: nx.f });
  }
  tuneTo(d) {
    clearTimeout(this.hold); this.hold = null;
    this.setState({ target: d.f, scan: false });
  }

  copyEmail = () => {
    try { navigator.clipboard.writeText('aayushipatel2002@gmail.com'); } catch (e) {}
    this.setState({ copied: true });
    clearTimeout(this.ct); this.ct = setTimeout(() => this.setState({ copied: false }), 1800);
  };

  renderVals() {
    const S = this.state, D = this.data;
    const near = this.nearest(S.f);
    const sig = near.d ? Math.max(0, 1 - near.dist / 0.7) : 0;
    const locked = sig > 0.9;
    const idx = near.d ? D.indexOf(near.d) : 0;
    const media = (d) => ({ video: d.video || '', videoSmall: d.videoSmall || '', poster: d.poster || '', image: d.video ? '' : d.image || '', fit: d.fit || '', fitSmall: d.fitSmall || '', bg: d.bg || '', backdrop: d.backdrop || '', ar: d.ar || 0 });
    const meta = (d) => [d.type, d.y].filter(Boolean).join(' · '); // empty details are hidden
    const cur = { ...D[idx], ...media(D[idx]), n: n2(idx), f: D[idx].f.toFixed(1), key: idx, meta: meta(D[idx]) };
    const types = ['All', ...Array.from(new Set(D.map((d) => d.type).filter(Boolean)))];
    const WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
    const ticks = [];
    for (let i = 0; i <= 100; i++) {
      const f = F_MIN + i * 0.2, major = i % 10 === 0, mid = i % 5 === 0;
      ticks.push({ x: pct(f), h: major ? '8px' : mid ? '6px' : '3px', a: major ? 'FF' : mid ? '99' : '4D' });
    }
    const nums = [];
    for (let f = F_MIN; f <= F_MAX; f += 2) nums.push({ t: String(f), x: pct(f) });
    const status = locked ? 'On air' : sig > 0.3 ? 'Searching' : 'Static';
    const lamp = locked ? '#E5322B' : sig > 0.3 ? '#FCEB3F' : '#6E6E69';
    return {
      copyEmail: this.copyEmail, copyLabel: S.copied ? 'Copied ✓' : 'Copy Email',
      cur, locked, lost: sig < 0.15, f: S.f,
      freqTxt: S.f.toFixed(1),
      picOp: 0.15 + sig * 0.85, picBlur: ((1 - sig) * 14).toFixed(1) + 'px', picSat: (0.2 + sig * 0.8).toFixed(2), picSc: (1 + (1 - sig) * 0.06).toFixed(3),
      noiseOp: (1 - sig) * 0.9, lineOp: 0.1 + (1 - sig) * 0.75, // scanlines fade back once tuned in, so the visual reads clearly
      lampC: lamp, statusShort: status,
      // the screen's tag: just the frequency once tuned in (the header already says On air)
      statusTxt: locked ? S.f.toFixed(1) + ' MHz' : (sig > 0.3 ? 'Picking up a signal… ' : 'Static · ') + S.f.toFixed(1),
      infoOp: 0.15 + sig * 0.85,
      bars: [0.1, 0.3, 0.5, 0.7, 0.9].map((th, i) => ({ h: (6 + i * 3) + 'px', c: sig >= th ? (locked ? '#E5322B' : '#0B0B0B') : '#E2E2DE' })),
      scan: S.scan, scanTxt: S.scan ? 'Scanning…' : 'Scan all',
      toggleScan: () => { const on = !this.state.scan; this.setState({ scan: on }); if (on) this.seek(1); },
      seekPrev: () => this.seek(-1), seekNext: () => this.seek(1),
      bands: types.map((t) => {
        const on = t === S.band;
        return { t, on, c: t === 'All' ? D.length : D.filter((d) => d.type === t).length, onPick: () => this.setState({ band: t }) };
      }),
      bandRef: (el) => { this.bandEl = el; }, // the scale itself, for mapping pointer x to MHz
      wheelRef: this.wheelRef,
      onBandDown: (e) => {
        if (e.button) return;
        e.preventDefault();
        this.drag = true; clearTimeout(this.hold); this.hold = null;
        this.setState({ scan: false });
        this.setFromX(e.clientX);
      },
      // The dial is a slider for keyboards and screen readers: ← → fine-tune, PgUp/PgDn seek.
      onDialKey: (e) => {
        const k = { PageUp: 1, PageDown: -1 }[e.key];
        if (k) { e.preventDefault(); this.seek(k); }
        else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); const L = this.live(); if (L.length) this.tuneTo(e.key === 'Home' ? L[0] : L[L.length - 1]); }
      },
      dialText: locked ? `${cur.f} MHz, ${cur.t}` : `${S.f.toFixed(1)} MHz, ${status.toLowerCase()}`,
      bandName: S.band,
      hasBands: types.length > 1, // the filters show once stations have a type
      countWord: WORDS[D.length] || String(D.length),
      needleX: pct(S.f), knobRot: ((S.f - F_MIN) / (F_MAX - F_MIN) * 720) + 'deg',
      onKnobDown: (e) => {
        if (e.button) return;
        e.preventDefault();
        this.knob = { x: e.clientX, y: e.clientY, f: this.state.f };
        clearTimeout(this.hold); this.hold = null;
        this.setState({ scan: false, target: null });
      },
      ticks, nums,
      numsM: [88, 92, 96, 100, 104, 108].map((f) => ({ t: String(f), x: pct(f) })),
      stations: D.map((d, i) => {
        const on = i === idx && locked;
        return {
          t: d.t, n: n2(i), x: pct(d.f), i, on,
          stop: (e) => e.stopPropagation(), onTune: () => this.tuneTo(d),
        };
      }),
      guide: D.map((d, i) => ({ d, i })).filter(({ d }) => this.inBand(d)).map(({ d, i }) => {
        const on = i === idx && locked;
        return {
          ...media(d), key: i, t: d.t, meta: meta(d), kind: d.video ? 'Video' : d.image ? 'Image' : 'Coming soon', f: d.f.toFixed(1), n: n2(i), on,
          bg: on ? '#FCEB3F' : 'transparent', fc: on ? '#E5322B' : '#6E6E69',
          live: on ? '● Playing' : 'Tune in →', lc: on ? '#E5322B' : '#6E6E69',
          onTune: () => { this.tuneTo(d); const el = document.getElementById('radio'); if (el) scrollToSection(el); },
        };
      }),
      isOpen: S.open, openCur: () => this.setState({ open: true, scan: false }), close: () => this.setState({ open: false }),
    };
  }
}
