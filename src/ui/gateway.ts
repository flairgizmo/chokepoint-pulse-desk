/** Three-layer digital money, with Overledger as the connecting lattice.
 * Drag to orbit, tap a ring (or a layer button, or the arrow keys) to
 * investigate it: the camera tilts smoothly to the chosen layer, the
 * ring eases into its highlight, and the panel below the stage tells
 * its story. Motion is eased everywhere — nothing jumps. */

type LayerId = 0 | 1 | 2;

export interface GatewayPanel {
  id: LayerId;
  name: string;
  short: string;
  note: string;
  color: string;
  href: string;
  link: string;
}

export const GATEWAY_PANELS: GatewayPanel[] = [
  {
    id: 0,
    name: 'Wholesale · RTGS',
    short: 'Wholesale',
    note: 'Layer 1 — central-bank money and finality. The Bank of England’s Synchronisation Lab ran here in February 2026, settling simulated RT2 — a lab test, not a digital pound.',
    color: '#7C5CFF',
    href: '/cbdc',
    link: 'Central-bank money →',
  },
  {
    id: 1,
    name: 'Commercial deposits',
    short: 'Deposits',
    note: 'Layer 2 — GBTD. Seven UK banks ran the first live customer transactions on 24 September 2026. A tokenised deposit is still a deposit — the bank owes the holder.',
    color: '#1550FF',
    href: '/programmes#gbtd',
    link: 'GBTD live →',
  },
  {
    id: 2,
    name: 'Tokens · agents',
    short: 'Tokens',
    note: 'Layer 3 — programmable instructions. PayScript writes the rules, Flow applications call them, and x402 lets agents pay. The gateway maps; it does not replace.',
    color: '#00C9A7',
    href: '/technology',
    link: 'How the gateway works →',
  },
];

/** The camera tilt each layer settles at when it is chosen. */
const TILT: Record<LayerId, number> = { 0: 0.95, 1: 0.62, 2: 0.32 };

const BASE_SPIN = 0.0042;

