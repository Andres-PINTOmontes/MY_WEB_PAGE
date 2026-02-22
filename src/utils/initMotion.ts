import { prefersReducedMotion } from './motion';

const ROOT = document.documentElement;

async function initReveals(): Promise<void> {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
  gsap.registerPlugin(ScrollTrigger);

  const targets = gsap.utils.toArray<HTMLElement>('[data-reveal]');
  targets.forEach((target, index) => {
    gsap.fromTo(
      target,
      { autoAlpha: 0, y: 20 },
      {
        autoAlpha: 1,
        y: 0,
        ease: 'power2.out',
        duration: 0.75,
        delay: index * 0.02,
        scrollTrigger: {
          trigger: target,
          start: 'top 88%',
          once: true
        }
      }
    );
  });
}

async function initLenis(): Promise<void> {
  const { default: Lenis } = await import('lenis');

  const lenis = new Lenis({
    duration: 1,
    smoothWheel: true,
    touchMultiplier: 1,
    wheelMultiplier: 0.9,
    anchors: true
  });

  let frame = 0;

  const raf = (time: number): void => {
    lenis.raf(time);
    frame = requestAnimationFrame(raf);
  };

  frame = requestAnimationFrame(raf);
  window.addEventListener(
    'beforeunload',
    () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    },
    { once: true }
  );
}

if (!prefersReducedMotion()) {
  ROOT.classList.add('js-motion');

  void initReveals().catch(() => {
    ROOT.classList.remove('js-motion');
  });

  void initLenis().catch(() => {
    // Native scroll remains active by default.
  });
}
