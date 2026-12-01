// Playground stations: one entry per side project, in order along the dial (88–108 MHz).
// t: name · type: e.g. 'UI' (also makes the band filters in the guide) · y: year ·
// tools: e.g. 'Figma' · d: one-line description. Leave any of these empty and it is simply hidden.
//
// Media for each station: set ONE of these, or leave both empty to show a placeholder.
//   image: a still, e.g. 'Mockups/Playground/music-player.webp'   (about 1920×1440, cropped to fill)
//   video: a silent MP4, e.g. 'Videos/Playground/music-player.mp4' (H.264, about 1600px wide)
//          videoSmall: optional smaller copy for phones (about 960px wide)
//          poster: a still shown while the video loads, also used as the line-up thumbnail
//   fit: 'contain' shows the whole visual instead of cropping it to fill the screen; set bg to
//        the visual's own edge colour so the leftover space blends in (e.g. fit: 'contain', bg: '#262626')
//   fitSmall: the same, for phones only
//   backdrop + ar: for textured backgrounds (fabric, marble), an image made from the visual's own
//        edges fills the leftover space instead of bg; ar is the visual's width / height. Make it with
//        python3 scripts/edge-backdrop.py <poster> <name>-edge.webp
// Paths are relative to the site root, like the case studies' Mockups/ and Videos/ folders.
// `f` is the station's frequency; keep them at least ~1.4 apart (88–108) so the dial can tell them apart.
export const STATIONS = [
  { f: 89.0, t: 'Obsidian Ed-Tech', type: '', y: '', tools: '', d: '', video: 'Videos/Playground/obsidian-edtech.mp4', videoSmall: 'Videos/Playground/obsidian-edtech-mobile.mp4', poster: 'Videos/Playground/obsidian-edtech.webp', fit: 'contain', bg: '#262626' },
  { f: 92.0, t: 'Tread Command', type: '', y: '', tools: '', d: '', video: 'Videos/Playground/tread-command.mp4', videoSmall: 'Videos/Playground/tread-command-mobile.mp4', poster: 'Videos/Playground/tread-command.webp', fit: 'contain', bg: '#FFFFFF' },
  { f: 95.0, t: 'Salesmate Marketing Visuals', type: '', y: '', tools: '', d: '', video: 'Videos/Playground/salesmate-marketing.mp4', videoSmall: 'Videos/Playground/salesmate-marketing-mobile.mp4', poster: 'Videos/Playground/salesmate-marketing.webp' },
  { f: 98.0, t: 'Fascinating Diamonds', type: '', y: '', tools: '', d: '', video: 'Videos/Playground/fascinating-diamonds.mp4', videoSmall: 'Videos/Playground/fascinating-diamonds-mobile.mp4', poster: 'Videos/Playground/fascinating-diamonds.webp', fit: 'contain', bg: '#E4E0DB', backdrop: 'Videos/Playground/fascinating-diamonds-edge.webp', ar: 2000 / 1050 },
  { f: 101.0, t: 'Databahn', type: '', y: '', tools: '', d: '', video: 'Videos/Playground/databahn.mp4', videoSmall: 'Videos/Playground/databahn-mobile.mp4', poster: 'Videos/Playground/databahn.webp', fit: 'contain', bg: '#FAFAFA', backdrop: 'Videos/Playground/databahn-edge.webp', ar: 1584 / 868 },
  { f: 104.0, t: 'Food Port', type: '', y: '', tools: '', d: '', video: 'Videos/Playground/food-port.mp4', videoSmall: 'Videos/Playground/food-port-mobile.mp4', poster: 'Videos/Playground/food-port.webp', fitSmall: 'contain', bg: '#E0DCDC', backdrop: 'Videos/Playground/food-port-edge.webp', ar: 16 / 9 },
  { f: 107.0, t: 'Dealpath', type: '', y: '', tools: '', d: '', video: 'Videos/Playground/dealpath.mp4', poster: 'Videos/Playground/dealpath.webp', fitSmall: 'contain', bg: '#F2F2F2' },
];
