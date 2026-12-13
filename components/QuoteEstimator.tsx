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
    sub = `Double-coat de-shed · ${tier.label} (${tier.min}–${tier.max} lb) · ${money(rate)}/hr (1 hr min) · billed in 15-min increments after`;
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
            <strong>Flat / short</strong><span>Pitties, Boxers, Beagles, Dobermans</span>
          </button>
          <button type="button" className={coat === "double" ? "on" : ""} onClick={() => setCoat("double")} aria-pressed={coat === "double"}>
            <strong>Double coat</strong><span>Huskies, Shepherds, Goldens, Labs</span>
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
          <>
            <p className="quote-steps-label">If the groom runs long, it&rsquo;s billed in 15-minute steps:</p>
            <ul className="quote-steps">
              {steps.map((s) => <li key={s.hrs}><span>{s.hrs} hr{s.hrs === 1 ? " (base)" : ""}</span><strong>{money(s.price)}</strong></li>)}
            </ul>
          </>
        )}
        {!nails && coat === "double" && !isXL && <p className="quote-note">Groom time varies with behavior, coat type and condition, size, and the service. You book at the base price; the final time and price are set by your groomer once the groom is done.</p>}
        {!nails && coat === "flat" && <p className="quote-note">Fixed price for the bath and brush out. If the coat needs extra work, your groomer will talk to you first.</p>}
        {!nails && <p className="quote-note">After you book, our scheduler places you on the best route and reaches out to confirm a time that works.</p>}
        <a className="btn btn-primary" href={nails || !isXL || coat === "flat" ? site.bookingUrl : site.phoneHref}>
          {!nails && coat === "double" && isXL ? `Call ${site.phone}` : "Book this"}
        </a>
      </div>
    </div>
  );
}
