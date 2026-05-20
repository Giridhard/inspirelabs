import { NextResponse } from "next/server";

export const runtime = "edge";

interface Payload {
  name?: string;
  email?: string;
  company?: string;
  role?: string;
  intent?: string;
  note?: string;
}

function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }
  const { name, email, company, note } = body;
  if (!name || !email || !company || !note) {
    return NextResponse.json(
      { ok: false, error: "Missing required fields" },
      { status: 400 },
    );
  }
  if (!isEmail(email)) {
    return NextResponse.json({ ok: false, error: "Bad email" }, { status: 400 });
  }

  // Plug into your inbox provider here (Resend, Postmark, SendGrid).
  // For now we log and acknowledge — the form is wired end-to-end.
  // eslint-disable-next-line no-console
  console.log("[contact]", { name, email, company, ...body });

  return NextResponse.json({ ok: true });
}
