import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";
import {
  escapeHtml,
  stripHeaderNewlines,
  type ContactPayload,
  type DemoPayload,
} from "@/lib/form-validation";

export interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  contactTo: string;
  demoTo: string;
}

export function getSmtpConfig(env: NodeJS.ProcessEnv = process.env): SmtpConfig {
  const host = env.SMTP_HOST?.trim() || "";
  const port = Number(env.SMTP_PORT?.trim() || "465");
  const secureRaw = env.SMTP_SECURE?.trim().toLowerCase();
  const secure =
    secureRaw === "true" || secureRaw === "1"
      ? true
      : secureRaw === "false" || secureRaw === "0"
        ? false
        : port === 465;
  const user = env.SMTP_USER?.trim() || "";
  const pass = env.SMTP_PASS || "";
  const from = env.SMTP_FROM?.trim() || user;
  const contactTo = env.CONTACT_EMAIL?.trim() || user;
  const demoTo = env.DEMO_EMAIL?.trim() || contactTo;

  const missing: string[] = [];
  if (!host) missing.push("SMTP_HOST");
  if (!Number.isInteger(port) || port < 1 || port > 65535) missing.push("SMTP_PORT");
  if (!user) missing.push("SMTP_USER");
  if (!pass) missing.push("SMTP_PASS");
  if (!from) missing.push("SMTP_FROM");
  if (!contactTo) missing.push("CONTACT_EMAIL");

  if (missing.length > 0) {
    throw new Error(`Missing or invalid SMTP configuration: ${missing.join(", ")}`);
  }

  return { host, port, secure, user, pass, from, contactTo, demoTo };
}

let cachedTransporter: Transporter | null = null;
let cachedKey = "";

export function getTransporter(config: SmtpConfig): Transporter {
  const key = `${config.host}:${config.port}:${config.secure}:${config.user}`;
  if (cachedTransporter && cachedKey === key) {
    return cachedTransporter;
  }

  cachedTransporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  cachedKey = key;
  return cachedTransporter;
}

export async function sendContactEmail(
  data: ContactPayload,
  deps?: { config?: SmtpConfig; transporter?: Transporter }
) {
  const config = deps?.config ?? getSmtpConfig();
  const transporter = deps?.transporter ?? getTransporter(config);

  const safeSubject = stripHeaderNewlines(data.subject);
  const replyToName = stripHeaderNewlines(data.name).replace(/"/g, "");
  const replyToEmail = stripHeaderNewlines(data.email);

  const text = [
    "New Contact Form Submission (iDesignOne Website)",
    "------------------------------------------------",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Subject: ${safeSubject}`,
    "",
    "Message:",
    data.message,
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111827;">
      <h2 style="margin: 0 0 12px;">New Contact Form Submission</h2>
      <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(data.name)}</p>
      <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p style="margin: 4px 0;"><strong>Subject:</strong> ${escapeHtml(safeSubject)}</p>
      <hr style="margin: 16px 0; border: none; border-top: 1px solid #e5e7eb;" />
      <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(data.message)}</p>
    </div>
  `.trim();

  return transporter.sendMail({
    from: config.from,
    to: config.contactTo,
    replyTo: `"${replyToName}" <${replyToEmail}>`,
    subject: `[Contact] ${safeSubject}`,
    text,
    html,
  });
}

export async function sendDemoEmail(
  data: DemoPayload,
  deps?: { config?: SmtpConfig; transporter?: Transporter }
) {
  const config = deps?.config ?? getSmtpConfig();
  const transporter = deps?.transporter ?? getTransporter(config);

  const replyToName = stripHeaderNewlines(data.name).replace(/"/g, "");
  const replyToEmail = stripHeaderNewlines(data.email);
  const safeCompany = stripHeaderNewlines(data.company);
  const notesText = data.notes || "(No notes provided)";

  const text = [
    "New Demo Request Submission (iDesignOne Website)",
    "------------------------------------------------",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${safeCompany}`,
    `Branches: ${data.branches}`,
    "",
    "Notes:",
    notesText,
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111827;">
      <h2 style="margin: 0 0 12px;">New Demo Request</h2>
      <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(data.name)}</p>
      <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p style="margin: 4px 0;"><strong>Company:</strong> ${escapeHtml(safeCompany)}</p>
      <p style="margin: 4px 0;"><strong>Branches:</strong> ${escapeHtml(String(data.branches))}</p>
      <hr style="margin: 16px 0; border: none; border-top: 1px solid #e5e7eb;" />
      <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(notesText)}</p>
    </div>
  `.trim();

  return transporter.sendMail({
    from: config.from,
    to: config.demoTo,
    replyTo: `"${replyToName}" <${replyToEmail}>`,
    subject: `[Demo Request] ${safeCompany} (${data.branches} ${data.branches === 1 ? "branch" : "branches"})`,
    text,
    html,
  });
}
