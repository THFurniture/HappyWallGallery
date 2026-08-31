export function ContactInfo() {
  return (
    <aside className="space-y-10">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-soft">
          Direct Contact
        </p>
        <a
          href="mailto:hellothufurniture@gmail.com"
          className="mt-3 inline-block font-display text-xl underline-offset-4 hover:underline"
        >
          hellothufurniture@gmail.com
        </a>
        <a
          href="tel:+17785806609"
          className="mt-3 block font-display text-xl underline-offset-4 hover:underline"
        >
          778 580 6609
        </a>
      </div>

      <div>
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-soft">Hours</p>
        <p className="mt-3 leading-relaxed text-ink/75">
          Monday - Friday: 10:00 - 5:00 pm
          <br />
          by Appointment only
        </p>
      </div>

      <div>
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-soft">Location</p>
        <p className="mt-3 leading-relaxed text-ink/75">
          Vancouver, British Columbia
          <br />
          Canada
        </p>
      </div>
    </aside>
  );
}
