// Playground page — desktop layout (1278px design width, scaled to the window like the other
// pages). Built from the Claude Design "Playground FM" board, using the live site's nav,
// section labels, buttons and footer. The header, dial and radio all fit in the first screen.
import React from 'react';
import StationMedia from '../components/StationMedia.jsx';
import Eq from '../components/Eq.jsx';
import useFold from '../components/useFold.js';
import { Bands, Dial, OnAir } from '../components/PlaygroundParts.jsx';
import '../styles/playground.css';

const LABEL = { fontFamily: "'Geist',sans-serif", fontWeight: "500", fontSize: "10.5px", lineHeight: "1.35", letterSpacing: ".02em", textTransform: "uppercase" };
const DISPLAY = { fontFamily: "'Funnel Sans',sans-serif", fontWeight: "400" };
const CARD_SHADOW = "0 1px 2px rgba(0,0,0,.04), 0 30px 60px -32px rgba(0,0,0,.25)";
const ARROW_UR = <path d="M14 86 L84 16 M34 16 L84 16 L84 66" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="square"></path>;
const TICKER = ['Playground FM', 'Twelve stations', 'No ads, just experiments', 'Curiosity over polish', 'Stay tuned'];

export default function PlaygroundDesktop({ v }) {
  const fold = useFold(false);
  // the station name scales down a little on short windows so the card never overflows
  const title = fold.height >= 780 ? 60 : fold.height >= 690 ? 50 : 42;
  return (
    <div style={{ background: "#EFEFEC", color: "#0B0B0B", fontFamily: "'Geist',sans-serif" }}>
      {/* First screen: nav, header, dial and radio */}
      <div id="radio" style={{ minHeight: Math.round(fold.height) + "px", display: "flex", flexDirection: "column" }}>
        {/* Site navigation (same as the case studies) */}
        <div style={{ height: "66px", flex: "none", boxSizing: "border-box", background: "#FCEB3F", padding: "14px 40px 0" }}>
          <div style={{ height: "1px", background: "#0B0B0B" }}></div>
          <nav aria-label="Site" style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: "0 16px", paddingTop: "10px", ...LABEL }}>
            <a href="index.html" style={{ gridColumn: "span 3", color: "#0B0B0B", textDecoration: "none" }}>
              ← Aayushi Patel
              <br />
              Back to home
            </a>
            <span style={{ gridColumn: "span 2" }}>
              Playground
              <br />
              Side projects
            </span>
            <a href="index.html#work" style={{ color: "#0B0B0B", textDecoration: "none" }}>Projects</a>
            <a href="playground.html" aria-current="page" style={{ color: "#0B0B0B", textDecoration: "underline", textUnderlineOffset: "3px" }}>Playground</a>
            <a href="index.html#about" style={{ color: "#0B0B0B", textDecoration: "none" }}>About</a>
            <a href="resume.pdf" target="_blank" rel="noopener noreferrer" style={{ color: "#0B0B0B", textDecoration: "none" }}>
              Résumé {"↗︎"}
            </a>
            <button type="button" onClick={v.copyEmail} style={{ all: "unset", display: "block", alignSelf: "start", margin: "0", padding: "0", cursor: "pointer", textAlign: "right", ...LABEL }}>
              {v.copyLabel}
            </button>
          </nav>
        </div>

        <header style={{ flex: "none", background: "#FCEB3F", padding: "0 40px" }}>
          <div style={{ position: "relative", display: "grid", gridTemplateColumns: "minmax(0,7fr) minmax(0,5fr)", gap: "40px", alignItems: "end", padding: "16px 0 24px" }}>
            <div style={{ position: "relative" }}>
              <svg viewBox="0 0 760 230" preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", left: "44%", top: "30%", width: "52%", height: "78%", pointerEvents: "none", overflow: "visible" }}>
                <ellipse cx="380" cy="115" rx="378" ry="100" fill="none" stroke="#0B0B0B" strokeWidth="1" vectorEffect="non-scaling-stroke" transform="rotate(-5 380 115)"></ellipse>
              </svg>
              <h1 style={{ position: "relative", margin: "0", ...DISPLAY, fontSize: "96px", lineHeight: ".82", letterSpacing: "-.06em", whiteSpace: "nowrap" }}>
                {"Playground "}
                <span style={{ fontStyle: "italic" }}>FM</span>
              </h1>
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "24px", paddingBottom: "2px" }}>
              <p style={{ margin: "0", ...DISPLAY, fontSize: "22px", lineHeight: "1.12", letterSpacing: "-.035em", maxWidth: "22ch" }}>
                {"Twelve side projects broadcasting on their own frequency. "}
                <span style={{ fontStyle: "italic" }}>Tune in.</span>
              </p>
              <OnAir />
            </div>
          </div>
        </header>

        <section aria-label="Playground radio" style={{ flex: "1", display: "flex", flexDirection: "column", gap: "12px", padding: "16px 40px 20px" }}>
          {/* The dial: a tuning window set into the radio's front panel */}
          <div style={{ flex: "none", display: "grid", gridTemplateColumns: "196px minmax(0,1fr)", alignItems: "center", gap: "8px", padding: "8px", borderRadius: "999px", background: "#FFFFFF", boxShadow: CARD_SHADOW }}>
            <div aria-hidden="true" style={{ display: "flex", flexDirection: "column", gap: "4px", paddingLeft: "22px" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "7px", ...LABEL, color: "#6E6E69" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: v.lampC }}></span>
                {v.statusShort}
              </span>
              <span style={{ fontFamily: "'Geist Mono',monospace", fontSize: "28px", lineHeight: "1", letterSpacing: "-.03em" }}>
                {v.freqTxt}
                <span style={{ fontSize: "13px", letterSpacing: "0", marginLeft: "6px", color: "#6E6E69" }}>MHz</span>
              </span>
            </div>
            <Dial v={v} height={84} pad={40} />
          </div>

          <div style={{ flex: "1", minHeight: "280px", maxHeight: "640px", display: "grid", gridTemplateColumns: "minmax(0,7fr) minmax(0,5fr)", gridTemplateRows: "minmax(0,1fr)", gap: "12px" }}>
            {/* The screen */}
            <div style={{ position: "relative", minHeight: "0", borderRadius: "20px", overflow: "hidden", background: "#0B0B0B" }}>
              <div style={{ position: "absolute", inset: "0", opacity: v.picOp, filter: `blur(${v.picBlur}) saturate(${v.picSat})`, transform: `scale(${v.picSc})`, transition: "opacity .25s, filter .25s, transform .4s" }}>
                <StationMedia s={v.cur} />
              </div>
              <div className="pg-noise" style={{ position: "absolute", inset: "-20%", pointerEvents: "none", opacity: v.noiseOp, transition: "opacity .2s", mixBlendMode: "screen" }}></div>
              <div className="pg-lines" style={{ position: "absolute", inset: "0", pointerEvents: "none", background: "repeating-linear-gradient(180deg, rgba(0,0,0,.18) 0 1px, transparent 1px 4px)", opacity: v.lineOp }}></div>
              <span aria-live="polite" style={{ position: "absolute", left: "16px", top: "16px", display: "flex", alignItems: "center", gap: "8px", padding: "7px 12px", borderRadius: "999px", background: "rgba(255,255,255,.9)", pointerEvents: "none", ...LABEL, letterSpacing: ".03em" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: v.lampC }}></span>
                {v.statusTxt}
              </span>
              {v.locked && (
                <button type="button" onClick={v.openCur} className="pg-h-white" style={{ all: "unset", cursor: "zoom-in", position: "absolute", right: "16px", bottom: "16px", height: "44px", padding: "0 8px 0 18px", borderRadius: "999px", background: "#FCEB3F", color: "#0B0B0B", display: "flex", alignItems: "center", gap: "14px", fontSize: "13.5px", fontWeight: "500" }}>
                  {"Open full view "}
                  <span style={{ width: "30px", height: "30px", borderRadius: "50%", background: "#0B0B0B", color: "#FCEB3F", display: "grid", placeItems: "center" }}>
                    <svg width="11" height="11" viewBox="0 0 100 100" style={{ display: "block" }}>{ARROW_UR}</svg>
                  </span>
                </button>
              )}
            </div>

            <div style={{ minHeight: "0", display: "grid", gridTemplateRows: "minmax(0,1fr) auto", gap: "12px" }}>
              {/* Now playing */}
              <div style={{ position: "relative", minHeight: "0", overflow: "hidden", borderRadius: "20px", background: "#FFFFFF", padding: "22px 24px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "10px", boxShadow: CARD_SHADOW }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", paddingBottom: "10px", borderBottom: "1px solid #0B0B0B", ...LABEL }}>
                  <span>
                    <span style={{ color: "#E5322B" }}>Station {v.cur.n}</span>
                    {` · ${v.cur.type} · ${v.cur.y}`}
                  </span>
                  <span aria-hidden="true" style={{ display: "flex", alignItems: "flex-end", gap: "3px", height: "16px" }}>
                    {v.bars.map((b, i) => <span key={i} style={{ width: "4px", height: b.h, background: b.c, transition: "background .2s" }}></span>)}
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", opacity: v.infoOp, transition: "opacity .25s" }}>
                  <h2 style={{ margin: "0", ...DISPLAY, fontSize: title + "px", lineHeight: ".92", letterSpacing: "-.06em", textWrap: "balance" }}>{v.cur.t}</h2>
                  <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "#3C3C38", maxWidth: "40ch", display: "-webkit-box", WebkitLineClamp: "2", WebkitBoxOrient: "vertical", overflow: "hidden" }}>{v.cur.d}</p>
                  <span style={{ fontSize: "13px", color: "#6E6E69", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Made with {v.cur.tools}</span>
                </div>
                {v.lost && (
                  <span style={{ position: "absolute", left: "24px", right: "24px", bottom: "22px", padding: "12px 0 0", background: "#FFFFFF", ...DISPLAY, fontStyle: "italic", fontSize: "22px", lineHeight: "1.1", letterSpacing: "-.035em", color: "#6E6E69" }}>
                    …just static between ideas. Keep tuning.
                  </span>
                )}
              </div>

              {/* Controls */}
              <div style={{ display: "grid", gridTemplateColumns: "auto 1fr 1.3fr 1fr", gap: "8px", alignItems: "center", padding: "8px", borderRadius: "999px", background: "#FFFFFF" }}>
                <div ref={v.wheelRef} data-lenis-prevent onPointerDown={v.onKnobDown} title="Drag to tune" aria-hidden="true" style={{ position: "relative", width: "48px", height: "48px", borderRadius: "50%", cursor: "grab", touchAction: "none", border: "1px solid #0B0B0B", boxSizing: "border-box", transform: `rotate(${v.knobRot})` }}>
                  <span style={{ position: "absolute", left: "50%", top: "5px", width: "7px", height: "7px", marginLeft: "-3.5px", borderRadius: "50%", background: "#E5322B" }}></span>
                </div>
                <button type="button" onClick={v.seekPrev} className="pg-h-yellow" style={{ all: "unset", cursor: "pointer", height: "48px", borderRadius: "999px", background: "#EFEFEC", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: "14px", fontWeight: "500", transition: "background .25s" }}>← Seek</button>
                <button type="button" onClick={v.toggleScan} aria-pressed={v.scan} style={{ all: "unset", cursor: "pointer", height: "48px", borderRadius: "999px", background: v.scan ? "#0B0B0B" : "#FCEB3F", color: v.scan ? "#FCEB3F" : "#0B0B0B", display: "flex", alignItems: "center", justifyContent: "center", gap: "9px", fontSize: "14px", fontWeight: "500", transition: "background .25s" }}>
                  <Eq on={v.scan} h={13} />
                  {v.scanTxt}
                </button>
                <button type="button" onClick={v.seekNext} className="pg-h-yellow" style={{ all: "unset", cursor: "pointer", height: "48px", borderRadius: "999px", background: "#EFEFEC", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: "14px", fontWeight: "500", transition: "background .25s" }}>Seek →</button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Guide: band filters beside the line-up */}
      <section style={{ padding: "90px 40px 100px", display: "grid", gridTemplateColumns: "minmax(0,3fr) minmax(0,9fr)", gap: "40px" }}>
        <div style={{ alignSelf: "start", display: "flex", flexDirection: "column", gap: "28px" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: "14px", paddingTop: "10px", borderTop: "1px solid #0B0B0B", ...LABEL }}>
            <span style={{ color: "#E5322B" }}>Guide</span>
            <span>Tonight’s line‑up</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <span style={{ ...LABEL, color: "#6E6E69" }}>Filter by band</span>
            <Bands v={v} />
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", alignSelf: "start", gap: "0 32px", borderBottom: "1px solid #0B0B0B1F" }}>
          {v.guide.map((g) => (
            <button key={g.key} type="button" onClick={g.onTune} className={g.on ? undefined : "pg-h-white"} style={{ all: "unset", cursor: "pointer", display: "grid", gridTemplateColumns: "48px 72px minmax(0,1fr) auto", gap: "14px", alignItems: "center", padding: "12px 10px", borderTop: "1px solid #0B0B0B1F", background: g.bg, transition: "background .25s" }}>
              <span style={{ fontFamily: "'Geist Mono',monospace", fontSize: "13px", color: g.fc }}>{g.f}</span>
              <span style={{ position: "relative", width: "72px", height: "50px", borderRadius: "8px", overflow: "hidden", background: "#E2E2DE" }}>
                <span style={{ position: "absolute", inset: "0", display: "grid", placeItems: "center", fontFamily: "'Geist Mono',monospace", fontSize: "10px", color: "#6E6E69" }}>{g.n}</span>
                <StationMedia s={g} thumb />
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                <span style={{ fontSize: "16px", fontWeight: "500", letterSpacing: "-.015em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{g.t}</span>
                <span style={{ fontSize: "12.5px", color: "#6E6E69", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{g.type} · {g.y}</span>
              </span>
              <span style={{ fontSize: "12px", fontWeight: "500", whiteSpace: "nowrap", color: g.lc }}>{g.live}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Ticker (same strip as the home page) */}
      <div aria-hidden="true" style={{ height: "56px", overflow: "hidden", whiteSpace: "nowrap", background: "#0B0B0B", color: "#EFEFEC", display: "flex", alignItems: "center" }}>
        <div style={{ display: "inline-flex", animation: "mq 60s linear infinite", ...LABEL, fontSize: "12px", letterSpacing: ".06em" }}>
          {[0, 1, 2, 3].map((k) => (
            <span key={k} style={{ paddingRight: "40px" }}>
              {TICKER.map((t) => (
                <React.Fragment key={t}>{t + " "}<span style={{ color: "#FCEB3F" }}>/</span>{" "}</React.Fragment>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* Footer (same as the case studies) */}
      <footer style={{ background: "#0B0B0B", color: "#FFFFFF", padding: "56px 40px 28px", display: "flex", flexDirection: "column", gap: "48px", borderTop: "1px solid #FFFFFF1F" }}>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,6fr) minmax(0,6fr)", gap: "40px", alignItems: "end" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <span style={{ ...LABEL, color: "#FCEB3F" }}>Request a song?</span>
            <span style={{ ...DISPLAY, letterSpacing: "-.055em", fontSize: "44px", lineHeight: "1.05" }}>
              {"Got an idea worth a frequency? "}
              <span style={{ fontStyle: "italic" }}>Let’s make it.</span>
            </span>
          </div>
          <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
            <a href="mailto:aayushipatel2002@gmail.com?subject=Playground" style={{ height: "56px", padding: "0 10px 0 24px", borderRadius: "999px", background: "#FCEB3F", color: "#0B0B0B", textDecoration: "none", display: "flex", alignItems: "center", gap: "18px", fontSize: "15px", fontWeight: "500" }}>
              {"Get in touch "}
              <span style={{ width: "38px", height: "38px", borderRadius: "50%", background: "#0B0B0B", color: "#FCEB3F", display: "grid", placeItems: "center" }}>
                <svg width="14" height="14" viewBox="0 0 100 100" style={{ display: "block" }}>
                  <path d="M14 14 L84 84 M84 34 L84 84 L34 84" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="square"></path>
                </svg>
              </span>
            </a>
            <a className="dh8" href="index.html#work" style={{ height: "56px", padding: "0 24px", borderRadius: "999px", background: "#FFFFFF14", color: "#FFFFFF", textDecoration: "none", display: "flex", alignItems: "center", fontSize: "15px", fontWeight: "500" }}>
              See case studies →
            </a>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "14px", borderTop: "1px solid #FFFFFF26", ...LABEL, color: "#FFFFFF99" }}>
          <a href="index.html" style={{ color: "#FFFFFF" }}>← Back to home</a>
          <span>Playground — Side projects</span>
          <span>© 2026 Aayushi Patel</span>
        </div>
      </footer>

      {v.isOpen && <FullView v={v} />}
    </div>
  );
}

function FullView({ v }) {
  return (
    <div role="dialog" aria-modal="true" aria-label={v.cur.t} style={{ position: "fixed", inset: "0", zIndex: "50", display: "flex", justifyContent: "center", padding: "28px", boxSizing: "border-box", background: "rgba(11,11,11,.92)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" }}>
      <button type="button" onClick={v.close} aria-label="Close" tabIndex={-1} style={{ all: "unset", position: "absolute", inset: "0", cursor: "zoom-out" }}></button>
      <div style={{ position: "relative", width: "100%", maxWidth: "1400px", display: "grid", gridTemplateColumns: "minmax(0,1fr) 340px", gap: "12px" }}>
        <div style={{ position: "relative", borderRadius: "20px", overflow: "hidden", background: "#0B0B0B" }}>
          <StationMedia s={v.cur} fit="contain" />
        </div>
        <div style={{ position: "relative", borderRadius: "20px", background: "#FCEB3F", padding: "26px", display: "flex", flexDirection: "column", gap: "18px", overflow: "auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: "'Geist Mono',monospace", fontSize: "13px" }}>{v.cur.f} MHz</span>
            <button type="button" data-pg-close onClick={v.close} aria-label="Close" className="pg-h-red" style={{ all: "unset", cursor: "pointer", width: "40px", height: "40px", borderRadius: "50%", background: "#0B0B0B", color: "#FCEB3F", display: "grid", placeItems: "center", fontSize: "16px" }}>✕</button>
          </div>
          <span style={LABEL}>
            <span style={{ color: "#E5322B" }}>Station {v.cur.n}</span>
            {` · ${v.cur.type} · ${v.cur.y}`}
          </span>
          <h2 style={{ margin: "0", ...DISPLAY, fontSize: "48px", lineHeight: ".95", letterSpacing: "-.055em" }}>{v.cur.t}</h2>
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.5" }}>{v.cur.d}</p>
          <span style={{ fontSize: "14px", paddingTop: "14px", borderTop: "1px solid #0B0B0B" }}>Made with {v.cur.tools}</span>
          <div style={{ marginTop: "auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
            <button type="button" onClick={v.seekPrev} className="pg-h-ink" style={{ all: "unset", cursor: "pointer", height: "52px", borderRadius: "999px", background: "#FFFFFF", display: "grid", placeItems: "center", fontSize: "14px", fontWeight: "500" }}>← Prev station</button>
            <button type="button" onClick={v.seekNext} className="pg-h-red" style={{ all: "unset", cursor: "pointer", height: "52px", borderRadius: "999px", background: "#0B0B0B", color: "#FFFFFF", display: "grid", placeItems: "center", fontSize: "14px", fontWeight: "500" }}>Next station →</button>
          </div>
        </div>
      </div>
    </div>
  );
}
