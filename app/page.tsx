import Link from "next/link";
import { site, steps, faq } from "@/data/site";
import ServiceCards from "@/components/ServiceCards";
import { Check } from "@/components/Icons";

const tickerItems = ["Baths that come to you", "De-shedding done right", "Cage-free, one dog at a time", "Nails, paws, ears, teeth", "Kansas City, both sides of the line"];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <span className="kicker">Mobile dog bathing &amp; de-shedding</span>
            <h1>Clean dog. <em>Less fur.</em> Zero driving.</h1>
            <p className="lede">
              Bark n&rsquo; Roll KC brings the bath to your driveway. Flat-coat baths, double-coat de-shedding, shave-downs and the maintenance stuff — nails, paws, ears, teeth — done in a fully equipped van, one dog at a time, no crates.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={site.bookingUrl}>Book a bath</a>
              <Link className="btn btn-ghost" href="/services/">See services</Link>
            </div>
            <p className="hero-note">Serving {site.serviceArea}. Questions? <a href={site.phoneHref}>{site.phone}</a></p>
          </div>
          <aside className="hero-card" aria-label="What we do">
            <h3>Built for shedders</h3>
            <ul>
              <li><Check /> <span><strong>Flat-coat bath &amp; brush</strong> — Labs, Pitties, Boxers, Beagles</span></li>
              <li><Check /> <span><strong>Double-coat de-shed</strong> — Huskies, Shepherds, Goldens, Corgis</span></li>
              <li><Check /> <span><strong>Shave-down</strong> — one short length, matted coats welcome</span></li>
              <li><Check /> <span><strong>Add-ons</strong> — nail trim, paw pads, ear cleaning, teeth brushing</span></li>
            </ul>
            <p className="hero-note">No styled haircuts here — that&rsquo;s our sister company <a href={site.haircutReferral.url}>{site.haircutReferral.name}</a>.</p>
          </aside>
        </div>
      </section>

      <div className="ticker" aria-hidden>
        <div className="ticker-track">
          {[...tickerItems, ...tickerItems].map((t, i) => <span key={i}>🐾 {t}</span>)}
        </div>
      </div>

      <section className="section" id="services">
        <div className="wrap">
          <span className="kicker">Services</span>
          <h2>Baths, de-shedding and upkeep</h2>
          <p className="lede">Pick the bath that matches the coat, add what the dog needs. Pricing shows for your dog&rsquo;s size when you book.</p>
          <ServiceCards featuredOnly />
          <p style={{ marginTop: 24 }}><Link href="/services/" className="btn btn-ghost">All services &amp; add-ons</Link></p>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <span className="kicker">How it works</span>
          <h2>Three steps, no leash in the car</h2>
          <div className="grid grid-3 steps">
            {steps.map((s) => (
              <div className="step" key={s.title}><h3>{s.title}</h3><p>{s.body}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="honest">
            <div>
              <h3>Need a real haircut?</h3>
              <p>We don&rsquo;t do breed trims or scissor styling, and we won&rsquo;t pretend to. For Doodles, Shih Tzus and anything that needs a shape, book {site.haircutReferral.name} — same family, full-service groomers.</p>
            </div>
            <a className="btn btn-secondary" href={site.haircutReferral.url}>Go to {site.haircutReferral.name}</a>
          </div>
        </div>
      </section>

      <section className="section alt" id="faq">
        <div className="wrap">
          <span className="kicker">FAQ</span>
          <h2>Quick answers</h2>
          <div className="faq">
            {faq.slice(0, 4).map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
          <p style={{ marginTop: 18 }}><Link href="/faq/">More questions →</Link></p>
        </div>
      </section>

      <section className="cta">
        <div className="wrap">
          <h2>Ready for a cleaner couch?</h2>
          <p>Book online in a couple of minutes. We&rsquo;ll confirm by text.</p>
          <a className="btn btn-primary" href={site.bookingUrl}>Book now</a>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="wrap contact">
          <div>
            <span className="kicker">Contact</span>
            <h2>Talk to a human</h2>
            <p className="lede">Not sure which bath your dog needs, or whether we come to your street? Call or email and we&rsquo;ll sort it out.</p>
          </div>
          <div>
            <p><strong>Phone</strong><br /><a href={site.phoneHref}>{site.phone}</a></p>
            <p><strong>Email</strong><br /><a href={`mailto:${site.email}`}>{site.email}</a></p>
            <p><strong>Service area</strong><br />{site.serviceArea}.</p>
          </div>
        </div>
      </section>
    </>
  );
}
