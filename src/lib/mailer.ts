import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

/**
 * SMTP mailer configured entirely from environment variables (see .env.example).
 * Never import this from a client component.
 */
export type MailConfig = {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  to: string[];
};

export function readMailConfig(): MailConfig | null {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !MAIL_TO) return null;
  const port = Number(SMTP_PORT || 587);
  return {
    host: SMTP_HOST,
    port,
    secure: SMTP_SECURE ? SMTP_SECURE === "true" : port === 465,
    user: SMTP_USER,
    pass: SMTP_PASS,
    from: MAIL_FROM || SMTP_USER,
    to: MAIL_TO.split(",").map((s) => s.trim()).filter(Boolean),
  };
}

let cached: { key: string; t: Transporter } | null = null;

export function getTransport(cfg: MailConfig): Transporter {
  const key = `${cfg.host}:${cfg.port}:${cfg.user}`;
  if (!cached || cached.key !== key) {
    cached = {
      key,
      t: nodemailer.createTransport({
        host: cfg.host,
        port: cfg.port,
        secure: cfg.secure,
        auth: { user: cfg.user, pass: cfg.pass },
      }),
    };
  }
  return cached.t;
}

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Shared branded HTML wrapper for both emails. */
export function emailLayout(title: string, intro: string, rows: { label: string; value: string }[], footer: string) {
  const body = rows
    .map(
      (r) => `<tr>
        <td style="padding:10px 14px;border-bottom:1px solid #e6ebf3;color:#55627a;font-size:13px;width:38%;vertical-align:top">${escapeHtml(r.label)}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #e6ebf3;color:#0b1730;font-size:14px;white-space:pre-wrap">${escapeHtml(r.value || "-")}</td>
      </tr>`,
    )
    .join("");
  return `<!doctype html><html><body style="margin:0;background:#f5f8fd;font-family:Arial,Helvetica,sans-serif">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px"><tr><td align="center">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e6ebf3">
      <tr><td style="background:linear-gradient(110deg,#0a63d4,#0ea5e9);padding:22px 24px;color:#fff">
        <div style="font-size:20px;font-weight:800"><span>Edu</span><span style="color:#ffd3b3">Encrafters</span></div>
        <div style="font-size:15px;margin-top:6px;opacity:.95">${escapeHtml(title)}</div>
      </td></tr>
      <tr><td style="padding:22px 24px 6px;color:#0b1730;font-size:14px;line-height:1.6">${intro}</td></tr>
      <tr><td style="padding:8px 24px 18px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e6ebf3;border-radius:12px;border-collapse:separate;overflow:hidden">${body}</table></td></tr>
      <tr><td style="padding:0 24px 22px;color:#55627a;font-size:12px;line-height:1.6">${footer}</td></tr>
    </table>
  </td></tr></table></body></html>`;
}
