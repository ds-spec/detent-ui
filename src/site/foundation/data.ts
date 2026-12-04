export type Status = 'open' | 'locked'

export type Decision = { q: string; context: string; status: Status; answer?: string }

export type PageInfo = { slug: string; title: string; line: string; step: number }

export const GROUPS: { name: string; pages: PageInfo[] }[] = [
  {
    name: 'Foundations',
    pages: [
      { slug: 'philosophy', title: 'Philosophy', line: 'What Detent is trying to be, and what it avoids.', step: 1 },
      { slug: 'colors', title: 'Colors', line: 'Ink, accent and the semantic colours, read live from the tokens.', step: 2 },
      { slug: 'surfaces', title: 'Surfaces', line: 'Every background a component can sit on.', step: 3 },
      { slug: 'radius', title: 'Radius', line: 'One corner scale: 4, 6, 8 and 12.', step: 3 },
      { slug: 'elevation', title: 'Elevation', line: 'Hairlines and shadows, from border to modal.', step: 3 },
      { slug: 'motion', title: 'Motion', line: 'Springs, durations and when to move at all.', step: 3 },
    ],
  },
  {
    name: 'Typography',
    pages: [
      { slug: 'font-families', title: 'Font families', line: 'Inter for everything you read, Geist Mono for the system’s voice.', step: 2 },
      { slug: 'scale', title: 'Scale', line: 'The named sizes, and the sizes components really use.', step: 2 },
      { slug: 'weights', title: 'Weights', line: 'Hierarchy comes from size and ink, not weight.', step: 2 },
      { slug: 'labels', title: 'Labels', line: 'Mono uppercase for statuses, axes and IDs.', step: 2 },
    ],
  },
  {
    name: 'Primitives',
    pages: [
      { slug: 'button', title: 'Button', line: 'One action in four weights, three sizes and every state, on the tokens locked Dec 4.', step: 5 },
      { slug: 'input', title: 'Input', line: 'Fields, text areas and the label and note around them. Same heights as Button.', step: 5 },
      { slug: 'segmented', title: 'Segmented', line: 'Pick one of a few ways to show the same thing, in place.', step: 5 },
      { slug: 'tabs', title: 'Tabs', line: 'Move between the views of one page.', step: 5 },
      { slug: 'switch', title: 'Switch', line: 'On or off, applied the moment it flips.', step: 5 },
      { slug: 'checkbox', title: 'Checkbox', line: 'A choice that waits for Save, alone or in a group.', step: 5 },
      { slug: 'kbd', title: 'Kbd', line: 'Keyboard shortcuts, taught where people already work.', step: 5 },
      { slug: 'tooltip', title: 'Tooltip', line: 'A name or a reason, on hover and keyboard focus.', step: 5 },
      { slug: 'spinner', title: 'Spinner', line: 'Waiting, shown only when the wait is real.', step: 5 },
      { slug: 'menu', title: 'Menu', line: 'The actions on a thing, a click away, complete from the keyboard.', step: 5 },
      { slug: 'dialog', title: 'Dialog', line: 'One short task, or a question about something that can’t be undone.', step: 5 },
    ],
  },
]

export const PAGES = GROUPS.flatMap((g) => g.pages)

export const PLAN = [
  { step: 1, title: 'Visual philosophy', state: 'Written in DESIGN_PHILOSOPHY.md and CREATIVITY.md. Needs your read.' },
  { step: 2, title: 'Typography and colour', state: 'Audited. Decisions open below.' },
  { step: 3, title: 'Spacing, surfaces and motion tokens', state: 'Shown here as they exist. Not audited yet.' },
  { step: 4, title: 'Interactive foundation playground', state: 'This site is the start of it.' },
  { step: 5, title: 'Three signature components', state: 'Not started.' },
  { step: 6, title: 'Component presentation', state: 'Not started.' },
]

