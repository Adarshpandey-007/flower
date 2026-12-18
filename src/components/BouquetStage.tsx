import { forwardRef, useMemo } from 'react';
import {
  FLOWERS,
  FlowerOrientation,
  FlowerSpec,
  getFlowerSpriteUrl,
  ORIENTED_FLOWERS,
} from '../data/flowers';
import { PaperTheme, WaxSealTheme } from '../data/themes';
import { BouquetVibe } from '../utils/bouquetVibe';

export interface PlacedFlower {
  index: number;
  letter: string;
  spec: FlowerSpec;
  orientation: FlowerOrientation;
  spriteSrc: string;
  x: number;
  y: number;
  scale: number;
  rotation: number;
  depth: 'back' | 'mid' | 'front';
  zOrder: number;
}

export interface FoliagePlacement {
  src: string;
  role: 'frame' | 'accent';
  x: number;
  y: number;
  scale: number;
  rotation: number;
  flipX?: boolean;
}

export interface KoreanWrapGeometry {
  cloudW: number;
  cloudH: number;
  cloudLeft: number;
  cloudTop: number;
  tissueW: number;
  tissueH: number;
  tissueLeft: number;
  tissueTop: number;
  apronW: number;
  apronH: number;
  apronLeft: number;
  apronTop: number;
  tieX: number;
  tieY: number;
  bowW: number;
  bowTop: number;
  pocketShadowY: number;
  lowerApronClip: string;
}

interface BouquetStageProps {
  name: string;
  theme: PaperTheme;
  seal: WaxSealTheme;
  vibe: BouquetVibe;
  isFinalized: boolean;
  breezeEnabled: boolean;
  selectedIndex: number | null;
  onSelectFlower?: (item: PlacedFlower) => void;
}

const CLOUD_RATIO = 628 / 604;
const TISSUE_RATIO = 300 / 592;
const APRON_RATIO = 471 / 487;

/**
 * Computes dynamic Korean Stepped Cloud Wrap dimensions tailored to bouquet size.
 */
export function computeWrapGeometry(count: number): KoreanWrapGeometry {
  const clamped = Math.max(0, Math.min(count, 18));
  const cloudW =
    clamped === 0
      ? 336
      : clamped <= 2
      ? 332 + (clamped - 1) * 18
      : clamped <= 6
      ? 364 + (clamped - 2) * 16
      : 428 + (clamped - 6) * 4.2;

  const cloudH = cloudW * CLOUD_RATIO;
  const apronW = cloudW * 0.72;
  const apronH = apronW * APRON_RATIO;
  const bottomY = 576;
  const apronTop = bottomY - apronH;
  const apronLeft = 320 - apronW / 2;

  const cloudTop = apronTop - cloudH * 0.43;
  const cloudLeft = 320 - cloudW / 2;

  const tissueW = apronW * 0.94;
  const tissueH = tissueW * TISSUE_RATIO;
  const tissueTop = apronTop - tissueH * 0.42;
  const tissueLeft = 320 - tissueW / 2;

  const tieX = 320;
  const tieY = apronTop + apronH * 0.56;

  const bowW = Math.min(138, apronW * 0.46);
  const bowTop = apronTop + apronH * 0.48;
  const pocketShadowY = apronTop + apronH * 0.08;

  // Clip ONLY lower stems inside the apron walls using a diagonal flare above mouthY (zero horizontal shelf!)
  const toX = (px: number) => `${((px / 640) * 100).toFixed(2)}%`;
  const toY = (py: number) => `${((py / 700) * 100).toFixed(2)}%`;
  const topFlareY = apronTop - 70;
  const mouthY = apronTop + apronH * 0.16;
  const waistY = apronTop + apronH * 0.60;

  const lowerApronClip = `polygon(
    -30% -30%,
    130% -30%,
    ${toX(320 + apronW * 0.68)} ${toY(topFlareY)},
    ${toX(320 + apronW * 0.44)} ${toY(mouthY)},
    ${toX(320 + apronW * 0.20)} ${toY(waistY)},
    ${toX(320 - apronW * 0.20)} ${toY(waistY)},
    ${toX(320 - apronW * 0.44)} ${toY(mouthY)},
    ${toX(320 - apronW * 0.68)} ${toY(topFlareY)}
  )`;

  return {
    cloudW,
    cloudH,
    cloudLeft,
    cloudTop,
    tissueW,
    tissueH,
    tissueLeft,
    tissueTop,
    apronW,
    apronH,
    apronLeft,
    apronTop,
    tieX,
    tieY,
    bowW,
    bowTop,
    pocketShadowY,
    lowerApronClip,
  };
}

