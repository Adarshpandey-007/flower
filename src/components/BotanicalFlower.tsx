import React from 'react';
import { FlowerSpec } from '../data/flowers';

interface BotanicalFlowerProps {
  flower: FlowerSpec;
  size?: number;
  className?: string;
  showShadow?: boolean;
}

/**
 * Renders the high-resolution botanical watercolor illustration sprite
 * for the given flower species.
 */
export const BotanicalFlower: React.FC<BotanicalFlowerProps> = ({
  flower,
  size = 100,
  className,
  showShadow = true,
}) => {
  return (
    <img
      src={`/botanical/${flower.letter}.png`}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      draggable={false}
      className={className ? `botanical-sprite ${className}` : 'botanical-sprite'}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        filter: showShadow
          ? 'drop-shadow(0 6px 10px rgba(24, 15, 10, 0.22))'
          : undefined,
      }}
    />
  );
};
