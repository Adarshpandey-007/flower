import React from 'react';
import { Pencil } from 'lucide-react';
import { WaxSealTheme } from '../data/themes';
import { WaxSeal } from './WaxSeal';

interface GiftNoteCardProps {
  to: string;
  from: string;
  message: string;
  seal: WaxSealTheme;
  recipientInitial: string;
  onEdit: () => void;
}

export const GiftNoteCard: React.FC<GiftNoteCardProps> = ({
  to,
  from,
  message,
  seal,
  recipientInitial,
  onEdit,
}) => {
  const hasAny = Boolean(to || from || message);

  return (
    <aside className="enclosure-card" aria-label="Bouquet gift note card">
      <div className="enclosure-wash-accent" aria-hidden="true" />
      <div className="enclosure-seal-pin">
        <WaxSeal seal={seal} monogram={recipientInitial} size={52} />
      </div>

      <div className="enclosure-body">
        {hasAny ? (
          <>
            {to && <p className="enclosure-to">For {to},</p>}
            <p className="enclosure-msg">
              {message || 'Every bloom in this bouquet was chosen to spell your name.'}
            </p>
            {from && <p className="enclosure-from">— {from}</p>}
          </>
        ) : (
          <p className="enclosure-empty">
            No enclosure note yet. Inscribe a personal message &amp; seal it in wax.
          </p>
        )}
      </div>

      <button type="button" className="enclosure-edit-btn" onClick={onEdit}>
        <Pencil size={13} />
        <span>{hasAny ? 'Edit Note' : 'Write Note'}</span>
      </button>
    </aside>
  );
};
