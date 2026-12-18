import React from 'react';
import { WaxSealTheme } from '../data/themes';

const SEAL_SPRITE_MAP: Record<string, string> = {
  garnet: '/botanical/seal-garnet.png',
  gold: '/botanical/seal-gold.png',
  forest: '/botanical/seal-sage.png',
  sage: '/botanical/seal-sage.png',
  plum: '/botanical/seal-plum.png',
};

export function getWaxSealSpriteUrl(sealId: string): string {
  return SEAL_SPRITE_MAP[sealId] ?? SEAL_SPRITE_MAP.garnet;
}

interface WaxSealProps {
  seal: WaxSealTheme;
  monogram?: string;
  size?: number;
  className?: string;
}

export const WaxSeal: React.FC<WaxSealProps> = ({
  seal,
  monogram = '❀',
  size = 54,
  className = '',
}) => {
  const spriteUrl = getWaxSealSpriteUrl(seal.id);
  const monogramPx = Math.max(12, Math.round(size * 0.34));

  return (
    <span
      className={`wax-seal-badge ${className}`.trim()}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <img
        src={spriteUrl}
        alt=""
        draggable={false}
        className="wax-seal-img"
      />
      <span
        className="wax-seal-monogram"
        style={{
          color: seal.emboss,
          fontSize: monogramPx,
        }}
      >
        {monogram}
      </span>
    </span>
  );
};
