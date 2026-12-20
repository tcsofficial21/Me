import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
  angle: number;
  length: number;
  thickness: number;
  color: string;
  baseAlpha: number;
  phase: number;
  driftSpeed: number;
  orbitRadius: number;
}

const PALETTE = [
  '#34d399', // emerald bright
  '#10b981', // emerald
  '#38bdf8', // cyan
  '#94a3b8', // subtle slate
];

export function CursorParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = reducedMotionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let particles: Particle[] = [];

    const pointer = {
      x: width * 0.65,
      y: height * 0.35,
      active: false,
    };

    const createParticles = () => {
      const isCompact = width < 768;
      const count = isCompact ? 22 : 46;
      const next: Particle[] = [];

      // Stratified jittered grid so few particles stay evenly distributed without clumping
      const cols = isCompact ? 5 : 8;
      const rows = Math.ceil(count / cols);
      const cellW = width / cols;
      const cellH = height / rows;

      for (let i = 0; i < count; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const homeX = (col + 0.18 + Math.random() * 0.64) * cellW;
        const homeY = (row + 0.18 + Math.random() * 0.64) * cellH;
        const color = PALETTE[i % PALETTE.length];

        next.push({
          x: homeX,
          y: homeY,
          homeX,
          homeY,
          vx: 0,
          vy: 0,
          angle: Math.random() * Math.PI * 2,
          length: 5 + Math.random() * 5.5,
          thickness: 1.6 + Math.random() * 0.7,
          color,
          baseAlpha: color === '#94a3b8' ? 0.16 : 0.24,
          phase: Math.random() * Math.PI * 2,
          driftSpeed: 0.00045 + Math.random() * 0.00045,
          orbitRadius: 56 + Math.random() * 88,
        });
      }

      particles = next;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
      if (reducedMotion) {
        drawFrame(performance.now(), true);
      }
    };

    const drawFrame = (now: number, staticOnly = false) => {
      ctx.clearRect(0, 0, width, height);

      const influenceRadius = width < 768 ? 190 : 280;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const floatX = staticOnly ? 0 : Math.cos(now * p.driftSpeed + p.phase) * 10;
        const floatY = staticOnly ? 0 : Math.sin(now * p.driftSpeed * 1.15 + p.phase) * 10;
        const targetHomeX = p.homeX + floatX;
        const targetHomeY = p.homeY + floatY;

        let alpha = p.baseAlpha;
        let scaleLen = 1;

        if (!staticOnly) {
          // Gentle spring back to floating home position
          p.vx += (targetHomeX - p.x) * 0.018;
          p.vy += (targetHomeY - p.y) * 0.018;

          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dist = Math.hypot(dx, dy) || 1;

            if (dist < influenceRadius) {
              const t = 1 - dist / influenceRadius;
              const angleToCursor = Math.atan2(dy, dx);

              // Follow toward a soft orbital halo around cursor (Antigravity feel without clumping)
              const radialDelta = dist - p.orbitRadius;
              const pull = radialDelta * 0.0042 * t;
              p.vx += Math.cos(angleToCursor) * pull;
              p.vy += Math.sin(angleToCursor) * pull;

              // Subtle tangential drift around the cursor
              p.vx += -Math.sin(angleToCursor) * 0.09 * t;
              p.vy += Math.cos(angleToCursor) * 0.09 * t;

              // Smoothly orient capsule radially toward cursor
              const diff = Math.atan2(
                Math.sin(angleToCursor - p.angle),
                Math.cos(angleToCursor - p.angle)
              );
              p.angle += diff * 0.14;

              alpha = p.baseAlpha + t * 0.52;
              scaleLen = 1 + t * 0.42;
            } else {
              // Gentle ambient rotation when outside cursor halo
              p.angle += 0.0025;
            }
          } else {
            p.angle += 0.002;
          }

          // Smooth damping
          p.vx *= 0.88;
          p.vy *= 0.88;
          p.x += p.vx;
          p.y += p.vy;
        }

        // Draw crisp Apple/Antigravity rounded capsule
        const halfLen = (p.length * scaleLen) * 0.5;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = Math.min(alpha, 0.78);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.thickness;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-halfLen, 0);
        ctx.lineTo(halfLen, 0);
        ctx.stroke();
        ctx.restore();
      }
    };

    const tick = (now: number) => {
      if (!document.hidden && !reducedMotion) {
        drawFrame(now, false);
      }
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleMotionChange = () => {
      reducedMotion = reducedMotionQuery.matches;
      window.cancelAnimationFrame(rafId);
      if (reducedMotion) {
        drawFrame(performance.now(), true);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    resize();

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="cursor-particles-canvas" aria-hidden="true" />;
}
