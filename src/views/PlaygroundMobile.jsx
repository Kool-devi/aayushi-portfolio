// Playground page — mobile layout (388px design width, scaled like the other pages). Built from
// the Claude Design "Playground FM" mobile board, using the live site's nav, section labels,
// buttons and footer. The header, dial, screen, now-playing card and controls fit in the first
// screen: the screen takes whatever height is left.
import React from 'react';
import StationMedia from '../components/StationMedia.jsx';
import Eq from '../components/Eq.jsx';
import useFold from '../components/useFold.js';
import { Bands, Dial, OnAir } from '../components/PlaygroundParts.jsx';
import '../styles/playground.css';

const LABEL = { fontFamily: "'Geist',sans-serif", fontWeight: "500", fontSize: "10.5px", lineHeight: "1.35", letterSpacing: ".02em", textTransform: "uppercase" };
const DISPLAY = { fontFamily: "'Funnel Sans',sans-serif", fontWeight: "400" };
const PAD = "20px";
const ARROW_UR = <path d="M14 86 L84 16 M34 16 L84 16 L84 66" fill="none" stroke="currentColor" strokeWidth="11" strokeLinecap="square"></path>;
const TICKER = ['Playground FM', 'Twelve stations', 'No ads, just experiments', 'Curiosity over polish', 'Stay tuned'];

