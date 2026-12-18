import { FLOWERS, ORIENTED_FLOWERS } from '../data/flowers';
import { PaperTheme, WaxSealTheme } from '../data/themes';
import {
  computeBouquetLayout,
  computeFoliageLayout,
  computeWrapGeometry,
} from '../components/BouquetStage';
import { BouquetVibe } from './bouquetVibe';

interface ExportOptions {
  name: string;
  theme: PaperTheme;
  seal: WaxSealTheme;
  vibe: BouquetVibe;
  to: string;
  from: string;
  message: string;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawSpriteCentered(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  targetBox: number,
  rotationDeg: number,
  flipX = false
) {
  const ratio = Math.min(targetBox / img.width, targetBox / img.height);
  const dw = img.width * ratio;
  const dh = img.height * ratio;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((rotationDeg * Math.PI) / 180);
  if (flipX) ctx.scale(-1, 1);
  ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
  ctx.restore();
}

export async function exportBouquetPng({
  name,
  theme,
  seal,
  vibe,
  to,
  from,
  message,
}: ExportOptions): Promise<void> {
  const cleanName = name.toUpperCase().replace(/[^A-Z]/g, '');
  if (!cleanName) return;

  const placedFlowers = computeBouquetLayout(cleanName);
  const wrap = computeWrapGeometry(placedFlowers.length);
  const activeFoliage = computeFoliageLayout(placedFlowers.length, wrap);

  const uniqueSrcs = new Set<string>([
    '/botanical/wrap-cloud-back.png',
    '/botanical/wrap-apron-back-lip.png',
    '/botanical/wrap-tissue-collar.png',
    '/botanical/wrap-front-apron.png',
    '/botanical/ribbon-bow.png',
    ...activeFoliage.map((f) => f.src),
    ...placedFlowers.map((b) => b.spriteSrc),
  ]);
  const loadedEntries = await Promise.all(
    Array.from(uniqueSrcs).map(async (src) => [src, await loadImage(src)] as const)
  );
  const spriteMap = new Map<string, HTMLImageElement>(loadedEntries);

  const hasNote = Boolean(to || from || message);
  const width = 1400;
  const height = hasNote ? 1860 : 1620;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  // 1. Textured Paper Gradient & Herbarium Border
  const bg = ctx.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, theme.bgStart);
  bg.addColorStop(1, theme.bgEnd);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 2;
  ctx.strokeRect(44, 44, width - 88, height - 88);
  ctx.strokeRect(56, 56, width - 112, height - 112);

