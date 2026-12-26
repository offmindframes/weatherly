import { SkySceneKind, SkySceneSpec } from './wmo';

type Rgb = [number, number, number];

interface ScenePalette {
  zen: Rgb;
  mid: Rgb;
  low: Rgb;
  shade: Rgb;
  rim: Rgb;
  glow: Rgb;
  land: Rgb;
  deep: Rgb;
}

const SCENE_MODE_INDEX: Record<SkySceneKind, number> = {
  clear: 0,
  'partly-cloudy': 1,
  rain: 2,
  snow: 3,
  thunder: 4,
  'clear-night': 5,
  overcast: 6,
  fog: 7,
  drizzle: 8,
  'heavy-rain': 9,
  hail: 10,
  blizzard: 11,
  sleet: 12,
};

const PALETTE_HEX: Record<SkySceneKind, string> = {
  clear: '344b97 ef9499 ffba6b 635387 ffa885 fff392 795677 283459',
  'partly-cloudy': '4c7bc8 93bdeb f8daba 586697 fffefa fff0cd 646e96 354774',
  rain: '223556 657ca1 bdd9e8 182e51 94accb d0e9fa 415879 162943',
  snow: '7086ae bacde5 fbe1d8 6479a2 e1e9fa fff3d8 7d8dac 374e70',
  thunder: '171735 535187 c49dca 171532 8885b5 ddcaff 3e3761 1b1c39',
  'clear-night': '080f32 26357a b07fa3 202654 615791 a4caff 3f4274 111837',
  overcast: '58647c 92a4bc e8d7c6 48546b b4bece fce9c7 726e85 39425c',
  fog: '8895b1 e6cebe f7dfcc 9198af dfdce3 ffe8c5 9193ac 586583',
  drizzle: '657c8b 90b3bd c9d8d1 3e5264 b7c7cf d9efe4 597281 2b485b',
  'heavy-rain': '132342 36507a 778aa7 111d3a 536784 9cbad0 283b56 0d1b32',
  hail: '1f3a43 487675 a1c6b7 152d3a 80a6a4 c8efe4 355362 132d42',
  blizzard: '526891 99aecb b4d5e5 42587c b8cfe9 e0f3ff 506185 273e5e',
  sleet: '52597c 95a4b9 d5cbd1 434e6f bfc7d8 eae6fa 6b7391 324160',
};

const NIGHT_TINT: ScenePalette = parsePalette(
  '091030 1c295c 3d476c 14193c 4e5986 8ab0e6 202446 0d142f'
);

function parsePalette(spec: string): ScenePalette {
  const parts = spec.split(' ').map((hex): Rgb => [
    parseInt(hex.slice(0, 2), 16),
    parseInt(hex.slice(2, 4), 16),
    parseInt(hex.slice(4, 6), 16),
  ]);
  return {
    zen: parts[0],
    mid: parts[1],
    low: parts[2],
    shade: parts[3],
    rim: parts[4],
    glow: parts[5],
    land: parts[6],
    deep: parts[7],
  };
}

const PARSED_PALETTES: Record<SkySceneKind, ScenePalette> = Object.fromEntries(
  (Object.keys(PALETTE_HEX) as SkySceneKind[]).map((k) => [k, parsePalette(PALETTE_HEX[k])])
) as Record<SkySceneKind, ScenePalette>;

function clamp(x: number): number {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}

function smooth(x: number): number {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}

