const MOBILE_BREAKPOINT = 768;
const LOW_END_FPS_THRESHOLD = 45;

function webglAvailable(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    return !!gl;
  } catch {
    return false;
  }
}

function lowEndDevice(): boolean {
  if (typeof navigator === 'undefined') {
    return true;
  }

  const memory = 'deviceMemory' in navigator ? Number((navigator as Navigator & { deviceMemory?: number }).deviceMemory) : 8;
  const cores = navigator.hardwareConcurrency ?? 8;

  return memory <= 4 || cores <= 4;
}

function mobileViewport(): boolean {
  if (typeof window === 'undefined') {
    return true;
  }

  return window.innerWidth < MOBILE_BREAKPOINT;
}

async function sampleFps(durationMs = 1200): Promise<number> {
  return new Promise((resolve) => {
    let frames = 0;
    let start = performance.now();

    const tick = (now: number): void => {
      frames += 1;
      if (now - start >= durationMs) {
        const fps = (frames * 1000) / (now - start);
        resolve(fps);
        return;
      }
      requestAnimationFrame(tick);
    };

    requestAnimationFrame((now) => {
      start = now;
      requestAnimationFrame(tick);
    });
  });
}

export async function shouldUseBasicHero(): Promise<boolean> {
  if (typeof window === 'undefined') {
    return true;
  }

  if (mobileViewport()) {
    return true;
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return true;
  }

  if (!webglAvailable()) {
    return true;
  }

  if (lowEndDevice()) {
    return true;
  }

  const fps = await sampleFps();
  return fps < LOW_END_FPS_THRESHOLD;
}
