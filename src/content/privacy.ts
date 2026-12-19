// Privacy notice (tietosuojaseloste) for the quote form and the site, in both languages.
// A template based on the compliance research, not legal advice: the client should review it
// before launch. Slots in {braces} are filled by the page with placeholders or business details.
import type { Text } from "./included";

export type PrivacySection = { id: string; title: Text; body: Text[]; list?: Text[] };

export const privacyUpdated = "2026-12-19";

export const privacySections: PrivacySection[] = [
  {
    id: "controller",
    title: { fi: "Rekisterinpitäjä", en: "Who is responsible" },
    body: [
      {
        fi: "{name}, Y-tunnus {businessId}. Tietosuojaa koskevat kysymykset: {email}, {phone}.",
        en: "{name}, business ID (Y-tunnus) {businessId}. Questions about your data: {email}, {phone}.",
      },
    ],
  },
  {
    id: "data",
    title: { fi: "Mitä tietoja keräämme", en: "What we collect" },
    body: [
      {
        fi: "Kun lähetät tarjouspyynnön, saamme lomakkeelle antamasi tiedot:",
        en: "When you send a quote request, we receive what you enter in the form:",
      },
    ],
    list: [
      { fi: "nimi ja sähköpostiosoite", en: "your name and email address" },
      { fi: "puhelinnumero, jos annat sen", en: "your phone number, if you give it" },
      {
        fi: "palvelu, kodin koko tai ikkunoiden määrä, postinumero ja hinta-arvio",
        en: "the service, the size of your home or number of windows, your postal code and the price estimate",
      },
      { fi: "lisätiedot, jos kirjoitat niitä", en: "any notes you write" },
    ],
  },
  {
    id: "purpose",
    title: { fi: "Miksi ja millä perusteella", en: "Why, and on what legal basis" },
    body: [
      {
        fi: "Käytämme tietoja vain tarjouspyyntöösi vastaamiseen, siivouksen sopimiseen ja asiakassuhteen hoitamiseen. Käsittely perustuu sopimukseen tai sitä edeltäviin toimiin, joita pyydät (EU:n tietosuoja-asetus, artikla 6.1 b). Emme käytä tietoja markkinointiin emmekä myy niitä.",
        en: "We use your details only to answer your request, arrange the cleaning and look after the customer relationship. The legal basis is taking steps you ask for before a contract, and the contract itself (EU General Data Protection Regulation, Article 6(1)(b)). We don't use your details for marketing and we never sell them.",
      },
    ],
  },
  {
    id: "processors",
    title: { fi: "Kuka tietoja käsittelee", en: "Who handles the data" },
    body: [
      {
        fi: "Lomake lähetetään Web3Forms-palvelun (web3forms.com) kautta, joka välittää sen sähköpostiimme. Sähköpostimme säilyttää {emailProvider}. Sivusto toimii Cloudflaren palvelimilla, jotka voivat tallentaa teknisiä lokitietoja, kuten IP-osoitteen, tietoturvan vuoksi.",
        en: "The form is sent through Web3Forms (web3forms.com), which forwards it to our email. Our email is stored by {emailProvider}. The site runs on Cloudflare's servers, which may keep technical logs such as IP addresses for security.",
      },
      {
        fi: "Osa näistä palveluista voi käsitellä tietoja EU:n ja ETA:n ulkopuolella. Siirrot perustuvat {transfers}.",
        en: "Some of these services may handle data outside the EU and EEA. Such transfers rely on {transfers}.",
      },
    ],
  },
  {
    id: "retention",
    title: { fi: "Kuinka kauan säilytämme tietoja", en: "How long we keep it" },
    body: [
      {
        fi: "Tarjouspyynnöt säilytetään {retention}. Asiakkaiden laskutustiedot säilytetään kirjanpitolain mukaan kuusi vuotta.",
        en: "Quote requests are kept for {retention}. Customer invoicing records are kept for six years, as the Finnish Accounting Act requires.",
      },
    ],
  },
  {
    id: "cookies",
    title: { fi: "Evästeet", en: "Cookies" },
    body: [
      {
        fi: "Sivusto käyttää yhtä evästettä: se muistaa valitsemasi kielen vuoden ajan. Emme käytä seuranta- tai mainosevästeitä.",
        en: "The site uses one cookie: it remembers the language you chose, for a year. We use no tracking or advertising cookies.",
      },
    ],
  },
  {
    id: "rights",
    title: { fi: "Oikeutesi", en: "Your rights" },
    body: [
      {
        fi: "Voit pyytää nähdä tietosi, korjata ne tai poistaa ne, rajoittaa niiden käsittelyä tai saada ne siirrettävässä muodossa. Lähetä pyyntö osoitteeseen {email}.",
        en: "You can ask to see, correct or delete your details, to restrict how we use them, or to get them in a portable format. Send your request to {email}.",
      },
      {
        fi: "Jos katsot, että tietojasi käsitellään lainvastaisesti, voit tehdä valituksen tietosuojavaltuutetulle (tietosuoja.fi).",
        en: "If you think we handle your data unlawfully, you can complain to the Finnish Data Protection Ombudsman (tietosuoja.fi).",
      },
    ],
  },
  {
    id: "accessibility",
    title: { fi: "Saavutettavuuspalaute", en: "Accessibility feedback" },
    body: [
      {
        fi: "Jos jokin sivuston osa on vaikea käyttää, kerro siitä osoitteeseen {email}, niin korjaamme sen.",
        en: "If any part of the site is hard to use, tell us at {email} and we'll fix it.",
      },
    ],
  },
];
