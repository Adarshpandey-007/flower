export type BouquetVibeId = 'empty' | 'romance' | 'meadow' | 'twilight' | 'ivory' | 'wildflower';

export interface BouquetVibe {
  id: BouquetVibeId;
  title: string;
  subtitle: string;
  ribbonColor: string;
  ribbonShade: string;
  ribbonInk: string;
  ribbonFilter: string;
  auraColor: string;
  washPrimary: string;
  washSecondary: string;
}

const LETTER_FAMILY: Record<string, Exclude<BouquetVibeId, 'empty' | 'wildflower'>> = {
  A: 'romance',
  C: 'romance',
  K: 'romance',
  P: 'romance',
  R: 'romance',
  T: 'romance',
  Z: 'romance',
  D: 'meadow',
  F: 'meadow',
  S: 'meadow',
  U: 'meadow',
  Y: 'meadow',
  B: 'twilight',
  E: 'twilight',
  H: 'twilight',
  I: 'twilight',
  O: 'twilight',
  V: 'twilight',
  W: 'twilight',
  X: 'twilight',
  G: 'ivory',
  J: 'ivory',
  L: 'ivory',
  M: 'ivory',
  N: 'ivory',
  Q: 'ivory',
};

const VIBES: Record<BouquetVibeId, BouquetVibe> = {
  empty: {
    id: 'empty',
    title: 'Botanical Folio',
    subtitle: 'Select letters below to compose a custom arrangement',
    ribbonColor: '#8f464e',
    ribbonShade: '#692f36',
    ribbonInk: '#fffcf5',
    ribbonFilter: 'none',
    auraColor: 'rgba(186, 150, 114, 0.14)',
    washPrimary: 'rgba(202, 166, 126, 0.16)',
    washSecondary: 'rgba(176, 146, 118, 0.12)',
  },
  romance: {
    id: 'romance',
    title: 'Velvet Romance',
    subtitle: 'Crimson & blush petals tied in claret silk',
    ribbonColor: '#8c3946',
    ribbonShade: '#63222d',
    ribbonInk: '#fffcf5',
    ribbonFilter: 'sepia(0.62) hue-rotate(-38deg) saturate(2.45) brightness(0.66)',
    auraColor: 'rgba(196, 86, 102, 0.14)',
    washPrimary: 'rgba(204, 102, 118, 0.17)',
    washSecondary: 'rgba(222, 154, 146, 0.13)',
  },
  meadow: {
    id: 'meadow',
    title: 'Sunlit Meadow',
    subtitle: 'Golden & copper blooms bound in honeyed silk',
    ribbonColor: '#9c6c25',
    ribbonShade: '#6f4a14',
    ribbonInk: '#fffcf5',
    ribbonFilter: 'sepia(0.76) hue-rotate(-4deg) saturate(2.15) brightness(0.82)',
    auraColor: 'rgba(220, 165, 62, 0.16)',
    washPrimary: 'rgba(224, 174, 78, 0.18)',
    washSecondary: 'rgba(198, 128, 72, 0.13)',
  },
  twilight: {
    id: 'twilight',
    title: 'Twilight Herbarium',
    subtitle: 'Violet & indigo stems dressed in dusk silk',
    ribbonColor: '#56497a',
    ribbonShade: '#392f57',
    ribbonInk: '#fffcf5',
    ribbonFilter: 'sepia(0.48) hue-rotate(202deg) saturate(1.9) brightness(0.66)',
    auraColor: 'rgba(118, 106, 178, 0.15)',
    washPrimary: 'rgba(130, 116, 186, 0.17)',
    washSecondary: 'rgba(104, 134, 182, 0.13)',
  },
  ivory: {
    id: 'ivory',
    title: 'Porcelain Conservatory',
    subtitle: 'Ivory & pearl blossoms gathered in sage silk',
    ribbonColor: '#4c6950',
    ribbonShade: '#324a35',
    ribbonInk: '#fffcf5',
    ribbonFilter: 'sepia(0.48) hue-rotate(68deg) saturate(1.55) brightness(0.76)',
    auraColor: 'rgba(128, 164, 134, 0.15)',
    washPrimary: 'rgba(132, 168, 138, 0.17)',
    washSecondary: 'rgba(202, 186, 152, 0.14)',
  },
  wildflower: {
    id: 'wildflower',
    title: 'Atelier Wildflower',
    subtitle: 'Eclectic garden medley tied in terracotta silk',
    ribbonColor: '#8d4c3c',
    ribbonShade: '#623125',
    ribbonInk: '#fffcf5',
    ribbonFilter: 'sepia(0.64) hue-rotate(-20deg) saturate(2.05) brightness(0.72)',
    auraColor: 'rgba(198, 128, 86, 0.15)',
    washPrimary: 'rgba(206, 132, 92, 0.17)',
    washSecondary: 'rgba(156, 138, 174, 0.12)',
  },
};

export function analyzeBouquetVibe(name: string): BouquetVibe {
  const letters = name
    .toUpperCase()
    .split('')
    .filter((ch) => Boolean(LETTER_FAMILY[ch]));

  if (letters.length === 0) return VIBES.empty;

  const counts: Record<Exclude<BouquetVibeId, 'empty' | 'wildflower'>, number> = {
    romance: 0,
    meadow: 0,
    twilight: 0,
    ivory: 0,
  };

  for (const ch of letters) {
    counts[LETTER_FAMILY[ch]] += 1;
  }

  const activeFamilies = (Object.keys(counts) as Array<keyof typeof counts>).filter(
    (k) => counts[k] > 0
  );

  // If 3+ distinct color moods appear and none dominates strongly, celebrate the wildflower medley
  const sorted = [...activeFamilies].sort((a, b) => counts[b] - counts[a]);
  const top = sorted[0];
  const topRatio = counts[top] / letters.length;

  if (activeFamilies.length >= 3 && topRatio < 0.52) {
    return VIBES.wildflower;
  }

  return VIBES[top];
}
