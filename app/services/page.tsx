import type { Metadata } from "next";
import { services, site } from "@/data/site";
import { ServiceIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Services — Mobile Baths, De-Shedding & Add-Ons",
  description: "Flat-coat baths, double-coat de-shedding, shave-downs, nail trims, paw pad trims, ear cleaning and teeth brushing — mobile, in Kansas City.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="hero" style={{ padding: "56px 0 40px" }}>
        <div className="wrap" style={{ display: "block" }}>
          <span className="kicker">Services</span>
          <h1>What we do, exactly</h1>
          <p className="lede">Baths, de-shedding and maintenance for dogs that shed. No styled haircuts — if you need one, our sister company <a href={site.haircutReferral.url}>{site.haircutReferral.name}</a> has you. Prices depend on size and coat and show when you book.</p>
          <p><a className="btn btn-primary" href={site.bookingUrl}>Book now</a></p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          {services.map((s) => (
            <article className="svc" id={s.slug} key={s.slug}>
              <div>
                {s.featured ? <span className="tag">Bath service</span> : <span className="tag" style={{ background: "var(--cream)" }}>Add-on or standalone</span>}
                <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                  <div className="icon" style={{ width: 48, height: 48, borderRadius: 14, background: "var(--yellow)", display: "grid", placeItems: "center", flex: "0 0 48px" }}><ServiceIcon kind={s.icon} /></div>
                  <h2 style={{ margin: 0, fontSize: "1.9rem" }}>{s.name}</h2>
                </div>
                <p style={{ marginTop: 12 }}>{s.detail}</p>
                <p className="muted"><strong>Best for:</strong> {s.forWhom}</p>
              </div>
              <div>
                <h3 style={{ fontSize: "1.2rem" }}>Includes</h3>
                <ul>{s.includes.map((i) => <li key={i}>{i}</li>)}</ul>
                <p style={{ marginTop: 16 }}><a className="btn btn-secondary" href={site.bookingUrl}>Book {s.name.toLowerCase()}</a></p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