/**
 * Computes 4-role modular florist foliage:
 * - 'frame': Collar & arching movement greenery (Silver Dollar Eucalyptus, Plumosus Fern, Italian Ruscus, Willow Eucalyptus)
 * - 'accent': Mid-level textural & ethereal fillers (Seeded Eucalyptus, Dusty Miller, Baby's Breath) tucked between blooms
 */
export function computeFoliageLayout(count: number, wrap: KoreanWrapGeometry): FoliagePlacement[] {
  if (count === 0) return [];
  const spread = wrap.cloudW / 410;
  const topBase = wrap.apronTop - 110;

  const specs: FoliagePlacement[] = [
    // Frame & Collar (back layer behind blooms)
    {
      src: '/botanical/eucalyptus.png',
      role: 'frame',
      x: 320 - 112 * spread,
      y: topBase - 14,
      scale: 0.94 + Math.min(count, 10) * 0.01,
      rotation: -22,
    },
    {
      src: '/botanical/eucalyptus.png',
      role: 'frame',
      x: 320 + 112 * spread,
      y: topBase - 14,
      scale: 0.94 + Math.min(count, 10) * 0.01,
      rotation: 22,
      flipX: true,
    },
    {
      src: '/botanical/plumosus-fern.png',
      role: 'frame',
      x: 320 - 72 * spread,
      y: topBase - 46,
      scale: 0.96 + Math.min(count, 10) * 0.01,
      rotation: -14,
    },
    {
      src: '/botanical/plumosus-fern.png',
      role: 'frame',
      x: 320 + 72 * spread,
      y: topBase - 44,
      scale: 0.96 + Math.min(count, 10) * 0.01,
      rotation: 14,
      flipX: true,
    },
    {
      src: '/botanical/italian-ruscus.png',
      role: 'frame',
      x: 320 - 14 * spread,
      y: topBase - 58,
      scale: 0.95,
      rotation: -6,
    },
    {
      src: '/botanical/willow-eucalyptus.png',
      role: 'frame',
      x: 320 + 28 * spread,
      y: topBase - 52,
      scale: 0.94,
      rotation: 10,
      flipX: true,
    },
    // Mid-level textural contrast & ethereal Baby's Breath spot fillers
    {
      src: '/botanical/seeded-eucalyptus.png',
      role: 'accent',
      x: 320 - 78 * spread,
      y: topBase + 16,
      scale: 0.88,
      rotation: -18,
    },
    {
      src: '/botanical/dusty-miller.png',
      role: 'accent',
      x: 320 + 78 * spread,
      y: topBase + 18,
      scale: 0.86,
      rotation: 18,
      flipX: true,
    },
    {
      src: '/botanical/babysbreath.png',
      role: 'accent',
      x: 320 - 40 * spread,
      y: topBase - 24,
      scale: 0.9,
      rotation: -8,
    },
    {
      src: '/botanical/babysbreath.png',
      role: 'accent',
      x: 320 + 42 * spread,
      y: topBase - 20,
      scale: 0.88,
      rotation: 9,
      flipX: true,
    },
  ];

  return specs.slice(0, Math.min(specs.length, 4 + count));
}

/**
 * Places blooms across 3 staggered height tiers (`back`, `mid`, `front`) so nothing hides
 * behind neighbors, with front blooms resting naturally over the ruffled tissue collar.
 */
