import { useEffect, useRef } from 'react';

type Star = {
  x: number;
  y: number;
  size: number;
  alpha: number;
  phase: number;
};

export default function HeroBasic() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext('2d', { alpha: true });
    if (!context) {
      return;
    }

    let raf = 0;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];

    const resize = (): void => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(280, rect.height);

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars = Array.from({ length: 320 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.3 + 0.25,
        alpha: Math.random() * 0.45 + 0.1,
        phase: Math.random() * Math.PI * 2
      }));
    };

    const draw = (time: number): void => {
      const gradient = context.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, '#06080f');
      gradient.addColorStop(1, '#0a0e18');
      context.fillStyle = gradient;
      context.fillRect(0, 0, width, height);

      for (const star of stars) {
        const pulse = 0.35 + Math.sin(time * 0.0011 + star.phase) * 0.25;
        context.beginPath();
        context.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        context.fillStyle = `rgba(245, 247, 255, ${Math.max(0.05, star.alpha * pulse)})`;
        context.fill();
      }

      context.fillStyle = 'rgba(8, 11, 20, 0.42)';
      for (let i = 0; i < 120; i += 1) {
        const gx = Math.random() * width;
        const gy = Math.random() * height;
        context.fillRect(gx, gy, 1, 1);
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);

    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />;
}
