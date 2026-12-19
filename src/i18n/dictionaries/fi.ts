// Finnish texts. This file defines the shape every other language must match:
// a missing or extra key in en.ts fails the type check.
export const fi = {
  meta: {
    title: "Luna kotisiivous – kotisiivous, muuttosiivous ja ikkunanpesu",
    description:
      "Kotisiivous, muuttosiivous ja ikkunanpesu selkeällä tuntihinnalla. Laske hinta-arvio ja pyydä ilmainen tarjous.",
  },
  common: {
    skipToContent: "Siirry sisältöön",
    logoDescriptor: "kotisiivous",
    homeLink: "etusivu",
    placeholderNote: "Paikkamerkki, odottaa asiakkaan tietoa",
  },
  language: {
    label: "Kieli",
    fi: "Suomeksi",
    en: "In English",
    switchTo: "Switch to English",
  },
  contact: {
    call: "Soita",
    callNumber: "Soita numeroon",
    whatsapp: "WhatsApp",
    whatsappMessage: "Hei! Haluaisin kysyä siivouksesta.",
    quote: "Tarjouspyyntö",
  },
  hero: {
    title: "Kotisiivous, muuttosiivous ja ikkunanpesu",
    lead: "Anna meidän huolehtia kodistasi, jotta sinulle jää enemmän aikaa tärkeille asioille.",
    fromPrice: "alk.",
    perHour: "/h",
    vatNote: "sis. ALV 25,5 %",
    calculate: "Laske hinta",
    requestQuote: "Pyydä ilmainen tarjous",
  },
  sections: {
    calculatorTitle: "Hintalaskuri",
    quoteTitle: "Tarjouspyyntö",
    comingSoon: "Tämä osio on vielä rakenteilla.",
  },
  footer: {
    contactTitle: "Yhteystiedot",
    companyTitle: "Yritys",
    businessId: "Y-tunnus",
    checkBusinessId: "Tarkista Y-tunnus YTJ:stä",
    serviceArea: "Palvelualue",
    privacy: "Tietosuojaseloste",
    privacyHref: "/fi/tietosuojaseloste/",
    rights: "Kaikki oikeudet pidätetään.",
  },
  mobileBar: {
    label: "Pikayhteydet",
  },
  chooser: {
    title: "Luna kotisiivous",
    prompt: "Valitse kieli",
  },
  notFound: {
    title: "Sivua ei löytynyt",
    body: "Etsimääsi sivua ei ole olemassa.",
    back: "Etusivulle",
  },
};

type DeepStrings<T> = { [K in keyof T]: T[K] extends string ? string : DeepStrings<T[K]> };
export type Dictionary = DeepStrings<typeof fi>;
