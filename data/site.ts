// Single source of truth for Bark n' Roll KC site content.
// Every number, claim and link on the site comes from here.

export const site = {
  name: "Bark n' Roll KC",
  legalName: "Bark N Roll KC",
  tagline: "Mobile baths, de-shedding and maintenance grooming — at your door.",
  description:
    "Bark n' Roll KC is a mobile dog bathing and de-shedding service in Kansas City. Flat-coat baths, double-coat de-shed, shave-downs, nail trims, paw pad trims, ear cleaning and teeth brushing — done in a fully equipped van at your home.",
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
  icon: "bath" | "deshed" | "shave" | "nails" | "paws" | "ears" | "teeth";
  featured?: boolean;
};

export const services: Service[] = [
  {
    slug: "flat-coat-bath",
    name: "Flat-Coat Bath & Brush",
    short: "Shampoo, condition, blow-dry and brush-out for short and smooth coats.",
    detail:
      "A full bath for dogs with flat or short coats: Labs, Pit mixes, Boxers, Beagles, Frenchies and friends. We wash, condition, high-velocity dry and brush out loose hair so the shine comes back and the dog smell leaves.",
    forWhom: "Short, smooth and flat-coated dogs of any size.",
    includes: ["Bath and conditioner", "High-velocity blow-dry", "Brush-out", "Ear check and wipe"],
    icon: "bath",
    featured: true,
  },
  {
    slug: "double-coat-deshed",
    name: "Double-Coat De-Shed Bath",
    short: "Deep de-shedding bath and blow-out for dogs that leave fur on everything.",
    detail:
      "For Huskies, Shepherds, Goldens, Corgis, Aussies and any dog with an undercoat. De-shedding shampoo and conditioner loosen the dead undercoat, a long high-velocity blow-out pushes it out, and a thorough brush and rake finish the job. Most of what would have ended up on your couch ends up in the van instead.",
    forWhom: "Double-coated breeds and heavy shedders.",
    includes: ["De-shedding bath and conditioner", "Extended high-velocity blow-out", "Undercoat rake and brush-out", "Ear check and wipe"],
    icon: "deshed",
    featured: true,
  },
  {
    slug: "shave-down",
    name: "Shave-Down",
    short: "A short, even all-over clip for matted coats or owners who want low maintenance.",
    detail:
      "One clipper length over the whole body — practical, not a styled haircut. Right for matted coats that can't be brushed out, dogs who overheat, or owners who just want easy upkeep between visits. Includes a bath.",
    forWhom: "Matted coats and dogs whose owners want a simple, short clip.",
    includes: ["Bath and blow-dry", "All-over clip, one length", "Sanitary and paw-pad tidy"],
    icon: "shave",
    featured: true,
  },
  {
    slug: "nail-trim",
    name: "Nail Trim",
    short: "Clip and file so nails stop clicking on the floor.",
    detail: "Trimmed and smoothed. Can be booked on its own or added to any bath.",
    forWhom: "Any dog. Great as a standalone quick visit.",
    includes: ["Clip", "File or grind smooth"],
    icon: "nails",
  },
  {
    slug: "paw-pad-trim",
    name: "Paw Pad Trim",
    short: "Hair between the pads trimmed for better traction and cleaner floors.",
    detail: "Clears the fur that grows between the pads so your dog grips the floor and tracks in less mud and snow.",
    forWhom: "Dogs with hairy feet — most medium and long coats.",
    includes: ["Pad hair trimmed flush"],
    icon: "paws",
  },
  {
    slug: "ear-cleaning",
    name: "Ear Cleaning",
    short: "Gentle cleaning and drying to cut down on odor and gunk.",
    detail: "A vet-safe cleaner, a wipe-out and a dry. We'll tell you if we see something a vet should look at.",
    forWhom: "Floppy-eared breeds and swimmers especially.",
    includes: ["Cleaning solution", "Wipe-out and dry"],
    icon: "ears",
  },
  {
    slug: "teeth-brushing",
    name: "Teeth Brushing",
    short: "Dog-safe toothpaste and a brush to slow plaque and freshen breath.",
    detail: "Not a dental cleaning — that's a vet job. This is the upkeep between vet visits that most dogs never get.",
    forWhom: "Any dog that will tolerate it. Most do after a visit or two.",
    includes: ["Brush with dog-safe toothpaste"],
    icon: "teeth",
  },
];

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
    a: `Not styled ones. We do shave-downs (one short length all over) but we don't do breed trims or scissor work. If your dog needs a real haircut, our sister company ${site.haircutReferral.name} does full-service grooming — we'll point you there.`,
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
    a: "It depends on size and coat. The booking page shows the price for your dog before you confirm — no surprises at the door.",
  },
  {
    q: "Is it cage-free?",
    a: "Yes. One dog at a time, in the van, with the groomer the whole visit.",
  },
];
