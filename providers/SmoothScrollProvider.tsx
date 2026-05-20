"use client";

import Lenis from "lenis";
import {
  createContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { registerGsap, ScrollTrigger } from "@/lib/gsap";

export const LenisContext = createContext<Lenis | null>(null);

interface Props {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: Props) {
  const ref = useRef<Lenis | null>(null);
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    registerGsap();
    if (reduced) return;

    const lenisInstance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.6,
      lerp: 0.09,
      orientation: "vertical",
      gestureOrientation: "vertical",
    });

    ref.current = lenisInstance;
    setLenis(lenisInstance);

    let rafId = 0;
    const raf = (time: number) => {
      lenisInstance.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    lenisInstance.on("scroll", () => {
      ScrollTrigger.update();
    });
    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop(value) {
        if (arguments.length && value !== undefined) lenisInstance.scrollTo(value, { immediate: true });
        return window.scrollY;
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
      },
    });
    ScrollTrigger.addEventListener("refresh", () => lenisInstance.resize());
    ScrollTrigger.refresh();

    return () => {
      cancelAnimationFrame(rafId);
      lenisInstance.destroy();
      ref.current = null;
      setLenis(null);
    };
  }, [reduced]);

  return (
    <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
  );
}
