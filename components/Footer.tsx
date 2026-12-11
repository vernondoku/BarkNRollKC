import Link from "next/link";
import { site, services } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div>
          <h4>{site.name}</h4>
          <p style={{ margin: 0 }}>{site.tagline}</p>
          <p style={{ margin: "10px 0 0" }}>{site.serviceArea}.</p>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services/#${s.slug}`}>{s.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href={site.phoneHref}>{site.phone}</a></li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={site.bookingUrl}>Book online</a></li>
            <li><Link href="/faq/">FAQ</Link></li>
          </ul>
        </div>
        <div className="fine">
          © {new Date().getFullYear()} {site.legalName}. Mobile dog bathing and de-shedding, Kansas City. Haircuts and styling by our sister company{" "}
          <a href={site.haircutReferral.url}>{site.haircutReferral.name}</a>.
        </div>
      </div>
    </footer>
  );
}
