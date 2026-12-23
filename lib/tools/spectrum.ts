/**
 * Estimates how much of an image's claimed resolution is real detail.
 * Natural detail fades slowly toward fine frequencies. An enlarged image stops early,
 * because enlarging can't invent the detail it never had. We look for where it stops.
 */
const N = 256;

function fft(re: Float64Array, im: Float64Array) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const a = (-2 * Math.PI) / len, h = len >> 1;
    for (let k = 0; k < h; k++) {
      const c = Math.cos(a * k), s = Math.sin(a * k);
      for (let i = k; i < n; i += len) {
        const j = i + h, x = re[j] * c - im[j] * s, y = re[j] * s + im[j] * c;
        re[j] = re[i] - x; im[j] = im[i] - y; re[i] += x; im[i] += y;
      }
    }
  }
}

/** Average power at each distance from the centre of a tile's spectrum. */
function radial(g: Float32Array, w: number, x0: number, y0: number) {
  let mean = 0;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) mean += g[(y0 + y) * w + x0 + x];
  mean /= N * N;
  const win = Float64Array.from({ length: N }, (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (N - 1)));
  const re = Array.from({ length: N }, () => new Float64Array(N)), im = Array.from({ length: N }, () => new Float64Array(N));
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) re[y][x] = (g[(y0 + y) * w + x0 + x] - mean) * win[x] * win[y];
    fft(re[y], im[y]);
  }
  const sum = new Float64Array(N / 2), cnt = new Float64Array(N / 2), cr = new Float64Array(N), ci = new Float64Array(N);
  for (let x = 0; x < N; x++) {
    for (let y = 0; y < N; y++) { cr[y] = re[y][x]; ci[y] = im[y][x]; }
    fft(cr, ci);
    const fx = x < N / 2 ? x : x - N;
    for (let y = 0; y < N; y++) {
      const r = Math.round(Math.hypot(fx, y < N / 2 ? y : y - N));
      if (r > 0 && r < N / 2) { sum[r] += cr[y] * cr[y] + ci[y] * ci[y]; cnt[r]++; }
    }
  }
  return sum.map((s, i) => (cnt[i] ? s / cnt[i] : 0));
}

const band = [8, 16, 24, 32, 40, 48, 56, 64, 72, 80, 88, 96, 104, 112, 120];
const around = (P: Float64Array, r: number) => {
  const hi = Math.min(126, r + 3);
  let s = 0;
  for (let i = r - 3; i <= hi; i++) s += Math.log10(P[i] + 1);
  return s / (hi - r + 4);
};
/** How fast the spectrum falls between neighbouring bands, and how far below coarse detail it ends up. */
function features(P: Float64Array) {
  const L = band.map((r) => around(P, r)), base = (L[0] + L[1] + L[2]) / 3;
  return [1, ...L.slice(1).map((v, i) => v - L[i]), ...[5, 7, 9, 11, 13].map((i) => (L[i] - base) ** 2)];
}
/**
 * Fitted by ridge regression on photographs shrunk, enlarged by known amounts (1.25x to 4x, three methods)
 * and recompressed. On photographs it hadn't seen, the middle estimate was within about 0.06 of the true ratio.
 */
const W = [0.4739, -0.375, -0.353, 0.1134, 0.6415, 0.3208, 0.8319, 1.2811, 0.2248, 0.3902, 0.049, 0.1349, -0.2305, -0.2497, 0.4275, -0.3624, 0.0635, 0.0635, 0, -0.0293];

export type Reading = { ratio: number; curve: number[] };

/** `gray` is luminance 0-255. Returns null when the image is too small or too flat to judge. */
export function readDetail(gray: Float32Array, w: number, h: number): Reading | null {
  if (w < N || h < N) return null;
  const tiles: { x: number; y: number; e: number }[] = [];
  const nx = Math.min(7, Math.max(1, Math.floor(w / N) * 2 - 1)), ny = Math.min(7, Math.max(1, Math.floor(h / N) * 2 - 1));
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const x = nx > 1 ? Math.round((i * (w - N)) / (nx - 1)) : (w - N) >> 1, y = ny > 1 ? Math.round((j * (h - N)) / (ny - 1)) : (h - N) >> 1;
    let e = 0;
    for (let b = 0; b < N - 2; b += 2) for (let a = 0; a < N - 2; a += 2) {
      const p = (y + b) * w + x + a;
      e += Math.abs(gray[p] - gray[p + 2]) + Math.abs(gray[p] - gray[p + 2 * w]);
    }
    tiles.push({ x, y, e: e / (N * N) });
  }
  // The busiest parts are where detail would be, if there is any. Sky and backdrops say nothing.
  const best = tiles.sort((a, b) => b.e - a.e).slice(0, 6).filter((t) => t.e > 0.25);
  if (!best.length) return null;

  const P = new Float64Array(N / 2);
  for (const t of best) radial(gray, w, t.x, t.y).forEach((v, i) => (P[i] += v / best.length));
  const f = features(P), y = f.reduce((sum, v, i) => sum + v * W[i], 0);
  // Drawn on a log scale, so the fall from coarse detail (left) to fine detail (right) is visible.
  const line = band.map((r) => around(P, r)), top = line[0], low = Math.min(top - 6, ...line);
  return { ratio: Math.max(0.1, 2 ** Math.min(0, y)), curve: line.map((v) => (v - low) / (top - low)) };
}
