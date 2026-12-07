import { emailLayout, escapeHtml, getTransport, readMailConfig } from "@/lib/mailer";

type Entry = { name: string; label: string; value: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (s: unknown, max: number) => (typeof s === "string" ? s.trim().slice(0, max) : "");
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");

// Simple in-memory rate limit: 5 submissions per IP per 10 minutes (per server instance).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  const cfg = readMailConfig();
  if (!cfg) {
    return Response.json({ ok: false, error: "Email service is not configured on the server." }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local";
  if (limited(ip)) {
    return Response.json({ ok: false, error: "Too many submissions. Please try again in a few minutes." }, { status: 429 });
  }

  const subject = oneLine(clean(body.subject, 150)) || "Website enquiry";
  const page = oneLine(clean(body.page, 200));
  const raw = Array.isArray(body.entries) ? body.entries.slice(0, 20) : [];
  const entries: Entry[] = raw
    .map((e) => (e && typeof e === "object" ? (e as Record<string, unknown>) : {}))
    .map((e) => ({ name: clean(e.name, 40), label: clean(e.label, 120), value: clean(e.value, 3000) }))
    .filter((e) => e.name && e.label);

  const get = (n: string) => entries.find((e) => e.name === n)?.value ?? "";
  const name = oneLine(get("name"));
  const email = oneLine(get("email"));
  if (!name || !EMAIL_RE.test(email)) {
    return Response.json({ ok: false, error: "Please provide your name and a valid email address." }, { status: 400 });
  }

  const transport = getTransport(cfg);
  const rows = entries.map(({ label, value }) => ({ label, value }));
  const meta = [
    { label: "Submitted from", value: page || "-" },
    { label: "Submitted at", value: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST" },
  ];

  try {
    // 1) Notify the EduEncrafters team; replying goes straight to the visitor.
    await transport.sendMail({
      from: cfg.from,
      to: cfg.to,
      replyTo: { name, address: email },
      subject: `[Website] ${subject} · ${name}`,
      text: [...rows, ...meta].map((r) => `${r.label}: ${r.value || "-"}`).join("\n"),
      html: emailLayout(subject, `New enquiry from <b>${escapeHtml(name)}</b>. Reply to this email to respond directly.`, [...rows, ...meta], "Sent automatically by the EduEncrafters website."),
    });

    // 2) Confirmation to the visitor with a copy of what they submitted.
    await transport.sendMail({
      from: cfg.from,
      to: { name, address: email },
      replyTo: cfg.to[0],
      subject: `We received your enquiry: ${subject}`,
      text: `Hi ${name},\n\nThank you for contacting EduEncrafters. Our team has received your enquiry and will get back to you within 24 hours.\n\nYour details:\n${rows
        .map((r) => `${r.label}: ${r.value || "-"}`)
        .join("\n")}\n\nTeam EduEncrafters`,
      html: emailLayout(
        "Thank you for reaching out",
        `Hi ${escapeHtml(name)},<br/><br/>Thank you for contacting EduEncrafters. Our team has received your enquiry and will get back to you within <b>24 hours</b>. Here is a copy of the details you shared:`,
        rows,
        "If you did not submit this form, you can ignore this email. Reply to this email to reach our team.",
      ),
    });
  } catch (err) {
    console.error("[enquiry] send failed:", err instanceof Error ? err.message : err);
    return Response.json({ ok: false, error: "We couldn't send your enquiry right now. Please try again or email us directly." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
