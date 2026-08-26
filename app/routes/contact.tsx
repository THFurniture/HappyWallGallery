import { ContactPage } from "../features/contact/ContactPage";
import { pageMeta } from "../shared/seo/meta";

export function meta() {
  return pageMeta({
    title: "Contact - Happy Wall Gallery",
    description:
      "Get in touch with Happy Wall Gallery about works, artists, commissions, and private viewings.",
    image: "/og/contact.jpg",
  });
}

export default function Contact() {
  return <ContactPage />;
}
