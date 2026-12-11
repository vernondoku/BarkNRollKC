// Single source of truth for Bark n' Roll KC site content.
// Every number, claim and link on the site comes from here.

export const site = {
  name: "Bark n' Roll KC",
  legalName: "Bark N Roll KC",
  tagline: "Mobile baths, de-shedding and maintenance grooming — at your door.",
  description:
    "Bark n' Roll KC is a mobile dog bathing and de-shedding service in Kansas City. Double-coat and short-coat de-shed packages and nail care — done in a fully equipped van at your home.",
  url: "https://barknrollkc.com",
  phone: "(816) 300-2348",
  phoneHref: "tel:+18163002348",
  email: "info@barknrollkc.com",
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
};

export type Service = {
  slug: string;
  name: string;
  short: string;
  detail: string;
  forWhom: string;
  includes: string[];
  // Real prices from the MoeGo booking page (what the customer sees when they book).
  pricing: { label: string; price: string }[];
  priceNote?: string;
  icon: "bath" | "deshed" | "shave" | "nails" | "paws" | "ears" | "teeth";
  featured?: boolean;
};

// Mirrors the services switched on for online booking in MoeGo — nothing else is listed.
export const services: Service[] = [
  {
    slug: "double-coat-deshed",
    name: "Double Coat De-Shed — The Works!",
    short: "The full de-shed package for dogs with an undercoat.",
    detail:
      "For Huskies, Shepherds, Goldens, Corgis, Aussies and any dog with an undercoat. Luxury bath with warm towel service, high-velocity blow dry, brush out, feet/feather/skirt/booty trim, nail care (Dremel included), ear cleaning and teeth brushing.",
    forWhom: "Double-coated breeds and heavy shedders.",
    includes: [
      "Luxury bath w/ warm towel service",
      "High-velocity blow dry",
      "Brush out",
      "Feet / feather / skirt / booty trim",
      "Nail care (Dremel included)",
      "Ear cleaning",
      "Teeth brushing",
    ],
    pricing: [
      { label: "Small", price: "$120" },
      { label: "Medium", price: "$150" },
      { label: "Large", price: "$180" },
    ],
    priceNote: "Starting at — final price confirmed by size and coat when you book.",
    icon: "deshed",
    featured: true,
  },
  {
    slug: "short-coat-deshed",
    name: "Short Coat De-Shed — The Works!",
    short: "The full package for short and flat coats that still shed.",
    detail:
      "For Labs, Pit mixes, Boxers, Beagles, Frenchies and friends. Luxury bath with warm towel service, high-velocity blow dry, brush out, nail care (Dremel included), ear cleaning and teeth brushing.",
    forWhom: "Short, smooth and flat-coated dogs of any size.",
    includes: [
      "Luxury bath w/ warm towel service",
      "High-velocity blow dry",
      "Brush out",
      "Nail care (Dremel included)",
      "Ear cleaning",
      "Teeth brushing",
    ],
    pricing: [
      { label: "Small", price: "$90" },
      { label: "Medium", price: "$110" },
      { label: "Large", price: "$130" },
    ],
    priceNote: "Starting at — final price confirmed by size and coat when you book.",
    icon: "bath",
    featured: true,
  },
  {
    slug: "nail-care",
    name: "Nail Care",
    short: "Nail trim and Dremel to the shortest safe length.",
    detail:
      "Trim and Dremel to the nails' shortest length. Book on its own as a quick visit, or add additional dogs at the same stop.",
    forWhom: "Any dog. Great as a standalone quick visit.",
    includes: ["Nail trim", "Dremel to shortest length"],
    pricing: [
      { label: "Mani/Pedi Plz!", price: "$50" },
      { label: "Addt'l Mani/Pedi Plz!", price: "$20" },
    ],
    icon: "nails",
    featured: true,
  },
];

// Add-ons available at booking (from MoeGo).
export const addOns = ["Extra care", "De-Matting Care", "Teeth Brushing", "Gland Expression"];

export const steps = [
  {
    title: "Book online",
    body: "Pick a service and a time that works. You'll see pricing for your dog's size and coat before you confirm.",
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
    a: "De-shed packages start at $90 for short coats and $120 for double coats, by size. Nail care is $50. The booking page shows the exact price for your dog before you confirm — no surprises at the door.",
  },
  {
    q: "Is it cage-free?",
    a: "Yes. One dog at a time, in the van, with the groomer the whole visit.",
  },
];
