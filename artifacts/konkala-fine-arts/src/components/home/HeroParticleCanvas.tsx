import { useEffect, useRef } from 'react';

interface FloatingSymbol {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  rotAngle: number;
  rotSpeed: number;
  color: string;
  symbol: string;
  type: 'text' | 'circle' | 'splash' | 'brushstroke' | 'sparkle' | 'palette';
  phase: number;
  phaseSpeed: number;
  waveAmp: number;
  life: number;
  maxLife: number;
}

interface DustParticle {
  x: number; y: number;
  r: number;
  opacity: number;
  color: string;
  vy: number;
  vx: number;
  life: number;
  maxLife: number;
}

const SYMBOLS = [
  '♪', '♫', '♬', '♭', '♮', '𝄞', '𝄢',
  '✦', '✧', '✶',
  '◈', '⬡', '◇', '△',
];

const PALETTE = [
  '#C56A3B', '#D4A373', '#F4C87E', '#E8A45A',
  '#7BA3C8', '#5E8FB0', '#93C2E8',
  '#C97BB2', '#E06B9A', '#F0A0C8',
  '#76C99A', '#4DA876',
  '#EBE5DB', '#FFE4C8',
  '#A78BFA', '#818CF8',
];

function rand(a: number, b: number) { return a + Math.random() * (b - a); }
function hexToRgba(hex: string, a: number) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return `rgba(${r},${g},${b},${a})`;
}