export function computeBouquetLayout(name: string): PlacedFlower[] {
  const letters = name
    .toUpperCase()
    .split('')
    .filter((ch) => Boolean(FLOWERS[ch]));

  const count = letters.length;
  if (count === 0) return [];

  const wrap = computeWrapGeometry(count);
  const apronTop = wrap.apronTop;
  const spreadW = wrap.apronW * 0.48;

  // Hand-tuned staggered presets for small bouquets (1..5): [dx, dyFromApronTop, scale, rot, depth]
  const smallPresets: Record<
    number,
    Array<[number, number, number, number, 'back' | 'mid' | 'front']>
  > = {
    1: [[0, -68, 1.12, -2, 'front']],
    2: [
      [-34, -92, 1.0, -10, 'back'],
      [34, -52, 1.04, 10, 'front'],
    ],
    3: [
      [0, -118, 1.02, 0, 'back'],
      [-52, -74, 0.98, -14, 'mid'],
      [48, -46, 1.02, 12, 'front'],
    ],
    4: [
      [-32, -124, 0.96, -8, 'back'],
      [34, -112, 0.96, 9, 'back'],
      [-56, -54, 0.96, -15, 'front'],
      [46, -42, 0.98, 13, 'front'],
    ],
    5: [
      [0, -138, 0.96, 1, 'back'],
      [-56, -100, 0.94, -14, 'mid'],
      [56, -94, 0.94, 14, 'mid'],
      [-38, -44, 0.96, -10, 'front'],
      [42, -38, 0.96, 10, 'front'],
    ],
  };

  const placed: PlacedFlower[] = letters.map((letter, index) => {
    const spec = FLOWERS[letter];
    let dx = 0;
    let dy = -70;
    let baseScale = 1;
    let rot = 0;
    let depth: 'back' | 'mid' | 'front' = 'mid';

    if (count <= 5 && smallPresets[count]) {
      const [px, py, ps, pr, d] = smallPresets[count][index];
      dx = px;
      dy = py;
      baseScale = ps;
      rot = pr;
      depth = d;
    } else {
      // 3 distinct staggered tiers so blooms nestle between neighbors without hiding
      const tier = index % 3; // 0 = back tall, 1 = mid staggered, 2 = front focal over tissue
      const itemsInTier = Math.ceil((count - tier) / 3);
      const posInTier = Math.floor(index / 3);
      const frac = itemsInTier <= 1 ? 0.5 : posInTier / (itemsInTier - 1);

      // Slightly stagger left-right symmetry between tiers so blooms fill gaps cleanly
      const tierSpan =
        tier === 0 ? spreadW * 0.88 : tier === 1 ? spreadW * 1.06 : spreadW * 0.86;
      const staggerShift = tier === 1 ? 0 : tier === 2 ? 0.06 : -0.05;
      const normX = Math.max(-1, Math.min(1, (frac - 0.5) * 2 + staggerShift));
      dx = normX * tierSpan;

      // Subtle alternating height wave within each tier so blooms never form flat horizontal lines
      const wave = ((posInTier % 2 === 0 ? -1 : 1) * 12) + ((index % 3) - 1) * 4;
      const arcLift = (1 - normX * normX) * 26;

      if (tier === 0) {
        dy = -132 - arcLift + wave;
        depth = 'back';
      } else if (tier === 1) {
        dy = -86 - arcLift * 0.8 + wave;
        depth = 'mid';
      } else {
        dy = -38 - arcLift * 0.5 + wave * 0.7;
        depth = 'front';
      }

      baseScale = Math.max(0.68, 0.94 - count * 0.013);
      rot = (dx / Math.max(100, spreadW)) * 18;
    }

    const x = 320 + dx;
    const y = apronTop + dy;

    const orientation: FlowerOrientation =
      dx < -16 ? 'left' : dx > 16 ? 'right' : 'center';
    const hasNativeOrient = ORIENTED_FLOWERS.has(letter);
    // Native curved-stem sprites only need a whisper of tilt; fallback sprites get a soft tilt
    const finalRotation = hasNativeOrient ? rot * 0.32 : rot * 0.85;

    return {
      index,
      letter,
      spec,
      orientation,
      spriteSrc: getFlowerSpriteUrl(letter, orientation),
      x,
      y,
      scale: baseScale * spec.sizeBias,
      rotation: finalRotation,
      depth,
      zOrder: y,
    };
  });

  return placed.sort((a, b) => a.zOrder - b.zOrder);
}

