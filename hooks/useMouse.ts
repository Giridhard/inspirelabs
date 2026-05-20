"use client";

import { useEffect, useRef, useState } from "react";

interface MouseState {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export function useMouse() {
  const [mouse, setMouse] = useState<MouseState>({ x: 0, y: 0, vx: 0, vy: 0 });
  const last = useRef({ x: 0, y: 0, t: performance.now() });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      const dt = Math.max(1, now - last.current.t);
      const vx = (e.clientX - last.current.x) / dt;
      const vy = (e.clientY - last.current.y) / dt;
      setMouse({ x: e.clientX, y: e.clientY, vx, vy });
      last.current = { x: e.clientX, y: e.clientY, t: now };
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return mouse;
}
