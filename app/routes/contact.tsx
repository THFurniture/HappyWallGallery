import { ContactPage } from "../features/contact/ContactPage";
import { pageMeta } from "../shared/seo/meta";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  interest?: unknown;
  message?: unknown;
  website?: unknown;
};

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function meta() {
  return pageMeta({
    path: "/contact",
    title: "Contact - Happy Wall Gallery",
    description:
      "Get in touch with Happy Wall Gallery about works, artists, commissions, and private viewings.",
    image: "/og/contact.jpg",
  });
}

export async function action({ request }: { request: Request }) {
  const payload = (await request.json().catch(() => ({}))) as ContactPayload;
  const honeypot = clean(payload.website, 100);

  if (honeypot) {
    return Response.json({ ok: true });
  }

  const name = clean(payload.name, 120);
  const email = clean(payload.email, 254);
  const interest = clean(payload.interest, 160);
  const message = clean(payload.message, 4000);

  if (!name || !isValidEmail(email) || !message) {
    return Response.json(
      { error: "Please provide a name, valid email, and message" },
      { status: 400 },
    );
  }

  const { sendContactEmail } = await import("../features/contact/sendContactEmail.server");

  await sendContactEmail({
    name,
    email,
    interest,
    message,
  });

  return Response.json({ ok: true });
}

export default function Contact() {
  return <ContactPage />;
}
