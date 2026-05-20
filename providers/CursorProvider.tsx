"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface CursorState {
  variant: "default" | "hover" | "drag" | "view" | "hidden";
  label: string | null;
  setVariant: (v: CursorState["variant"]) => void;
  setLabel: (l: string | null) => void;
}

const CursorCtx = createContext<CursorState | null>(null);

export function CursorProvider({ children }: { children: ReactNode }) {
  const [variant, setVariant] = useState<CursorState["variant"]>("default");
  const [label, setLabel] = useState<string | null>(null);
  return (
    <CursorCtx.Provider value={{ variant, label, setVariant, setLabel }}>
      {children}
    </CursorCtx.Provider>
  );
}

export function useCursor() {
  const ctx = useContext(CursorCtx);
  if (!ctx) throw new Error("useCursor must be used inside CursorProvider");
  return ctx;
}
