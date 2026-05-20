"use client";

import { useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Send, Check } from "lucide-react";
import { cn } from "@/lib/cn";

interface Field {
  name: "name" | "email" | "company" | "role" | "intent" | "note";
  label: string;
  type?: string;
  required?: boolean;
  rows?: number;
  options?: string[];
  full?: boolean;
}

const FIELDS: Field[] = [
  { name: "name", label: "Your name", required: true },
  { name: "email", label: "Email address", type: "email", required: true },
  { name: "company", label: "Company", required: true },
  { name: "role", label: "Role" },
  {
    name: "intent",
    label: "How can we help?",
    options: ["Partnership", "Press", "Careers", "Brand inquiry", "Other"],
    full: true,
  },
  { name: "note", label: "What you're building", required: true, rows: 5, full: true },
];

export function ContactForm() {
  const [pending, start] = useTransition();
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const payload = Object.fromEntries(fd.entries());
        start(async () => {
          setErr(null);
          try {
            const r = await fetch("/api/contact", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload),
            });
            if (!r.ok) throw new Error("Could not send. Please email hello@inspirelabs.co directly.");
            setSent(true);
          } catch (e: unknown) {
            setErr(e instanceof Error ? e.message : "Something went wrong.");
          }
        });
      }}
      className="grid grid-cols-1 gap-5 sm:grid-cols-2"
    >
      {FIELDS.map((f) => (
        <label key={f.name} className={cn("flex flex-col gap-2", f.full && "sm:col-span-2")}>
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-ink-mute">
            {f.label}
            {f.required && <span className="ml-1 text-accent">*</span>}
          </span>
          {f.options ? (
            <select
              name={f.name}
              required={f.required}
              defaultValue=""
              className="h-11 rounded-[6px] border border-canvas-line bg-canvas px-3 text-[14px] text-ink transition-colors focus:border-ink"
            >
              <option value="" disabled>Select…</option>
              {f.options.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          ) : f.rows ? (
            <textarea
              name={f.name}
              required={f.required}
              rows={f.rows}
              className="rounded-[6px] border border-canvas-line bg-canvas px-3 py-3 text-[14px] text-ink transition-colors focus:border-ink"
            />
          ) : (
            <input
              name={f.name}
              type={f.type ?? "text"}
              required={f.required}
              className="h-11 rounded-[6px] border border-canvas-line bg-canvas px-3 text-[14px] text-ink transition-colors focus:border-ink"
            />
          )}
        </label>
      ))}

      <div className="sm:col-span-2">
        <AnimatePresence mode="wait" initial={false}>
          {!sent ? (
            <motion.button
              key="submit"
              type="submit"
              disabled={pending}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="inline-flex h-12 items-center gap-3 rounded-[6px] bg-ink px-6 text-[13px] text-canvas transition-colors duration-300 hover:bg-[#000] disabled:opacity-60"
            >
              <span>{pending ? "Sending…" : "Send message"}</span>
              <Send className="h-4 w-4" />
            </motion.button>
          ) : (
            <motion.div
              key="done"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="inline-flex items-center gap-3 rounded-[6px] bg-accent/15 px-5 py-3 text-accent-deep"
            >
              <Check className="h-4 w-4" />
              <span className="text-[13px] font-medium">Thanks — we'll reply within 48 hours.</span>
            </motion.div>
          )}
        </AnimatePresence>
        {err && <p className="mt-3 text-[13px] text-accent-deep">{err}</p>}
      </div>
    </form>
  );
}
