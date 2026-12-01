// Playground stations: one entry per side project, in order along the dial (88–108 MHz).
// Names and copy are placeholders for now.
//
// Media for each station: set ONE of these, or leave both empty to show a placeholder.
//   image: a still, e.g. 'Mockups/Playground/music-player.webp'   (about 1920×1440, cropped to fill)
//   video: a silent MP4, e.g. 'Videos/Playground/music-player.mp4' (H.264, about 1600px wide)
//          videoSmall: optional smaller copy for phones (about 960px wide)
//          poster: a still shown while the video loads, also used as the line-up thumbnail
//   fit: 'contain' shows the whole visual instead of cropping it to fill the screen; set bg to
//        the visual's own edge colour so the leftover space blends in (e.g. fit: 'contain', bg: '#262626')
// Paths are relative to the site root, like the case studies' Mockups/ and Videos/ folders.
// `f` is the station's frequency; keep them at least ~1.4 apart so the dial can tell them apart.
export const STATIONS = [
  { f: 88.6, t: 'Obsidian Ed-Tech', type: 'UI', y: '2025', tools: 'Figma', d: '', image: '', video: 'Videos/Playground/obsidian-edtech.mp4', videoSmall: 'Videos/Playground/obsidian-edtech-mobile.mp4', poster: 'Videos/Playground/obsidian-edtech.webp', fit: 'contain', bg: '#262626' },
  { f: 90.2, t: 'Tread Command', type: 'Motion', y: '2025', tools: 'After Effects', d: '', image: '', video: 'Videos/Playground/tread-command.mp4', videoSmall: 'Videos/Playground/tread-command-mobile.mp4', poster: 'Videos/Playground/tread-command.webp', fit: 'contain', bg: '#FFFFFF' },
  { f: 91.7, t: 'Salesmate Marketing Visuals', type: 'Branding', y: '2024', tools: 'Illustrator', d: '', image: '', video: 'Videos/Playground/salesmate-marketing.mp4', videoSmall: 'Videos/Playground/salesmate-marketing-mobile.mp4', poster: 'Videos/Playground/salesmate-marketing.webp' },
  { f: 93.4, t: 'Desk objects', type: '3D', y: '2024', tools: 'Spline', d: 'Soft 3D renders of everyday desk things.', image: '', video: '', poster: '' },
  { f: 95.1, t: 'Type study 01', type: 'Poster', y: '2023', tools: 'Figma', d: 'One word, one weekend, as many layouts as possible.', image: '', video: '', poster: '' },
  { f: 96.8, t: 'Plant care app', type: 'UI', y: '2023', tools: 'Figma · ProtoPie', d: 'A concept that turns watering reminders into a ritual.', image: '', video: '', poster: '' },
  { f: 98.3, t: 'Toggle playground', type: 'Motion', y: '2025', tools: 'Rive', d: 'Micro‑interactions for the most humble control.', image: '', video: '', poster: '' },
  { f: 99.9, t: 'Halifax streets', type: 'Illustration', y: '2024', tools: 'Procreate', d: 'Quick sketches of the city I live in.', image: '', video: '', poster: '' },
  { f: 101.4, t: 'Icon set', type: 'UI', y: '2022', tools: 'Figma', d: 'A 48‑glyph line icon family on a 24px grid.', image: '', video: '', poster: '' },
  { f: 103.0, t: 'Tea tins', type: 'Branding', y: '2022', tools: 'Illustrator', d: 'Packaging exploration for a loose‑leaf tea range.', image: '', video: '', poster: '' },
  { f: 104.7, t: 'Dark‑mode dashboard', type: 'UI', y: '2026', tools: 'Figma', d: 'Testing density and contrast in a data‑heavy view.', image: '', video: '', poster: '' },
  { f: 106.5, t: 'Kinetic poster', type: 'Poster', y: '2026', tools: 'Figma · AE', d: 'A type poster that moves with the beat.', image: '', video: '', poster: '' },
];