export default function PlaygroundMobile({ v }) {
  const fold = useFold(true);
  const screenMax = Math.round((fold.width - 40) * 0.75); // never taller than 4:3
  return (
    <div style={{ background: "#EFEFEC", color: "#0B0B0B", fontFamily: "'Geist',sans-serif" }}>
      {/* First screen: nav, header, dial and radio */}
      <div id="radio" style={{ minHeight: Math.round(fold.height) + "px", display: "flex", flexDirection: "column" }}>
        {/* Site navigation (same as the case studies) */}
        <div style={{ flex: "none", boxSizing: "border-box", background: "#FCEB3F", padding: `14px ${PAD} 0` }}>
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

        <header style={{ flex: "none", background: "#FCEB3F", padding: `0 ${PAD}` }}>
          <div style={{ position: "relative", padding: "14px 0 14px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <svg viewBox="0 0 760 230" preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", left: "38%", top: "8px", width: "60%", height: "58px", pointerEvents: "none", overflow: "visible" }}>
              <ellipse cx="380" cy="115" rx="378" ry="100" fill="none" stroke="#0B0B0B" strokeWidth="1" vectorEffect="non-scaling-stroke" transform="rotate(-5 380 115)"></ellipse>
            </svg>
            <h1 style={{ position: "relative", margin: "0", ...DISPLAY, fontSize: "50px", lineHeight: ".82", letterSpacing: "-.06em", whiteSpace: "nowrap" }}>
              {"Playground "}
              <span style={{ fontStyle: "italic" }}>FM</span>
            </h1>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "14px" }}>
              <p style={{ margin: "0", ...DISPLAY, fontSize: "15.5px", lineHeight: "1.15", letterSpacing: "-.03em", maxWidth: "25ch" }}>
                {"Twelve side projects, each on its own frequency. "}
                <span style={{ fontStyle: "italic" }}>Tune in.</span>
              </p>
              <OnAir small />
            </div>
          </div>
        </header>

        <section aria-label="Playground radio" style={{ flex: "1", display: "flex", flexDirection: "column", gap: "8px", padding: `10px ${PAD} 12px` }}>
          {/* The dial: a tuning window set into the radio's front panel */}
          <div style={{ flex: "none", padding: "6px", borderRadius: "999px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(0,0,0,.04), 0 20px 40px -26px rgba(0,0,0,.25)" }}>
            <Dial v={v} height={76} pad={22} rows={2} small />
          </div>

          {/* The screen */}
          <div style={{ position: "relative", flex: "1", minHeight: "150px", maxHeight: screenMax + "px", borderRadius: "20px", overflow: "hidden", background: "#0B0B0B" }}>
            <div style={{ position: "absolute", inset: "0", opacity: v.picOp, filter: `blur(${v.picBlur}) saturate(${v.picSat})`, transform: `scale(${v.picSc})`, transition: "opacity .25s, filter .25s, transform .4s" }}>
              <StationMedia s={v.cur} compact />
            </div>
            <div className="pg-noise" style={{ position: "absolute", inset: "-20%", pointerEvents: "none", opacity: v.noiseOp, transition: "opacity .2s", mixBlendMode: "screen" }}></div>
            <div className="pg-lines" style={{ position: "absolute", inset: "0", pointerEvents: "none", background: "repeating-linear-gradient(180deg, rgba(0,0,0,.18) 0 1px, transparent 1px 4px)", opacity: v.lineOp }}></div>
            <div style={{ position: "absolute", left: "10px", right: "10px", top: "10px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", pointerEvents: "none" }}>
              <span aria-live="polite" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 10px", borderRadius: "999px", background: "rgba(255,255,255,.9)", ...LABEL, fontSize: "9.5px", letterSpacing: ".03em", maxWidth: "62%", whiteSpace: "nowrap", overflow: "hidden" }}>
                <span style={{ flex: "none", width: "7px", height: "7px", borderRadius: "50%", background: v.lampC }}></span>
                <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{v.statusTxt}</span>
              </span>
              <span style={{ padding: "7px 12px", borderRadius: "999px", background: "#0B0B0B", color: "#FCEB3F", fontFamily: "'Geist Mono',monospace", fontSize: "12px" }}>{v.freqTxt} MHz</span>
            </div>
            {v.locked && (
              <button type="button" onClick={v.openCur} style={{ all: "unset", cursor: "zoom-in", position: "absolute", right: "10px", bottom: "10px", height: "40px", padding: "0 6px 0 16px", borderRadius: "999px", background: "#FCEB3F", color: "#0B0B0B", display: "flex", alignItems: "center", gap: "12px", fontSize: "13px", fontWeight: "500" }}>
                {"Open full view "}
                <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#0B0B0B", color: "#FCEB3F", display: "grid", placeItems: "center" }}>
                  <svg width="10" height="10" viewBox="0 0 100 100" style={{ display: "block" }}>{ARROW_UR}</svg>
                </span>
              </button>
            )}
          </div>

          {/* Now playing */}
          <div style={{ flex: "none", position: "relative", borderRadius: "20px", background: "#FFFFFF", padding: "12px 18px 14px", display: "flex", flexDirection: "column", gap: "8px", boxShadow: "0 1px 2px rgba(0,0,0,.04), 0 30px 60px -32px rgba(0,0,0,.25)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", paddingBottom: "8px", borderBottom: "1px solid #0B0B0B", ...LABEL }}>
              <span style={{ minWidth: "0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                <span style={{ color: "#E5322B" }}>Station {v.cur.n}</span>
                {` · ${v.cur.type} · ${v.cur.y}`}
              </span>
              <span aria-hidden="true" style={{ flex: "none", display: "flex", alignItems: "flex-end", gap: "3px", height: "14px" }}>
                {v.bars.map((b, i) => <span key={i} style={{ width: "4px", height: b.h, background: b.c, transition: "background .2s" }}></span>)}
              </span>
            </div>
            <div style={{ position: "relative" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", opacity: v.infoOp, transition: "opacity .25s" }}>
                <h2 style={{ margin: "0", ...DISPLAY, fontSize: "30px", lineHeight: "1", letterSpacing: "-.055em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{v.cur.t}</h2>
                <p style={{ margin: "0", fontSize: "13.5px", lineHeight: "1.45", color: "#3C3C38", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{v.cur.d}</p>
              </div>
              {v.lost && (
                <span style={{ position: "absolute", left: "0", right: "0", bottom: "0", paddingTop: "10px", background: "#FFFFFF", ...DISPLAY, fontStyle: "italic", fontSize: "19px", lineHeight: "1.1", letterSpacing: "-.035em", color: "#6E6E69" }}>
                  …just static between ideas. Keep tuning.
                </span>
              )}
            </div>
          </div>

          {/* Controls */}
          <div style={{ flex: "none", display: "grid", gridTemplateColumns: "auto 1fr 1.3fr 1fr", gap: "6px", alignItems: "center", padding: "6px", borderRadius: "999px", background: "#FFFFFF" }}>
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
      </div>

      {/* Guide: band filters above the line-up */}
      <section style={{ padding: `56px ${PAD} 64px`, display: "flex", flexDirection: "column", gap: "16px" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: "14px", paddingTop: "10px", borderTop: "1px solid #0B0B0B", ...LABEL }}>
          <span style={{ color: "#E5322B" }}>Guide</span>
          <span>Tonight’s line‑up</span>
        </div>
        <Bands v={v} scroll />
        <div style={{ display: "flex", flexDirection: "column", borderBottom: "1px solid #0B0B0B1F" }}>
          {v.guide.map((g) => (
            <button key={g.key} type="button" onClick={g.onTune} style={{ all: "unset", cursor: "pointer", display: "grid", gridTemplateColumns: "60px minmax(0,1fr) auto", gap: "12px", alignItems: "center", padding: "10px 6px", borderTop: "1px solid #0B0B0B1F", background: g.bg, transition: "background .25s" }}>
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
            <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.45" }}>{v.cur.d}</p>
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