export function mountGateway(
  canvas: HTMLCanvasElement,
  opts?: { onSelect?: (id: LayerId) => void },
): { dispose: () => void; select: (id: LayerId) => void } {
  const ctx = canvas.getContext('2d');
  if (!ctx) return { dispose: () => undefined, select: () => undefined };

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf = 0;
  let ax = 0.62;
  let ay = 0.18;
  /** Current orbit speed. Drags set it, it decays back to the gentle base. */
  let spin = reduced ? 0 : BASE_SPIN;
  let targetAx: number | null = null;
  let dragging = false;
  let moved = false;
  let downX = 0;
  let downY = 0;
  let lastX = 0;
  let lastY = 0;
  let velAy = 0;
  let velAx = 0;
  let selected: LayerId = 1;
  let hover: LayerId | null = null;
  /** Per-layer highlight, eased toward its target every frame. */
  const emph: [number, number, number] = [0, 1, 0];
  const t0 = performance.now();

  const resize = (): void => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(r.width * dpr));
    canvas.height = Math.max(1, Math.floor(r.height * dpr));
  };

  const project = (x: number, y: number, z: number): [number, number, number] => {
    const cx = Math.cos(ax);
    const sx = Math.sin(ax);
    const cy = Math.cos(ay);
    const sy = Math.sin(ay);
    let x1 = x * cy + z * sy;
    let z1 = -x * sy + z * cy;
    const y1 = y * cx - z1 * sx;
    z1 = y * sx + z1 * cx;
    const k = 2.15 / (3.35 - z1);
    const { width: W, height: H } = canvas;
    const scale = Math.min(W, H) * 0.34;
    return [W / 2 + x1 * k * scale, H * 0.52 + y1 * k * scale, z1];
  };

  const ring = (y: number, r: number, n: number): Array<[number, number, number]> => {
    const pts: Array<[number, number, number]> = [];
    for (let i = 0; i < n; i += 1) {
      const a = (i / n) * Math.PI * 2;
      pts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
    }
    return pts;
  };

  const draw = (now: number): void => {
    const { width: W, height: H } = canvas;
    ctx.clearRect(0, 0, W, H);
    const pulse = reduced ? 0 : Math.sin((now - t0) / 700) * 0.04;

    const layers = [
      { id: 0 as LayerId, y: -0.78, r: 1.05 + pulse },
      { id: 1 as LayerId, y: 0.02, r: 0.92 + pulse * 0.6 },
      { id: 2 as LayerId, y: 0.78, r: 0.72 + pulse * 0.4 },
    ];

    const projected = layers.map((L) => ({
      ...L,
      pts: ring(L.y, L.r, 14).map(([x, y, z]) => project(x, y, z)),
    }));

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Vertical lattice lines joining the three rings.
    for (let i = 0; i < 14; i += 1) {
      const a = projected[0].pts[i];
      const b = projected[1].pts[i];
      const c = projected[2].pts[i];
      const g = ctx.createLinearGradient(a[0], a[1], c[0], c[1]);
      g.addColorStop(0, 'rgba(124, 92, 255, 0.35)');
      g.addColorStop(0.5, 'rgba(21, 80, 255, 0.55)');
      g.addColorStop(1, 'rgba(0, 201, 167, 0.45)');
      ctx.strokeStyle = g;
      ctx.lineWidth = Math.max(1, W / 520);
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.lineTo(c[0], c[1]);
      ctx.stroke();
    }

    // Travelling pulses: value moving between the layers, top to bottom.
    if (!reduced) {
      const t = (now - t0) / 1400;
      for (let i = 0; i < 14; i += 1) {
        const phase = (t + i * 0.13) % 1;
        const a = projected[0].pts[i];
        const c = projected[2].pts[i];
        const x = a[0] + (c[0] - a[0]) * phase;
        const y = a[1] + (c[1] - a[1]) * phase;
        const alpha = Math.sin(phase * Math.PI) * 0.85;
        if (alpha <= 0.05) continue;
        ctx.beginPath();
        ctx.fillStyle = `rgba(190, 210, 255, ${alpha.toFixed(3)})`;
        ctx.arc(x, y, Math.max(1.8, W / 420), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (const L of projected) {
      const meta = GATEWAY_PANELS[L.id];
      const e = emph[L.id];
      ctx.beginPath();
      L.pts.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p[0], p[1]);
        else ctx.lineTo(p[0], p[1]);
      });
      ctx.closePath();
      ctx.strokeStyle = meta.color;
      ctx.globalAlpha = 0.55 + 0.45 * e;
      ctx.lineWidth = Math.max(1.6, W / 340) + e * Math.max(1, W / 240);
      ctx.shadowColor = meta.color;
      ctx.shadowBlur = e * 18;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = meta.color;
      ctx.globalAlpha = 0.05 + 0.09 * e;
      ctx.fill();
      ctx.globalAlpha = 1;
      for (const p of L.pts) {
        ctx.beginPath();
        ctx.fillStyle = meta.color;
        ctx.arc(p[0], p[1], Math.max(2.1, W / 280) + e * Math.max(1.1, W / 220), 0, Math.PI * 2);
        ctx.fill();
      }
      // Layer label at the ring's right edge (flips left when it would clip).
      const right = L.pts.reduce((a, b) => (b[0] > a[0] ? b : a));
      const fontPx = Math.max(10, W / 72);
      ctx.font = `600 ${fontPx}px "IBM Plex Sans", system-ui, sans-serif`;
      ctx.fillStyle = meta.color;
      ctx.globalAlpha = 0.45 + 0.55 * e;
      if (right[0] + fontPx * 6.5 > W) {
        ctx.textAlign = 'right';
        ctx.fillText(meta.short, right[0] - 12, right[1] + fontPx * 0.35);
      } else {
        ctx.textAlign = 'left';
        ctx.fillText(meta.short, right[0] + 12, right[1] + fontPx * 0.35);
      }
      ctx.globalAlpha = 1;
    }

    const core = project(0, 0.02, 0);
    const cg = ctx.createRadialGradient(core[0], core[1], 2, core[0], core[1], Math.min(W, H) * 0.12);
    cg.addColorStop(0, 'rgba(255,255,255,0.95)');
    cg.addColorStop(0.35, 'rgba(21,80,255,0.55)');
    cg.addColorStop(1, 'rgba(21,80,255,0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(core[0], core[1], Math.min(W, H) * 0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#04101f';
    ctx.font = `600 ${Math.max(11, W / 62)}px "IBM Plex Sans", system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Overledger', core[0], core[1] + 4);
  };

  const pick = (clientX: number, clientY: number): LayerId | null => {
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    const bands: Array<[LayerId, number]> = [
      [0, canvas.height * 0.28],
      [1, canvas.height * 0.52],
      [2, canvas.height * 0.72],
    ];
    let best: LayerId | null = null;
    let dist = 1e9;
    for (const [id, cy] of bands) {
      const d = Math.abs(y - cy);
      if (d < dist && d < canvas.height * 0.16 && x > canvas.width * 0.12 && x < canvas.width * 0.88) {
        dist = d;
        best = id;
      }
    }
    return best;
  };

  const select = (id: LayerId): void => {
    selected = id;
    targetAx = TILT[id];
    opts?.onSelect?.(id);
  };

  const tick = (): void => {
    // Ease each ring's highlight toward its target — the smooth transition.
    for (const id of [0, 1, 2] as const) {
      const target = selected === id ? 1 : hover === id ? 0.55 : 0;
      emph[id] += (target - emph[id]) * (reduced ? 1 : 0.12);
    }
    // Camera: drift back to the gentle auto-spin after a drag settles.
    if (!dragging) {
      if (!reduced) {
        spin += (BASE_SPIN - spin) * 0.02;
        ay += spin;
        ax += velAx;
        velAx *= 0.92;
      }
      if (targetAx != null) {
        ax += (targetAx - ax) * 0.06;
        if (Math.abs(targetAx - ax) < 0.005) targetAx = null;
      }
    }
    draw(performance.now());
    raf = requestAnimationFrame(tick);
  };

  const onDown = (ev: PointerEvent): void => {
    dragging = true;
    moved = false;
    downX = ev.clientX;
    downY = ev.clientY;
    lastX = ev.clientX;
    lastY = ev.clientY;
    velAy = 0;
    velAx = 0;
    targetAx = null;
    canvas.setPointerCapture(ev.pointerId);
  };
  const onMove = (ev: PointerEvent): void => {
    hover = pick(ev.clientX, ev.clientY);
    if (!dragging) return;
    const dx = ev.clientX - lastX;
    const dy = ev.clientY - lastY;
    if (Math.abs(ev.clientX - downX) + Math.abs(ev.clientY - downY) > 6) moved = true;
    velAy = dx * 0.007;
    velAx = dy * 0.006;
    ay += velAy;
    ax = Math.max(0.2, Math.min(1.25, ax + velAx));
    lastX = ev.clientX;
    lastY = ev.clientY;
  };
  const onUp = (): void => {
    dragging = false;
    // Release with momentum: the orbit keeps gliding, then settles.
    spin = reduced ? 0 : Math.max(-0.03, Math.min(0.03, velAy));
  };
  const onLeave = (): void => {
    hover = null;
  };
  const onClick = (ev: PointerEvent): void => {
    // A drag is not a tap: only select when the pointer barely moved.
    if (moved) return;
    const hit = pick(ev.clientX, ev.clientY);
    if (hit != null) select(hit);
  };
  const onKey = (ev: KeyboardEvent): void => {
    if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') {
      ev.preventDefault();
      select(((selected + 1) % 3) as LayerId);
    } else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') {
      ev.preventDefault();
      select(((selected + 2) % 3) as LayerId);
    }
  };

  resize();
  window.addEventListener('resize', resize);
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);
  canvas.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('click', onClick);
  canvas.addEventListener('keydown', onKey);
  raf = requestAnimationFrame(tick);

  return {
    dispose: () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('click', onClick);
      canvas.removeEventListener('keydown', onKey);
    },
    select,
  };
}
