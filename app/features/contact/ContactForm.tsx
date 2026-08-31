import { useState } from "react";
import { artists } from "../artists/artists";

const GALLERY_EMAIL = "hellothufurniture@gmail.com";

const inputClass =
  "w-full border-b border-line bg-transparent py-3 text-ink placeholder:text-soft/70 focus:border-ink focus:outline-none transition-colors";

type FormStatus = "idle" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("idle");
    setIsSubmitting(true);

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          interest: String(data.get("interest") ?? ""),
          message: String(data.get("message") ?? ""),
          website: String(data.get("website") ?? ""),
        }),
      });

      if (!response.ok) {
        throw new Error("Contact request failed");
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <label className="hidden">
        <span>Website</span>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-soft">Name</span>
          <input type="text" name="name" required placeholder="Your name" className={inputClass} />
        </label>
        <label className="block">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-soft">Email</span>
          <input
            type="email"
            name="email"
            required
            placeholder="you@example.com"
            className={inputClass}
          />
        </label>
      </div>

      <label className="block">
        <span className="text-xs font-medium uppercase tracking-[0.25em] text-soft">
          I&rsquo;m interested in
        </span>
        <select name="interest" className={inputClass} defaultValue="">
          <option value="">A general enquiry</option>
          {artists.map((artist) => (
            <option key={artist.slug} value={`Work by ${artist.name}`}>
              Work by {artist.name}
            </option>
          ))}
          <option value="A commission">A commission</option>
          <option value="A private viewing">A private viewing</option>
        </select>
      </label>

      <label className="block">
        <span className="text-xs font-medium uppercase tracking-[0.25em] text-soft">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Tell us about the space, the mood, or the piece you have in mind..."
          className={inputClass}
        />
      </label>

      <div aria-live="polite" className="min-h-6 text-sm leading-relaxed">
        {status === "success" ? (
          <p className="text-ink/75">
            Thank you. Your message has been sent and we will be in touch shortly.
          </p>
        ) : null}
        {status === "error" ? (
          <p className="text-ink/75">
            Something went wrong. Please email us directly at{" "}
            <a href={`mailto:${GALLERY_EMAIL}`} className="underline underline-offset-4">
              {GALLERY_EMAIL}
            </a>
            .
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="group inline-flex items-center gap-3 bg-ink px-7 py-4 text-xs font-medium uppercase tracking-[0.25em] text-cream transition-colors hover:bg-ink/85 disabled:cursor-not-allowed disabled:bg-ink/60"
      >
        {isSubmitting ? "Sending..." : "Send message"}
        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1.5">
          -&gt;
        </span>
      </button>
    </form>
  );
}
