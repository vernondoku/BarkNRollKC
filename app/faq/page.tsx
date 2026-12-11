import type { Metadata } from "next";
import { faq, site } from "@/data/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about Bark n' Roll KC mobile dog baths: what we do, where we go, what it costs and what to have ready.",
  alternates: { canonical: "/faq/" },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <section className="hero" style={{ padding: "56px 0 40px" }}>
        <div className="wrap" style={{ display: "block" }}>
          <span className="kicker">FAQ</span>
          <h1>Questions people ask</h1>
          <p className="lede">Didn&rsquo;t find yours? Call <a href={site.phoneHref}>{site.phone}</a> or email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap faq" style={{ maxWidth: 820 }}>
          {faq.map((f) => (<details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>))}
          <p style={{ marginTop: 28 }}><a className="btn btn-primary" href={site.bookingUrl}>Book now</a></p>
        </div>
      </section>
    </>
  );
}
