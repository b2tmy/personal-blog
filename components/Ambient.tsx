'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  petal: boolean;
  angle: number;
  spin: number;
  phase: number;
}

/**
 * 血月金瞳的环境层：缓慢上升的金色微尘 + 偶尔飘落的樱瓣，
 * 加一枚跟随光标的金色柔光。全部尊重 prefers-reduced-motion。
 */
export default function Ambient() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const glow = glowRef.current;
    if (!canvas || !glow) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = reduceQuery.matches;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let raf = 0;

    const readVar = (name: string, fallback: string) =>
      getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

    let gold = readVar('--c-gold', '#e8b44a');
    let blood = readVar('--c-blood', '#c8102e');

    const makeParticle = (initial: boolean): Particle => {
      const petal = Math.random() < 0.16;
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : petal ? -20 : height + 20,
        r: petal ? 1.8 + Math.random() * 2.6 : 0.6 + Math.random() * 1.5,
        vx: (Math.random() - 0.5) * (petal ? 0.35 : 0.12),
        vy: petal ? 0.18 + Math.random() * 0.35 : -(0.06 + Math.random() * 0.22),
        alpha: petal ? 0.12 + Math.random() * 0.2 : 0.16 + Math.random() * 0.4,
        petal,
        angle: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.012,
        phase: Math.random() * Math.PI * 2,
      };
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round(Math.min(64, Math.max(18, width / 26)));
      particles = Array.from({ length: count }, () => makeParticle(true));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.phase += 0.01;
        p.x += p.vx + Math.sin(p.phase) * (p.petal ? 0.28 : 0.06);
        p.y += p.vy;
        p.angle += p.spin;

        if (p.y < -30 || p.y > height + 30) {
          const fresh = makeParticle(false);
          Object.assign(p, fresh);
        }
        if (p.x < -30) p.x = width + 20;
        if (p.x > width + 30) p.x = -20;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        if (p.petal) {
          ctx.rotate(p.angle);
          ctx.fillStyle = blood;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = gold;
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    };

    const loop = () => {
      draw();
      raf = window.requestAnimationFrame(loop);
    };

    resize();
    if (reduced) {
      draw();
    } else {
      loop();
    }

    const onResize = () => {
      resize();
      if (reduced) draw();
    };

    // 主题切换后重新取色
    const themeObserver = new MutationObserver(() => {
      gold = readVar('--c-gold', '#e8b44a');
      blood = readVar('--c-blood', '#c8102e');
      if (reduced) draw();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    const onMotionChange = () => {
      reduced = reduceQuery.matches;
      window.cancelAnimationFrame(raf);
      if (reduced) draw();
      else loop();
    };

    window.addEventListener('resize', onResize);
    reduceQuery.addEventListener('change', onMotionChange);

    // 光标柔光
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let curX = targetX;
    let curY = targetY;
    let glowRaf = 0;

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      glow.style.opacity = '';
    };

    const glowLoop = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      glow.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      glowRaf = window.requestAnimationFrame(glowLoop);
    };

    if (!reduced && window.matchMedia('(pointer: fine)').matches) {
      window.addEventListener('pointermove', onMove, { passive: true });
      glowLoop();
    }

    return () => {
      window.cancelAnimationFrame(raf);
      window.cancelAnimationFrame(glowRaf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      reduceQuery.removeEventListener('change', onMotionChange);
      themeObserver.disconnect();
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="ambient-canvas" aria-hidden="true" />
      <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
    </>
  );
}
