// The first screen ("fold") of a page, in the page's design px: the window's height divided by
// the zoom the page is scaled with (see app/mount.jsx), plus the page's width in design px.
// Phones keep the value while their toolbars slide in and out, so the layout doesn't jump;
// it only updates when the width changes (rotation, resizing) or the height changes a lot.
import { useEffect, useState } from 'react';

const MOBILE_W = 388;
const MOBILE_MAX = 560;
const DESKTOP_W = 1278;

function measure(mobile) {
  const w = document.documentElement.clientWidth || window.innerWidth;
  const h = document.documentElement.clientHeight || window.innerHeight;
  const zoom = mobile ? Math.min(w, MOBILE_MAX) / MOBILE_W : w / DESKTOP_W;
  return { w, h, height: h / zoom, width: w / zoom };
}

export default function useFold(mobile) {
  const [fold, setFold] = useState(() => measure(mobile));
  useEffect(() => {
    const on = () => setFold((prev) => {
      const next = measure(mobile);
      if (mobile && next.w === prev.w && Math.abs(next.h - prev.h) < 150) return prev;
      return next;
    });
    on();
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, [mobile]);
  return fold;
}
