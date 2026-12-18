import React, { useState } from 'react';
import { Delete, Check } from 'lucide-react';
import { FLOWERS, KEYBOARD_ROWS, MAX_NAME_LENGTH } from '../data/flowers';
import { BotanicalFlower } from './BotanicalFlower';

interface BotanicalKeyboardProps {
  name: string;
  onAddLetter: (letter: string) => void;
  onBackspace: () => void;
  onFinalize: () => void;
}

export const BotanicalKeyboard: React.FC<BotanicalKeyboardProps> = ({
  name,
  onAddLetter,
  onBackspace,
  onFinalize,
}) => {
  const [hoveredLetter, setHoveredLetter] = useState<string | null>(null);
  const activeFlower = hoveredLetter ? FLOWERS[hoveredLetter] : null;
  const isAtMax = name.length >= MAX_NAME_LENGTH;

  return (
    <section className="keyboard-shell" aria-label="Botanical letter keyboard">
      {/* Live flower preview strip when hovering or focusing any key */}
      <div className="key-preview-strip" aria-live="polite">
        {activeFlower ? (
          <div className="key-preview-content">
            <span className="key-preview-name">
              <strong>{activeFlower.name}</strong>{' '}
              <em className="latin-sub">({activeFlower.latin})</em>
            </span>
            <span className="key-preview-sep" aria-hidden="true">
              ·
            </span>
            <span className="key-preview-meaning">{activeFlower.meaning}</span>
          </div>
        ) : (
          <span className="key-preview-hint">
            Tap any bloom or type on your keyboard to add flowers to the bouquet
          </span>
        )}
      </div>

      <div className="keyboard-rows">
        {KEYBOARD_ROWS.map((row, rowIdx) => (
          <div key={rowIdx} className={`keyboard-row row-${rowIdx}`}>
            {row.map((letter) => {
              const spec = FLOWERS[letter];
              return (
                <button
                  key={letter}
                  type="button"
                  className="flower-key"
                  disabled={isAtMax}
                  onClick={() => onAddLetter(letter)}
                  onMouseEnter={() => setHoveredLetter(letter)}
                  onMouseLeave={() => setHoveredLetter(null)}
                  onFocus={() => setHoveredLetter(letter)}
                  onBlur={() => setHoveredLetter(null)}
                  aria-label={`Add ${letter} (${spec.name} — ${spec.meaning})`}
                >
                  <span className="flower-key-art">
                    <BotanicalFlower flower={spec} size={34} showShadow={false} />
                  </span>
                  <span className="flower-key-letter">{letter}</span>
                </button>
              );
            })}

            {rowIdx === 2 && (
              <>
                <button
                  type="button"
                  className="flower-key action-key"
                  onClick={onBackspace}
                  disabled={name.length === 0}
                  aria-label="Remove last flower"
                  title="Backspace"
                >
                  <Delete size={17} strokeWidth={1.9} />
                  <span className="flower-key-letter">DEL</span>
                </button>
                <button
                  type="button"
                  className="flower-key ok-key"
                  onClick={onFinalize}
                  disabled={name.length === 0}
                  aria-label="Wrap and finish bouquet"
                >
                  <Check size={17} strokeWidth={2.2} />
                  <span className="flower-key-letter">WRAP</span>
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
