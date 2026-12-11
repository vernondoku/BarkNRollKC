import Link from "next/link";
import { services, site } from "@/data/site";
import { ServiceIcon } from "./Icons";

export default function ServiceCards({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const list = featuredOnly ? services.filter((s) => s.featured) : services;
  return (
    <div className={`grid ${featuredOnly ? "grid-3" : "grid-4"}`}>
      {list.map((s) => (
        <article key={s.slug} className={`card${s.featured ? " featured" : ""}`} id={featuredOnly ? undefined : s.slug}>
          <div className="icon"><ServiceIcon kind={s.icon} /></div>
          <h3>{s.name}</h3>
          <p>{s.short}</p>
          <p className="for">{s.forWhom}</p>
          <p className="price">{s.priceNote ? "From " : ""}{s.pricing[0].price}{s.pricing.length > 1 && s.priceNote ? ` – ${s.pricing[s.pricing.length - 1].price}` : ""}</p>
          <div className="links">
            <a className="btn btn-secondary" href={site.bookingUrl}>Book</a>
            <Link className="more" href={`/services/#${s.slug}`}>Details →</Link>
          </div>
        </article>
      ))}
    </div>
  );
}