function mixRgb(a: Rgb, b: Rgb, t: number): Rgb {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

function darkenPaletteForNight(pal: ScenePalette, amount: number): ScenePalette {
  return {
    zen: mixRgb(pal.zen, NIGHT_TINT.zen, amount),
    mid: mixRgb(pal.mid, NIGHT_TINT.mid, amount),
    low: mixRgb(pal.low, NIGHT_TINT.low, amount),
    shade: mixRgb(pal.shade, NIGHT_TINT.shade, amount),
    rim: mixRgb(pal.rim, NIGHT_TINT.rim, amount * 0.85),
    glow: mixRgb(pal.glow, NIGHT_TINT.glow, amount * 0.8),
    land: mixRgb(pal.land, NIGHT_TINT.land, amount),
    deep: mixRgb(pal.deep, NIGHT_TINT.deep, amount),
  };
}

function createRng(initialSeed: number): () => number {
  let seed = initialSeed >>> 0;
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

// Precomputed deterministic 256x256 value noise lattice (matches weatherly.html seed=812)
const NOISE_GRID: Float32Array = (() => {
  const rand = createRng(812);
  const arr = new Float32Array(65536);
  for (let i = 0; i < 65536; i++) {
    arr[i] = rand();
  }
  return arr;
})();

function sampleNoise(x: number, y: number): number {
  const a = Math.floor(x);
  const b = Math.floor(y);
  let u = x - a;
  let v = y - b;
  u = u * u * (3 - 2 * u);
  v = v * v * (3 - 2 * v);
  const i = (a + 256 * b) & 65535;
  return (
    ((1 - u) * NOISE_GRID[i] + u * NOISE_GRID[(i + 1) & 65535]) * (1 - v) +
    v * ((1 - u) * NOISE_GRID[(i + 256) & 65535] + u * NOISE_GRID[(i + 257) & 65535])
  );
}

function fbm(x: number, y: number): number {
  let r = 0;
  let k = 0.51;
  let cx = x;
  let cy = y;
  for (let i = 0; i < 6; i++) {
    r += k * sampleNoise(cx, cy);
    const nx = cx * 1.72 + cy * 1.1 + 32;
    cy = cy * 1.72 - cx * 1.1 + 8;
    cx = nx;
    k *= 0.51;
  }
  return r;
}

const MAX_RENDER_HEIGHT = 380;
const MIN_RENDER_HEIGHT = 240;
const MAX_RENDER_WIDTH = 960;
const MAX_CACHE_ENTRIES = 6;

const bitmapCache = new Map<string, HTMLCanvasElement>();

function getCacheKey(spec: SkySceneSpec, width: number, height: number, horizon: boolean): string {
  return `${spec.kind}:${spec.isNight ? 'n' : 'd'}:${spec.hasLightning ? 'l' : '0'}:${horizon ? 'h' : 's'}:${width}x${height}`;
}

function rememberBitmap(key: string, bitmap: HTMLCanvasElement): void {
  bitmapCache.delete(key);
  bitmapCache.set(key, bitmap);
  while (bitmapCache.size > MAX_CACHE_ENTRIES) {
    const oldest = bitmapCache.keys().next().value;
    if (!oldest) break;
    bitmapCache.delete(oldest);
  }
}

export function computeSkyRenderSize(
  clientWidth: number,
  clientHeight: number
): { width: number; height: number } | null {
  if (clientWidth < 16 || clientHeight < 16) return null;
  const aspect = clientWidth / clientHeight;
  let height = Math.min(MAX_RENDER_HEIGHT, Math.max(MIN_RENDER_HEIGHT, Math.round(clientHeight)));
  let width = Math.round(height * aspect);
  if (width > MAX_RENDER_WIDTH) {
    width = MAX_RENDER_WIDTH;
    height = Math.max(180, Math.round(width / aspect));
  }
  // Quantize to 8px steps so tiny layout shifts don't bust the cache
  width = Math.max(64, Math.round(width / 8) * 8);
  height = Math.max(64, Math.round(height / 8) * 8);
  return { width, height };
}

function renderSkyToCanvas(
  target: HTMLCanvasElement,
  spec: SkySceneSpec,
  W: number,
  H: number,
  horizon: boolean
): void {
  target.width = W;
  target.height = H;
  const ctx = target.getContext('2d');
  if (!ctx) return;

  const mode = SCENE_MODE_INDEX[spec.kind];
  const img = ctx.createImageData(W, H);
  const pix = img.data;
  // Separate deterministic RNG for stars, grain, forest pines, lightning and precipitation
  const rand = createRng(812 ^ ((mode + 1) * 2654435761));

  const isClearNight = spec.kind === 'clear-night';
  const isNight = spec.isNight || isClearNight;
  const isClear = spec.kind === 'clear' || isClearNight;
  const isPartlyCloudy = spec.kind === 'partly-cloudy';
  const isSnow = spec.kind === 'snow';
  const isStorm = spec.hasLightning || spec.kind === 'thunder';

  let palette = PARSED_PALETTES[spec.kind];
  if (isNight && !isClearNight) {
    // Darken sky/water/forest for night overcast, fog, and precipitation while keeping scene identity
    const darkenStrength =
      spec.kind === 'thunder' || spec.kind === 'heavy-rain'
        ? 0.32
        : spec.kind === 'fog' || spec.kind === 'snow' || spec.kind === 'blizzard'
          ? 0.66
          : 0.6;
    palette = darkenPaletteForNight(palette, darkenStrength);
  }

  const { zen, mid, low, shade, rim, glow, land, deep } = palette;

  const base = horizon ? 0.755 : 1.04;
  const sx = W * (W / H < 1.6 ? 0.764 : 0.741);
  const sy = H * (isNight ? 0.31 : spec.kind === 'clear' ? 0.455 : 0.34);
  const R = H * (isNight ? 0.077 : 0.098);
  const line = Math.floor(base * H);

  // Sky pass
  const skyRows = Math.min(line, H);
  for (let j = 0; j < skyRows; j++) {
    const y = j / H;
    const h = y / base;
    const col = h < 0.64 ? mixRgb(zen, mid, h / 0.64) : mixRgb(mid, low, (h - 0.64) / 0.36);

    for (let i = 0; i < W; i++) {
      const x = (i - sx) / H;
      const dy = (j - sy) / H;
      const d = Math.hypot(x, dy);
      const halo = Math.exp(-d * (isNight ? 5.8 : 3.6));
      let p = mixRgb(col, glow, halo * (isNight ? 0.45 : isClear ? 0.98 : 0.32));

      if (isClear || isPartlyCloudy) {
        const l = R / H - d;
        const light: Rgb = isNight ? [235, 247, 255] : [255, 255, 214];
        p = mixRgb(p, light, clamp(Math.exp(l * 38) * 0.43 + smooth(l * H + 1)));
        if (isNight && rand() > 0.998 && d > 0.08) {
          p = mixRgb(p, light, rand() * 0.93);
        }
      }

      const u = x * 2.6 + 7.2;
      const v = y * 4.8 + 3.1;
      const f = fbm(u, v);
      const q = fbm(u * 1.66 + f * 1.9, v * 1.85 + f * 1.65);
      const billow = f * 0.69 + q * 0.31;

      let edge = isClear
        ? 0.58 + 0.23 * Math.exp(-d * 4) - 0.075 * h
        : isPartlyCloudy
          ? 0.49 + 0.09 * Math.exp(-d * 6)
          : 0.316 + h * 0.13;
      if (spec.kind === 'clear') {
        edge += -0.062 + 0.042 * Math.cos(x * 6) + 0.06 * (1 - h);
      }
      if (spec.kind === 'overcast') edge = 0.23 + h * 0.16;
      if (spec.kind === 'fog') edge = 0.44 + h * 0.21;

      const depth = billow - edge;
      if (depth > -0.02) {
        const alpha = smooth((depth + 0.02) * 14) * (1 - 0.82 * smooth((h - 0.7) * 3.3));
        const t = clamp(0.24 + (q - 0.5) * 1.3 + (f - 0.5) * 0.24 + depth * 2.5);
        let cloud = mixRgb(rim, shade, clamp(t + (isPartlyCloudy ? -0.22 : 0)));
        if (isClear) cloud = mixRgb(cloud, shade, clamp(0.63 - h * 0.6));
        if (!isNight) {
          cloud = mixRgb(cloud, glow, clamp(Math.exp(-Math.abs(depth) * 22) * halo * 1.7));
        }
        p = mixRgb(p, cloud, alpha);
      }

      const fine = sampleNoise(x * 6, y * 115) * sampleNoise(x * 5, y * 17);
      p = mixRgb(p, rim, Math.max(0, fine - 0.34) * 0.49 * h);

      const k = (j * W + i) * 4;
      const grain = (rand() - 0.5) * 4;
      pix[k] = p[0] + grain;
      pix[k + 1] = p[1] + grain;
      pix[k + 2] = p[2] + grain;
      pix[k + 3] = 255;
    }
  }

  // Water reflection pass
  if (horizon) {
    for (let j = line; j < H; j++) {
      const y = (j - line) / Math.max(1, H - line);
      for (let i = 0; i < W; i++) {
        const x = (i - sx) / H;
        const wave = sampleNoise(i / (23 + 55 * y), j / (0.89 + 1.6 * y)) - 0.5;
        const dist = Math.abs(x + wave * (0.1 + 0.24 * y));
        const reflect = Math.exp(-dist * 4.8);
        let p = mixRgb(low, deep, clamp(0.26 + 0.76 * Math.sqrt(y) + wave * 0.31));
        const shimmer = clamp((sampleNoise(i / (8 + y * 26), j * 1.22) - 0.5) * 1.58 + 0.32);
        p = mixRgb(p, glow, reflect * (0.15 + 0.35 * shimmer));
        if (isClear || (isPartlyCloudy && isNight)) {
          const highlight: Rgb = isNight ? [176, 216, 255] : [255, 248, 184];
          p = mixRgb(p, highlight, clamp((0.7 + wave) * shimmer * 1.9) * Math.exp(-dist * 11));
        }
        const k = (j * W + i) * 4;
        const grain = (rand() - 0.5) * 6;
        pix[k] = p[0] + grain;
        pix[k + 1] = p[1] + grain;
        pix[k + 2] = p[2] + grain;
        pix[k + 3] = 255;
      }
    }
  }

  ctx.putImageData(img, 0, 0);

  // Layered forest / shoreline + atmospheric haze
  if (horizon) {
    const hasHaze = spec.kind === 'fog' || spec.kind === 'drizzle' || spec.kind === 'blizzard';
    const hazeAlpha = spec.kind === 'fog' ? 0.64 : spec.kind === 'blizzard' ? 0.36 : 0.18;

    for (let l = 0; l < 4; l++) {
      const layerRgb = mixRgb(land, deep, l / 3);
      const bank = line + 3 + l * l * 4;
      ctx.fillStyle = `rgba(${Math.round(layerRgb[0])},${Math.round(layerRgb[1])},${Math.round(layerRgb[2])},${0.46 + 0.17 * l})`;
      ctx.beginPath();
      ctx.moveTo(0, bank);
      for (let i = 0; i < W; i++) {
        const x = (i - sx) / H;
        const fall = smooth((Math.abs(x) - l * 0.093 + 0.08) * 2.1);
        const b = (0.2 + fbm(i * 0.004 + 15 * l, l * 7.7)) * (46 + l * 14) * fall;
        const y = bank - b - rand() * (l + 1) * fall;
        ctx.lineTo(i, y);
        if (l >= 2 && rand() < 0.23) {
          const size = (rand() * 12 + 3) * fall;
          ctx.lineTo(i + 1, y - size);
          ctx.lineTo(i + 3, y + 1);
        }
      }
      ctx.lineTo(W, bank);
      ctx.closePath();
      ctx.fill();

      if (hasHaze) {
        const haze = ctx.createLinearGradient(0, H * 0.19, 0, H * 0.94);
        haze.addColorStop(0, 'transparent');
        haze.addColorStop(
          0.7,
          `rgba(${Math.round(mid[0])},${Math.round(mid[1])},${Math.round(mid[2])},${hazeAlpha})`
        );
        haze.addColorStop(1, 'transparent');
        ctx.fillStyle = haze;
        ctx.fillRect(0, 0, W, H);
      }
    }
  }

  // Lightning bolt on thunderstorm & hailstorm
  if (isStorm) {
    ctx.save();
    const flash = (startX: number, startY: number, len: number, dx: number, w: number) => {
      let cx = startX;
      let cy = startY;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      for (let j = 0; j < len; j++) {
        cx += dx + rand() * 19 - 9.5;
        cy += rand() * 7 + 2;
        ctx.lineTo(cx, cy);
      }
      ctx.lineWidth = w;
      ctx.strokeStyle = '#f6e8ff';
      ctx.shadowColor = '#aca5ff';
      ctx.shadowBlur = 14;
      ctx.stroke();
      ctx.stroke();
    };
    flash(sx + 25, H * 0.15, 43, -1, 2.4);
    flash(sx + 25, H * 0.15, 21, 3, 0.8);
    ctx.restore();
  }

  // Static atmospheric precipitation texture layer
  if (spec.hasPrecipitation) {
    const densityMap: Partial<Record<SkySceneKind, number>> = {
      drizzle: 0.77,
      'heavy-rain': 1.55,
      hail: 0.29,
      blizzard: 1.4,
      sleet: 0.65,
    };
    const density = densityMap[spec.kind] ?? 0.48;
    const count = Math.round(W * density);

    for (let i = 0; i < count; i++) {
      const x = rand() * W;
      const y = rand() * H;
      const z = rand();
      const flake = isSnow || spec.kind === 'blizzard' || (spec.kind === 'sleet' && i % 2 === 0);
      const hail = spec.kind === 'hail';
      const drizzle = spec.kind === 'drizzle';
      const alpha = 0.085 + z * (flake || hail ? 0.81 : drizzle ? 0.18 : 0.34);

      ctx.fillStyle = ctx.strokeStyle = `rgba(236,246,255,${alpha})`;
      if (hail || flake) {
        const r = (hail ? 1.2 : 0.5) + Math.pow(z, 5) * (hail ? 4.5 : 3.5);
        ctx.beginPath();
        ctx.ellipse(
          x,
          y,
          spec.kind === 'blizzard' ? r * 2.7 : r,
          r,
          spec.kind === 'blizzard' ? -0.48 : 0,
          0,
          Math.PI * 2
        );
        ctx.fill();

        if (hail) {
          ctx.strokeStyle = '#d2f2ff99';
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.fillStyle = '#ffffffde';
          ctx.beginPath();
          ctx.arc(x - r * 0.28, y - r * 0.27, r * 0.41, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        const length = (drizzle ? 6 : spec.kind === 'heavy-rain' ? 42 : 25) * (0.4 + z);
        ctx.lineWidth = drizzle ? 0.58 : 0.55 + z;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - length * (spec.kind === 'heavy-rain' ? 0.56 : 0.3), y + length);
        ctx.stroke();
      }
    }
  }

  // Birds silhouette on daytime clear and partly cloudy skies
  if (horizon && !isNight && (spec.kind === 'clear' || spec.kind === 'partly-cloudy')) {
    ctx.strokeStyle = 'rgba(25,33,65,0.65)';
    ctx.lineCap = 'round';
    const birds: Array<[number, number, number]> = [
      [0.62, 0.39, 9],
      [0.59, 0.36, 5],
      [0.64, 0.33, 6],
      [0.665, 0.35, 4],
    ];
    for (const [bx, by, size] of birds) {
      ctx.save();
      ctx.translate(W * bx, H * by);
      ctx.rotate(-0.16);
      ctx.lineWidth = size * 0.165;
      ctx.beginPath();
      ctx.moveTo(-size, -size * 0.42);
      ctx.quadraticCurveTo(-size * 0.3, -size * 0.36, 0, 0);
      ctx.quadraticCurveTo(size * 0.5, -size * 0.4, size, -size * 0.32);
      ctx.stroke();
      ctx.restore();
    }
  }
}

/**
 * Draws the Neva Canvas 2D landscape onto `canvas`, reusing a bounded offscreen bitmap cache
 * keyed by scene + quantized dimensions so redraws only happen on real scene/size changes.
 */
export function paintSkyCanvas(
  canvas: HTMLCanvasElement,
  spec: SkySceneSpec,
  horizon = true
): void {
  const size = computeSkyRenderSize(canvas.clientWidth, canvas.clientHeight);
  if (!size) return;

  const key = getCacheKey(spec, size.width, size.height, horizon);
  let cached = bitmapCache.get(key);
  if (!cached) {
    cached = document.createElement('canvas');
    renderSkyToCanvas(cached, spec, size.width, size.height, horizon);
    rememberBitmap(key, cached);
  }

  if (canvas.width !== cached.width) canvas.width = cached.width;
  if (canvas.height !== cached.height) canvas.height = cached.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(cached, 0, 0);
}
