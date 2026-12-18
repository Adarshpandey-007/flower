import { BouquetGiftPayload } from '../data/themes';

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64: string): string {
  const padded = b64.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeBouquetUrl(payload: BouquetGiftPayload): string {
  const compact: BouquetGiftPayload = {
    n: payload.n.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 18),
    p: payload.p,
    s: payload.s,
  };
  if (payload.to) compact.to = payload.to;
  if (payload.from) compact.from = payload.from;
  if (payload.msg) compact.msg = payload.msg;

  const encoded = toBase64Url(JSON.stringify(compact));
  const url = new URL(window.location.href);
  url.searchParams.set('b', encoded);
  return url.toString();
}

export function decodeBouquetFromUrl(): BouquetGiftPayload | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('b');
    if (!raw) return null;
    const parsed = JSON.parse(fromBase64Url(raw)) as Partial<BouquetGiftPayload>;
    if (!parsed || typeof parsed.n !== 'string') return null;
    const cleanName = parsed.n.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 18);
    if (!cleanName) return null;
    return {
      n: cleanName,
      p: typeof parsed.p === 'string' ? parsed.p : 'parchment',
      s: typeof parsed.s === 'string' ? parsed.s : 'garnet',
      to: typeof parsed.to === 'string' ? parsed.to.slice(0, 32) : '',
      from: typeof parsed.from === 'string' ? parsed.from.slice(0, 32) : '',
      msg: typeof parsed.msg === 'string' ? parsed.msg.slice(0, 160) : '',
    };
  } catch {
    return null;
  }
}
