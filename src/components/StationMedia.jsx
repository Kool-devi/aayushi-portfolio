// A Playground station's picture: its video, its image, or (until the media is added) a
// placeholder. Station media is set in src/logic/playgroundStations.js.
import React from 'react';

const fill = { position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' };

export default function StationMedia({ s, fit = 'cover', thumb = false, bg = '#0B0B0B', compact = false }) {
  if (s.video) {
    return thumb ? (
      // a still of the first frame: no autoplay in the list
      <video key={s.video} src={s.video + '#t=0.1'} poster={s.poster || undefined} muted playsInline preload="metadata" aria-hidden="true" style={{ ...fill, objectFit: 'cover', pointerEvents: 'none' }} />
    ) : (
      <video key={s.video} src={s.video} poster={s.poster || undefined} autoPlay muted loop playsInline preload="auto" aria-label={s.t} style={{ ...fill, objectFit: fit, background: bg }} />
    );
  }
  if (s.image) {
    return <img key={s.image} src={s.image} alt={thumb ? '' : s.t} loading={thumb ? 'lazy' : undefined} decoding="async" style={{ ...fill, objectFit: thumb ? 'cover' : fit, pointerEvents: thumb ? 'none' : undefined }} />;
  }
  if (thumb) return null; // the list shows the frequency instead
  return (
    <span role="img" aria-label={`${s.t}, image coming soon`} style={{ ...fill, background: '#DCDBD7', display: 'grid', placeItems: 'center' }}>
      <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: compact ? '6px' : '10px', textAlign: 'center', padding: '0 24px' }}>
        <span style={{ fontFamily: "'Funnel Sans',sans-serif", fontWeight: 400, fontSize: compact ? '40px' : '64px', lineHeight: '.9', letterSpacing: '-.06em', color: '#0B0B0B' }}>{s.f}</span>
        <span style={{ fontFamily: "'Geist',sans-serif", fontWeight: 500, fontSize: '10.5px', lineHeight: 1.35, letterSpacing: '.02em', textTransform: 'uppercase', color: '#6E6E69' }}>Station {s.n} · Coming soon</span>
      </span>
    </span>
  );
}
