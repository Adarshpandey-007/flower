import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  Download,
  Flower2,
  Link2,
  Music,
  Pause,
  Pencil,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react';
import {
  FLOWERS,
  getFlowerSpriteUrl,
  MAX_NAME_LENGTH,
} from './data/flowers';
import { PAPER_THEMES, WAX_SEALS } from './data/themes';
import {
  BouquetStage,
  computeBouquetLayout,
  PlacedFlower,
} from './components/BouquetStage';
import { BotanicalKeyboard } from './components/BotanicalKeyboard';
import { GiftNoteModal } from './components/GiftNoteModal';
import { GiftNoteCard } from './components/GiftNoteCard';
import { FloriographyDialog } from './components/FloriographyDialog';
import { WaxSeal } from './components/WaxSeal';
import { botanicalAudio } from './utils/sound';
import { analyzeBouquetVibe } from './utils/bouquetVibe';
import { decodeBouquetFromUrl, encodeBouquetUrl } from './utils/shareLink';
import { exportBouquetPng } from './utils/exportPng';

const SAMPLE_NAMES = ['ARY', 'LILY', 'ELENA', 'SAGE'];

const UNWRAP_PETAL_CONFIG = [
  { left: '16%', delay: '0.05s', dur: '2.9s', drift: '-22px', rot: '-26deg', hue: '#e6a8ad' },
  { left: '28%', delay: '0.24s', dur: '3.1s', drift: '18px', rot: '32deg', hue: '#f2dfb8' },
  { left: '41%', delay: '0.14s', dur: '2.7s', drift: '-14px', rot: '22deg', hue: '#e5989b' },
  { left: '54%', delay: '0.32s', dur: '3.2s', drift: '24px', rot: '-34deg', hue: '#d7c3e6' },
  { left: '66%', delay: '0.18s', dur: '2.8s', drift: '-16px', rot: '18deg', hue: '#f3d1c8' },
  { left: '78%', delay: '0.40s', dur: '3.0s', drift: '14px', rot: '-22deg', hue: '#e9b8a9' },
  { left: '88%', delay: '0.10s', dur: '2.95s', drift: '-18px', rot: '28deg', hue: '#eed6d6' },
];

