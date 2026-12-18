import React, { useEffect, useMemo, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { FLOWERS } from '../data/flowers';
import { BotanicalFlower } from './BotanicalFlower';

interface FloriographyDialogProps {
  open: boolean;
  name: string;
  onClose: () => void;
}

export const FloriographyDialog: React.FC<FloriographyDialogProps> = ({
  open,
  name,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState<'bouquet' | 'all'>('bouquet');

  const uniqueBouquetFlowers = useMemo(() => {
    const letters = Array.from(
      new Set(
        name
          .toUpperCase()
          .split('')
          .filter((ch) => Boolean(FLOWERS[ch]))
      )
    );
    return letters.map((ch) => FLOWERS[ch]);
  }, [name]);

  useEffect(() => {
    if (uniqueBouquetFlowers.length === 0) {
      setTab('all');
    } else {
      setTab('bouquet');
    }
  }, [open, uniqueBouquetFlowers.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const displayedList =
    tab === 'bouquet' && uniqueBouquetFlowers.length > 0
      ? uniqueBouquetFlowers
      : Object.values(FLOWERS);

  return (
    <dialog
      ref={dialogRef}
      className="atelier-dialog floriography-dialog"
      aria-labelledby="floriography-title"
      closedby="any"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
    >
      <div className="dialog-card">
        <div className="dialog-header">
          <div>
            <p className="dialog-kicker">Language of Flowers</p>
            <h1 id="floriography-title" className="dialog-title">
              Botanical Floriography Ledger
            </h1>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close floriography ledger"
            autoFocus
          >
            <X size={18} />
          </button>
        </div>

        <div className="ledger-tabs" role="tablist" aria-label="Filter flowers">
          {uniqueBouquetFlowers.length > 0 && (
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'bouquet'}
              className={`ledger-tab ${tab === 'bouquet' ? 'is-active' : ''}`}
              onClick={() => setTab('bouquet')}
            >
              In This Bouquet ({uniqueBouquetFlowers.length})
            </button>
          )}
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'all'}
            className={`ledger-tab ${tab === 'all' ? 'is-active' : ''}`}
            onClick={() => setTab('all')}
          >
            Full A–Z Herbarium (26)
          </button>
        </div>

        <div className="ledger-grid">
          {displayedList.map((spec) => (
            <article key={spec.letter} className="ledger-item">
              <div className="ledger-art">
                <BotanicalFlower flower={spec} size={56} showShadow={false} />
                <span className="ledger-letter">{spec.letter}</span>
              </div>
              <div className="ledger-info">
                <h3>
                  {spec.name} <span className="latin-sub">{spec.latin}</span>
                </h3>
                <p className="ledger-meaning">{spec.meaning}</p>
                <p className="ledger-note">{spec.poeticNote}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </dialog>
  );
};
