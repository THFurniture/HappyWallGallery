import nodemailer from "nodemailer";

const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "hellothufurniture@gmail.com";
const GMAIL_USER = process.env.GMAIL_USER ?? CONTACT_TO_EMAIL;

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  interest?: unknown;
  message?: unknown;
  website?: unknown;
};

type VercelRequest = {
  method?: string;
  body?: ContactPayload;
};

type VercelResponse = {
  status: (code: number) => VercelResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
};

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export default async function handler(request: VercelRequest, response: VercelResponse) {
  response.setHeader("Allow", "POST, OPTIONS");

  if (request.method === "OPTIONS") {
    response.status(204).json(null);
    return;
  }

  if (request.method !== "POST") {
    response.status(405).json({ error: "Method not allowed" });
    return;
  }

  if (!process.env.GMAIL_APP_PASSWORD) {
    response.status(500).json({ error: "Email service is not configured" });
    return;
  }

  const payload = request.body ?? {};
  const honeypot = clean(payload.website, 100);

  if (honeypot) {
    response.status(200).json({ ok: true });
    return;
  }

  const name = clean(payload.name, 120);
  const email = clean(payload.email, 254);
  const interest = clean(payload.interest, 160);
  const message = clean(payload.message, 4000);

  if (!name || !isValidEmail(email) || !message) {
    response.status(400).json({ error: "Please provide a name, valid email, and message" });
    return;
  }

  const subject = `Gallery enquiry${interest ? ` - ${interest}` : ""}`;
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    interest ? `Interest: ${interest}` : "",
    "",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  try {
    await transporter.sendMail({
      from: `"Happy Wall Gallery" <${GMAIL_USER}>`,
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject,
      text,
      html: `
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        ${interest ? `<p><strong>Interest:</strong> ${escapeHtml(interest)}</p>` : ""}
        <p>${escapeHtml(message).replaceAll("\n", "<br />")}</p>
      `,
    });
  } catch (error) {
    console.error("Contact email failed:", error);
    response.status(502).json({ error: "Email delivery failed" });
    return;
  }

  response.status(200).json({ ok: true });
}
