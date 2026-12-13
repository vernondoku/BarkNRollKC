"use client";
import { useState } from "react";
import { site } from "@/data/site";
import { tierFor, tiers, flatCoat, deshedHourly, deshedSteps, nailCare, money } from "@/data/pricing";

type Coat = "flat" | "double";

export default function QuoteEstimator() {
  const [lbs, setLbs] = useState(45);
  const [coat, setCoat] = useState<Coat>("double");
  const [nails, setNails] = useState(false);

  const tier = tierFor(lbs);
  const isXL = tier.key === "xl";

  let headline = "";
  let sub = "";
  let steps: { hrs: number; price: number }[] | null = null;

  if (coat === "flat") {
    headline = money(flatCoat[tier.key]);
    sub = `Flat-coat bath & brush out · ${tier.label} (${tier.min}–${tier.max} lb)`;
  } else if (deshedHourly[tier.key]) {
    const rate = deshedHourly[tier.key]!;
    headline = `from ${money(rate)}`;
    sub = `Double-coat de-shed · ${tier.label} (${tier.min}–${tier.max} lb) · billed at ${money(rate)}/hr`;
    steps = tier.key === "large" ? deshedSteps.large : deshedSteps.smallMedium;
  } else {
    headline = "Call us";
    sub = `Double-coat de-shed for ${tier.min}+ lb dogs is quoted by phone.`;
  }

  const dogEmoji = lbs < 23 ? "🐕‍🦺" : lbs < 58 ? "🐶" : lbs < 81 ? "🐕" : "🦮";

  return (
    <div className="quote" id="quote">
      <div className="quote-controls">
        <label className="quote-label" htmlFor="lbs">
          How much does your dog weigh?
          <output className="quote-lbs" htmlFor="lbs"><span className="quote-dog" aria-hidden>{dogEmoji}</span> {lbs} lb · {tier.label}</output>
        </label>
        <input id="lbs" type="range" min={1} max={120} value={lbs} onChange={(e) => setLbs(Number(e.target.value))} aria-valuetext={`${lbs} pounds, ${tier.label}`} />
        <div className="quote-ticks" role="group" aria-label="Size">
          {tiers.map((t) => (
            <button type="button" key={t.key} className={t.key === tier.key ? "on" : ""} aria-pressed={t.key === tier.key}
              onClick={() => setLbs(Math.round((t.min + t.max) / 2))}>
              {t.label}<small>{t.min}–{t.max} lb</small>
            </button>
          ))}
        </div>

        <fieldset className="quote-coat">
          <legend className="quote-label">What kind of coat?</legend>
          <button type="button" className={coat === "flat" ? "on" : ""} onClick={() => setCoat("flat")} aria-pressed={coat === "flat"}>
            <strong>Flat / short</strong><span>Labs, Pitties, Boxers, Beagles</span>
          </button>
          <button type="button" className={coat === "double" ? "on" : ""} onClick={() => setCoat("double")} aria-pressed={coat === "double"}>
            <strong>Double coat</strong><span>Huskies, Shepherds, Goldens, Corgis</span>
          </button>
        </fieldset>

        <label className="quote-check">
          <input type="checkbox" checked={nails} onChange={(e) => setNails(e.target.checked)} />
          Just nails today ({money(nailCare.single)}, +{money(nailCare.additionalDog)} each extra dog)
        </label>
      </div>

      <div className="quote-result" aria-live="polite">
        <span className="kicker">Your estimate</span>
        <div className="quote-price">{nails ? money(nailCare.single) : headline}</div>
        <p className="quote-sub">{nails ? "Nail trim and Dremel, standalone visit" : sub}</p>
        {!nails && steps && (
          <ul className="quote-steps">
            {steps.map((s) => <li key={s.hrs}><span>{s.hrs} hr</span><strong>{money(s.price)}</strong></li>)}
          </ul>
        )}
        {!nails && coat === "double" && !isXL && <p className="quote-note">De-sheds are billed by time. Heavier undercoats take longer — you&rsquo;ll see the time options when you book.</p>}
        {!nails && coat === "flat" && <p className="quote-note">Fixed price. Includes bath, blow-dry and brush out.</p>}
        <a className="btn btn-primary" href={nails || !isXL || coat === "flat" ? site.bookingUrl : site.phoneHref}>
          {!nails && coat === "double" && isXL ? `Call ${site.phone}` : "Book this"}
        </a>
      </div>
    </div>
  );
}
