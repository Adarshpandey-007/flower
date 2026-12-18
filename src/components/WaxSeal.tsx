import React, { useId } from 'react';
import { WaxSealTheme } from '../data/themes';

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
  className,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gradId = `wax-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      className={className}
      aria-hidden="true"
      style={{ filter: 'drop-shadow(0 3px 5px rgba(24, 14, 12, 0.28))' }}
    >
      <defs>
        <radialGradient id={gradId} cx="35%" cy="32%" r="70%">
          <stop offset="0%" stopColor={seal.highlight} />
          <stop offset="55%" stopColor={seal.base} />
          <stop offset="100%" stopColor={seal.shadow} />
        </radialGradient>
      </defs>
      {/* Organic melted wax edge */}
      <path
        d="M 40,4 C 52,3 63,8 70,18 C 77,28 77,42 73,54 C 68,66 56,74 42,75 C 28,76 15,70 9,58 C 3,47 4,31 11,20 C 18,9 28,5 40,4 Z"
        fill={`url(#${gradId})`}
        stroke={seal.shadow}
        strokeWidth="1.2"
      />
      {/* Embossed inner ring */}
      <circle
        cx="40"
        cy="40"
        r="24"
        fill="none"
        stroke={seal.emboss}
        strokeOpacity="0.55"
        strokeWidth="1.8"
      />
      <circle
        cx="40"
        cy="40"
        r="21"
        fill={seal.shadow}
        fillOpacity="0.22"
        stroke={seal.shadow}
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      {/* Botanical monogram stamp */}
      <text
        x="40"
        y="46"
        textAnchor="middle"
        fill={seal.emboss}
        fillOpacity="0.92"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="24"
        fontWeight="600"
      >
        {monogram}
      </text>
    </svg>
  );
};
