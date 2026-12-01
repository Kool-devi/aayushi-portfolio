// Pieces of the Playground radio shared by the desktop and mobile views.
import React from 'react';

const LABEL = { fontFamily: "'Geist',sans-serif", fontWeight: "500", fontSize: "10.5px", lineHeight: "1.35", letterSpacing: ".02em", textTransform: "uppercase" };

export function OnAir({ small = false }) {
  return (
    <span style={{ flex: "none", display: "flex", alignItems: "center", gap: "8px", height: small ? "30px" : "34px", padding: small ? "0 12px" : "0 14px", boxSizing: "border-box", borderRadius: "999px", background: "#0B0B0B", color: "#FFFFFF", fontSize: small ? "12px" : "13px", fontWeight: "500", whiteSpace: "nowrap" }}>
      <span className="pg-onair" style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#E5322B" }}></span>
      On air
    </span>
  );
}

// The tuning window: a dark, recessed slot with the scale, the station markers and the needle.
// `pad` keeps the scale's ends clear of the rounded edges; `rows` staggers the markers on narrow
// windows so neighbouring stations don't overlap.
export function Dial({ v, height, pad, rows = 1, small = false }) {
  const chipH = small ? 19 : 22;
  const chipTop = small ? 7 : 14;
  const line = rows > 1 ? chipTop + chipH * 2 + 6 : chipTop + chipH + 12;
  return (
    <div ref={v.wheelRef} data-lenis-prevent onPointerDown={v.onBandDown} onKeyDown={v.onDialKey} tabIndex={0} role="slider" aria-label="Tuning dial" aria-valuemin={88} aria-valuemax={108} aria-valuenow={v.f} aria-valuetext={v.dialText}
      style={{ position: "relative", height: height + "px", padding: `0 ${pad}px`, borderRadius: "999px", overflow: "hidden", cursor: "ew-resize", touchAction: "none", userSelect: "none", background: "linear-gradient(180deg, #1E1E1C 0%, #0B0B0B 38%, #0B0B0B 70%, #1A1A18 100%)", boxShadow: "inset 0 3px 10px rgba(0,0,0,.75), inset 0 -1px 0 rgba(255,255,255,.08)" }}>
      <div ref={v.bandRef} style={{ position: "relative", height: "100%" }}>
        {v.stations.map((s) => (
          <button key={s.n} type="button" tabIndex={-1} onClick={s.onTune} onPointerDown={s.stop} title={s.t} aria-label={`Tune to ${s.t}`} className={s.on ? undefined : "pg-h-white"}
            style={{ all: "unset", cursor: "pointer", position: "absolute", left: s.x, top: (chipTop + (rows > 1 && s.i % 2 ? chipH + 4 : 0)) + "px", transform: "translateX(-50%)", height: chipH + "px", minWidth: small ? "24px" : "26px", padding: small ? "0 5px" : "0 6px", boxSizing: "border-box", borderRadius: "999px", display: "grid", placeItems: "center", background: s.on ? "#E5322B" : "rgba(255,255,255,.14)", color: s.on ? "#FFFFFF" : "rgba(255,255,255,.85)", ...LABEL, fontSize: small ? "9.5px" : "10px", transition: "background .2s, color .2s" }}>
            {s.n}
          </button>
        ))}
        <div style={{ position: "absolute", left: "0", right: "0", top: line + "px", height: "1px", background: "rgba(255,255,255,.45)", pointerEvents: "none" }}></div>
        <div style={{ position: "absolute", left: "0", right: "0", top: (line + 1) + "px", height: "8px", pointerEvents: "none" }}>
          {v.ticks.map((t, i) => <span key={i} style={{ position: "absolute", left: t.x, top: "0", width: "1px", height: t.h, background: "#FFFFFF" + t.a }}></span>)}
        </div>
        <div aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: small ? "5px" : "10px", height: "12px", pointerEvents: "none", ...LABEL, fontSize: small ? "9px" : "10px", color: "rgba(255,255,255,.55)" }}>
          {(small ? v.numsM : v.nums).map((n) => <span key={n.t} style={{ position: "absolute", left: n.x, transform: "translateX(-50%)" }}>{n.t}</span>)}
        </div>
        <div style={{ position: "absolute", top: "6px", bottom: "6px", left: v.needleX, width: "2px", marginLeft: "-1px", background: "#E5322B", boxShadow: "0 0 10px 1px rgba(229,50,43,.75)", pointerEvents: "none", zIndex: "1" }}></div>
      </div>
      {/* glass */}
      <div style={{ position: "absolute", inset: "0", borderRadius: "inherit", background: "linear-gradient(180deg, rgba(255,255,255,.08), transparent 42%)", pointerEvents: "none", zIndex: "2" }}></div>
    </div>
  );
}

export function Bands({ v, scroll = false }) {
  return (
    <div role="group" aria-label="Filter by band" style={{ display: "flex", alignItems: "center", gap: "4px", flexWrap: scroll ? "nowrap" : "wrap", ...(scroll ? { overflowX: "auto", scrollbarWidth: "none", margin: "0 -20px", padding: "0 20px" } : { margin: "0 -14px" }) }}>
      {v.bands.map((b) => (
        <button key={b.t} type="button" aria-pressed={b.on} onClick={b.onPick} className={b.on || scroll ? undefined : "pg-h-white"} style={{ all: "unset", cursor: "pointer", flex: "none", whiteSpace: "nowrap", height: "36px", padding: "0 14px", borderRadius: "999px", background: b.on ? "#0B0B0B" : "transparent", color: b.on ? "#FFFFFF" : "#0B0B0B", display: "flex", alignItems: "center", gap: "7px", fontSize: "13px", fontWeight: "500", letterSpacing: "-.01em", transition: "background .25s, color .25s" }}>
          {b.t}
          <span style={{ fontSize: "10px", color: b.on ? "#FCEB3F" : "#E5322B" }}>{b.c}</span>
        </button>
      ))}
    </div>
  );
}
