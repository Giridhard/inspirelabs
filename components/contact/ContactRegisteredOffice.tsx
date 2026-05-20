/**
 * /contact — Registered office + inquiry form — Figma 252:2284.
 *
 * Section: bg #f9f2ec, px-[96px] py-[64px], gap-64 row items-start
 * Left col (flex-1, gap-10 col items-start):
 *   Block (gap-24 col items-center justify-center):
 *     - Eyebrow "REGISTERED OFFICE" (pip orange + mono 14)
 *     - H 48/1.14 "Inspirelabs (orange) Solutions Ltd."
 *     - Hairline
 *     - Address block (16 Regular #191f2e):
 *         21st Floor, OneWest Building
 *         Financial District, Gachibowli
 *         Hyderabad, Telangana 500032
 *         India
 *     - Hairline
 *   "Built in Hyderabad." (24 #191f2e "Built in" + #da7539 " Hyderabad.")
 * Right col (white card, rounded-16, p-24, gap-16 col items-start, w-656):
 *   Header (gap-6 col): eyebrow "INQUIRY" + 24 ExtraBold "Request a confidential briefing." (last 2 words orange)
 *   Hairline
 *   Form (gap-24 col, w-656):
 *     Row 1: Full Name (w-320) + Company (w-320), gap-16
 *     Row 2: Role + Email
 *     Row 3: Phone (+91 prefix dropdown) + Nature of Interest
 *     Row 4: Message (textarea h-128 w-full)
 *     Black submit pill h-40 px-16 py-6 rounded-4 with arrow — "Submit inquiry"
 */

"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";

interface FormState {
  fullName: string;
  company: string;
  role: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

const INITIAL: FormState = {
  fullName: "",
  company: "",
  role: "",
  email: "",
  phone: "",
  interest: "",
  message: "",
};

function Arrow24() {
  return (
    <svg width="24" height="9" viewBox="0 0 24 9" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M0 4.5H22M22 4.5L18 0.5M22 4.5L18 8.5" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="square" />
    </svg>
  );
}

interface FieldProps {
  label: string;
  name: keyof FormState;
  placeholder: string;
  value: string;
  onChange: (name: keyof FormState, v: string) => void;
  type?: string;
}

function Field({ label, name, placeholder, value, onChange, type = "text" }: FieldProps) {
  return (
    <div className="flex w-full flex-col items-start gap-[8px] lg:w-[320px]">
      <label htmlFor={`f-${name}`} className="font-sans font-semibold capitalize text-[#191f2e]" style={{ fontSize: 14, lineHeight: 1 }}>
        {label}
      </label>
      <input
        id={`f-${name}`}
        type={type}
        value={value}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(name, e.target.value)}
        placeholder={placeholder}
        className="h-[48px] w-full rounded-[6px] border border-[#d6d6d6] bg-white pl-[12px] pr-[6px] py-[6px] font-sans text-[16px] text-[#191f2e] placeholder-[#656a77] outline-none transition-colors focus:border-[#10110d]"
        style={{ borderWidth: "0.857px" }}
      />
    </div>
  );
}