export const BouquetStage = forwardRef<HTMLDivElement, BouquetStageProps>(
  (
    { name, theme, seal, vibe, isFinalized, breezeEnabled, selectedIndex, onSelectFlower },
    ref
  ) => {
    const placedFlowers = useMemo(() => computeBouquetLayout(name), [name]);
    const wrap = useMemo(() => computeWrapGeometry(placedFlowers.length), [placedFlowers.length]);
    const activeFoliage = useMemo(
      () => computeFoliageLayout(placedFlowers.length, wrap),
      [placedFlowers.length, wrap]
    );

    const backAndMidFlowers = useMemo(
      () => placedFlowers.filter((f) => f.depth !== 'front'),
      [placedFlowers]
    );
    const frontFlowers = useMemo(
      () => placedFlowers.filter((f) => f.depth === 'front'),
      [placedFlowers]
    );

    const hasFlowers = placedFlowers.length > 0;
    const cleanName = name.trim().toUpperCase();

    const bowFilter = theme.isDark
      ? 'sepia(0.65) saturate(1.75) brightness(0.95) drop-shadow(0 5px 9px rgba(8, 6, 4, 0.5))'
      : `${vibe.ribbonFilter === 'none' ? '' : vibe.ribbonFilter + ' '}drop-shadow(0 5px 9px rgba(24, 14, 10, 0.28))`;

    const toPctX = (v: number) => `${(v / 640) * 100}%`;
    const toPctY = (v: number) => `${(v / 700) * 100}%`;

    const emptyShadowSpecs = useMemo(() => {
      const top = wrap.apronTop;
      return [
        { src: '/botanical/eucalyptus.png', x: 266, y: top - 96, w: 120, rot: -16, delay: '0s' },
        { src: '/botanical/R-center.png', x: 324, y: top - 88, w: 185, rot: 2, delay: '0.6s' },
        { src: '/botanical/A-left.png', x: 282, y: top - 44, w: 175, rot: -4, delay: '1.2s' },
        { src: '/botanical/L-right.png', x: 354, y: top - 44, w: 175, rot: 4, delay: '1.8s' },
      ];
    }, [wrap.apronTop]);

    const frameFoliage = useMemo(
      () => activeFoliage.filter((f) => f.role === 'frame'),
      [activeFoliage]
    );
    const accentFoliage = useMemo(
      () => activeFoliage.filter((f) => f.role === 'accent'),
      [activeFoliage]
    );

    const renderBloomSlot = (item: PlacedFlower, orderIdx: number, zBase: number) => {
      const isSelected = selectedIndex === item.index;
      const hasNative = ORIENTED_FLOWERS.has(item.letter);
      // Long-stem sprites include ~55% stem height, so a ~214px square box keeps bloom heads
      // consistent with legacy tighter crops (~154px) while plunging long stems into the wrap
      const boxPx = (hasNative ? 214 : 156) * item.scale;
      return (
        <div
          key={`bloom-${item.index}-${item.letter}`}
          className={`stage-bloom-slot depth-${item.depth}`}
          style={{
            left: toPctX(item.x),
            top: toPctY(item.y),
            width: toPctX(boxPx),
            height: toPctY(boxPx),
            zIndex: zBase + orderIdx,
            transform: `translate(-50%, -44%) rotate(${item.rotation}deg)`,
          }}
        >
          <div
            className="breeze-sway-bloom"
            style={{ animationDelay: `${((item.index % 5) * 0.55).toFixed(2)}s` }}
          >
            <button
              type="button"
              className={`stage-bloom-btn ${isSelected ? 'is-selected' : ''}`}
              style={{ animationDelay: `${Math.min(orderIdx * 36, 260)}ms` }}
              aria-label={`${item.spec.name} for letter ${item.letter}: ${item.spec.meaning}`}
              aria-pressed={isSelected}
              onClick={() => onSelectFlower?.(item)}
            >
              <img
                src={item.spriteSrc}
                alt=""
                draggable={false}
                className="stage-bloom-img"
              />
            </button>
          </div>
        </div>
      );
    };

    return (
      <div
        ref={ref}
        className={`bouquet-stage-box ${breezeEnabled ? 'has-breeze' : ''}`}
        role="img"
        aria-label={
          hasFlowers
            ? `Botanical bouquet spelling ${cleanName} with ${placedFlowers.length} flowers`
            : 'Empty botanical wrap cradling soft floral shadows waiting for letters'
        }
      >
        {/* Ambient botanical aura reflecting the bouquet's dominant floral vibe */}
        <div
          className="stage-vibe-aura"
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle at 50% 44%, ${vibe.auraColor}, transparent 68%)`,
          }}
        />

        {/* Layer 1: Wide Rounded Korean Cloud Back Paper */}
        <div
          className={`stage-wrap-layer ${hasFlowers ? '' : 'is-empty-wrap'}`}
          style={{
            left: toPctX(wrap.cloudLeft),
            top: toPctY(wrap.cloudTop),
            width: toPctX(wrap.cloudW),
            height: toPctY(wrap.cloudH),
            zIndex: 1,
          }}
          aria-hidden="true"
        >
          <img
            src="/botanical/wrap-cloud-back.png"
            alt=""
            draggable={false}
            className="stage-wrap-img"
            style={{
              filter: `${theme.wrapFilter} drop-shadow(0 18px 30px rgba(24, 14, 8, 0.16))`,
            }}
          />
        </div>

        {/* Layer 2: Back Inner Cuff Lip of Front Apron */}
        <div
          className={`stage-wrap-layer ${hasFlowers ? '' : 'is-empty-wrap'}`}
          style={{
            left: toPctX(wrap.apronLeft),
            top: toPctY(wrap.apronTop),
            width: toPctX(wrap.apronW),
            height: toPctY(wrap.apronH),
            zIndex: 2,
          }}
          aria-hidden="true"
        >
          <img
            src="/botanical/wrap-apron-back-lip.png"
            alt=""
            draggable={false}
            className="stage-wrap-img"
            style={{ filter: theme.wrapFilter }}
          />
        </div>

        {/* Layers 3–5: Clipped ONLY below the apron mouth so upper blooms & side petals never get sliced */}
        <div className="stage-pocket-contents" style={{ clipPath: wrap.lowerApronClip }}>
          {/* Empty State: Soft Realistic Flower Shadows */}
          {!hasFlowers && (
            <div className="stage-shadow-preview" aria-hidden="true">
              {emptyShadowSpecs.map((item, idx) => (
                <div
                  key={`shadow-${idx}`}
                  className="shadow-bloom-slot"
                  style={{
                    left: toPctX(item.x),
                    top: toPctY(item.y),
                    width: toPctX(item.w),
                    height: toPctY(item.w),
                    transform: `translate(-50%, -44%) rotate(${item.rot}deg)`,
                  }}
                >
                  <img
                    src={item.src}
                    alt=""
                    draggable={false}
                    className={`shadow-bloom-img ${theme.isDark ? 'is-dark-shadow' : ''}`}
                    style={{ animationDelay: item.delay }}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Role 1 & 2: Collar & Arching Frame Foliage (behind blooms) */}
          {hasFlowers && (
            <div className="stage-foliage-layer" aria-hidden="true">
              {frameFoliage.map((sprig, idx) => (
                <div
                  key={`foliage-frame-${idx}`}
                  className="stage-foliage-anchor"
                  style={{
                    left: toPctX(sprig.x),
                    top: toPctY(sprig.y),
                    width: toPctX(148 * sprig.scale),
                    transform: `translate(-50%, -50%) rotate(${sprig.rotation}deg) scaleX(${
                      sprig.flipX ? -1 : 1
                    })`,
                  }}
                >
                  <div
                    className="breeze-sway-leaf"
                    style={{ animationDelay: `${(idx * 0.45).toFixed(2)}s` }}
                  >
                    <img
                      src={sprig.src}
                      alt=""
                      draggable={false}
                      className="stage-foliage-img"
                      style={{ animationDelay: `${idx * 40}ms` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Back & Mid Staggered Blooms */}
          <div className="stage-blooms-layer">
            {backAndMidFlowers.map((item, idx) => renderBloomSlot(item, idx, 4))}
          </div>

          {/* Role 3 & 4: Mid Textural Contrast & Baby's Breath Spot Fillers (woven between mid & front blooms!) */}
          {hasFlowers && accentFoliage.length > 0 && (
            <div className="stage-foliage-layer accent-foliage-layer" aria-hidden="true">
              {accentFoliage.map((sprig, idx) => (
                <div
                  key={`foliage-accent-${idx}`}
                  className="stage-foliage-anchor"
                  style={{
                    left: toPctX(sprig.x),
                    top: toPctY(sprig.y),
                    width: toPctX(144 * sprig.scale),
                    transform: `translate(-50%, -50%) rotate(${sprig.rotation}deg) scaleX(${
                      sprig.flipX ? -1 : 1
                    })`,
                  }}
                >
                  <div
                    className="breeze-sway-leaf"
                    style={{ animationDelay: `${(idx * 0.55 + 0.3).toFixed(2)}s` }}
                  >
                    <img
                      src={sprig.src}
                      alt=""
                      draggable={false}
                      className="stage-foliage-img"
                      style={{ animationDelay: `${idx * 45}ms` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Layer 4: Low Ruffled Ivory Tissue Collar */}
          <div
            className={`stage-wrap-layer ${hasFlowers ? '' : 'is-empty-wrap'}`}
            style={{
              left: toPctX(wrap.tissueLeft),
              top: toPctY(wrap.tissueTop),
              width: toPctX(wrap.tissueW),
              height: toPctY(wrap.tissueH),
              zIndex: 14,
            }}
            aria-hidden="true"
          >
            <img
              src="/botanical/wrap-tissue-collar.png"
              alt=""
              draggable={false}
              className="stage-wrap-img"
              style={{
                filter: theme.isDark
                  ? 'brightness(0.75) contrast(1.08) drop-shadow(0 5px 10px rgba(8, 6, 4, 0.4))'
                  : 'drop-shadow(0 4px 10px rgba(24, 14, 8, 0.14))',
              }}
            />
          </div>

          {/* Layer 5: Front Focal Blooms resting OVER the ruffled tissue collar */}
          <div className="stage-blooms-layer front-focal-layer">
            {frontFlowers.map((item, idx) => renderBloomSlot(item, idx, 16))}
          </div>

          {/* Soft inner cuff depth shadow right inside the top of the front apron */}
          {hasFlowers && (
            <div
              className="stage-pocket-shadow"
              aria-hidden="true"
              style={{
                left: toPctX(wrap.tieX),
                top: toPctY(wrap.pocketShadowY),
                width: toPctX(wrap.apronW * 0.72),
                height: toPctY(wrap.apronH * 0.24),
                zIndex: 19,
              }}
            />
          )}
        </div>

        {/* Layer 6: Stepped-Down Front Parchment Apron + Tied Silk Bow */}
        <div
          className={`stage-wrap-layer ${hasFlowers ? '' : 'is-empty-wrap'}`}
          style={{
            left: toPctX(wrap.apronLeft),
            top: toPctY(wrap.apronTop),
            width: toPctX(wrap.apronW),
            height: toPctY(wrap.apronH),
            zIndex: 20,
          }}
          aria-hidden="true"
        >
          <img
            src="/botanical/wrap-front-apron.png"
            alt=""
            draggable={false}
            className="stage-wrap-img"
            style={{
              filter: `${theme.wrapFilter} drop-shadow(0 12px 22px rgba(20, 12, 8, 0.20))`,
            }}
          />
        </div>

        <div
          className={`stage-ribbon-bow ${hasFlowers ? '' : 'is-empty-wrap'}`}
          style={{
            left: '50%',
            top: toPctY(wrap.bowTop),
            width: toPctX(wrap.bowW),
          }}
          aria-hidden="true"
        >
          <img
            src="/botanical/ribbon-bow.png"
            alt=""
            draggable={false}
            className="stage-bow-img"
            style={{ filter: bowFilter }}
          />
        </div>

        {/* Layer 7: Finalized Parchment Scroll Name Banner */}
        {isFinalized && hasFlowers && (
          <svg viewBox="0 0 640 700" className="stage-svg-layer stage-front-svg" aria-hidden="true">
            <g transform="translate(320, 634)">
              <g className="name-banner-group">
                <path
                  d="M -182,-12 L -142,-12 L -142,26 L -182,26 L -168,7 Z"
                  fill={theme.wrapFold}
                  stroke={theme.ink}
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />
                <path
                  d="M 182,-12 L 142,-12 L 142,26 L 182,26 L 168,7 Z"
                  fill={theme.wrapFold}
                  stroke={theme.ink}
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />
                <path
                  d="M -154,-22 Q 0,-30 154,-22 L 154,22 Q 0,14 -154,22 Z"
                  fill={theme.surface}
                  stroke={theme.ink}
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                  style={{ filter: 'drop-shadow(0 6px 14px rgba(24, 16, 10, 0.16))' }}
                />
                <circle cx="-132" cy="0" r="5" fill={seal.base} opacity="0.85" />
                <circle cx="132" cy="0" r="5" fill={seal.base} opacity="0.85" />
                <text
                  x="0"
                  y="7"
                  textAnchor="middle"
                  fill={theme.ink}
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  fontSize={cleanName.length > 12 ? '20' : '25'}
                  fontWeight="600"
                  letterSpacing={cleanName.length > 12 ? '3' : '5'}
                >
                  {cleanName}
                </text>
              </g>
            </g>
          </svg>
        )}
      </div>
    );
  }
);

BouquetStage.displayName = 'BouquetStage';