// Counts measured from src/ on 2026-12-01 (research/foundation-audit-type-colour.md).
export const DECISIONS: Record<string, Decision[]> = {
  philosophy: [
    {
      q: 'Is the live colour orange or blue?',
      context: 'The thesis says “the orange is where the work is right now, and nothing else.” Section 7 says the one accent is true blue and means “selection, focus, live, yours, understood.”',
      status: 'locked',
      answer: 'Blue, decided Dec 4. One blue, for selection, focus, live and yours. Orange leaves the system.',
    },
    {
      q: 'Which type scale is the rule?',
      context: 'The thesis says 11 / 12 / 13 / 14 / 15 plus one display size. Section 6 adds 10px mono, 17–20 leads, 56–72 hero numerals and site sizes up to 64.',
      status: 'open',
    },
  ],
  colors: [
    {
      q: 'Orange, blue, or both with separate jobs?',
      context: 'PixelGlyph uses var(--signal, #ff6a1f) and --signal is never defined. Oranges in use: #ff6a1f, #ff5a1f, #ff6a13, #f97316, #ff7a1a. Blues: #3d6dff (site), #3a5bf6 (product), #3b82f6 hardcoded 54 times.',
      status: 'locked',
      answer: 'Blue only, decided Dec 4. Light #3d6dff, dark #5b8cff. Every hardcoded orange and stray blue moves to --accent.',
    },
    {
      q: 'Warm greys or cool greys?',
      context: 'The site is cool zinc (#18181b, hairlines in black). The product (.pro-app) is warm (#1c1b19, hairlines in rgb 40 32 16). Compare the two columns above.',
      status: 'locked',
      answer: 'Cool zinc, decided Dec 4. The site greys everywhere; the product’s warm greys and brown hairlines go.',
    },
    {
      q: 'Three ink steps, or four with quiet?',
      context: 'quiet (#8e8e93) is a fourth grey with 90 uses. ink-3 has 2,481 uses, ink 2,388, ink-2 987.',
      status: 'open',
    },
    {
      q: 'How far apart are ink-2 and ink-3 in dark?',
      context: 'Site dark: #a1a1a6 against #909096. Product dark: #a1a1a1 against #8f8f8f. Barely different. Switch to dark to see it.',
      status: 'open',
    },
    {
      q: 'Does the AI rainbow stay anywhere?',
      context: 'The site defines five AI hues (cyan to amber). The product remaps all of them to shades of the accent.',
      status: 'open',
    },
    {
      q: 'Keep the catalog family tints?',
      context: 'agents, data, inputs, feedback, essentials, marketing. Used for catalog tags only.',
      status: 'open',
    },
    {
      q: 'What happens to the 2,138 hardcoded hex values?',
      context: '1,873 of them are in app/preview, across 493 of 1,005 files. Some are content (logos, charts, stage art). Most are greys and accents.',
      status: 'open',
    },
  ],
  surfaces: [
    {
      q: 'How many surfaces?',
      context: '16 surface names exist: bg, surface, surface-2, surface-3, plate, card, ground, leaf, nav, paper, mount, bezel, well, shell, panel, sheet.',
      status: 'open',
    },
  ],
  radius: [
    {
      q: 'One radius scale or two?',
      context: 'The site runs chip 6 to panel 28. The product redefines the same names at 5 to 16.',
      status: 'locked',
      answer: 'One scale, decided Dec 4: chip 4, control 6, menu and panel 8, outer frame 12, switches are pills. Data marks 1–2px.',
    },
  ],
  elevation: [
    {
      q: 'Which elevations stay?',
      context: 'Six shadow tokens (border, raised, float, modal, field, field-error) plus panel-edge, leaf-edge, card-edge and card-lift. The doc says dark mode has no inset highlights, but every dark elevation has one.',
      status: 'open',
    },
  ],
  motion: [
    {
      q: 'How many springs?',
      context: 'lab/lib/motion.ts has seven: snappy, smooth, soft, release, move, data, pop. The doc names three uses: snappy, smooth and a data morph.',
      status: 'open',
    },
  ],
  button: [
    {
      q: 'Which button sizes?',
      context: 'The old Button ran 32 / 36 / 44. Linear and Interfere controls sit at 28–32 with 13px text.',
      status: 'locked',
      answer: '28 / 32 / 36, decided Dec 4, with 12 / 13 / 14px text. sm and md grow to 36 under a coarse pointer, lg to 40.',
    },
  ],
  'font-families': [
    {
      q: 'Geist or Inter?',
      context: 'The site runs on Geist. The Ask your data prototype moved to Inter with size-based tracking on Dec 3.',
      status: 'locked',
      answer: 'Inter, decided Dec 4, with cv11 and ss03 on and tracking by size: 12px 0, 13px −0.006em, 14px −0.009em, 16px −0.012em, 18px −0.015em, 24px −0.022em. Geist Mono stays for labels until decided.',
    },
  ],
  scale: [
    {
      q: 'Which steps?',
      context: '87 distinct px sizes are hardcoded. 11, 12, 13, 14 and 15 cover about 4,600 uses.',
      status: 'open',
    },
    {
      q: 'Do the half sizes go?',
      context: '12.5 (858 uses) and 13.5 (290), plus 10.5, 11.5, 14.5 and 15.5. About 1,800 uses in all.',
      status: 'open',
    },
    {
      q: 'How many display sizes?',
      context: 'Above 17px there are 20+: 18, 19, 20, 21, 22, 24, 26, 28, 30, 32, 34, 38, 40, 44, 64…',
      status: 'open',
    },
    {
      q: 'One scale or two?',
      context: 'text-body is 15px on the site and 14px inside .pro-app. Every named size shifts like this.',
      status: 'open',
    },
    {
      q: 'Which names?',
      context: 'Apple-style names (caption to display) have ~1,170 uses. Geist-style names (label-12, heading-16…) have 0 uses.',
      status: 'open',
    },
  ],
  weights: [
    {
      q: 'Only 400 and 500?',
      context: 'The doc says never 600+ inside components. In code: medium 2,057, semibold 469, normal 274, bold 37. The unused heading-16/20/24/32 tokens are 600.',
      status: 'open',
    },
  ],
  labels: [
    {
      q: 'One label size?',
      context: 'The doc says mono 10–11px, uppercase, +0.04em. In code the tracking on labels ranges from 0.04em to 0.08em, and there are 63 distinct tracking values overall.',
      status: 'open',
    },
  ],
}

export const TOP_SIZES: [number, number][] = [
  [13, 1451], [12, 1242], [14, 906], [12.5, 858], [15, 654], [11, 386], [11.5, 337], [13.5, 290],
  [16, 255], [17, 200], [10.5, 152], [14.5, 130], [22, 85], [20, 80], [19, 72], [18, 69],
  [10, 66], [24, 54], [34, 48], [26, 48], [28, 45], [15.5, 44], [40, 38], [30, 34],
]

export const WEIGHTS: [number, string, number][] = [
  [300, 'font-light', 19],
  [400, 'font-normal', 274],
  [500, 'font-medium', 2057],
  [600, 'font-semibold', 469],
  [700, 'font-bold', 37],
]