export function App() {
  const sharedInitial = useMemo(() => decodeBouquetFromUrl(), []);

  const [name, setName] = useState<string>(sharedInitial?.n ?? '');
  const [paperId, setPaperId] = useState<string>(sharedInitial?.p ?? 'parchment');
  const [sealId, setSealId] = useState<string>(sharedInitial?.s ?? 'garnet');
  const [giftTo, setGiftTo] = useState<string>(sharedInitial?.to ?? '');
  const [giftFrom, setGiftFrom] = useState<string>(sharedInitial?.from ?? '');
  const [giftMessage, setGiftMessage] = useState<string>(sharedInitial?.msg ?? '');

  const [isGiftMode, setIsGiftMode] = useState<boolean>(Boolean(sharedInitial));
  const [giftPhase, setGiftPhase] = useState<'sealed' | 'unwrapping' | 'opened'>(() =>
    sharedInitial ? 'sealed' : 'opened'
  );
  const [revealSeq, setRevealSeq] = useState<number>(1);
  const [isFinalized, setIsFinalized] = useState<boolean>(Boolean(sharedInitial));

  const [selectedBloom, setSelectedBloom] = useState<PlacedFlower | null>(null);
  const [noteModalOpen, setNoteModalOpen] = useState<boolean>(false);
  const [ledgerOpen, setLedgerOpen] = useState<boolean>(false);

  const [muted, setMuted] = useState<boolean>(false);
  const [ambientPlaying, setAmbientPlaying] = useState<boolean>(false);
  const [breezeEnabled, setBreezeEnabled] = useState<boolean>(true);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const unwrapTimerRef = useRef<number | null>(null);

  const activeTheme = useMemo(
    () => PAPER_THEMES.find((t) => t.id === paperId) ?? PAPER_THEMES[0],
    [paperId]
  );

  const activeSeal = useMemo(
    () => WAX_SEALS.find((s) => s.id === sealId) ?? WAX_SEALS[0],
    [sealId]
  );

  const bouquetVibe = useMemo(() => analyzeBouquetVibe(name), [name]);

  const recipientInitial = useMemo(() => {
    const src = (giftTo || name || '❀').trim();
    const match = src.match(/[A-Za-z]/);
    return match ? match[0].toUpperCase() : '❀';
  }, [giftTo, name]);

  const placedForLegend = useMemo(() => computeBouquetLayout(name), [name]);
  const uniqueGiftLetters = useMemo(() => {
    const clean = name.toUpperCase().replace(/[^A-Z]/g, '');
    return Array.from(new Set(clean.split(''))).filter((ch) => Boolean(FLOWERS[ch]));
  }, [name]);

  const envelopeClosed = isGiftMode && giftPhase !== 'opened';

  // Apply active paper theme + dynamic bouquet vibe tokens to document root
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--bg-start', activeTheme.bgStart);
    root.style.setProperty('--bg-end', activeTheme.bgEnd);
    root.style.setProperty('--desk-edge', activeTheme.deskEdge);
    root.style.setProperty('--surface', activeTheme.surface);
    root.style.setProperty('--ink', activeTheme.ink);
    root.style.setProperty('--muted-ink', activeTheme.mutedInk);
    root.style.setProperty('--border', activeTheme.border);
    root.style.setProperty('--vibe-aura', bouquetVibe.auraColor);
    root.style.setProperty('--vibe-wash-1', bouquetVibe.washPrimary);
    root.style.setProperty('--vibe-wash-2', bouquetVibe.washSecondary);

    const useVibeAccent = !activeTheme.isDark && name.length > 0;
    root.style.setProperty(
      '--ribbon',
      useVibeAccent ? bouquetVibe.ribbonColor : activeTheme.ribbon
    );
    root.style.setProperty(
      '--ribbon-shade',
      useVibeAccent ? bouquetVibe.ribbonShade : activeTheme.ribbonShade
    );
    root.style.setProperty(
      '--ribbon-ink',
      useVibeAccent ? bouquetVibe.ribbonInk : activeTheme.ribbonInk
    );
    root.style.colorScheme = activeTheme.isDark ? 'dark' : 'light';
  }, [activeTheme, bouquetVibe, name.length]);

  // Cleanup ambient sound & unwrap timers on unmount
  useEffect(() => {
    return () => {
      botanicalAudio.setAmbient(false);
      if (unwrapTimerRef.current !== null) {
        window.clearTimeout(unwrapTimerRef.current);
      }
    };
  }, []);

  const handleAddLetter = useCallback(
    (letter: string) => {
      const ch = letter.toUpperCase();
      if (!FLOWERS[ch]) return;
      setName((prev) => {
        if (prev.length >= MAX_NAME_LENGTH) return prev;
        botanicalAudio.playFlowerNote(ch, muted);
        return prev + ch;
      });
      setSelectedBloom(null);
    },
    [muted]
  );

  const handleBackspace = useCallback(() => {
    setName((prev) => {
      if (prev.length === 0) return prev;
      botanicalAudio.playSoftClick(muted);
      return prev.slice(0, -1);
    });
    setSelectedBloom(null);
  }, [muted]);

  const handleFinalize = useCallback(() => {
    if (name.length === 0) return;
    botanicalAudio.playRevealChord(muted);
    setIsFinalized(true);
    setSelectedBloom(null);
  }, [muted, name.length]);

  const handleReset = useCallback(() => {
    botanicalAudio.playSoftClick(muted);
    if (unwrapTimerRef.current !== null) {
      window.clearTimeout(unwrapTimerRef.current);
      unwrapTimerRef.current = null;
    }
    setName('');
    setGiftTo('');
    setGiftFrom('');
    setGiftMessage('');
    setIsGiftMode(false);
    setGiftPhase('opened');
    setIsFinalized(false);
    setSelectedBloom(null);
    if (window.location.search) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, [muted]);

  // Physical keyboard support while composing
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isFinalized || noteModalOpen || ledgerOpen || isGiftMode) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        handleAddLetter(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Enter' && name.length > 0) {
        e.preventDefault();
        handleFinalize();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    handleAddLetter,
    handleBackspace,
    handleFinalize,
    isFinalized,
    isGiftMode,
    ledgerOpen,
    name.length,
    noteModalOpen,
  ]);

  const handleToggleAmbient = () => {
    const next = !ambientPlaying;
    setAmbientPlaying(next);
    botanicalAudio.setAmbient(next);
  };

  const handleToggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (nextMuted && ambientPlaying) {
      setAmbientPlaying(false);
      botanicalAudio.setAmbient(false);
    }
  };

  const handleCopyShareLink = async () => {
    const shareUrl = encodeBouquetUrl({
      n: name,
      p: paperId,
      s: sealId,
      to: giftTo,
      from: giftFrom,
      msg: giftMessage,
    });
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      window.prompt('Copy your shareable bouquet link:', shareUrl);
    }
  };

  const handleDownloadPng = async () => {
    if (isExporting || name.length === 0) return;
    setIsExporting(true);
    try {
      await exportBouquetPng({
        name,
        theme: activeTheme,
        seal: activeSeal,
        vibe: bouquetVibe,
        to: giftTo,
        from: giftFrom,
        message: giftMessage,
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleBreakSeal = () => {
    if (giftPhase !== 'sealed') return;
    setGiftPhase('unwrapping');
    botanicalAudio.playRevealChord(muted);
    unwrapTimerRef.current = window.setTimeout(() => {
      setGiftPhase('opened');
      setRevealSeq((prev) => prev + 1);
      unwrapTimerRef.current = null;
    }, 540);
  };

  const handleReplayReveal = () => {
    botanicalAudio.playRevealChord(muted);
    setSelectedBloom(null);
    setRevealSeq((prev) => prev + 1);
  };

  const handleSelectSample = (sample: string) => {
    setName(sample);
    setSelectedBloom(null);
    botanicalAudio.playRevealChord(muted);
  };

  return (
    <div className={`atelier-root ${activeTheme.isDark ? 'is-dark' : ''}`}>
      {/* Cold-press 300gsm watercolor paper grain + dynamic pigment washes */}
      <div className="watercolor-washes" aria-hidden="true" />
      <div className="paper-grain-backdrop" aria-hidden="true">
        <svg className="cold-press-svg" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="cold-press-tooth" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.72"
                numOctaves="4"
                seed="7"
                stitchTiles="stitch"
                result="noise"
              />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.42  0 0 0 0 0.34  0 0 0 0 0.26  0 0 0 0.085 0"
                in="noise"
              />
            </filter>
          </defs>
          <rect width="100%" height="100%" filter="url(#cold-press-tooth)" />
        </svg>
      </div>

      {/* Subtle pressed-herbarium corner watermarks */}
      <div className="atelier-corner-botanicals" aria-hidden="true">
        <img
          src="/botanical/eucalyptus.png"
          alt=""
          draggable={false}
          className="corner-sprig corner-tl"
        />
        <img
          src="/botanical/babysbreath.png"
          alt=""
          draggable={false}
          className="corner-sprig corner-br"
        />
      </div>

      {/* Top Navigation & Controls */}
      <header className="atelier-topbar">
        <div className="topbar-left">
          {!isGiftMode && name.length > 0 ? (
            <button
              type="button"
              className="topbar-pill"
              onClick={handleReset}
              aria-label="Start a new bouquet"
            >
              <RotateCcw size={15} />
              <span>New</span>
            </button>
          ) : (
            <span className="atelier-brand">
              <Sparkles size={15} />
              <span>Flora Atelier</span>
              {isGiftMode && giftPhase === 'opened' && (
                <em className="brand-gift-tag">· Keepsake Gift</em>
              )}
            </span>
          )}
        </div>

        <div className="topbar-right">
          <button
            type="button"
            className="topbar-pill"
            onClick={() => setBreezeEnabled((prev) => !prev)}
            aria-label={breezeEnabled ? 'Pause gentle breeze motion' : 'Play gentle breeze motion'}
          >
            {breezeEnabled ? <Pause size={15} /> : <Wind size={15} />}
            <span className="hide-xs">{breezeEnabled ? 'Still' : 'Breeze'}</span>
          </button>

          <button
            type="button"
            className="topbar-pill"
            onClick={() => setLedgerOpen(true)}
            aria-label="Open flower meanings dictionary"
          >
            <BookOpen size={15} />
            <span className="hide-xs">Floriography</span>
          </button>

          <button
            type="button"
            className="topbar-pill"
            onClick={handleToggleAmbient}
            aria-label={ambientPlaying ? 'Pause ambient melody' : 'Play ambient melody'}
          >
            {ambientPlaying ? <Pause size={15} /> : <Music size={15} />}
            <span className="hide-xs">{ambientPlaying ? 'Pause' : 'Melody'}</span>
          </button>

          <button
            type="button"
            className="topbar-icon-btn"
            onClick={handleToggleMute}
            aria-label={muted ? 'Unmute sound chimes' : 'Mute sound chimes'}
            title={muted ? 'Unmute chimes' : 'Mute chimes'}
          >
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        </div>
      </header>

      {/* Shared Bouquet Wax-Seal Unwrap Splash */}
      {envelopeClosed ? (
        <main className="envelope-reveal-wrap">
          <section
            className={`envelope-card ${giftPhase === 'unwrapping' ? 'is-unwrapping' : ''}`}
            aria-label="Sealed floral gift"
          >
            <svg
              className="envelope-flap-lines"
              viewBox="0 0 100 44"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polygon points="0,0 100,0 50,36" className="envelope-flap-fill" />
              <polyline points="0,0 50,36 100,0" className="envelope-flap-crease" />
            </svg>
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

            <p className="envelope-kicker">Botanical Post ✦ Hand-Wrapped</p>
            <h1 className="envelope-title">
              {giftTo ? `For ${giftTo}` : 'A Bouquet Was Arranged For You'}
            </h1>
            <img
              src="/botanical/letter-divider.png"
              alt=""
              aria-hidden="true"
              draggable={false}
              className="letter-divider-img envelope-divider"
            />
            <p className="envelope-sub">
              {giftFrom
                ? `Sent with affection by ${giftFrom}. Break the wax seal to unwrap your bespoke blooms.`
                : 'Each letter in this arrangement blooms into its own flower and hidden botanical meaning.'}
            </p>
            <button
              type="button"
              className="break-seal-btn"
              onClick={handleBreakSeal}
              disabled={giftPhase === 'unwrapping'}
            >
              <WaxSeal seal={activeSeal} monogram={recipientInitial} size={76} />
              <span>{giftPhase === 'unwrapping' ? 'Unwrapping...' : 'Break Seal & Unwrap'}</span>
            </button>
          </section>
        </main>
      ) : isGiftMode ? (
        <main className="atelier-main gift-keepsake-main">
          {/* Gentle celebratory drifting petals upon reveal */}
          {breezeEnabled && (
            <div key={`petals-${revealSeq}`} className="gift-petal-shower" aria-hidden="true">
              {UNWRAP_PETAL_CONFIG.map((p, idx) => (
                <span
                  key={idx}
                  className="drift-petal"
                  style={
                    {
                      left: p.left,
                      backgroundColor: p.hue,
                      animationDelay: p.delay,
                      animationDuration: p.dur,
                      '--petal-drift': p.drift,
                      '--petal-rot': p.rot,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          )}

          <header key={`gift-head-${revealSeq}`} className="gift-keepsake-banner-intro">
            <span className="gift-intro-kicker">
              {bouquetVibe.title} · Hand-Wrapped For You
            </span>
          </header>

          <div className="stage-layout is-finalized is-gift-keepsake">
            <div className="bouquet-frame">
              <BouquetStage
                key={`gift-stage-${revealSeq}`}
                ref={stageRef}
                name={name}
                theme={activeTheme}
                seal={activeSeal}
                vibe={bouquetVibe}
                isFinalized={true}
                breezeEnabled={breezeEnabled}
                isRevealing={true}
                selectedIndex={selectedBloom?.index ?? null}
                onSelectFlower={(item) => {
                  botanicalAudio.playFlowerNote(item.letter, muted);
                  setSelectedBloom((prev) =>
                    prev?.index === item.index ? null : item
                  );
                }}
              />

              {selectedBloom ? (
                <div className="bloom-inspector" role="status">
                  <div className="bloom-inspector-badge">{selectedBloom.letter}</div>
                  <div className="bloom-inspector-text">
                    <strong>{selectedBloom.spec.name}</strong>{' '}
                    <em className="latin-sub">({selectedBloom.spec.latin})</em>
                    <p>
                      {selectedBloom.spec.meaning} — {selectedBloom.spec.poeticNote}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="gift-tap-hint">
                  ✦ Tap any bloom on the bouquet to hear its chime &amp; read its hidden meaning
                </p>
              )}
            </div>

            <div className="finalized-sidebar gift-keepsake-sidebar">
              <GiftNoteCard
                to={giftTo}
                from={giftFrom}
                message={giftMessage}
                bouquetName={name}
                seal={activeSeal}
                recipientInitial={recipientInitial}
                readOnly={true}
              />

              {/* Dedicated Floriography Legend for THIS bouquet */}
              <section className="gift-blooms-strip" aria-label="Flowers inside your bouquet">
                <p className="gift-blooms-heading">
                  Your {name.length} {name.length === 1 ? 'Bloom' : 'Blooms'} in Floriography
                </p>
                <div className="gift-bloom-chips">
                  {uniqueGiftLetters.map((ch) => {
                    const spec = FLOWERS[ch];
                    const isActive = selectedBloom?.letter === ch;
                    return (
                      <button
                        key={ch}
                        type="button"
                        className={`gift-bloom-chip ${isActive ? 'is-active' : ''}`}
                        onClick={() => {
                          const match = placedForLegend.find((f) => f.letter === ch);
                          if (match) {
                            botanicalAudio.playFlowerNote(ch, muted);
                            setSelectedBloom((prev) =>
                              prev?.letter === ch ? null : match
                            );
                          }
                        }}
                      >
                        <img
                          src={getFlowerSpriteUrl(ch, 'center')}
                          alt=""
                          aria-hidden="true"
                          className="gift-bloom-chip-img"
                        />
                        <span className="gift-bloom-chip-text">
                          <strong>{spec.name}</strong>
                          <em>{spec.meaning}</em>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              <div className="finalized-actions gift-keepsake-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleReplayReveal}
                >
                  <Sparkles size={15} />
                  <span>Replay Reveal</span>
                </button>

                <button
                  type="button"
                  className="btn-primary"
                  onClick={handleDownloadPng}
                  disabled={isExporting}
                >
                  <Download size={16} />
                  <span>{isExporting ? 'Rendering...' : 'Save Keepsake Card'}</span>
                </button>
              </div>

              <button
                type="button"
                className="gift-compose-link"
                onClick={handleReset}
              >
                Inspired? Compose your own bouquet →
              </button>
            </div>
          </div>
        </main>
      ) : (
        <main className="atelier-main">
          {/* Header prompt when composing vs finalized title */}
          {!isFinalized ? (
            <div className="compose-header">
              <div className="star-mark" aria-hidden="true">
                ✦
              </div>
              <h1 className="compose-title">TYPE A NAME</h1>
              <div className="name-readout-row">
                <p className={`name-display ${name.length === 0 ? 'is-placeholder' : ''}`}>
                  {name.length > 0 ? name : '[RECIPIENT_NAME]'}
                </p>
                <span className="name-counter" aria-label={`${name.length} of ${MAX_NAME_LENGTH} letters`}>
                  {String(name.length).padStart(2, '0')} / {MAX_NAME_LENGTH}
                </span>
              </div>

              {name.length > 0 ? (
                <p className="vibe-subtitle">
                  <span className="vibe-pill">{bouquetVibe.title}</span>
                  <span>{bouquetVibe.subtitle}</span>
                </p>
              ) : (
                <div className="sample-chips" aria-label="Try a sample name">
                  <span className="sample-label">Try:</span>
                  {SAMPLE_NAMES.map((sample) => (
                    <button
                      key={sample}
                      type="button"
                      className="sample-chip"
                      onClick={() => handleSelectSample(sample)}
                    >
                      {sample}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : null}

          {/* Bouquet Stage + Optional Side Gift Note Card */}
          <div className={`stage-layout ${isFinalized ? 'is-finalized' : ''}`}>
            <div className="bouquet-frame">
              <BouquetStage
                ref={stageRef}
                name={name}
                theme={activeTheme}
                seal={activeSeal}
                vibe={bouquetVibe}
                isFinalized={isFinalized}
                breezeEnabled={breezeEnabled}
                selectedIndex={selectedBloom?.index ?? null}
                onSelectFlower={(item) => {
                  botanicalAudio.playFlowerNote(item.letter, muted);
                  setSelectedBloom((prev) =>
                    prev?.index === item.index ? null : item
                  );
                }}
              />

              {/* Selected flower floriography callout */}
              {selectedBloom && (
                <div className="bloom-inspector" role="status">
                  <div className="bloom-inspector-badge">{selectedBloom.letter}</div>
                  <div className="bloom-inspector-text">
                    <strong>{selectedBloom.spec.name}</strong>{' '}
                    <em className="latin-sub">({selectedBloom.spec.latin})</em>
                    <p>{selectedBloom.spec.meaning} — {selectedBloom.spec.poeticNote}</p>
                  </div>
                </div>
              )}
            </div>

            {isFinalized && (
              <div className="finalized-sidebar">
                <div className="finalized-header">
                  <p className="finalized-kicker">
                    <Flower2 size={14} />
                    <span>
                      {bouquetVibe.title} · {name.length} {name.length === 1 ? 'Bloom' : 'Blooms'}
                    </span>
                  </p>
                </div>

                <GiftNoteCard
                  to={giftTo}
                  from={giftFrom}
                  message={giftMessage}
                  seal={activeSeal}
                  recipientInitial={recipientInitial}
                  onEdit={() => setNoteModalOpen(true)}
                />

                {/* Paper Theme Swatches */}
                <section className="paper-picker" aria-label="Wrapping paper and background theme">
                  <p className="paper-picker-label">TAP TO CHANGE PAPER</p>
                  <div className="paper-swatches">
                    {PAPER_THEMES.map((t) => {
                      const active = t.id === paperId;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          className={`paper-swatch-btn ${active ? 'is-active' : ''}`}
                          style={{ backgroundColor: t.swatch }}
                          onClick={() => {
                            setPaperId(t.id);
                            botanicalAudio.playSoftClick(muted);
                          }}
                          aria-label={`Select ${t.label} paper`}
                          aria-pressed={active}
                          title={t.label}
                        />
                      );
                    })}
                  </div>
                </section>

                {/* Bouquet Actions */}
                <div className="finalized-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setIsFinalized(false);
                      botanicalAudio.playSoftClick(muted);
                    }}
                  >
                    <Pencil size={15} />
                    <span>Edit Blooms</span>
                  </button>

                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={handleCopyShareLink}
                  >
                    {copiedLink ? <Check size={15} /> : <Link2 size={15} />}
                    <span>{copiedLink ? 'Link Copied!' : 'Share Gift Link'}</span>
                  </button>

                  <button
                    type="button"
                    className="btn-primary full-span"
                    onClick={handleDownloadPng}
                    disabled={isExporting}
                  >
                    <Download size={16} />
                    <span>{isExporting ? 'Rendering Keepsake...' : 'Save High-Res PNG Card'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Composing Keyboard */}
          {!isFinalized && (
            <BotanicalKeyboard
              name={name}
              onAddLetter={handleAddLetter}
              onBackspace={handleBackspace}
              onFinalize={handleFinalize}
            />
          )}
        </main>
      )}

      {/* Modals */}
      <GiftNoteModal
        open={noteModalOpen}
        to={giftTo}
        from={giftFrom}
        message={giftMessage}
        sealId={sealId}
        recipientInitial={recipientInitial}
        onSave={({ to, from, message, sealId: nextSeal }) => {
          setGiftTo(to);
          setGiftFrom(from);
          setGiftMessage(message);
          setSealId(nextSeal);
          botanicalAudio.playSoftClick(muted);
        }}
        onClose={() => setNoteModalOpen(false)}
      />

      <FloriographyDialog
        open={ledgerOpen}
        name={name}
        onClose={() => setLedgerOpen(false)}
      />
    </div>
  );
}

export default App;
