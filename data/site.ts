// Single source of truth for Bark n' Roll KC site content.
// Every number, claim and link on the site comes from here.

export const site = {
  name: "Bark n' Roll KC",
  legalName: "Bark N Roll KC",
  tagline: "Mobile baths, de-shedding and maintenance grooming — at your door.",
  description:
    "Bark n' Roll KC is a mobile dog bathing and de-shedding service in Kansas City. Double-coat de-sheds, flat-coat baths and nail care, priced by weight — done in a fully equipped van at your home.",
  url: "https://barknrollkc.com",
  phone: "(816) 300-2348",
  phoneHref: "tel:+18163002348",
  email: "barknrollkc@gmail.com",
  serviceArea: "Kansas City and surrounding areas, both sides of the state line",
  // The only booking entry point. Swap this for the Bark n' Roll booking platform
  // when Phase 1 ships; nothing else on the site needs to change.
  bookingUrl: "https://booking.moego.pet/ol/landing?name=PetRinseRepeatMobileGrooming",
  // Sister brand for haircuts — we send styling work there instead of pretending to do it.
  haircutReferral: {
    name: "Pet Rinse Repeat",
    url: "https://petrinserepeat.com",
  },
  social: [] as { label: string; href: string }[],
  hours: { days: "Tuesday – Saturday", time: "9:00 AM – 5:00 PM", closed: "Sunday & Monday" },
  // Schema.org OpeningHoursSpecification
  openingHours: [{ dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "17:00" }],
};

export type Service = {
  slug: string;
  name: string;
  short: string;
  detail: string;
  forWhom: string;
  includes: string[];
  // Prices mirror Pet Rinse Repeat's MoeGo catalog (see data/pricing.ts).
  pricing: { label: string; price: string }[];
  priceNote?: string;
  icon: "bath" | "deshed" | "shave" | "nails" | "paws" | "ears" | "teeth";
  featured?: boolean;
};

export const services: Service[] = [
  {
    slug: "double-coat-deshed",
    name: "Double Coat De-Shed",
    short: "The full de-shed treatment for dogs with an undercoat. Billed by time.",
    detail:
      "For Huskies, Shepherds, Goldens, Labs, Corgis, Aussies and any dog with an undercoat. Luxury bath with warm towel service, high-velocity blow dry, brush out, feet/feather/skirt/booty trim, nail care (Dremel included), ear cleaning and teeth brushing. Priced by the hour — heavier undercoats take longer.",
    forWhom: "Double-coated breeds and heavy shedders.",
    includes: [
      "Luxury bath w/ warm towel service",
      "High-velocity blow dry",
      "Brush out and undercoat removal",
      "Feet / feather / skirt / booty trim",
      "Nail care (Dremel included)",
      "Ear cleaning",
      "Teeth brushing",
    ],
    pricing: [
      { label: "Small / Medium (1–57 lb)", price: "$130/hr" },
      { label: "Large (58–80 lb)", price: "$170/hr" },
    ],
    priceNote: "1-hour minimum is the base price. If the groom runs long it's billed in 15-minute steps at the hourly rate. Time varies with behavior, coat condition, size and service — your groomer sets the final price after the groom. 81+ lb quoted by phone.",
    icon: "deshed",
    featured: true,
  },
  {
    slug: "flat-coat-bath",
    name: "Flat Coat Bath & Brush Out",
    short: "Fixed-price bath and brush for short and smooth coats.",
    detail:
      "For Pit mixes, Boxers, Beagles, Frenchies, Dobermans and friends. Luxury bath with warm towel service, high-velocity blow dry and a full brush out to pull the loose hair before it ends up on your couch.",
    forWhom: "Short, smooth and flat-coated dogs of any size.",
    includes: ["Luxury bath w/ warm towel service", "High-velocity blow dry", "Brush out"],
    pricing: [
      { label: "Small (1–22 lb)", price: "$100" },
      { label: "Medium (23–57 lb)", price: "$120" },
      { label: "Large (58–80 lb)", price: "$140" },
      { label: "Extra Large (81–120 lb)", price: "$165" },
    ],
    icon: "bath",
    featured: true,
  },
  {
    slug: "nail-care",
    name: "Nail Care",
    short: "Nail trim and Dremel to the shortest safe length.",
    detail: "Trim and Dremel to the nails' shortest length. Book on its own as a quick visit, or add more dogs at the same stop.",
    forWhom: "Any dog. Great as a standalone quick visit.",
    includes: ["Nail trim", "Dremel to shortest length"],
    pricing: [
      { label: "One dog", price: "$50" },
      { label: "Each additional dog", price: "$20" },
    ],
    icon: "nails",
    featured: true,
  },
];

// Add-ons available at booking.
export const addOns = ["Extra care", "De-Matting Care", "Teeth Brushing", "Gland Expression"];

export const steps = [
  {
    title: "Book online",
    body: "Pick the service for your dog at the base price. Our scheduler reviews every request, places you on the best route, and reaches out to confirm a time that works for you.",
  },
  {
    title: "We come to you",
    body: "A fully equipped van parks in your driveway. Your dog never leaves the block and never waits in a crate.",
  },
  {
    title: "Done in one visit",
    body: "Your dog comes back clean, dry and brushed. We'll text you if we spot anything a vet should look at.",
  },
];

export const faq = [
  {
    q: "Do you do haircuts?",
    a: `No. We do baths, de-shedding and nail care — not breed trims or scissor work. If your dog needs a real haircut, our sister company ${site.haircutReferral.name} does full-service grooming — we'll point you there.`,
  },
  {
    q: "What dogs are a good fit?",
    a: "Flat-coated and double-coated dogs that need a bath, de-shed or maintenance — not a style. Labs, Shepherds, Huskies, Goldens, Pitties, Corgis, Boxers and mixes are our bread and butter.",
  },
  {
    q: "Where do you go?",
    a: `${site.serviceArea}. Enter your address when you book and it will tell you if you're in range.`,
  },
  {
    q: "What do I need to have ready?",
    a: "A flat spot to park the van near your door and your dog on a leash when we arrive. We bring water, power and everything else.",
  },
  {
    q: "How much does it cost?",
    a: "Flat-coat baths are a fixed price by weight ($100–$165). Double-coat de-sheds have a 1-hour minimum — $130 for dogs up to 57 lb, $170 for 58–80 lb — and run longer in 15-minute steps if the coat needs it. Nail care is $50. You book at the base price; your groomer sets the final time and price once the groom is done. The estimator on the home page gives you the number for your dog.",
  },
  {
    q: "Why can't I pick an exact time when I book?",
    a: "Because we're a van, not a storefront. Every booking gets placed on a route so we're not driving across the metro between dogs. Our scheduler looks at your area and reaches out with the time that works for the route — usually a window, not a to-the-minute slot.",
  },
  {
    q: "Why is the de-shed price a 'from' price?",
    a: "A de-shed is billed by time with a 1-hour minimum. We have a good idea how long a breed's coat takes, but behavior, coat condition, size and the service you pick all change it, and we don't know for sure until the groom is done. You book at the base price and your groomer sets the final time and price on the back end.",
  },
  {
    q: "Is it cage-free?",
    a: "Yes. One dog at a time, in the van, with the groomer the whole visit.",
  },
];
