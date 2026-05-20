"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import type { NavItem } from "@/types";

interface Props {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
}

export function MobileMenu({ open, onClose, items }: Props) {
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu"
          className="fixed inset-0 z-50 flex flex-col bg-canvas lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div aria-hidden="true" className="h-[72px]" />
          <nav className="container-page flex flex-1 flex-col justify-between py-10" aria-label="Mobile">
            <ul className="divide-y divide-canvas-line">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center justify-between py-5 text-[26px] font-bold text-ink"
                  >
                    {item.label}
                    <span aria-hidden="true" className="text-ink-mute">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-1 text-[12px] text-ink-mute">
              <span>Hyderabad, India</span>
              <a href="mailto:hello@inspirelabs.co" className="text-ink">hello@inspirelabs.co</a>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
