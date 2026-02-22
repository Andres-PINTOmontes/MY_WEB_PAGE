import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { shouldUseBasicHero } from '../../utils/device';
import HeroBasic from './HeroBasic';

const Hero3D = lazy(() => import('./Hero3D'));

export default function Hero() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [basicMode, setBasicMode] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!containerRef.current || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        rootMargin: '240px 0px'
      }
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    let timeout: number | undefined;

    const evaluateMode = async (): Promise<void> => {
      const useBasic = await shouldUseBasicHero();
      if (!cancelled) {
        setBasicMode(useBasic);
        setReady(true);
      }
    };

    void evaluateMode();

    const onResize = (): void => {
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => {
        void evaluateMode();
      }, 240);
    };

    window.addEventListener('resize', onResize);

    return () => {
      cancelled = true;
      window.removeEventListener('resize', onResize);
      window.clearTimeout(timeout);
    };
  }, []);

  const render3D = inView && ready && !basicMode;

  return (
    <div ref={containerRef} className="hero-canvas" aria-hidden="true">
      {render3D ? (
        <Suspense fallback={<HeroBasic />}>
          <Hero3D />
        </Suspense>
      ) : (
        <HeroBasic />
      )}
    </div>
  );
}
