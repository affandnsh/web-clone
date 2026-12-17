'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePathname } from 'next/navigation';

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  velocity: number;
  reducedMotion: boolean;
  setScrollLocked: (locked: boolean) => void;
  scrollToHash: (href: string) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  velocity: 0,
  reducedMotion: false,
  setScrollLocked: () => {},
  scrollToHash: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const velocityRef = useRef(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    lenis.on('scroll', (e: { velocity?: number }) => {
      velocityRef.current = e.velocity ?? 0;
      ScrollTrigger.update();
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      velocityRef.current = 0;
    };
  }, [reducedMotion]);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        setTimeout(() => {
          if (lenisRef.current && !reducedMotion) {
            lenisRef.current.scrollTo(target as HTMLElement, { offset: -88 });
          } else {
            target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
          }
        }, 120);
      }
    } else if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);

    return () => window.clearTimeout(refreshId);
  }, [pathname, reducedMotion]);

  const setScrollLocked = useCallback((locked: boolean) => {
    if (locked) {
      lenisRef.current?.stop();
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      lenisRef.current?.start();
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
  }, []);

  const scrollToHash = useCallback(
    (idOrSelector: string) => {
      const target = document.querySelector(idOrSelector);
      if (!target) return;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target as HTMLElement, { offset: -88 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  // Expose live velocity reader on window for rAF-driven jelly cards without causing React re-renders
  useEffect(() => {
    (window as unknown as { __axsScrollVelocity?: () => number }).__axsScrollVelocity = () =>
      velocityRef.current;
    return () => {
      delete (window as unknown as { __axsScrollVelocity?: () => number }).__axsScrollVelocity;
    };
  }, []);

  return (
    <SmoothScrollContext.Provider
      value={{
        velocity: velocityRef.current,
        reducedMotion,
        setScrollLocked,
        scrollToHash,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
