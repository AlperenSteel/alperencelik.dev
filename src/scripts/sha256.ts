
const K: number[] = [];
const H0: number[] = [];
(() => {
  const composite: Record<number, boolean> = {};
  let c = 0;
  for (let n = 2; c < 64; n++) {
    if (composite[n]) continue;
    for (let i = n * n; i < 400; i += n) composite[i] = true;
    if (c < 8) H0[c] = (Math.pow(n, 1 / 2) * 2 ** 32) | 0;
    K[c++] = (Math.pow(n, 1 / 3) * 2 ** 32) | 0;
  }
})();

const ror = (x: number, n: number) => (x >>> n) | (x << (32 - n));
const enc = new TextEncoder();

export function sha256Sync(str: string): string {
  const bytes = Array.from(enc.encode(str));
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  bytes.push(0, 0, 0, 0, (bitLen >>> 24) & 255, (bitLen >>> 16) & 255, (bitLen >>> 8) & 255, bitLen & 255);

  const h = H0.slice();
  const w = new Array<number>(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = (bytes[off + 4 * i] << 24) | (bytes[off + 4 * i + 1] << 16) | (bytes[off + 4 * i + 2] << 8) | bytes[off + 4 * i + 3];
    }
    for (let i = 16; i < 64; i++) {
      const a = w[i - 15];
      const b = w[i - 2];
      w[i] = (w[i - 16] + (ror(a, 7) ^ ror(a, 18) ^ (a >>> 3)) + w[i - 7] + (ror(b, 17) ^ ror(b, 19) ^ (b >>> 10))) | 0;
    }
    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const t1 = (hh + (ror(e, 6) ^ ror(e, 11) ^ ror(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
      const t2 = ((ror(a, 2) ^ ror(a, 13) ^ ror(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      hh = g;
      g = f;
      f = e;
      e = (d + t1) | 0;
      d = c;
      c = b;
      b = a;
      a = (t1 + t2) | 0;
    }
    [a, b, c, d, e, f, g, hh].forEach((v, i) => (h[i] = (h[i] + v) | 0));
  }
  return h.map((x) => (x >>> 0).toString(16).padStart(8, '0')).join('');
}

const subtle = typeof crypto !== 'undefined' ? crypto.subtle : undefined;

export async function sha256(str: string): Promise<string> {
  if (!subtle) return sha256Sync(str);
  const buf = await subtle.digest('SHA-256', enc.encode(str));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
}
