export type FlowerArchetype =
  | 'anemone'
  | 'bell'
  | 'rose'
  | 'dahlia'
  | 'daisy'
  | 'freesia'
  | 'gardenia'
  | 'hydrangea'
  | 'iris'
  | 'jasmine'
  | 'kalmia'
  | 'lily'
  | 'magnolia'
  | 'narcissus'
  | 'orchid'
  | 'peony'
  | 'lace'
  | 'sunflower'
  | 'tulip'
  | 'violet'
  | 'wisteria'
  | 'zinnia';

export interface FlowerPalette {
  outer: string;
  inner: string;
  highlight: string;
  center: string;
  stamen: string;
  ink: string;
  stem: string;
  leaf: string;
}

export interface FlowerSpec {
  letter: string;
  name: string;
  latin: string;
  meaning: string;
  poeticNote: string;
  archetype: FlowerArchetype;
  petalCount: number;
  sizeBias: number;
  palette: FlowerPalette;
}

export const FLOWERS: Record<string, FlowerSpec> = {
  A: {
    letter: 'A',
    name: 'Anemone',
    latin: 'Anemone coronaria',
    meaning: 'Anticipation & sincere devotion',
    poeticNote: 'Velvet-centered petals that open wide to catch morning light.',
    archetype: 'anemone',
    petalCount: 8,
    sizeBias: 1.0,
    palette: {
      outer: '#d96b78',
      inner: '#f6d5d9',
      highlight: '#fff3f4',
      center: '#261e2b',
      stamen: '#d8b467',
      ink: '#43272b',
      stem: '#5b7250',
      leaf: '#6e875e',
    },
  },
  B: {
    letter: 'B',
    name: 'Bluebell',
    latin: 'Hyacinthoides non-scripta',
    meaning: 'Humility, constancy & gratitude',
    poeticNote: 'Nodding indigo bells ringing softly along an arching stem.',
    archetype: 'bell',
    petalCount: 3,
    sizeBias: 0.96,
    palette: {
      outer: '#5a73b8',
      inner: '#a3b8ec',
      highlight: '#e4ecff',
      center: '#f3dd8d',
      stamen: '#e9c868',
      ink: '#283354',
      stem: '#546d4c',
      leaf: '#69835c',
    },
  },
  C: {
    letter: 'C',
    name: 'Camellia',
    latin: 'Camellia japonica',
    meaning: 'Admiration, longing & grace',
    poeticNote: 'Sculpted porcelain layers curled with quiet poise.',
    archetype: 'rose',
    petalCount: 10,
    sizeBias: 1.04,
    palette: {
      outer: '#e89aa6',
      inner: '#fadde2',
      highlight: '#fff7f8',
      center: '#f3c669',
      stamen: '#e6ae47',
      ink: '#4e2b31',
      stem: '#4e6744',
      leaf: '#5f7b52',
    },
  },
  D: {
    letter: 'D',
    name: 'Dahlia',
    latin: 'Dahlia pinnata',
    meaning: 'Elegance, inner strength & dignity',
    poeticNote: 'Geometric tiers of sunlit terracotta and honeyed apricot.',
    archetype: 'dahlia',
    petalCount: 14,
    sizeBias: 1.08,
    palette: {
      outer: '#c95c48',
      inner: '#efb08a',
      highlight: '#fde6d2',
      center: '#8b2f24',
      stamen: '#f4c763',
      ink: '#4a201b',
      stem: '#586e48',
      leaf: '#6c8557',
    },
  },
  E: {
    letter: 'E',
    name: 'Echinacea',
    latin: 'Echinacea purpurea',
    meaning: 'Healing, resilience & warmth',
    poeticNote: 'Swept-back plum rays crowned by a copper-spined dome.',
    archetype: 'daisy',
    petalCount: 11,
    sizeBias: 0.98,
    palette: {
      outer: '#b86892',
      inner: '#e3acc9',
      highlight: '#fae6f0',
      center: '#7b4328',
      stamen: '#df9443',
      ink: '#3f2232',
      stem: '#59704b',
      leaf: '#6d875c',
    },
  },
  F: {
    letter: 'F',
    name: 'Freesia',
    latin: 'Freesia refracta',
    meaning: 'Trust, sweet friendship & innocence',
    poeticNote: 'Fragrant buttercup trumpets perched on a slender wand.',
    archetype: 'freesia',
    petalCount: 4,
    sizeBias: 0.96,
    palette: {
      outer: '#eab54a',
      inner: '#fae09a',
      highlight: '#fff9df',
      center: '#c97128',
      stamen: '#f5d26b',
      ink: '#4b3419',
      stem: '#5d764d',
      leaf: '#728d5e',
    },
  },
  G: {
    letter: 'G',
    name: 'Gardenia',
    latin: 'Gardenia jasminoides',
    meaning: 'Secret love, clarity & purity',
    poeticNote: 'Cream-white spirals with the hush of evening velvet.',
    archetype: 'gardenia',
    petalCount: 9,
    sizeBias: 1.02,
    palette: {
      outer: '#e8dfd1',
      inner: '#f9f5ee',
      highlight: '#ffffff',
      center: '#dfd0a4',
      stamen: '#d4b55c',
      ink: '#4a4337',
      stem: '#466141',
      leaf: '#55734e',
    },
  },
  H: {
    letter: 'H',
    name: 'Hydrangea',
    latin: 'Hydrangea macrophylla',
    meaning: 'Heartfelt emotion & abundance',
    poeticNote: 'A cloud of sky-washed florets gathered in soft harmony.',
    archetype: 'hydrangea',
    petalCount: 9,
    sizeBias: 1.08,
    palette: {
      outer: '#7fa1cf',
      inner: '#c6daf3',
      highlight: '#eef5ff',
      center: '#efe5b8',
      stamen: '#dfc974',
      ink: '#2d3e56',
      stem: '#57704e',
      leaf: '#6b855f',
    },
  },
  I: {
    letter: 'I',
    name: 'Iris',
    latin: 'Iris germanica',
    meaning: 'Wisdom, hope & cherished valor',
    poeticNote: 'Arching violet standards brushed with a golden beard.',
    archetype: 'iris',
    petalCount: 6,
    sizeBias: 1.04,
    palette: {
      outer: '#745aa8',
      inner: '#b9a7e2',
      highlight: '#f1ecfc',
      center: '#eab848',
      stamen: '#f4ce6a',
      ink: '#2f2348',
      stem: '#597457',
      leaf: '#6d8a69',
    },
  },
  J: {
    letter: 'J',
    name: 'Jasmine',
    latin: 'Jasminum officinale',
    meaning: 'Sweetness, grace & gentle attachment',
    poeticNote: 'Starry ivory blossoms trailing sweet night fragrance.',
    archetype: 'jasmine',
    petalCount: 5,
    sizeBias: 0.94,
    palette: {
      outer: '#efe6d8',
      inner: '#fcfaf5',
      highlight: '#ffffff',
      center: '#e5bc5b',
      stamen: '#f2d37b',
      ink: '#4b4135',
      stem: '#546f4a',
      leaf: '#67845a',
    },
  },
  K: {
    letter: 'K',
    name: 'Kalmia',
    latin: 'Kalmia latifolia',
    meaning: 'Perseverance & quiet ambition',
    poeticNote: 'Geometric rose-pink cups dotted with deep berry speckles.',
    archetype: 'kalmia',
    petalCount: 5,
    sizeBias: 0.96,
    palette: {
      outer: '#de8ca3',
      inner: '#f9dce5',
      highlight: '#fff5f8',
      center: '#8c314e',
      stamen: '#d87a96',
      ink: '#4c2130',
      stem: '#4e6748',
      leaf: '#627c5a',
    },
  },
  L: {
    letter: 'L',
    name: 'Lily',
    latin: 'Lilium candidum',
    meaning: 'Devotion, renewal & radiant beauty',
    poeticNote: 'Sweeping ivory trumpets freckled with cinnamon anthers.',
    archetype: 'lily',
    petalCount: 6,
    sizeBias: 1.08,
    palette: {
      outer: '#ebd3cf',
      inner: '#fcf3f1',
      highlight: '#ffffff',
      center: '#b76c45',
      stamen: '#c9783e',
      ink: '#4d3330',
      stem: '#56704c',
      leaf: '#6a875e',
    },
  },
  M: {
    letter: 'M',
    name: 'Magnolia',
    latin: 'Magnolia × soulangeana',
    meaning: 'Nobility, tenderness & endurance',
    poeticNote: 'Broad goblet tepals blushed rose at the base.',
    archetype: 'magnolia',
    petalCount: 7,
    sizeBias: 1.08,
    palette: {
      outer: '#d998ad',
      inner: '#f7e7ec',
      highlight: '#fffbf9',
      center: '#c9a653',
      stamen: '#b98d3c',
      ink: '#492b36',
      stem: '#665b4c',
      leaf: '#5f7653',
    },
  },
  N: {
    letter: 'N',
    name: 'Narcissus',
    latin: 'Narcissus poeticus',
    meaning: 'New beginnings & unclouded joy',
    poeticNote: 'Crisp alabaster star framing a saffron-rimmed trumpet.',
    archetype: 'narcissus',
    petalCount: 6,
    sizeBias: 0.98,
    palette: {
      outer: '#f0e7d5',
      inner: '#fdfaf3',
      highlight: '#ffffff',
      center: '#eb9e34',
      stamen: '#d45f2c',
      ink: '#463d2d',
      stem: '#5a764f',
      leaf: '#6f8d61',
    },
  },
  O: {
    letter: 'O',
    name: 'Orchid',
    latin: 'Phalaenopsis amabilis',
    meaning: 'Rare beauty, love & refinement',
    poeticNote: 'Moth-winged mauve petals guarding a spotted crimson lip.',
    archetype: 'orchid',
    petalCount: 5,
    sizeBias: 1.02,
    palette: {
      outer: '#c988b8',
      inner: '#f2d9eb',
      highlight: '#fef5fb',
      center: '#8c2b59',
      stamen: '#eab84e',
      ink: '#422038',
      stem: '#516c49',
      leaf: '#64815a',
    },
  },
  P: {
    letter: 'P',
    name: 'Peony',
    latin: 'Paeonia lactiflora',
    meaning: 'Romance, prosperity & bashful joy',
    poeticNote: 'Cloud-soft ruffled petals overflowing with blush silk.',
    archetype: 'peony',
    petalCount: 12,
    sizeBias: 1.1,
    palette: {
      outer: '#e38ca0',
      inner: '#fad4dd',
      highlight: '#fff4f6',
      center: '#f3cb6c',
      stamen: '#e3ac42',
      ink: '#4d2732',
      stem: '#55704a',
      leaf: '#68855b',
    },
  },
  Q: {
    letter: 'Q',
    name: "Queen Anne's Lace",
    latin: 'Daucus carota',
    meaning: 'Sanctuary, delicacy & quiet magic',
    poeticNote: 'Feathery ivory umbels cradling a single garnet bead.',
    archetype: 'lace',
    petalCount: 11,
    sizeBias: 0.98,
    palette: {
      outer: '#ebe4d6',
      inner: '#faf7f1',
      highlight: '#ffffff',
      center: '#6d2336',
      stamen: '#9cb085',
      ink: '#484339',
      stem: '#617a53',
      leaf: '#759164',
    },
  },
  R: {
    letter: 'R',
    name: 'Rose',
    latin: 'Rosa gallica',
    meaning: 'Timeless love & heartfelt passion',
    poeticNote: 'Velvet crimson-rose whorls folded in classic spiral.',
    archetype: 'rose',
    petalCount: 11,
    sizeBias: 1.06,
    palette: {
      outer: '#b94151',
      inner: '#e68c98',
      highlight: '#fbe3e6',
      center: '#6e1b27',
      stamen: '#e6b655',
      ink: '#40141b',
      stem: '#4e6844',
      leaf: '#607d53',
    },
  },
  S: {
    letter: 'S',
    name: 'Sunflower',
    latin: 'Helianthus annuus',
    meaning: 'Adoration, loyalty & bright warmth',
    poeticNote: 'Ochre-gold rays radiating from an umber seed spiral.',
    archetype: 'sunflower',
    petalCount: 16,
    sizeBias: 1.08,
    palette: {
      outer: '#dc9a26',
      inner: '#f6cb52',
      highlight: '#fff2ab',
      center: '#4c301c',
      stamen: '#8b572b',
      ink: '#3f2814',
      stem: '#597147',
      leaf: '#6c8757',
    },
  },
  T: {
    letter: 'T',
    name: 'Tulip',
    latin: 'Tulipa gesneriana',
    meaning: 'Perfect love & cheerful grace',
    poeticNote: 'Cupped coral-apricot petals flushed with warm rose.',
    archetype: 'tulip',
    petalCount: 5,
    sizeBias: 0.98,
    palette: {
      outer: '#df6c5c',
      inner: '#f5b09c',
      highlight: '#fee6dc',
      center: '#f2ca5c',
      stamen: '#3b2b28',
      ink: '#4b231e',
      stem: '#5b7650',
      leaf: '#6f8c61',
    },
  },
  U: {
    letter: 'U',
    name: 'Ursinia',
    latin: 'Ursinia calendulifolia',
    meaning: 'Lightheartedness & sunny spirit',
    poeticNote: 'Copper-orange daisy rays ringed with a dark halo.',
    archetype: 'daisy',
    petalCount: 12,
    sizeBias: 0.96,
    palette: {
      outer: '#df7b35',
      inner: '#f6b868',
      highlight: '#fff0c7',
      center: '#3a2217',
      stamen: '#d89b38',
      ink: '#422312',
      stem: '#59724a',
      leaf: '#6c875b',
    },
  },
  V: {
    letter: 'V',
    name: 'Violet',
    latin: 'Viola odorata',
    meaning: 'Faithfulness, modesty & fond memory',
    poeticNote: 'Velvety plum-indigo wings etched with fine nectar veins.',
    archetype: 'violet',
    petalCount: 5,
    sizeBias: 0.94,
    palette: {
      outer: '#644992',
      inner: '#aa92d4',
      highlight: '#ebe3fa',
      center: '#f4ca54',
      stamen: '#e39e2b',
      ink: '#291c3e',
      stem: '#526d49',
      leaf: '#66845a',
    },
  },
  W: {
    letter: 'W',
    name: 'Wisteria',
    latin: 'Wisteria sinensis',
    meaning: 'Devoted welcome & poetic romance',
    poeticNote: 'Drooping lavender cascades drifting like twilight mist.',
    archetype: 'wisteria',
    petalCount: 7,
    sizeBias: 1.0,
    palette: {
      outer: '#8b77bd',
      inner: '#c8bbe9',
      highlight: '#f4f0fc',
      center: '#e8cd78',
      stamen: '#d9b552',
      ink: '#33294c',
      stem: '#5b6c4c',
      leaf: '#6f825d',
    },
  },
  X: {
    letter: 'X',
    name: 'Xeranthemum',
    latin: 'Xeranthemum annuum',
    meaning: 'Eternity & cheer under every sky',
    poeticNote: 'Papery everlasting petals in dusty rose-lavender.',
    archetype: 'dahlia',
    petalCount: 12,
    sizeBias: 0.96,
    palette: {
      outer: '#b7749c',
      inner: '#e4bbd4',
      highlight: '#fcf0f7',
      center: '#8b496e',
      stamen: '#e6c069',
      ink: '#402234',
      stem: '#5d7453',
      leaf: '#728b67',
    },
  },
  Y: {
    letter: 'Y',
    name: 'Yarrow',
    latin: 'Achillea millefolium',
    meaning: 'Courage, devotion & lasting health',
    poeticNote: 'Sun-dried terracotta and gold florets woven into a flat crown.',
    archetype: 'hydrangea',
    petalCount: 9,
    sizeBias: 0.96,
    palette: {
      outer: '#d89b42',
      inner: '#f3d485',
      highlight: '#fff6d6',
      center: '#a86528',
      stamen: '#e5b94c',
      ink: '#463119',
      stem: '#5c754d',
      leaf: '#708c5f',
    },
  },
  Z: {
    letter: 'Z',
    name: 'Zinnia',
    latin: 'Zinnia elegans',
    meaning: 'Fond remembrance & lasting affection',
    poeticNote: 'Crisp double rows of coral-magenta around a starry crown.',
    archetype: 'zinnia',
    petalCount: 14,
    sizeBias: 1.0,
    palette: {
      outer: '#d6536d',
      inner: '#f29cad',
      highlight: '#ffe5ea',
      center: '#662b1c',
      stamen: '#f4cc55',
      ink: '#461a23',
      stem: '#577049',
      leaf: '#6b875b',
    },
  },
};

export const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
] as const;

export const MAX_NAME_LENGTH = 18;

export type FlowerOrientation = 'left' | 'center' | 'right';

/**
 * Flowers with dedicated Nano Banana 3-orientation stripped-stem sprites
 * (`<LETTER>-left.png`, `<LETTER>-center.png`, `<LETTER>-right.png`).
 */
export const ORIENTED_FLOWERS = new Set<string>([
  'A', 'B', 'C', 'D', 'E', 'F',
  'H', 'I', 'K', 'O', 'P', 'R',
  'S', 'T', 'U', 'V', 'W', 'X',
  'Y', 'Z',
]);

export function getFlowerSpriteUrl(
  letter: string,
  orientation: FlowerOrientation
): string {
  const ch = letter.toUpperCase();
  if (ORIENTED_FLOWERS.has(ch)) {
    return `/botanical/${ch}-${orientation}.png`;
  }
  return `/botanical/${ch}.png`;
}

