import Link from "next/link";
import { site, steps, faq } from "@/data/site";
import ServiceCards from "@/components/ServiceCards";
import { Check } from "@/components/Icons";
import Bubbles, { Wave } from "@/components/Bubbles";
import QuoteEstimator from "@/components/QuoteEstimator";

const tickerItems = ["🫧 Bubble baths on board", "🐾 De-shedding done right", "🚐 Grooming that comes to you", "✨ Cage-free, one dog at a time", "🦴 Priced by the pound, not the mood"];

export default function Home() {
  return (
    <>
      <section className="hero">
        <Bubbles />
        <Wave />
        <div className="wrap">
          <div>
            <span className="kicker">Mobile dog bathing &amp; de-shedding</span>
            <h1>Clean dog. <em>Less fur.</em> <span className="wiggle">Zero driving.</span></h1>
            <p className="lede">
              Bark n&rsquo; Roll KC brings the bath to your driveway. Double-coat de-sheds, flat-coat baths and nail care — warm towels, high-velocity dry, brush out — in a fully equipped van, one dog at a time, no crates.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={site.bookingUrl}>Book a bath</a>
              <a className="btn btn-ghost" href="#quote">Get a quote in 10 seconds</a>
            </div>
            <p className="hero-note">Serving {site.serviceArea}. Questions? <a href={site.phoneHref}>{site.phone}</a></p>
          </div>
          <aside className="hero-card" aria-label="What we do">
            <h3>Built for shedders</h3>
            <ul>
              <li><Check /> <span><strong>Double Coat De-Shed</strong> — Huskies, Shepherds, Goldens, Labs, Corgis — from $130</span></li>
              <li><Check /> <span><strong>Flat Coat Bath &amp; Brush</strong> — Pitties, Boxers, Beagles, Dobermans — from $100</span></li>
              <li><Check /> <span><strong>Nail Care</strong> — trim and Dremel, $50</span></li>
              <li><Check /> <span><strong>Add-ons</strong> — de-matting, extra care, gland expression</span></li>
            </ul>
            <p className="hero-note">No styled haircuts here — that&rsquo;s our sister company <a href={site.haircutReferral.url}>{site.haircutReferral.name}</a>.</p>
          </aside>
        </div>
      </section>

      <div className="ticker" aria-hidden>
        <div className="ticker-track">
          {[...tickerItems, ...tickerItems].map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>

      <section className="section quote-section">
        <Bubbles tone="pink" />
        <div className="wrap">
          <span className="kicker">Quote estimator</span>
          <h2>What&rsquo;ll it cost? Slide to your dog.</h2>
          <p className="lede">Real prices, straight from our booking system. Pick a weight and a coat and the number is the number.</p>
          <QuoteEstimator />
        </div>
      </section>

      <section className="section" id="services">
        <div className="wrap">
          <span className="kicker">Services</span>
          <h2>Three things. Done really well.</h2>
          <p className="lede">Pick the one that matches the coat. De-sheds include nails, ears and teeth. Prices go by weight.</p>
          <ServiceCards featuredOnly />
          <p style={{ marginTop: 24 }}><Link href="/services/" className="btn btn-ghost">Full details &amp; pricing</Link></p>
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
              <p>We don&rsquo;t do haircuts, breed trims or scissor styling, and we won&rsquo;t pretend to. For Doodles, Shih Tzus and anything that needs a shape, book {site.haircutReferral.name} — same family, full-service groomers.</p>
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
        <Bubbles />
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
            <p><strong>Hours</strong><br />{site.hours.days}, {site.hours.time}<br /><span className="muted">Closed {site.hours.closed}</span></p>
            <p><strong>Service area</strong><br />{site.serviceArea}.</p>
          </div>
        </div>
      </section>
    </>
  );
}