export function HeroParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let raf: number;
    let tick = 0;
    let symbols: FloatingSymbol[] = [];
    let dust: DustParticle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    function spawnSymbol() {
      const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      const types: FloatingSymbol['type'][] = ['text','text','text','circle','splash','brushstroke','sparkle','palette'];
      const type = types[Math.floor(Math.random() * types.length)];
      // Origins spread across the canvas, denser on the right (where the artist figure is)
      const originX = rand(0.3, 0.95) * canvas.width;
      const originY = rand(0.1, 0.9) * canvas.height;
      symbols.push({
        x: originX, y: originY,
        vx: rand(-0.5, 0.5),
        vy: rand(-1.2, -0.2),
        size: type === 'text' ? rand(16, 38) : rand(5, 22),
        opacity: 0,
        rotAngle: Math.random() * Math.PI * 2,
        rotSpeed: rand(-0.018, 0.018),
        color, symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        type,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: rand(0.01, 0.03),
        waveAmp: rand(0.3, 1.5),
        life: 0,
        maxLife: rand(160, 340),
      });
    }

    function spawnDust() {
      const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      dust.push({
        x: rand(0.25, 1.0) * canvas.width,
        y: rand(0, 1) * canvas.height,
        r: rand(1, 4),
        opacity: rand(0.08, 0.28),
        color,
        vx: rand(-0.15, 0.15),
        vy: rand(-0.4, -0.05),
        life: 0,
        maxLife: rand(200, 500),
      });
    }

    // Seed initial particles
    for (let i = 0; i < 22; i++) spawnSymbol();
    for (let i = 0; i < 50; i++) spawnDust();

    function drawGlow(x: number, y: number, r: number, color: string, alpha: number) {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, hexToRgba(color, alpha));
      g.addColorStop(1, hexToRgba(color, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawPalette(ctx: CanvasRenderingContext2D, size: number, color: string, opacity: number) {
      // Simple colour dots in a circle representing a paint palette
      const dotColors = ['#C56A3B','#7BA3C8','#76C99A','#C97BB2','#F4C87E'];
      const r = size * 0.8;
      dotColors.forEach((dc, i) => {
        const ang = (i / dotColors.length) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(Math.cos(ang)*r, Math.sin(ang)*r, size * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(dc, opacity * 0.9);
        ctx.shadowColor = dc;
        ctx.shadowBlur = 6;
        ctx.fill();
      });
      ctx.shadowBlur = 0;
    }

    function drawSparkle(ctx: CanvasRenderingContext2D, size: number, color: string, opacity: number) {
      const rays = 6;
      ctx.strokeStyle = hexToRgba(color, opacity);
      ctx.lineWidth = 1.5;
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;
      for (let i = 0; i < rays; i++) {
        const ang = (i / rays) * Math.PI * 2;
        const inner = size * 0.2, outer = size;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * inner, Math.sin(ang) * inner);
        ctx.lineTo(Math.cos(ang) * outer, Math.sin(ang) * outer);
        ctx.stroke();
      }
      ctx.shadowBlur = 0;
    }

    function drawBrushstroke(ctx: CanvasRenderingContext2D, size: number, color: string, opacity: number) {
      ctx.beginPath();
      ctx.moveTo(-size, -size * 0.25);
      ctx.bezierCurveTo(
        -size * 0.4, size * 0.5,
        size * 0.4, -size * 0.5,
        size, size * 0.25,
      );
      ctx.strokeStyle = hexToRgba(color, opacity * 0.9);
      ctx.lineWidth = rand(2.5, 5);
      ctx.lineCap = 'round';
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    function drawSymbol(s: FloatingSymbol) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.rotAngle);
      ctx.globalAlpha = Math.max(0, Math.min(1, s.opacity));

      // Outer glow halo
      drawGlow(0, 0, s.size * 3, s.color, 0.18 * s.opacity);

      if (s.type === 'text') {
        ctx.font = `${s.size}px serif`;
        ctx.fillStyle = hexToRgba(s.color, s.opacity);
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 18;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(s.symbol, 0, 0);
        ctx.shadowBlur = 0;
      } else if (s.type === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, s.size, 0, Math.PI * 2);
        ctx.strokeStyle = hexToRgba(s.color, s.opacity * 0.8);
        ctx.lineWidth = 1.8;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 12;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, s.size * 0.3, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(s.color, s.opacity * 0.7);
        ctx.fill();
        ctx.shadowBlur = 0;
      } else if (s.type === 'splash') {
        const dots = 8;
        for (let d = 0; d < dots; d++) {
          const ang = (d / dots) * Math.PI * 2;
          const dist = s.size * rand(0.3, 1.1);
          ctx.beginPath();
          ctx.arc(Math.cos(ang)*dist, Math.sin(ang)*dist, rand(1.5, 4), 0, Math.PI*2);
          ctx.fillStyle = hexToRgba(s.color, s.opacity * 0.85);
          ctx.shadowColor = s.color;
          ctx.shadowBlur = 8;
          ctx.fill();
        }
        ctx.shadowBlur = 0;
      } else if (s.type === 'brushstroke') {
        drawBrushstroke(ctx, s.size, s.color, s.opacity);
      } else if (s.type === 'sparkle') {
        drawSparkle(ctx, s.size, s.color, s.opacity);
      } else if (s.type === 'palette') {
        drawPalette(ctx, s.size, s.color, s.opacity);
      }

      ctx.globalAlpha = 1;
      ctx.restore();
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      tick++;

      // Spawn new
      if (tick % 10 === 0 && symbols.length < 65) spawnSymbol();
      if (tick % 5 === 0 && dust.length < 70) spawnDust();

      // Dust particles (background floating colour specks)
      dust = dust.filter(d => {
        d.life++;
        d.x += d.vx;
        d.y += d.vy;
        const lr = d.life / d.maxLife;
        const a = lr < 0.15 ? lr/0.15 : lr > 0.8 ? (1-lr)/0.2 : 1.0;
        ctx.globalAlpha = d.opacity * a;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.color;
        ctx.shadowColor = d.color;
        ctx.shadowBlur = d.r * 3;
        ctx.fill();
        ctx.shadowBlur = 0;
        return d.life < d.maxLife;
      });

      // Floating art symbols
      symbols = symbols.filter(s => {
        s.life++;
        s.rotAngle += s.rotSpeed;
        s.phase += s.phaseSpeed;
        s.x += s.vx + Math.sin(s.phase) * s.waveAmp;
        s.y += s.vy;

        const lr = s.life / s.maxLife;
        if (lr < 0.18) s.opacity = (lr / 0.18) * 0.72;
        else if (lr > 0.76) s.opacity = ((1 - lr) / 0.24) * 0.72;
        else s.opacity = 0.72;

        drawSymbol(s);
        return s.life < s.maxLife;
      });

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    animate();
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-[4]"
    />
  );
}
