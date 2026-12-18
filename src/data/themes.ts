export interface PaperTheme {
  id: string;
  label: string;
  swatch: string;
  bgStart: string;
  bgEnd: string;
  deskEdge: string;
  surface: string;
  wrapOuter: string;
  wrapInner: string;
  wrapFold: string;
  wrapFilter: string;
  ribbon: string;
  ribbonShade: string;
  ribbonInk: string;
  ink: string;
  mutedInk: string;
  border: string;
  isDark: boolean;
}

export interface WaxSealTheme {
  id: string;
  label: string;
  base: string;
  highlight: string;
  shadow: string;
  emboss: string;
}

export const PAPER_THEMES: PaperTheme[] = [
  {
    id: 'parchment',
    label: 'Cotton Parchment',
    swatch: '#f5efe2',
    bgStart: '#fbf7ee',
    bgEnd: '#e9dec7',
    deskEdge: '#dfd1b6',
    surface: '#fffdf7',
    wrapOuter: '#e3d5bc',
    wrapInner: '#f1e7d5',
    wrapFold: '#cbb899',
    wrapFilter: 'brightness(1.03) saturate(0.86)',
    ribbon: '#8f464e',
    ribbonShade: '#692f36',
    ribbonInk: '#fffcf5',
    ink: '#2b221b',
    mutedInk: '#655649',
    border: '#d4c4aa',
    isDark: false,
  },
  {
    id: 'kraft',
    label: 'Warm Kraft',
    swatch: '#d2b48c',
    bgStart: '#efe1cb',
    bgEnd: '#d9c09d',
    deskEdge: '#cbb08a',
    surface: '#faf2e4',
    wrapOuter: '#b9976d',
    wrapInner: '#d2b690',
    wrapFold: '#98774e',
    wrapFilter: 'sepia(0.32) saturate(1.22) brightness(0.91)',
    ribbon: '#4d6044',
    ribbonShade: '#35442e',
    ribbonInk: '#fffcf5',
    ink: '#281e15',
    mutedInk: '#5c4a39',
    border: '#be9f79',
    isDark: false,
  },
  {
    id: 'blush',
    label: 'Pressed Rose',
    swatch: '#eed6d6',
    bgStart: '#fbf1f1',
    bgEnd: '#ebd4d7',
    deskEdge: '#dfc2c7',
    surface: '#fff9f9',
    wrapOuter: '#dfc1c5',
    wrapInner: '#f0dde0',
    wrapFold: '#c69ea4',
    wrapFilter: 'hue-rotate(-24deg) saturate(0.96) brightness(1.02)',
    ribbon: '#7b4c57',
    ribbonShade: '#58323b',
    ribbonInk: '#fffcf5',
    ink: '#312125',
    mutedInk: '#6b5157',
    border: '#d6b6bb',
    isDark: false,
  },
  {
    id: 'sage',
    label: 'Herbarium Sage',
    swatch: '#d8e2d2',
    bgStart: '#f0f4ed',
    bgEnd: '#d8e2d1',
    deskEdge: '#c8d5bf',
    surface: '#fafcf8',
    wrapOuter: '#bcc8b3',
    wrapInner: '#d4decd',
    wrapFold: '#9aa98f',
    wrapFilter: 'hue-rotate(48deg) saturate(0.68) brightness(0.99)',
    ribbon: '#8e5745',
    ribbonShade: '#673c2e',
    ribbonInk: '#fffcf5',
    ink: '#202a20',
    mutedInk: '#516250',
    border: '#b8c5b1',
    isDark: false,
  },
  {
    id: 'midnight',
    label: 'Nocturne Velvet',
    swatch: '#222734',
    bgStart: '#222836',
    bgEnd: '#12161f',
    deskEdge: '#0d1017',
    surface: '#282f3e',
    wrapOuter: '#353d4f',
    wrapInner: '#475168',
    wrapFold: '#262c39',
    wrapFilter: 'saturate(0.32) brightness(0.42) contrast(1.16)',
    ribbon: '#c79a56',
    ribbonShade: '#987035',
    ribbonInk: '#1b150d',
    ink: '#f5efe4',
    mutedInk: '#c6beab',
    border: '#495268',
    isDark: true,
  },
];

export const WAX_SEALS: WaxSealTheme[] = [
  {
    id: 'garnet',
    label: 'Garnet Wax',
    base: '#9b333f',
    highlight: '#c65863',
    shadow: '#651b23',
    emboss: '#df8a93',
  },
  {
    id: 'gold',
    label: 'Antique Gold',
    base: '#b88a3e',
    highlight: '#dfba71',
    shadow: '#7c571c',
    emboss: '#f1d596',
  },
  {
    id: 'forest',
    label: 'Botanical Sage',
    base: '#4e694d',
    highlight: '#759472',
    shadow: '#2f442e',
    emboss: '#a2bf9f',
  },
  {
    id: 'plum',
    label: 'Mulberry Ink',
    base: '#684463',
    highlight: '#91678b',
    shadow: '#432840',
    emboss: '#ba95b5',
  },
];

export interface BouquetGiftPayload {
  n: string; // name
  p: string; // paper theme id
  s: string; // wax seal id
  to?: string;
  from?: string;
  msg?: string;
}
