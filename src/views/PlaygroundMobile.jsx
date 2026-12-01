// Playground page — mobile layout (388px design width, scaled like the other pages). Built from
// the Claude Design "Playground FM" mobile board, using the live site's nav, section labels,
// buttons and footer.
import React from 'react';
import StationMedia from '../components/StationMedia.jsx';
import Eq from '../components/Eq.jsx';
import '../styles/playground.css';

const LABEL = { fontFamily: "'Geist',sans-serif", fontWeight: "500", fontSize: "10.5px", lineHeight: "1.35", letterSpacing: ".02em", textTransform: "uppercase" };
const DISPLAY = { fontFamily: "'Funnel Sans',sans-serif", fontWeight: "400" };
const PAD = "20px";
const ARROW_UR = <path d="M14 86 L84 16 M34 16 L84 16 L84 66" fill="none" stroke="currentColor" strokeWidth="11" strokeLinecap="square"></path>;
const TICKER = ['Playground FM', 'Twelve stations', 'No ads, just experiments', 'Curiosity over polish', 'Stay tuned'];

export default function PlaygroundMobile({ v }) {
  return (
    <div style={{ background: "#EFEFEC", color: "#0B0B0B", fontFamily: "'Geist',sans-serif" }}>
      {/* Site navigation (same as the case studies) */}
      <div style={{ boxSizing: "border-box", background: "#FCEB3F", padding: `14px ${PAD} 0` }}>
        <div style={{ height: "1px", background: "#0B0B0B" }}></div>
        <nav aria-label="Site" style={{ display: "flex", flexDirection: "column", gap: "10px", paddingTop: "10px", ...LABEL }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
            <a href="index.html" style={{ color: "#0B0B0B", textDecoration: "none" }}>← Back to home</a>
            <button type="button" onClick={v.copyEmail} style={{ all: "unset", display: "block", alignSelf: "start", margin: "0", padding: "0", cursor: "pointer", textAlign: "right", ...LABEL }}>
              {v.copyLabel}
            </button>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
            <span>Playground · Side projects</span>
            <span style={{ display: "flex", gap: "14px" }}>
              <a href="index.html#work" style={{ color: "#0B0B0B", textDecoration: "none" }}>Work</a>
              <a href="resume.pdf" target="_blank" rel="noopener noreferrer" style={{ color: "#0B0B0B", textDecoration: "none" }}>
                CV {"↗︎"}
              </a>
            </span>
          </div>
        </nav>
      </div>

      <header style={{ background: "#FCEB3F", padding: `0 ${PAD}` }}>
        <div style={{ position: "relative", padding: "30px 0 22px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <svg viewBox="0 0 760 230" preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", left: "36%", top: "22px", width: "66%", height: "76px", pointerEvents: "none", overflow: "visible" }}>
            <ellipse cx="380" cy="115" rx="378" ry="100" fill="none" stroke="#0B0B0B" strokeWidth="1" vectorEffect="non-scaling-stroke" transform="rotate(-5 380 115)"></ellipse>
          </svg>
          <h1 style={{ position: "relative", margin: "0", ...DISPLAY, fontSize: "58px", lineHeight: ".82", letterSpacing: "-.06em", whiteSpace: "nowrap" }}>
            {"Playground "}
            <span style={{ fontStyle: "italic" }}>FM</span>
          </h1>
          <p style={{ margin: "0", ...DISPLAY, fontSize: "19px", lineHeight: "1.12", letterSpacing: "-.035em", maxWidth: "24ch" }}>
            {"Twelve side projects, each on its own frequency. "}
            <span style={{ fontStyle: "italic" }}>Tune in.</span>
          </p>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", fontSize: "12px", fontWeight: "500" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "7px", padding: "7px 11px", borderRadius: "999px", background: "#0B0B0B", color: "#FFFFFF" }}>
              <span className="pg-onair" style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#E5322B" }}></span>
              On air
            </span>
            <span style={{ padding: "7px 11px", borderRadius: "999px", background: "#FFFFFF" }}>Drag the red needle</span>
            <span style={{ padding: "7px 11px", borderRadius: "999px", background: "#FFFFFF" }}>or tap Seek</span>
          </div>
        </div>
      </header>

      <section id="radio" aria-label="Playground radio" style={{ padding: `16px ${PAD} 0`, display: "flex", flexDirection: "column", gap: "12px" }}>
        <div role="group" aria-label="Filter by band" style={{ display: "flex", alignItems: "center", gap: "4px", overflowX: "auto", scrollbarWidth: "none", margin: `0 -${PAD}`, padding: `0 ${PAD}` }}>
          <span style={{ flex: "none", ...LABEL, color: "#6E6E69", marginRight: "6px" }}>Band</span>
          {v.bands.map((b) => (
            <button key={b.t} type="button" aria-pressed={b.on} onClick={b.onPick} style={{ all: "unset", cursor: "pointer", flex: "none", whiteSpace: "nowrap", height: "36px", padding: "0 13px", borderRadius: "999px", background: b.on ? "#0B0B0B" : "transparent", color: b.on ? "#FFFFFF" : "#0B0B0B", display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: "500", letterSpacing: "-.01em" }}>
              {b.t}
              <span style={{ fontSize: "10px", color: b.on ? "#FCEB3F" : "#E5322B" }}>{b.c}</span>
            </button>
          ))}
        </div>
        <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "8px", height: "34px", padding: "0 13px", borderRadius: "999px", background: "#FFFFFF", fontSize: "12.5px", fontWeight: "500" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: v.lampC }}></span>
            {v.statusShort}
          </span>
          <span style={{ display: "flex", alignItems: "center", height: "34px", padding: "0 13px", borderRadius: "999px", background: "#0B0B0B", color: "#FCEB3F", fontFamily: "'Geist Mono',monospace", fontSize: "12.5px" }}>{v.freqTxt} MHz</span>
        </div>

        {/* The screen */}
        <div style={{ position: "relative", width: "100%", aspectRatio: "4 / 3", borderRadius: "20px", overflow: "hidden", background: "#0B0B0B" }}>
          <div style={{ position: "absolute", inset: "0", opacity: v.picOp, filter: `blur(${v.picBlur}) saturate(${v.picSat})`, transform: `scale(${v.picSc})`, transition: "opacity .25s, filter .25s, transform .4s" }}>
            <StationMedia s={v.cur} />
          </div>
          <div className="pg-noise" style={{ position: "absolute", inset: "-20%", pointerEvents: "none", opacity: v.noiseOp, transition: "opacity .2s", mixBlendMode: "screen" }}></div>
          <div className="pg-lines" style={{ position: "absolute", inset: "0", pointerEvents: "none", background: "repeating-linear-gradient(180deg, rgba(0,0,0,.18) 0 1px, transparent 1px 4px)", opacity: v.lineOp }}></div>
          <div style={{ position: "absolute", left: "10px", right: "10px", top: "10px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", pointerEvents: "none" }}>
            <span aria-live="polite" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 10px", borderRadius: "999px", background: "rgba(255,255,255,.9)", ...LABEL, fontSize: "9.5px", letterSpacing: ".03em", maxWidth: "62%", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              <span style={{ flex: "none", width: "7px", height: "7px", borderRadius: "50%", background: v.lampC }}></span>
              <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{v.statusTxt}</span>
            </span>
            <span style={{ padding: "7px 12px", borderRadius: "999px", background: "#0B0B0B", color: "#FCEB3F", fontFamily: "'Geist Mono',monospace", fontSize: "12px" }}>{v.freqTxt} MHz</span>
          </div>
          {v.locked && (
            <button type="button" onClick={v.openCur} style={{ all: "unset", cursor: "zoom-in", position: "absolute", right: "12px", bottom: "12px", height: "44px", padding: "0 8px 0 18px", borderRadius: "999px", background: "#FCEB3F", color: "#0B0B0B", display: "flex", alignItems: "center", gap: "14px", fontSize: "13.5px", fontWeight: "500" }}>
              {"Open full view "}
              <span style={{ width: "30px", height: "30px", borderRadius: "50%", background: "#0B0B0B", color: "#FCEB3F", display: "grid", placeItems: "center" }}>
                <svg width="11" height="11" viewBox="0 0 100 100" style={{ display: "block" }}>{ARROW_UR}</svg>
              </span>
            </button>
          )}
        </div>

        {/* Now playing */}
        <div style={{ position: "relative", borderRadius: "20px", background: "#FFFFFF", padding: "18px 20px 20px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "0 1px 2px rgba(0,0,0,.04), 0 30px 60px -32px rgba(0,0,0,.25)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", paddingBottom: "10px", borderBottom: "1px solid #0B0B0B", ...LABEL }}>
            <span style={{ minWidth: "0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              <span style={{ color: "#E5322B" }}>Station {v.cur.n}</span>
              {` · ${v.cur.type} · ${v.cur.y}`}
            </span>
            <span aria-hidden="true" style={{ flex: "none", display: "flex", alignItems: "flex-end", gap: "3px", height: "14px" }}>
              {v.bars.map((b, i) => <span key={i} style={{ width: "4px", height: b.h, background: b.c, transition: "background .2s" }}></span>)}
            </span>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", opacity: v.infoOp, transition: "opacity .25s" }}>
              <h2 style={{ margin: "0", ...DISPLAY, fontSize: "40px", lineHeight: ".92", letterSpacing: "-.06em", textWrap: "balance" }}>{v.cur.t}</h2>
              <p style={{ margin: "0", fontSize: "14.5px", lineHeight: "1.5", color: "#3C3C38" }}>{v.cur.d}</p>
              <span style={{ fontSize: "12.5px", color: "#6E6E69" }}>Made with {v.cur.tools}</span>
            </div>
            {v.lost && (
              <span style={{ position: "absolute", left: "0", right: "0", bottom: "0", paddingTop: "12px", background: "#FFFFFF", ...DISPLAY, fontStyle: "italic", fontSize: "20px", lineHeight: "1.1", letterSpacing: "-.035em", color: "#6E6E69" }}>
                …just static between ideas. Keep tuning.
              </span>
            )}
          </div>
        </div>

        {/* Controls */}
        <div style={{ display: "grid", gridTemplateColumns: "auto 1fr 1.3fr 1fr", gap: "6px", alignItems: "center", padding: "6px", borderRadius: "999px", background: "#FFFFFF" }}>
          <div onPointerDown={v.onKnobDown} title="Drag to tune" aria-hidden="true" style={{ position: "relative", width: "44px", height: "44px", borderRadius: "50%", cursor: "grab", touchAction: "none", border: "1px solid #0B0B0B", boxSizing: "border-box", transform: `rotate(${v.knobRot})` }}>
            <span style={{ position: "absolute", left: "50%", top: "5px", width: "7px", height: "7px", marginLeft: "-3.5px", borderRadius: "50%", background: "#E5322B" }}></span>
          </div>
          <button type="button" onClick={v.seekPrev} className="pg-press" style={{ all: "unset", cursor: "pointer", height: "44px", borderRadius: "999px", background: "#EFEFEC", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "500", whiteSpace: "nowrap" }}>← Seek</button>
          <button type="button" onClick={v.toggleScan} aria-pressed={v.scan} style={{ all: "unset", cursor: "pointer", height: "44px", borderRadius: "999px", background: v.scan ? "#0B0B0B" : "#FCEB3F", color: v.scan ? "#FCEB3F" : "#0B0B0B", display: "flex", alignItems: "center", justifyContent: "center", gap: "7px", fontSize: "13px", fontWeight: "500", whiteSpace: "nowrap" }}>
            <Eq on={v.scan} h={12} />
            {v.scanTxt}
          </button>
          <button type="button" onClick={v.seekNext} className="pg-press" style={{ all: "unset", cursor: "pointer", height: "44px", borderRadius: "999px", background: "#EFEFEC", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "500", whiteSpace: "nowrap" }}>Seek →</button>
        </div>
      </section>

      {/* The dial */}
      <div style={{ marginTop: "12px", padding: `12px ${PAD} 10px`, background: "#FCEB3F" }}>
        <div ref={v.bandRef} onPointerDown={v.onBandDown} onKeyDown={v.onDialKey} tabIndex={0} role="slider" aria-label="Tuning dial" aria-valuemin={88} aria-valuemax={108} aria-valuenow={v.f} aria-valuetext={v.dialText} style={{ position: "relative", height: "96px", cursor: "ew-resize", touchAction: "none", userSelect: "none" }}>
          {v.stations.map((s) => (
            <button key={s.n} type="button" tabIndex={-1} onClick={s.onTune} onPointerDown={s.stop} aria-label={`Tune to ${s.t}`} style={{ all: "unset", cursor: "pointer", position: "absolute", left: s.x, top: s.i % 2 ? "46px" : "24px", transform: "translateX(-50%)", height: "20px", minWidth: "24px", padding: "0 5px", boxSizing: "border-box", borderRadius: "999px", display: "grid", placeItems: "center", background: s.bg, color: s.fg, ...LABEL, fontSize: "9.5px", transition: "background .2s, color .2s" }}>
              {s.n}
            </button>
          ))}
          <div style={{ position: "absolute", left: "0", right: "0", top: "72px", height: "1px", background: "#0B0B0B", pointerEvents: "none" }}></div>
          <div style={{ position: "absolute", left: "0", right: "0", top: "73px", height: "8px", pointerEvents: "none" }}>
            {v.ticks.map((t, i) => <span key={i} style={{ position: "absolute", left: t.x, top: "0", width: "1px", height: t.h, background: "#0B0B0B" + t.a }}></span>)}
          </div>
          <div aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "11px", pointerEvents: "none", ...LABEL, fontSize: "9px" }}>
            {v.numsM.map((n) => <span key={n.t} style={{ position: "absolute", left: n.x, transform: "translateX(-50%)" }}>{n.t}</span>)}
          </div>
          <div aria-hidden="true" style={{ position: "absolute", top: "0", left: v.needleX, transform: `translateX(${v.f < 93 ? "-4%" : v.f > 103 ? "-96%" : "-50%"})`, height: "20px", maxWidth: "280px", padding: "0 10px", borderRadius: "999px", background: v.lblBg, color: "#FFFFFF", display: "flex", alignItems: "center", fontSize: "12px", fontWeight: "500", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", pointerEvents: "none", zIndex: "2" }}>{v.lblTxt}</div>
          <div style={{ position: "absolute", top: "20px", bottom: "11px", left: v.needleX, width: "2px", marginLeft: "-1px", background: "#E5322B", pointerEvents: "none", zIndex: "1" }}></div>
        </div>
      </div>

      {/* Guide */}
      <section style={{ padding: `64px ${PAD} 64px`, display: "flex", flexDirection: "column", gap: "16px" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: "14px", paddingTop: "10px", borderTop: "1px solid #0B0B0B", ...LABEL }}>
          <span style={{ color: "#E5322B" }}>Guide</span>
          <span>Tonight’s line‑up</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", borderBottom: "1px solid #0B0B0B1F" }}>
          {v.guide.map((g) => (
            <button key={g.key} type="button" onClick={g.onTune} style={{ all: "unset", cursor: "pointer", display: "grid", gridTemplateColumns: "60px minmax(0,1fr) auto", gap: "12px", alignItems: "center", padding: "10px 6px", borderTop: "1px solid #0B0B0B1F", background: g.bg, opacity: g.op, transition: "background .25s, opacity .3s" }}>
              <span style={{ position: "relative", width: "60px", height: "44px", borderRadius: "8px", overflow: "hidden", background: "#E2E2DE" }}>
                <span style={{ position: "absolute", inset: "0", display: "grid", placeItems: "center", fontFamily: "'Geist Mono',monospace", fontSize: "10px", color: "#6E6E69" }}>{g.n}</span>
                <StationMedia s={g} thumb />
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                <span style={{ fontSize: "15px", fontWeight: "500", letterSpacing: "-.015em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{g.t}</span>
                <span style={{ fontSize: "12px", color: "#6E6E69", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  <span style={{ fontFamily: "'Geist Mono',monospace", color: g.fc }}>{g.f}</span>
                  {` · ${g.type} · ${g.y}`}
                </span>
              </span>
              <span style={{ fontSize: "11.5px", fontWeight: "500", whiteSpace: "nowrap", color: g.lc }}>{g.live}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Ticker (same strip as the home page) */}
      <div aria-hidden="true" style={{ height: "48px", overflow: "hidden", whiteSpace: "nowrap", background: "#0B0B0B", color: "#EFEFEC", display: "flex", alignItems: "center" }}>
        <div style={{ display: "inline-flex", animation: "mq 45s linear infinite", ...LABEL, fontSize: "11.5px", letterSpacing: ".06em" }}>
          {[0, 1].map((k) => (
            <span key={k} style={{ paddingRight: "40px" }}>
              {TICKER.map((t) => (
                <React.Fragment key={t}>{t + " "}<span style={{ color: "#FCEB3F" }}>/</span>{" "}</React.Fragment>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* Footer (same as the case studies) */}
      <footer style={{ background: "#0B0B0B", color: "#FFFFFF", padding: `32px ${PAD} 28px`, display: "flex", flexDirection: "column", gap: "24px", borderTop: "1px solid #FFFFFF1F" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <span style={{ ...LABEL, color: "#FCEB3F" }}>Request a song?</span>
          <span style={{ ...DISPLAY, letterSpacing: "-.055em", fontSize: "33px", lineHeight: "1.05" }}>
            {"Got an idea worth a frequency? "}
            <span style={{ fontStyle: "italic" }}>Let’s make it.</span>
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <a href="mailto:aayushipatel2002@gmail.com?subject=Playground" style={{ height: "58px", padding: "0 8px 0 22px", borderRadius: "999px", background: "#FCEB3F", color: "#0B0B0B", textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "15.5px", fontWeight: "600" }}>
            {"Get in touch "}
            <span style={{ width: "42px", height: "42px", borderRadius: "50%", background: "#0B0B0B", color: "#FCEB3F", display: "grid", placeItems: "center" }}>
              <svg width="14" height="14" viewBox="0 0 100 100" style={{ display: "block" }}>
                <path d="M14 14 L84 84 M84 34 L84 84 L34 84" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="square"></path>
              </svg>
            </span>
          </a>
          <a className="mh7" href="index.html#work" style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "16px", borderRadius: "16px", background: "#FFFFFF12", border: "1px solid #FFFFFF1F", color: "#FFFFFF", textDecoration: "none", alignItems: "flex-end", textAlign: "right" }}>
            <span style={{ ...LABEL, fontSize: "9.5px", color: "#FFFFFF99" }}>Selected work</span>
            <span style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "16px", fontWeight: "600", letterSpacing: "-.01em" }}>
              {"See case studies "}
              <span>→</span>
            </span>
          </a>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "14px", borderTop: "1px solid #FFFFFF26", ...LABEL, color: "#FFFFFF99", flexWrap: "wrap", gap: "6px 12px" }}>
          <a href="index.html" style={{ color: "#FFFFFF" }}>← Back to home</a>
          <span>Playground</span>
          <span>© 2026 Aayushi Patel</span>
        </div>
      </footer>

      {v.isOpen && (
        <div role="dialog" aria-modal="true" aria-label={v.cur.t} style={{ position: "fixed", inset: "0", zIndex: "50", display: "flex", flexDirection: "column", gap: "8px", padding: "calc(10px + env(safe-area-inset-top)) 10px calc(10px + env(safe-area-inset-bottom))", boxSizing: "border-box", background: "rgba(11,11,11,.92)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" }}>
          <div style={{ position: "relative", flex: "1", minHeight: "0", borderRadius: "20px", overflow: "hidden", background: "#0B0B0B" }}>
            <StationMedia s={v.cur} fit="contain" />
          </div>
          <div style={{ borderRadius: "20px", background: "#FCEB3F", padding: "18px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "'Geist Mono',monospace", fontSize: "12.5px" }}>{v.cur.f} MHz</span>
              <button type="button" data-pg-close onClick={v.close} aria-label="Close" style={{ all: "unset", cursor: "pointer", width: "40px", height: "40px", borderRadius: "50%", background: "#0B0B0B", color: "#FCEB3F", display: "grid", placeItems: "center", fontSize: "15px" }}>✕</button>
            </div>
            <span style={LABEL}>
              <span style={{ color: "#E5322B" }}>Station {v.cur.n}</span>
              {` · ${v.cur.type} · ${v.cur.y}`}
            </span>
            <h2 style={{ margin: "0", ...DISPLAY, fontSize: "33px", lineHeight: ".95", letterSpacing: "-.055em" }}>{v.cur.t}</h2>
            <span style={{ fontSize: "13.5px", paddingTop: "10px", borderTop: "1px solid #0B0B0B" }}>Made with {v.cur.tools}</span>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "4px" }}>
              <button type="button" onClick={v.seekPrev} style={{ all: "unset", cursor: "pointer", height: "50px", borderRadius: "999px", background: "#FFFFFF", display: "grid", placeItems: "center", fontSize: "13.5px", fontWeight: "500" }}>← Prev</button>
              <button type="button" onClick={v.seekNext} style={{ all: "unset", cursor: "pointer", height: "50px", borderRadius: "999px", background: "#0B0B0B", color: "#FFFFFF", display: "grid", placeItems: "center", fontSize: "13.5px", fontWeight: "500" }}>Next →</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
