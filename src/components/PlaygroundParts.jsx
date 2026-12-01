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

// The tuning dial: a slim groove pressed into the page, with a faint scale, one dark mark per
// station and a fine red needle. Kept deliberately quiet so the station visuals lead.
export function Dial({ v, small = false }) {
  const h = small ? 34 : 38;
  return (
    <div ref={v.wheelRef} data-lenis-prevent onPointerDown={v.onBandDown} onKeyDown={v.onDialKey} tabIndex={0} role="slider" aria-label="Tuning dial" aria-valuemin={88} aria-valuemax={108} aria-valuenow={v.f} aria-valuetext={v.dialText}
      style={{ flex: "none", position: "relative", height: h + "px", padding: small ? "0 16px" : "0 24px", borderRadius: "999px", cursor: "ew-resize", touchAction: "none", userSelect: "none", background: "#E4E4E0", boxShadow: "inset 0 1px 3px rgba(0,0,0,.14), inset 0 -1px 0 rgba(255,255,255,.8)" }}>
      <div ref={v.bandRef} style={{ position: "relative", height: "100%" }}>
        {v.ticks.map((t, i) => {
          if (small && i % 5) return null; // phones: whole MHz only
          const major = i % 10 === 0;
          const th = major ? 7 : i % 5 === 0 ? 5 : 3;
          return <span key={i} style={{ position: "absolute", left: t.x, top: `calc(50% - ${th / 2}px)`, width: "1px", height: th + "px", background: major ? "#0B0B0B4D" : "#0B0B0B26", pointerEvents: "none" }}></span>;
        })}
        {v.stations.map((s) => (
          <button key={s.n} type="button" tabIndex={-1} onClick={s.onTune} onPointerDown={s.stop} title={s.t} aria-label={`Tune to ${s.t}`} className="pg-mark"
            style={{ all: "unset", cursor: "pointer", position: "absolute", left: s.x, top: "0", bottom: "0", width: "16px", marginLeft: "-8px", display: "grid", placeItems: "center" }}>
            <span style={{ display: "block", width: "2px", height: small ? "12px" : "14px", borderRadius: "1px", background: s.on ? "#E5322B" : "#0B0B0BB3", transition: "background .2s, height .2s" }}></span>
          </button>
        ))}
        <div style={{ position: "absolute", top: "5px", bottom: "5px", left: v.needleX, width: "2px", marginLeft: "-1px", borderRadius: "1px", background: "#E5322B", pointerEvents: "none" }}></div>
      </div>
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
