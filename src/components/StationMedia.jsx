// A Playground station's picture: its video, its image, or (until the media is added) a
// placeholder. Station media is set in src/logic/playgroundStations.js.
import React from 'react';

const fill = { position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' };

export default function StationMedia({ s, fit: fitProp, thumb = false, bg: bgProp, compact = false, small = false }) {
  // a station can ask to be shown whole (fit: 'contain'), on phones only (fitSmall), on its own
  // backdrop colour (bg), or on a backdrop image made from its own edges (backdrop + ar, the
  // visual's width / height; see scripts/edge-backdrop.py) for textured backgrounds
  const fit = fitProp || (small && s.fitSmall) || s.fit || 'cover';
  const edge = fit === 'contain' && s.backdrop && s.ar;
  const bg = edge ? 'transparent' : s.bg || bgProp || '#0B0B0B';
  // the backdrop holds the visual in its middle third, so it is drawn at 3× the visual's
  // on-screen box (container query units give that box's size)
  const backdrop = edge && (
    <img src={s.backdrop} alt="" aria-hidden="true" style={{ position: 'absolute', left: '50%', top: '50%', width: `calc(3 * min(100cqw, 100cqh * ${s.ar}))`, height: `calc(3 * min(100cqw / ${s.ar}, 100cqh))`, maxWidth: 'none', transform: 'translate(-50%, -50%)', pointerEvents: 'none' }} />
  );
  const frame = (child) => edge ? <span style={{ ...fill, containerType: 'size', overflow: 'hidden' }}>{backdrop}{child}</span> : child;
  if (s.video) {
    // the list shows the poster still (a few KB) rather than loading the video itself
    if (thumb) {
      return s.poster
        ? <img src={s.poster} alt="" loading="lazy" decoding="async" style={{ ...fill, objectFit: 'cover', pointerEvents: 'none' }} />
        : <video key={s.video} src={s.video + '#t=0.1'} muted playsInline preload="metadata" aria-hidden="true" style={{ ...fill, objectFit: 'cover', pointerEvents: 'none' }} />;
    }
    const src = (small && s.videoSmall) || s.video; // phones get the lighter copy
    return frame(<video key={src} src={src} poster={s.poster || undefined} autoPlay muted loop playsInline preload="auto" aria-label={s.t} style={{ ...fill, objectFit: fit, background: bg }} />);
  }
  if (s.image) {
    const img = <img key={s.image} src={s.image} alt={thumb ? '' : s.t} loading={thumb ? 'lazy' : undefined} decoding="async" style={{ ...fill, objectFit: thumb ? 'cover' : fit, background: thumb ? undefined : bg, pointerEvents: thumb ? 'none' : undefined }} />;
    return thumb ? img : frame(img);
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
