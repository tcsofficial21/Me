import { useEffect, useRef } from 'react';

interface DotParticle {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
  radius: number;
  rgb: string;
  baseAlpha: number;
  phase: number;
  driftSpeed: number;
  pulseSpeed: number;
  orbitRadius: number;
  orbitDir: number;
}

const PALETTE_RGB = [
  '52, 211, 153',  // bright emerald (#34d399)
  '16, 185, 129',  // emerald (#10b981)
  '56, 189, 248',  // cyan (#38bdf8)
  '167, 243, 208', // luminous mint highlight (#a7f3d0)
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
    let lastFrame = 0;
    let particles: DotParticle[] = [];

    const pointer = {
      x: width * 0.65,
      y: height * 0.35,
      smoothX: width * 0.65,
      smoothY: height * 0.35,
      active: false,
      glowAlpha: 0,
    };

    const createParticles = () => {
      const isCompact = width < 768;
      const count = isCompact ? 14 : 52;
      const next: DotParticle[] = [];

      const cols = isCompact ? 3 : 8;
      const rows = Math.ceil(count / cols);
      const cellW = width / cols;
      const cellH = height / rows;

      for (let i = 0; i < count; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const homeX = (col + 0.16 + Math.random() * 0.68) * cellW;
        const homeY = (row + 0.16 + Math.random() * 0.68) * cellH;
        const rgb = PALETTE_RGB[i % PALETTE_RGB.length];

        next.push({
          x: homeX,
          y: homeY,
          homeX,
          homeY,
          vx: 0,
          vy: 0,
          radius: 2.1 + Math.random() * 2.1,
          rgb,
          baseAlpha: 0.36 + Math.random() * 0.22,
          phase: Math.random() * Math.PI * 2,
          driftSpeed: 0.00055 + Math.random() * 0.0005,
          pulseSpeed: 0.0014 + Math.random() * 0.0014,
          orbitRadius: 46 + Math.random() * 130,
          orbitDir: i % 2 === 0 ? 1 : -1,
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

      // Smooth cursor interpolation for silky magnetic trailing
      pointer.smoothX += (pointer.x - pointer.smoothX) * 0.14;
      pointer.smoothY += (pointer.y - pointer.smoothY) * 0.14;
      const targetGlow = pointer.active && !staticOnly ? 1 : 0;
      pointer.glowAlpha += (targetGlow - pointer.glowAlpha) * 0.08;

      const influenceRadius = width < 768 ? 220 : 340;
      // Dimmer on phones, where dots sit right behind the text
      const intensity = width < 768 ? 0.5 : 1;

      // Subtle ambient radial halo tracking the cursor
      if (pointer.glowAlpha > 0.01) {
        const auraRadius = width < 768 ? 160 : 240;
        const aura = ctx.createRadialGradient(
          pointer.smoothX,
          pointer.smoothY,
          0,
          pointer.smoothX,
          pointer.smoothY,
          auraRadius
        );
        aura.addColorStop(0, `rgba(52, 211, 153, ${0.1 * pointer.glowAlpha})`);
        aura.addColorStop(0.45, `rgba(56, 189, 248, ${0.045 * pointer.glowAlpha})`);
        aura.addColorStop(1, 'rgba(7, 10, 15, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(pointer.smoothX, pointer.smoothY, auraRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const floatX = staticOnly ? 0 : Math.cos(now * p.driftSpeed + p.phase) * 14;
        const floatY = staticOnly ? 0 : Math.sin(now * p.driftSpeed * 1.15 + p.phase) * 14;
        const targetHomeX = p.homeX + floatX;
        const targetHomeY = p.homeY + floatY;

        const breath = staticOnly ? 0 : Math.sin(now * p.pulseSpeed + p.phase) * 0.08;
        let alpha = p.baseAlpha + breath;
        let currentRadius = p.radius;
        let glowStrength = 0.22;

        if (!staticOnly) {
          // Soft elastic spring toward drifting home
          p.vx += (targetHomeX - p.x) * 0.014;
          p.vy += (targetHomeY - p.y) * 0.014;

          if (pointer.active) {
            const dx = pointer.smoothX - p.x;
            const dy = pointer.smoothY - p.y;
            const dist = Math.hypot(dx, dy) || 1;

            if (dist < influenceRadius) {
              const t = 1 - dist / influenceRadius;
              const eased = t * t;
              const angle = Math.atan2(dy, dx);

              // Pull noticeably toward an orbital shell around the cursor
              const radialDelta = dist - p.orbitRadius;
              const pull = radialDelta * 0.0085 * t;
              p.vx += Math.cos(angle) * pull;
              p.vy += Math.sin(angle) * pull;

              // Visible orbital sweep around the cursor
              const tangentSpeed = 0.24 * t * p.orbitDir;
              p.vx += -Math.sin(angle) * tangentSpeed;
              p.vy += Math.cos(angle) * tangentSpeed;

              alpha = Math.min(0.96, p.baseAlpha + t * 0.56);
              currentRadius = p.radius * (1 + eased * 0.72);
              glowStrength = 0.24 + t * 0.34;
            }
          }

          p.vx *= 0.87;
          p.vy *= 0.87;
          p.x += p.vx;
          p.y += p.vy;
        }

        // Soft glowing outer halo
        const haloRadius = currentRadius * 4.2;
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, haloRadius);
        glow.addColorStop(0, `rgba(${p.rgb}, ${glowStrength * intensity})`);
        glow.addColorStop(0.45, `rgba(${p.rgb}, ${glowStrength * 0.32 * intensity})`);
        glow.addColorStop(1, `rgba(${p.rgb}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, haloRadius, 0, Math.PI * 2);
        ctx.fill();

        // Crisp luminous core dot
        ctx.fillStyle = `rgba(${p.rgb}, ${Math.min(0.98, Math.max(0.18, alpha)) * intensity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, currentRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      // ~30 fps on phones to save battery
      const minInterval = width < 768 ? 30 : 0;
      if (!document.hidden && !reducedMotion && now - lastFrame >= minInterval) {
        lastFrame = now;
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
    window.addEventListener('pointerdown', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="cursor-particles-canvas" aria-hidden="true" />;
}
