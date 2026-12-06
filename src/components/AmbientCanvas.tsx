import { useEffect, useRef } from 'react';

interface AmbientCanvasProps {
  burstTrigger?: number;
  showHearts?: boolean;
}

interface SpaceStar {
  x3d: number;
  y3d: number;
  z3d: number;
  speed: number;
  baseSize: number;
  color: string;
  phase: number;
}

interface FallingHeart {
  xRatio: number;
  y: number;
  fallSpeed: number;
  size: number;
  alpha: number;
  swayAmp: number;
  swaySpeed: number;
  swayPhase: number;
  maxTilt: number;
  color: string;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  isHeart: boolean;
  life: number;
  maxLife: number;
}

const MAX_Z = 1400;
const MIN_Z = 70;
const FOCAL_LENGTH = 360;

export function AmbientCanvas({
  burstTrigger = 0,
  showHearts = false,
}: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });
  const burstQueueRef = useRef<number>(0);
  const showHeartsRef = useRef<boolean>(showHearts);
  const heartsJustActivatedRef = useRef<boolean>(false);

  useEffect(() => {
    if (showHearts && !showHeartsRef.current) {
      heartsJustActivatedRef.current = true;
    }
    showHeartsRef.current = showHearts;
  }, [showHearts]);

  useEffect(() => {
    if (burstTrigger > 0) {
      burstQueueRef.current += 1;
    }
  }, [burstTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let spreadX = Math.max(width * 1.45, 950);
    let spreadY = Math.max(height * 1.45, 950);

    const resize = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetPixelW = Math.floor(nextWidth * nextDpr);
      const targetPixelH = Math.floor(nextHeight * nextDpr);

      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;
      spreadX = Math.max(width * 1.45, 950);
      spreadY = Math.max(height * 1.45, 950);

      if (canvas.width !== targetPixelW || canvas.height !== targetPixelH) {
        canvas.width = targetPixelW;
        canvas.height = targetPixelH;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const starColors = ['248, 233, 237', '241, 106, 131', '205, 187, 195'];
    const heartColors = ['241, 106, 131', '197, 43, 74', '248, 210, 220'];

    const isMobile = width < 640;
    const starCount = isMobile ? 46 : 78;
    const heartCount = isMobile ? 22 : 34;

    const randomXY = (avoidCenter = false) => {
      let x = (Math.random() - 0.5) * spreadX * 2;
      let y = (Math.random() - 0.5) * spreadY * 2;
      if (avoidCenter && Math.abs(x) < 120 && Math.abs(y) < 120) {
        x += x >= 0 ? 180 : -180;
      }
      return { x, y };
    };

    const stars: SpaceStar[] = Array.from({ length: starCount }, (_, i) => {
      const pos = randomXY(false);
      return {
        x3d: pos.x,
        y3d: pos.y,
        z3d: MIN_Z + Math.random() * (MAX_Z - MIN_Z),
        speed: 1.0 + Math.random() * 1.6,
        baseSize: 1.1 + Math.random() * 1.6,
        color: starColors[i % starColors.length],
        phase: Math.random() * Math.PI * 2,
      };
    });

    const createFallingHeart = (
      index: number,
      total: number,
      initialSpread: boolean
    ): FallingHeart => {
      const depth = 0.25 + Math.random() * 0.75; // 0.25 = longe/sutil, 1 = próximo/brilhante
      return {
        xRatio: (index + Math.random() * 0.85) / total,
        y: initialSpread
          ? -40 - Math.random() * height * 1.05
          : -36 - Math.random() * 48,
        fallSpeed: 0.65 + depth * 1.25,
        size: 7.5 + depth * 11,
        alpha: 0.16 + depth * 0.3,
        swayAmp: 8 + Math.random() * 14,
        swaySpeed: 0.014 + Math.random() * 0.018,
        swayPhase: Math.random() * Math.PI * 2,
        maxTilt: 0.16 + Math.random() * 0.14,
        color: heartColors[index % heartColors.length],
      };
    };

    let fallingHearts: FallingHeart[] = Array.from(
      { length: heartCount },
      (_, i) => createFallingHeart(i, heartCount, true)
    );
    let heartsFade = showHeartsRef.current ? 1 : 0;

    const bursts: BurstParticle[] = [];

    const spawnBurst = () => {
      const originX = width * 0.5;
      const originY = height * 0.52;
      const count = 28;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
        const speed = 1.4 + Math.random() * 3.1;
        const isHeart = i % 2 === 0;
        bursts.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.9,
          size: isHeart ? 5.5 + Math.random() * 4 : 1.8 + Math.random() * 1.8,
          alpha: 0.9,
          color: i % 3 === 0 ? '197, 43, 74' : '241, 106, 131',
          isHeart,
          life: 0,
          maxLife: 88 + Math.random() * 35,
        });
      }
    };

    const drawHeart = (
      x: number,
      y: number,
      size: number,
      rotation: number,
      fill: string,
      glowAlpha: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      if (rotation !== 0) {
        ctx.rotate(rotation);
      }

      if (glowAlpha > 0.02) {
        const glow = ctx.createRadialGradient(
          0,
          size * 0.35,
          0,
          0,
          size * 0.35,
          size * 2.2
        );
        glow.addColorStop(0, `rgba(241, 106, 131, ${glowAlpha.toFixed(3)})`);
        glow.addColorStop(1, 'rgba(241, 106, 131, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, size * 0.35, size * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.beginPath();
      const s = size * 0.55;
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s, -s * 0.45, -s * 1.15, s * 0.65, 0, s * 1.35);
      ctx.bezierCurveTo(s * 1.15, s * 0.65, s, -s * 0.45, 0, s * 0.35);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.restore();
    };

    let lastScrollY = window.scrollY;
    let scrollBoost = 0;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollBoost = Math.max(-6, Math.min(8, scrollBoost + delta * 0.14));
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (isCoarsePointer || e.pointerType === 'touch') return;
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    if (!isCoarsePointer) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerleave', handlePointerLeave);
    }

    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min(2.5, Math.max(0.4, (now - lastTime) / 16.666));
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.46;

      scrollBoost *= Math.pow(0.92, dt);

      if (burstQueueRef.current > 0) {
        burstQueueRef.current -= 1;
        spawnBurst();
      }

      // Brilho sutil do cursor apenas no desktop
      if (!isCoarsePointer && pointerRef.current.active) {
        const grad = ctx.createRadialGradient(
          pointerRef.current.x,
          pointerRef.current.y,
          0,
          pointerRef.current.x,
          pointerRef.current.y,
          170
        );
        grad.addColorStop(0, 'rgba(241, 106, 131, 0.08)');
        grad.addColorStop(0.45, 'rgba(197, 43, 74, 0.045)');
        grad.addColorStop(1, 'rgba(19, 13, 18, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(
          pointerRef.current.x - 170,
          pointerRef.current.y - 170,
          340,
          340
        );
      }

      // 1. Estrelas sutis no espaço profundo (sempre visíveis)
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        star.z3d -= (star.speed + scrollBoost * 0.7) * dt;
        star.phase += 0.025 * dt;

        if (star.z3d <= MIN_Z) {
          const pos = randomXY(false);
          star.x3d = pos.x;
          star.y3d = pos.y;
          star.z3d = MAX_Z;
        } else if (star.z3d > MAX_Z) {
          star.z3d = MIN_Z + 10;
        }

        const scale = FOCAL_LENGTH / star.z3d;
        const sx = cx + star.x3d * scale;
        const sy = cy + star.y3d * scale;

        if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) {
          continue;
        }

        const depthFactor = 1 - (star.z3d - MIN_Z) / (MAX_Z - MIN_Z);
        const twinkle = 0.7 + 0.3 * Math.sin(star.phase);
        const alpha = Math.min(0.75, Math.max(0.08, depthFactor * 0.65 * twinkle));
        const radius = Math.max(0.6, star.baseSize * scale * 0.9);

        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.color}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      // 2. Chuva contínua e infinita de corações caindo de cima para baixo (apenas após abrir a carta)
      if (heartsJustActivatedRef.current) {
        heartsJustActivatedRef.current = false;
        fallingHearts = Array.from({ length: heartCount }, (_, i) =>
          createFallingHeart(i, heartCount, true)
        );
      }

      if (showHeartsRef.current) {
        heartsFade = Math.min(1, heartsFade + 0.025 * dt);
      } else {
        heartsFade = Math.max(0, heartsFade - 0.04 * dt);
      }

      if (heartsFade > 0.005) {
        for (let i = 0; i < fallingHearts.length; i++) {
          const h = fallingHearts[i];
          h.y += h.fallSpeed * dt;
          h.swayPhase += h.swaySpeed * dt;

          const margin = h.size * 2.2;
          if (h.y > height + margin) {
            h.y = -margin - Math.random() * 45;
            h.xRatio = Math.random();
          }

          if (h.y < -margin - 20) {
            continue;
          }

          const sx = h.xRatio * width + Math.sin(h.swayPhase) * h.swayAmp;
          const tilt = Math.sin(h.swayPhase * 0.85) * h.maxTilt;

          // Suaviza entrada no topo e saída embaixo para o loop ficar imperceptível
          const edgeFadeTop = h.y < 60 ? Math.max(0, (h.y + margin) / (60 + margin)) : 1;
          const edgeFadeBottom =
            h.y > height - 70
              ? Math.max(0, (height + margin - h.y) / (70 + margin))
              : 1;
          const alpha = h.alpha * heartsFade * edgeFadeTop * edgeFadeBottom;

          if (alpha <= 0.005) continue;

          drawHeart(
            sx,
            h.y,
            h.size,
            tilt,
            `rgba(${h.color}, ${alpha.toFixed(3)})`,
            alpha * 0.35
          );
        }
      }

      // 3. Partículas de celebração ao abrir a carta / tocar na surpresa final
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.vx *= Math.pow(0.985, dt);
        b.vy *= Math.pow(0.985, dt);
        b.life += dt;
        const alpha = b.alpha * (1 - b.life / b.maxLife);
        if (b.life >= b.maxLife) {
          bursts.splice(i, 1);
          continue;
        }
        const fill = `rgba(${b.color}, ${Math.max(0, alpha).toFixed(3)})`;
        if (b.isHeart) {
          drawHeart(b.x, b.y, b.size, 0, fill, alpha * 0.28);
        } else {
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
          ctx.fillStyle = fill;
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10"
    />
  );
}