  ctx.fillStyle = theme.mutedInk;
  ctx.font = '600 22px "DM Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    `FLORA ATELIER  ✦  ${vibe.title.toUpperCase()}`,
    width / 2,
    118
  );

  // Map 640x700 stage coordinates to 1140x1247 centered region
  const stageScale = 1140 / 640;
  const offsetX = (width - 1140) / 2;
  const offsetY = 136;

  ctx.save();
  ctx.translate(offsetX, offsetY);
  ctx.scale(stageScale, stageScale);

  // Layer 1: Wide Korean Cloud Back Paper
  const cloudImg = spriteMap.get('/botanical/wrap-cloud-back.png');
  if (cloudImg) {
    ctx.save();
    ctx.filter = theme.wrapFilter;
    ctx.shadowColor = 'rgba(24, 14, 8, 0.18)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 12;
    ctx.drawImage(cloudImg, wrap.cloudLeft, wrap.cloudTop, wrap.cloudW, wrap.cloudH);
    ctx.restore();
  }

  // Layer 2: Back Apron Inner Cuff Lip
  const backLipImg = spriteMap.get('/botanical/wrap-apron-back-lip.png');
  if (backLipImg) {
    ctx.save();
    ctx.filter = theme.wrapFilter;
    ctx.drawImage(backLipImg, wrap.apronLeft, wrap.apronTop, wrap.apronW, wrap.apronH);
    ctx.restore();
  }

  // Layers 3-5 clipped strictly below apron mouth
  const topFlareY = wrap.apronTop - 70;
  const mouthY = wrap.apronTop + wrap.apronH * 0.16;
  const waistY = wrap.apronTop + wrap.apronH * 0.60;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-200, -200);
  ctx.lineTo(840, -200);
  ctx.lineTo(320 + wrap.apronW * 0.68, topFlareY);
  ctx.lineTo(320 + wrap.apronW * 0.44, mouthY);
  ctx.lineTo(320 + wrap.apronW * 0.20, waistY);
  ctx.lineTo(320 - wrap.apronW * 0.20, waistY);
  ctx.lineTo(320 - wrap.apronW * 0.44, mouthY);
  ctx.lineTo(320 - wrap.apronW * 0.68, topFlareY);
  ctx.closePath();
  ctx.clip();

  // Frame Foliage (Role 1 & 2)
  ctx.save();
  ctx.shadowColor = 'rgba(20, 14, 10, 0.18)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 5;
  for (const sprig of activeFoliage.filter((f) => f.role === 'frame')) {
    const img = spriteMap.get(sprig.src);
    if (img) {
      drawSpriteCentered(
        ctx,
        img,
        sprig.x,
        sprig.y,
        148 * sprig.scale,
        sprig.rotation,
        Boolean(sprig.flipX)
      );
    }
  }
  ctx.restore();

  // Back & Mid staggered blooms
  for (const item of placedFlowers.filter((f) => f.depth !== 'front')) {
    const img = spriteMap.get(item.spriteSrc);
    if (!img) continue;
    const boxPx = (ORIENTED_FLOWERS.has(item.letter) ? 214 : 156) * item.scale;
    ctx.save();
    ctx.shadowColor = 'rgba(22, 12, 8, 0.20)';
    ctx.shadowBlur = 11;
    ctx.shadowOffsetY = 5;
    drawSpriteCentered(ctx, img, item.x, item.y + boxPx * 0.06, boxPx, item.rotation);
    ctx.restore();
  }

  // Accent Foliage & Spot Fillers woven between mid & front blooms (Role 3 & 4)
  ctx.save();
  ctx.shadowColor = 'rgba(20, 14, 10, 0.16)';
  ctx.shadowBlur = 9;
  ctx.shadowOffsetY = 4;
  for (const sprig of activeFoliage.filter((f) => f.role === 'accent')) {
    const img = spriteMap.get(sprig.src);
    if (img) {
      drawSpriteCentered(
        ctx,
        img,
        sprig.x,
        sprig.y,
        144 * sprig.scale,
        sprig.rotation,
        Boolean(sprig.flipX)
      );
    }
  }
  ctx.restore();

  // Layer 4: Low Ruffled Tissue Collar
  const tissueImg = spriteMap.get('/botanical/wrap-tissue-collar.png');
  if (tissueImg) {
    ctx.save();
    if (theme.isDark) ctx.filter = 'brightness(0.75) contrast(1.08)';
    ctx.shadowColor = 'rgba(24, 14, 8, 0.14)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;
    ctx.drawImage(tissueImg, wrap.tissueLeft, wrap.tissueTop, wrap.tissueW, wrap.tissueH);
    ctx.restore();
  }

  // Layer 5: Front focal blooms resting over the tissue collar
  for (const item of placedFlowers.filter((f) => f.depth === 'front')) {
    const img = spriteMap.get(item.spriteSrc);
    if (!img) continue;
    const boxPx = (ORIENTED_FLOWERS.has(item.letter) ? 214 : 156) * item.scale;
    ctx.save();
    ctx.shadowColor = 'rgba(22, 12, 8, 0.30)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 9;
    drawSpriteCentered(ctx, img, item.x, item.y + boxPx * 0.06, boxPx, item.rotation);
    ctx.restore();
  }

  // Soft pocket shadow inside apron throat
  const pocketR = wrap.apronW * 0.32;
  const pGrad = ctx.createRadialGradient(
    wrap.tieX,
    wrap.pocketShadowY,
    pocketR * 0.1,
    wrap.tieX,
    wrap.pocketShadowY,
    pocketR
  );
  pGrad.addColorStop(0, 'rgba(28, 16, 8, 0.32)');
  pGrad.addColorStop(0.6, 'rgba(28, 16, 8, 0.12)');
  pGrad.addColorStop(1, 'rgba(28, 16, 8, 0)');
  ctx.fillStyle = pGrad;
  ctx.beginPath();
  ctx.arc(wrap.tieX, wrap.pocketShadowY, pocketR, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore(); // end lower apron clip

  // Layer 6: Stepped-Down Front Apron + Silk Ribbon Bow
  const apronImg = spriteMap.get('/botanical/wrap-front-apron.png');
  if (apronImg) {
    ctx.save();
    ctx.filter = theme.wrapFilter;
    ctx.shadowColor = 'rgba(20, 12, 8, 0.22)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 8;
    ctx.drawImage(apronImg, wrap.apronLeft, wrap.apronTop, wrap.apronW, wrap.apronH);
    ctx.restore();
  }

  const bowImg = spriteMap.get('/botanical/ribbon-bow.png');
  if (bowImg) {
    const bowRatio = bowImg.height / bowImg.width;
    const bowH = wrap.bowW * bowRatio;
    ctx.save();
    ctx.filter = theme.isDark
      ? 'sepia(0.65) saturate(1.75) brightness(0.95)'
      : vibe.ribbonFilter;
    ctx.shadowColor = 'rgba(20, 12, 8, 0.28)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 6;
    ctx.drawImage(bowImg, 320 - wrap.bowW / 2, wrap.bowTop, wrap.bowW, bowH);
    ctx.restore();
  }

  // Layer 7: Parchment Scroll Name Banner
  const accentColor = theme.isDark ? theme.ribbon : vibe.ribbonColor;
  const bannerSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="640" height="700" viewBox="0 0 640 700">
      <g transform="translate(320, 634)">
        <path d="M -182,-12 L -142,-12 L -142,26 L -182,26 L -168,7 Z" fill="${theme.wrapFold}" stroke="${theme.ink}" stroke-opacity="0.28" stroke-width="1" />
        <path d="M 182,-12 L 142,-12 L 142,26 L 182,26 L 168,7 Z" fill="${theme.wrapFold}" stroke="${theme.ink}" stroke-opacity="0.28" stroke-width="1" />
        <path d="M -154,-22 Q 0,-30 154,-22 L 154,22 Q 0,14 -154,22 Z" fill="${theme.surface}" stroke="${theme.ink}" stroke-opacity="0.35" stroke-width="1.2" />
        <circle cx="-132" cy="0" r="5" fill="${accentColor}" opacity="0.85" />
        <circle cx="132" cy="0" r="5" fill="${accentColor}" opacity="0.85" />
        <text x="0" y="7" text-anchor="middle" fill="${theme.ink}" font-family="'Cormorant Garamond', Georgia, serif" font-size="${cleanName.length > 12 ? '20' : '25'}" font-weight="600" letter-spacing="${cleanName.length > 12 ? '3' : '5'}">${cleanName}</text>
      </g>
    </svg>`;

  const bannerBlob = new Blob([bannerSvg], { type: 'image/svg+xml;charset=utf-8' });
  const bannerUrl = URL.createObjectURL(bannerBlob);
  try {
    const bannerImg = await loadImage(bannerUrl);
    ctx.drawImage(bannerImg, 0, 0, 640, 700);
  } finally {
    URL.revokeObjectURL(bannerUrl);
  }

  ctx.restore();

  // Enclosure card & footer
  if (hasNote) {
    const cardX = 210;
    const cardY = 1405;
    const cardW = width - 420;
    const cardH = 290;

    ctx.save();
    ctx.shadowColor = 'rgba(20, 14, 10, 0.14)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = theme.surface;
    ctx.fillRect(cardX, cardY, cardW, cardH);
    ctx.restore();

    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 2;
    ctx.strokeRect(cardX, cardY, cardW, cardH);

    const sealX = cardX + cardW - 64;
    const sealY = cardY + 60;
    ctx.save();
    ctx.fillStyle = seal.base;
    ctx.beginPath();
    ctx.arc(sealX, sealY, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = seal.emboss;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(sealX, sealY, 24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = seal.emboss;
    ctx.font = '600 28px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(cleanName[0] ?? '❀', sealX, sealY + 10);
    ctx.restore();

    ctx.textAlign = 'left';
    if (to) {
      ctx.fillStyle = theme.mutedInk;
      ctx.font = 'italic 600 28px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(`For ${to},`, cardX + 48, cardY + 64);
    }

    const bodyText =
      message || 'Every bloom in this bouquet was chosen to spell your name.';
    ctx.fillStyle = theme.ink;
    ctx.font = '500 34px "Caveat", Georgia, cursive';
    const lines = wrapTextLines(ctx, bodyText, cardW - 150).slice(0, 3);
    lines.forEach((line, idx) => {
      ctx.fillText(line, cardX + 48, cardY + 124 + idx * 44);
    });

    if (from) {
      ctx.fillStyle = theme.mutedInk;
      ctx.font = 'italic 600 28px "Cormorant Garamond", Georgia, serif';
      ctx.textAlign = 'right';
      ctx.fillText(`— ${from}`, cardX + cardW - 48, cardY + cardH - 34);
    }
  }

  const uniqueLetters = Array.from(new Set(cleanName.split('')));
  const legendText = uniqueLetters
    .map((ch) => `${ch} · ${FLOWERS[ch]?.name ?? ''}`)
    .join('   •   ');

  ctx.fillStyle = theme.mutedInk;
  ctx.textAlign = 'center';
  ctx.font = '500 22px "Cormorant Garamond", Georgia, serif';
  const legendLines = wrapTextLines(ctx, legendText, width - 180).slice(0, 2);
  const footerBaseY = height - (legendLines.length > 1 ? 115 : 92);
  legendLines.forEach((line, i) => {
    ctx.fillText(line, width / 2, footerBaseY + i * 32);
  });

  const pngUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = `bouquet-${cleanName.toLowerCase()}.png`;
  link.href = pngUrl;
  link.click();
}
