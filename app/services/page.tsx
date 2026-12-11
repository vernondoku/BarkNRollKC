import type { Metadata } from "next";
import { services, addOns, site } from "@/data/site";
import { ServiceIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Services — Mobile De-Shed Packages & Nail Care",
  description: "Double-coat and short-coat de-shed packages and nail care, with real prices — mobile, in Kansas City.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="hero" style={{ padding: "56px 0 40px" }}>
        <div className="wrap" style={{ display: "block" }}>
          <span className="kicker">Services</span>
          <h1>What we do, exactly</h1>
          <p className="lede">De-shed packages and nail care for dogs that shed. No styled haircuts — if you need one, our sister company <a href={site.haircutReferral.url}>{site.haircutReferral.name}</a> has you. Prices below are what you&rsquo;ll see when you book.</p>
          <p><a className="btn btn-primary" href={site.bookingUrl}>Book now</a></p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          {services.map((s) => (
            <article className="svc" id={s.slug} key={s.slug}>
              <div>
                <span className="tag">{s.slug === "nail-care" ? "Standalone" : "Full package"}</span>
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
                <h3 style={{ fontSize: "1.2rem", marginTop: 18 }}>Pricing</h3>
                <table className="pricing">
                  <tbody>{s.pricing.map((p) => <tr key={p.label}><td>{p.label}</td><td>{s.priceNote ? "Starting at " : ""}{p.price}</td></tr>)}</tbody>
                </table>
                {s.priceNote && <p className="muted" style={{ fontSize: ".9rem" }}>{s.priceNote}</p>}
                <p style={{ marginTop: 16 }}><a className="btn btn-secondary" href={site.bookingUrl}>Book {s.name.toLowerCase()}</a></p>
              </div>
            </article>
          ))}
          <article className="svc" id="add-ons">
            <div>
              <span className="tag" style={{ background: "var(--cream)" }}>Add-ons</span>
              <h2 style={{ fontSize: "1.9rem" }}>Add to any visit</h2>
              <p>Pick these at booking. Priced per dog on the booking page.</p>
            </div>
            <div>
              <ul>{addOns.map((a) => <li key={a}>{a}</li>)}</ul>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
