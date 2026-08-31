import nodemailer from "nodemailer";

const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "hellothufurniture@gmail.com";
const GMAIL_USER = process.env.GMAIL_USER ?? CONTACT_TO_EMAIL;

type ContactEmail = {
  name: string;
  email: string;
  interest: string;
  message: string;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function sendContactEmail({ name, email, interest, message }: ContactEmail) {
  if (!process.env.GMAIL_APP_PASSWORD) {
    throw new Error("Email service is not configured");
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
}