export function ContactRegisteredOffice() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted">("idle");

  const update = (name: keyof FormState, v: string) =>
    setForm((s) => ({ ...s, [name]: v }));

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    const subject = encodeURIComponent(`Confidential briefing — ${form.fullName || "Inquiry"}`);
    const body = encodeURIComponent(
      `Name: ${form.fullName}\nCompany: ${form.company}\nRole: ${form.role}\nEmail: ${form.email}\nPhone: +91 ${form.phone}\nInterest: ${form.interest}\n\n${form.message}`,
    );
    window.location.href = `mailto:hello@inspirelabs.co?subject=${subject}&body=${body}`;
    setTimeout(() => setStatus("submitted"), 600);
  };

  return (
    <section
      aria-labelledby="contact-office-heading"
      className="w-full"
      style={{ backgroundColor: "#f9f2ec" }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[40px] px-5 py-[64px] sm:px-8 lg:flex-row lg:items-start lg:gap-[64px] lg:px-[96px]">
        {/* Left — registered office */}
        <div className="flex flex-1 flex-col items-start gap-[10px]">
          <div className="flex w-full flex-col items-start justify-center gap-[24px]">
            <div className="flex items-center gap-[6px]">
              <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
              <span className="font-mono uppercase text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>
                REGISTERED OFFICE
              </span>
            </div>
            <h2
              id="contact-office-heading"
              className="w-full font-sans font-extrabold text-[#10110d]"
              style={{ fontSize: 48, lineHeight: 1.14, letterSpacing: "-0.015em" }}
            >
              <span className="text-[#da7539]">Inspirelabs</span>
              <span className="text-[#10110d]"> Solutions Ltd.</span>
            </h2>
            <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />
            <address className="w-full not-italic font-sans text-[#191f2e]" style={{ fontSize: 16, lineHeight: 1.5 }}>
              <p>21st Floor,<br />OneWest Building</p>
              <p>Financial District, Gachibowli</p>
              <p>Hyderabad, Telangana 500032</p>
              <p>India</p>
            </address>
            <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />
          </div>
          <p className="w-full font-sans font-extrabold" style={{ fontSize: 24, lineHeight: 1.14 }}>
            <span className="text-[#191f2e]">Built in</span>
            <span className="text-[#da7539]"> Hyderabad.</span>
          </p>
        </div>

        {/* Right — inquiry form card */}
        <div className="flex w-full flex-col items-start gap-[16px] rounded-[16px] bg-white p-[24px] lg:w-[656px] lg:shrink-0">
          <div className="flex w-full items-start">
            <div className="flex flex-1 flex-col items-start gap-[6px]">
              <div className="flex items-center gap-[6px]">
                <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
                <span className="font-mono uppercase text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>
                  INQUIRY
                </span>
              </div>
              <h3 className="w-full font-sans font-extrabold" style={{ fontSize: 24, lineHeight: 1.25 }}>
                <span className="text-[#191f2e]">Request a </span>
                <span className="text-[#da7539]">confidential briefing.</span>
              </h3>
            </div>
          </div>

          <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

          <form onSubmit={onSubmit} className="flex w-full flex-col items-start gap-[24px]">
            <div className="flex w-full flex-col items-start gap-[16px] lg:flex-row">
              <Field label="Full Name" name="fullName" placeholder="Enter full name" value={form.fullName} onChange={update} />
              <Field label="Company" name="company" placeholder="Enter company name" value={form.company} onChange={update} />
            </div>
            <div className="flex w-full flex-col items-start gap-[16px] lg:flex-row">
              <Field label="Role" name="role" placeholder="Enter role" value={form.role} onChange={update} />
              <Field label="Email" name="email" placeholder="Enter email" value={form.email} onChange={update} type="email" />
            </div>
            <div className="flex w-full flex-col items-start gap-[16px] lg:flex-row">
              <div className="flex w-full flex-col items-start gap-[8px] lg:w-[320px]">
                <label htmlFor="f-phone" className="font-sans font-semibold capitalize text-[#191f2e]" style={{ fontSize: 14, lineHeight: 1 }}>
                  Phone
                </label>
                <div
                  className="flex h-[48px] w-full items-center gap-[12px] rounded-[6px] border border-[#d6d6d6] bg-white pl-[12px] pr-[6px] py-[6px] transition-colors focus-within:border-[#10110d]"
                  style={{ borderWidth: "0.857px" }}
                >
                  <div className="flex items-center">
                    <span className="font-sans font-medium text-[#191f2e]" style={{ fontSize: 16, lineHeight: 1 }}>
                      +91
                    </span>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="shrink-0">
                      <path d="M5 7.5L10 12.5L15 7.5" stroke="#191f2e" strokeWidth="1.667" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <input
                    id="f-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="Your phone number"
                    className="flex-1 bg-transparent font-sans text-[16px] text-[#191f2e] placeholder-[#656a77] outline-none"
                  />
                </div>
              </div>
              <Field label="Nature of Interest" name="interest" placeholder="Share your interest" value={form.interest} onChange={update} />
            </div>
            <div className="flex w-full flex-col items-start gap-[8px]">
              <label htmlFor="f-message" className="font-sans font-semibold capitalize text-[#191f2e]" style={{ fontSize: 14, lineHeight: 1 }}>
                Message
              </label>
              <textarea
                id="f-message"
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                placeholder="Enter here"
                className="h-[128px] w-full rounded-[6px] border border-[#d6d6d6] bg-white pl-[12px] pr-[6px] pb-[6px] pt-[12px] font-sans text-[16px] text-[#191f2e] placeholder-[#656a77] outline-none transition-colors focus:border-[#10110d]"
                style={{ borderWidth: "0.857px" }}
              />
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex h-[40px] items-center justify-center gap-[12px] rounded-[4px] bg-[#10110d] px-[16px] py-[6px] font-sans text-white transition-colors duration-200 hover:bg-black disabled:opacity-60"
            >
              <span style={{ fontSize: 16, lineHeight: 1.25 }}>
                {status === "submitted" ? "Sent — thank you" : status === "submitting" ? "Sending…" : "Submit inquiry"}
              </span>
              <Arrow24 />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
