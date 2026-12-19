// Canvas confetti, loaded on demand by ConfettiButton so it stays out of the
// initial bundle. The canvas exists only while particles are on screen.

const COLORS = ["#a78bfa", "#f472b6", "#fbbf24", "#34d399", "#60a5fa"];
const GRAVITY = 0.25;
const DRAG = 0.985;

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  spin: number;
  tilt: number;
  tiltSpeed: number;
  life: number;
};

let canvas: HTMLCanvasElement | null = null;
const particles: Particle[] = [];
let frame = 0;

function setupCanvas(): CanvasRenderingContext2D | null {
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText =
      "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50";
    document.body.appendChild(canvas);
  }
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  const ctx = canvas.getContext("2d");
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

function teardown() {
  canvas?.remove();
  canvas = null;
  frame = 0;
}

function draw(ctx: CanvasRenderingContext2D) {
  const width = window.innerWidth;
  const height = window.innerHeight;
  ctx.clearRect(0, 0, width, height);

  let alive = 0;
  for (const p of particles) {
    p.vy = (p.vy + GRAVITY) * DRAG;
    p.vx *= DRAG;
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.spin;
    p.tilt += p.tiltSpeed;
    p.life -= 1;
    if (p.life <= 0 || p.y > height + 20) continue;

    particles[alive++] = p;
    ctx.save();
    ctx.globalAlpha = Math.min(1, p.life / 40);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.scale(1, Math.cos(p.tilt));
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    ctx.restore();
  }
  particles.length = alive;

  frame = alive > 0 ? requestAnimationFrame(() => draw(ctx)) : 0;
  if (alive === 0) teardown();
}

export function launchConfetti(count = 150) {
  const ctx = setupCanvas();
  if (!ctx) return;

  const width = window.innerWidth;
  const startY = window.innerHeight * 0.9;

  for (const [x, baseAngle] of [
    [0, -60],
    [width, -120],
  ]) {
    for (let i = 0; i < count / 2; i++) {
      const angle = ((baseAngle + (Math.random() - 0.5) * 50) * Math.PI) / 180;
      const speed = 10 + Math.random() * 12;
      particles.push({
        x,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 6 + Math.random() * 8,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.3,
        tilt: Math.random() * Math.PI,
        tiltSpeed: 0.05 + Math.random() * 0.1,
        life: 180 + Math.random() * 80,
      });
    }
  }

  if (!frame) frame = requestAnimationFrame(() => draw(ctx));
}
