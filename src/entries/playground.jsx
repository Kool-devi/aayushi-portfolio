import { mount } from '../app/mount.jsx';

mount({
  desktop: () => import('../pages/PlaygroundDesktop.jsx'),
  mobile: () => import('../pages/PlaygroundMobile.jsx'),
});
