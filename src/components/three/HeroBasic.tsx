import { useEffect, useRef } from 'react';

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
    let pointerX = 0.5;
    let pointerY = 0.5;
    let scrollOffset = 0;

    const resize = (): void => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(280, rect.height);

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number): void => {
      context.clearRect(0, 0, width, height);

      const bg = context.createLinearGradient(0, 0, width, height);
      bg.addColorStop(0, '#f5f2ea');
      bg.addColorStop(1, '#edf0f3');
      context.fillStyle = bg;
      context.fillRect(0, 0, width, height);

      const lines = 36;
      context.lineWidth = 1;

      for (let i = 0; i < lines; i += 1) {
        const progress = i / (lines - 1);
        const yBase = progress * height;

        context.beginPath();
        for (let x = -16; x <= width + 16; x += 10) {
          const wave = Math.sin(x * 0.014 + time * 0.00045 + i * 0.19 + pointerX * 2.4) * 10;
          const drift = Math.cos(x * 0.006 + i * 0.34 + scrollOffset) * 7;
          const y = yBase + wave + drift + (pointerY - 0.5) * 12;

          if (x === -16) {
            context.moveTo(x, y);
          } else {
            context.lineTo(x, y);
          }
        }

        context.strokeStyle = `rgba(31, 58, 84, ${0.08 + progress * 0.25})`;
        context.stroke();
      }

      for (let i = 0; i < 260; i += 1) {
        const gx = Math.random() * width;
        const gy = Math.random() * height;
        const alpha = Math.random() * 0.03;
        context.fillStyle = `rgba(15, 20, 25, ${alpha})`;
        context.fillRect(gx, gy, 1, 1);
      }

      raf = requestAnimationFrame(draw);
    };

    const onPointer = (event: PointerEvent): void => {
      pointerX = event.clientX / window.innerWidth;
      pointerY = event.clientY / window.innerHeight;
    };

    const onScroll = (): void => {
      scrollOffset = window.scrollY * 0.0018;
    };

    resize();
    raf = requestAnimationFrame(draw);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />;
}
