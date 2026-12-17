// Story id that also works where crypto.randomUUID is missing (plain-http LAN dev origins, iOS < 15.4).
// Pure and dependency-free so `node --test` can import it.
const hex = (n: number) => n.toString(16).padStart(2, '0');

export function newStoryId(c: Partial<Crypto> | undefined = globalThis.crypto): string {
  if (typeof c?.randomUUID === 'function') return c.randomUUID();
  if (typeof c?.getRandomValues === 'function') {
    const b = c.getRandomValues(new Uint8Array(16));
    b[6] = (b[6] & 0x0f) | 0x40; // v4
    b[8] = (b[8] & 0x3f) | 0x80;
    const h = Array.from(b, hex).join('');
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
  }
  return `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
