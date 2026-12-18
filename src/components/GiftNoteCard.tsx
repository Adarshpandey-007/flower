import React from 'react';
import { Pencil } from 'lucide-react';
import { WaxSealTheme } from '../data/themes';
import { WaxSeal } from './WaxSeal';

interface GiftNoteCardProps {
  to: string;
  from: string;
  message: string;
  bouquetName?: string;
  seal: WaxSealTheme;
  recipientInitial: string;
  readOnly?: boolean;
  onEdit?: () => void;
}

export const GiftNoteCard: React.FC<GiftNoteCardProps> = ({
  to,
  from,
  message,
  bouquetName,
  seal,
  recipientInitial,
  readOnly = false,
  onEdit,
}) => {
  const hasAny = Boolean(to || from || message);
  const greetingName = to || bouquetName;

  return (
    <aside
      className={`enclosure-card ${readOnly ? 'is-gift-keepsake' : ''}`}
      aria-label="Bouquet gift note card"
    >
      <div className="enclosure-wash-accent" aria-hidden="true" />
      <img
        src="/botanical/letter-corner-rose.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="letter-corner corner-tl"
      />
      <img
        src="/botanical/letter-corner-meadow.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="letter-corner corner-br"
      />

      <div className="enclosure-seal-pin">
        <WaxSeal seal={seal} monogram={recipientInitial} size={readOnly ? 60 : 54} />
      </div>

      <div className="enclosure-body">
        {hasAny || readOnly ? (
          <>
            {readOnly && <p className="enclosure-kicker">Enclosure Letter</p>}
            {greetingName && (
              <p className="enclosure-to">Dearest {greetingName},</p>
            )}
            <img
              src="/botanical/letter-divider.png"
              alt=""
              aria-hidden="true"
              draggable={false}
              className="letter-divider-img"
            />
            <p className="enclosure-msg">
              {message ||
                'Every stem in this hand-wrapped bouquet was arranged to spell your name — chosen bloom by bloom from the botanical language of flowers.'}
            </p>
            {from ? (
              <p className="enclosure-from">— With affection, {from}</p>
            ) : readOnly ? (
              <p className="enclosure-from">— Hand-wrapped at Flora Atelier</p>
            ) : null}
          </>
        ) : (
          <p className="enclosure-empty">
            No enclosure note yet. Inscribe a personal message &amp; seal it in wax.
          </p>
        )}
      </div>

      {!readOnly && onEdit && (
        <button type="button" className="enclosure-edit-btn" onClick={onEdit}>
          <Pencil size={13} />
          <span>{hasAny ? 'Edit Note' : 'Write Note'}</span>
        </button>
      )}
    </aside>
  );
};
