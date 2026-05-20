"use client";

import { type ReactNode } from "react";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { CursorProvider } from "./CursorProvider";
import { MotionProvider } from "./MotionProvider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <MotionProvider>
      <CursorProvider>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </CursorProvider>
    </MotionProvider>
  );
}
