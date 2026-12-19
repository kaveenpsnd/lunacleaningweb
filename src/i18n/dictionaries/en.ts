import type { Dictionary } from "./fi";

export const en: Dictionary = {
  meta: {
    title: "Luna Home Cleaning – home, move-out and window cleaning",
    description:
      "Home cleaning, move-out cleaning and window cleaning at a clear hourly rate. Estimate your price and request a free quote.",
  },
  common: {
    skipToContent: "Skip to content",
    logoDescriptor: "home cleaning",
    homeLink: "home page",
    placeholderNote: "Placeholder, waiting for client details",
  },
  language: {
    label: "Language",
    fi: "Suomeksi",
    en: "In English",
    switchTo: "Vaihda suomeksi",
  },
  contact: {
    call: "Call",
    callNumber: "Call",
    whatsapp: "WhatsApp",
    whatsappMessage: "Hi! I have a question about cleaning.",
    quote: "Get a quote",
  },
  hero: {
    title: "Home cleaning, move-out cleaning and window cleaning",
    lead: "Let us take care of your home while you enjoy more time for the things that matter.",
    fromPrice: "from",
    perHour: "/h",
    vatNote: "incl. 25.5% VAT",
    afterCredit: "about {price}/h after the household tax credit*",
    afterCreditNote:
      "*Indicative. The credit is 40% of the labour cost once your yearly €150 own share is used up. A single small job may not qualify on its own.",
    calculate: "Calculate your price",
    requestQuote: "Request a free quote",
    image: "Cleaner in a kitchen, soft daylight",
  },
  image: {
    label: "Photo",
    alt: "Photo placeholder",
  },
  trust: {
    title: "Why Luna?",
    items: {
      register: {
        title: "In the prepayment register",
        body: "So you can claim the household tax credit. Business ID {id}.",
      },
      insured: { title: "Liability insured", body: "Insurer: {insurer}." },
      sameCleaner: {
        title: "The same familiar cleaner",
        body: "You deal directly with the people who take care of your home.",
      },
      noLockIn: { title: "No lock-in", body: "Pause or stop whenever you like. {terms}" },
    },
  },
  services: {
    eyebrow: "Services",
    title: "What do we do?",
    lead: "We offer regular home cleaning, move-in and move-out cleaning, and window cleaning.",
    perHourVat: "/h incl. VAT",
    typical: "Typically {hours}",
    seeIncluded: "See what's included",
    calculate: "Calculate your price",
    items: {
      regular: {
        title: "Regular home cleaning",
        body: "Make your everyday life easier with our regular cleaning. We clean according to your preferences and help keep your home fresh, tidy and comfortable.",
        image: "Tidy living room, wooden floor",
        typical: "2–4 h",
      },
      moving: {
        title: "Move-in and move-out cleaning",
        body: "Moving can be stressful. Let us take care of the cleaning! We prepare your new home before you move in, or clean your previous home after you move out.",
        image: "Empty flat, bright kitchen",
        typical: "4–9 h",
      },
      windows: {
        title: "Window cleaning",
        body: "Enjoy brighter rooms and clear views. We clean your windows carefully so they shine.",
        image: "Clear window, view outside",
        typical: "2–3 h",
      },
    },
  },
  included: {
    eyebrow: "What's included",
    title: "Know exactly what you pay for",
    lead: "A clear task list with no surprises. Add-ons are marked separately and priced by the time they take.",
    tabsLabel: "Service",
    legendIncluded: "Included",
    legendAddon: "Add-on",
    addonTime: "add-on · {minutes} min",
    addonPerWindow: "add-on · {minutes} min per window",
    noteTitle: "Good to know",
  },
  pricing: {
    eyebrow: "Prices",
    title: "Clear hourly rates",
    lead: "The price depends on the service and the size of your home. All prices include 25.5% VAT.",
    caption: "Hourly rates by service",
    service: "Service",
    rate: "Price / h (incl. VAT)",
    afterCredit: "After the credit*",
    minimum: "Minimum visit",
    from: "from",
    hours: "{hours} h",
    addonsTitle: "Add-ons",
    addonsBody:
      "The oven, fridge, microwave, sauna and windows are priced by the time they take, at the same hourly rate.",
    suppliesTitle: "Supplies and travel",
    suppliesBody: "{supplies}",
    note: "*Indicative price once your yearly €150 own share is used up. The calculator shows your own estimate. We confirm the final price before the cleaning.",
  },
  steps: {
    eyebrow: "How it works",
    title: "Four clear steps",
    items: [
      {
        title: "Get a price or send a request",
        body: "See an estimate straight away, before you give any contact details.",
      },
      {
        title: "We confirm the scope and price",
        body: "We reply {response} and agree a time. No commitment.",
      },
      {
        title: "Cleaning day",
        body: "The same familiar cleaner arrives at the agreed time and follows the task list.",
      },
      {
        title: "An itemised invoice",
        body: "The labour cost is shown separately, so claiming the household tax credit in MyTax (OmaVero) is easy.",
      },
    ],
  },
  tax: {
    eyebrow: "Household tax credit {years}",
    title: "40% back on the labour cost",
    lead: "In Finland, the household tax credit (kotitalousvähennys) is 40% of the labour cost including VAT. You pay the first €150 a year yourself, and the credit is at most €2,100 per person. If you pay taxes in Finland, you can claim it too.",
    exampleTitle: "Example ({date})",
    exampleSetup:
      "{size} m² home, cleaned every two weeks, {hours} h a visit ({visits} visits a year)",
    rows: {
      perVisit: "Price per visit (incl. VAT)",
      annual: "Labour cost per year",
      credit40: "40% credit",
      deductible: "− own share",
      result: "Estimated credit per year",
      afterPerVisit: "Price per visit after the credit",
    },
    points: [
      "You claim the credit yourself in MyTax (OmaVero). The Tax Administration subtracts the own share automatically.",
      "A single small job may not go over the €150 own share on its own.",
      "You can also claim it for cleaning your parents' or grandparents' home.",
      "There is no credit if the same work is paid with a municipal service voucher, or invoiced to a housing company.",
      "The credit depends on your own taxes, so these figures are indicative.",
    ],
  },
  about: {
    eyebrow: "About us",
    title: "Who cleans your home?",
    body: "We are a small local cleaning service. We listen to your preferences and clean just the way you want. We respect your home, your privacy and your time.",
    bio: "Cleaner introduction: name, experience and languages",
    image: "Cleaner, natural portrait",
    why: [
      {
        title: "Experienced cleaners",
        body: "We have experience in many kinds of cleaning and pay attention to every detail.",
      },
      {
        title: "Cleaning tailored to you",
        body: "We listen to your preferences and clean according to your wishes.",
      },
      { title: "Reliable service", body: "We respect your home, your privacy and your time." },
      {
        title: "Affordable, transparent pricing",
        body: "Clear pricing with no unexpected surprises.",
      },
      {
        title: "Personal service",
        body: "You deal directly with the people who take care of your home.",
      },
    ],
    areaTitle: "Service area",
    area: "Municipalities and districts we cover",
  },
  promise: {
    eyebrow: "Our promise",
    title: "No surprises",
    items: [
      {
        title: "You approve any extra work first",
        body: "We never charge for anything we haven't agreed.",
      },
      { title: "We put it right for free", body: "If something was missed, we fix it. {terms}" },
      { title: "Quick replies", body: "We reply to quote requests {response}." },
    ],
    reviewsNote: "Customer reviews will appear here once we have them.",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions and answers",
    items: [
      {
        q: "Can I get the household tax credit for the cleaning?",
        a: "Yes, if you pay taxes in Finland and order the cleaning for your own home or holiday home. We are in the prepayment register. In 2026–2027 the credit is 40% of the labour cost, with a €150 own share and a maximum of €2,100 per person.",
      },
      {
        q: "How do I claim the credit?",
        a: "Our invoice shows the labour cost separately. You can claim it in MyTax (OmaVero) during the year, or later on your pre-completed tax return. The payment date decides the tax year.",
      },
      { q: "Do you bring your own cleaning equipment and products?", a: "{supplies}" },
      {
        q: "Do I need to be at home during the cleaning?",
        a: "No. You can let us in, or we agree on key handover in writing. {keys}",
      },
      { q: "What if I have pets?", a: "Pets are fine. Just mention them in your request. {pets}" },
      {
        q: "How do I cancel or move a cleaning?",
        a: "You can cancel or move it by message or phone. {cancellation}",
      },
      {
        q: "What if something gets damaged?",
        a: "We have liability insurance. Let us know as soon as possible. {insurance}",
      },
      {
        q: "What should I do before a move-out cleaning?",
        a: "Empty the home, cupboards and fridge, and defrost the freezer. Window cleaning, the oven and the sauna are booked separately.",
      },
    ],
  },
  sections: {
    calculatorTitle: "Price calculator",
    quoteTitle: "Quote request",
    comingSoon: "This section is still being built.",
  },
  placeholders: {
    insurer: "insurer's name",
    terms: "terms to be confirmed",
    supplies:
      "Here we will say whether cleaning products, a vacuum cleaner and travel are included.",
    response: "the same working day",
    keys: "key policy to be confirmed",
    pets: "pet policy to be confirmed",
    cancellation: "cancellation terms to be confirmed",
    insurance: "insurance details to be confirmed",
    minimum: "to be confirmed",
  },
  footer: {
    contactTitle: "Contact",
    companyTitle: "Company",
    businessId: "Business ID (Y-tunnus)",
    checkBusinessId: "Check the business ID in the YTJ register",
    serviceArea: "Service area",
    privacy: "Privacy notice",
    privacyHref: "/en/privacy/",
    rights: "All rights reserved.",
  },
  mobileBar: {
    label: "Quick contact",
  },
  chooser: {
    title: "Luna Home Cleaning",
    prompt: "Choose your language",
  },
  notFound: {
    title: "Page not found",
    body: "The page you are looking for does not exist.",
    back: "Go to the home page",
  },
};
