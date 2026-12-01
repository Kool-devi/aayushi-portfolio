// Three little equaliser bars that bounce while the Playground radio is scanning.
import React from 'react';

export default function Eq({ on, h }) {
  const bar = (dur, delay) => ({ width: "3px", height: h + "px", background: "currentColor", transformOrigin: "bottom", animation: on ? `pg-eq ${dur}s ease-in-out ${delay}s infinite` : "none" });
  return (
    <span aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: "2px", height: h + "px" }}>
      <span style={bar(0.7, 0)}></span>
      <span style={bar(0.9, 0.15)}></span>
      <span style={bar(0.6, 0.3)}></span>
    </span>
  );
}
