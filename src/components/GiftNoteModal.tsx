import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { WAX_SEALS, WaxSealTheme } from '../data/themes';
import { WaxSeal } from './WaxSeal';

interface GiftNoteModalProps {
  open: boolean;
  to: string;
  from: string;
  message: string;
  sealId: string;
  recipientInitial: string;
  onSave: (values: { to: string; from: string; message: string; sealId: string }) => void;
  onClose: () => void;
}

export const GiftNoteModal: React.FC<GiftNoteModalProps> = ({
  open,
  to,
  from,
  message,
  sealId,
  recipientInitial,
  onSave,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [draftTo, setDraftTo] = useState(to);
  const [draftFrom, setDraftFrom] = useState(from);
  const [draftMsg, setDraftMsg] = useState(message);
  const [draftSeal, setDraftSeal] = useState(sealId);

  useEffect(() => {
    setDraftTo(to);
    setDraftFrom(from);
    setDraftMsg(message);
    setDraftSeal(sealId);
  }, [to, from, message, sealId, open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback for browsers without <dialog closedby="any">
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      to: draftTo.trim(),
      from: draftFrom.trim(),
      message: draftMsg.trim(),
      sealId: draftSeal,
    });
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="atelier-dialog"
      aria-labelledby="gift-note-title"
      closedby="any"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
    >
      <div className="dialog-card">
        <div className="dialog-header">
          <div>
            <p className="dialog-kicker">Enclosure Card</p>
            <h1 id="gift-note-title" className="dialog-title">
              Inscribe a Gift Note &amp; Wax Seal
            </h1>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close gift note editor"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="gift-form">
          <div className="form-row-2">
            <label className="field-label" htmlFor="gift-to">
              <span>To</span>
              <input
                id="gift-to"
                name="to"
                type="text"
                maxLength={32}
                value={draftTo}
                onChange={(e) => setDraftTo(e.target.value)}
                placeholder="e.g. Dearest Ary"
                autoFocus
              />
            </label>
            <label className="field-label" htmlFor="gift-from">
              <span>From</span>
              <input
                id="gift-from"
                name="from"
                type="text"
                maxLength={32}
                value={draftFrom}
                onChange={(e) => setDraftFrom(e.target.value)}
                placeholder="e.g. With love"
              />
            </label>
          </div>

          <label className="field-label" htmlFor="gift-message">
            <span>Personal Note</span>
            <textarea
              id="gift-message"
              name="message"
              rows={3}
              maxLength={160}
              value={draftMsg}
              onChange={(e) => setDraftMsg(e.target.value)}
              placeholder="Write a few heartfelt lines to tuck beside the ribbon..."
            />
            <span className="char-hint">{draftMsg.length} / 160</span>
          </label>

          <fieldset className="seal-fieldset">
            <legend>Choose Wax Seal Stamp</legend>
            <div className="seal-picker-grid">
              {WAX_SEALS.map((s: WaxSealTheme) => {
                const selected = draftSeal === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    className={`seal-option ${selected ? 'is-active' : ''}`}
                    onClick={() => setDraftSeal(s.id)}
                    aria-pressed={selected}
                  >
                    <WaxSeal seal={s} monogram={recipientInitial} size={36} />
                    <span>{s.label}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="dialog-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => dialogRef.current?.close()}
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Seal &amp; Attach Card
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
};
