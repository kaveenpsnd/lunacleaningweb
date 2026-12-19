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
    afterCredit: "noin {price}/h kotitalousvähennyksen jälkeen*",
    afterCreditNote:
      "*Suuntaa-antava. Vähennys on 40 % työn hinnasta, kun vuoden 150 €:n omavastuu on täyttynyt. Yksittäinen pieni siivous ei välttämättä yksin oikeuta vähennykseen.",
    calculate: "Laske hinta",
    requestQuote: "Pyydä ilmainen tarjous",
    image: "Siivooja keittiössä, pehmeä päivänvalo",
  },
  image: {
    label: "Kuva",
    alt: "Kuvan paikka",
  },
  trust: {
    title: "Miksi Luna?",
    items: {
      register: {
        title: "Ennakkoperintärekisterissä",
        body: "Oikeuttaa kotitalousvähennykseen. Y-tunnus {id}.",
      },
      insured: { title: "Vastuuvakuutettu", body: "Vakuutusyhtiö {insurer}." },
      sameCleaner: {
        title: "Aina sama tuttu siivooja",
        body: "Asioit suoraan niiden ihmisten kanssa, jotka huolehtivat kodistasi.",
      },
      noLockIn: {
        title: "Ei sitoutumista",
        body: "Voit tauottaa tai lopettaa milloin vain. {terms}",
      },
    },
  },
  services: {
    eyebrow: "Palvelut",
    title: "Mitä teemme?",
    lead: "Tarjoamme säännöllistä kotisiivousta, muuttosiivousta sekä ikkunanpesua.",
    perHourVat: "/h sis. ALV",
    typical: "Tyypillisesti {hours}",
    seeIncluded: "Katso, mitä sisältyy",
    calculate: "Laske hinta",
    items: {
      regular: {
        title: "Säännöllinen kotisiivous",
        body: "Helpota arkeasi säännöllisillä siivouspalveluillamme. Siivoamme toiveidesi mukaisesti ja autamme pitämään kotisi raikkaana, siistinä ja viihtyisänä.",
        image: "Siisti olohuone, puulattia",
        typical: "2–4 h",
      },
      moving: {
        title: "Muuttosiivous",
        body: "Muutto voi olla stressaavaa. Anna meidän huolehtia siivouksesta! Valmistelemme uuden kotisi ennen muuttoasi tai siivoamme entisen kotisi muuton jälkeen.",
        image: "Tyhjä asunto, kirkas keittiö",
        typical: "4–9 h",
      },
      windows: {
        title: "Ikkunanpesu",
        body: "Nauti valoisammista huoneista ja kirkkaista näkymistä. Huolehdimme ikkunoiden huolellisesta pesusta, jotta ne saadaan loistamaan.",
        image: "Kirkas ikkuna, näkymä ulos",
        typical: "2–3 h",
      },
    },
  },
  included: {
    eyebrow: "Mitä hintaan sisältyy",
    title: "Näet tarkalleen, mistä maksat",
    lead: "Selkeä tehtävälista ilman yllätyksiä. Lisäpalvelut on merkitty erikseen, ja niiden hinta perustuu käytettyyn aikaan.",
    tabsLabel: "Palvelu",
    legendIncluded: "Sisältyy",
    legendAddon: "Lisäpalvelu",
    addonTime: "lisäpalvelu · {minutes} min",
    addonPerWindow: "lisäpalvelu · {minutes} min / ikkuna",
    noteTitle: "Huomaa",
  },
  pricing: {
    eyebrow: "Hinnasto",
    title: "Selkeät tuntihinnat",
    lead: "Hinta määräytyy palvelun ja asunnon koon mukaan. Kaikki hinnat sisältävät arvonlisäveron 25,5 %.",
    caption: "Tuntihinnat palveluittain",
    service: "Palvelu",
    rate: "Hinta / h (sis. ALV)",
    afterCredit: "Vähennyksen jälkeen*",
    minimum: "Vähimmäiskesto",
    from: "alk.",
    hours: "{hours} h",
    addonsTitle: "Lisäpalvelut",
    addonsBody:
      "Uuni, jääkaappi, mikroaaltouuni, sauna ja ikkunat hinnoitellaan käytetyn ajan mukaan samalla tuntihinnalla.",
    suppliesTitle: "Tarvikkeet ja matkat",
    suppliesBody: "{supplies}",
    note: "*Suuntaa-antava hinta, kun vuoden 150 €:n omavastuu on täyttynyt. Laskuri näyttää oman arviosi. Vahvistamme lopullisen hinnan ennen siivousta.",
  },
  steps: {
    eyebrow: "Näin se toimii",
    title: "Neljä selkeää vaihetta",
    items: [
      {
        title: "Laske hinta tai lähetä tarjouspyyntö",
        body: "Näet hinta-arvion heti, ennen kuin annat yhteystietojasi.",
      },
      {
        title: "Vahvistamme sisällön ja hinnan",
        body: "Vastaamme {response} ja sovimme ajan. Ei sitoutumista.",
      },
      {
        title: "Siivouspäivä",
        body: "Sama tuttu siivooja tulee sovittuna aikana ja siivoaa tehtävälistan mukaan.",
      },
      {
        title: "Erittelevä lasku",
        body: "Laskulla on työn osuus erikseen, joten kotitalousvähennyksen hakeminen OmaVerossa on helppoa.",
      },
    ],
  },
  tax: {
    eyebrow: "Kotitalousvähennys {years}",
    title: "40 % takaisin työn osuudesta",
    lead: "Kotitalousvähennys on 40 % arvonlisäverollisesta työn hinnasta. Omavastuu on 150 € vuodessa, ja vähennys on enintään 2 100 € henkilöä kohden.",
    exampleTitle: "Esimerkki ({date})",
    exampleSetup:
      "{size} m² koti, siivous joka toinen viikko, {hours} h kerralla ({visits} kertaa vuodessa)",
    rows: {
      perVisit: "Hinta / kerta (sis. ALV)",
      annual: "Työn osuus vuodessa",
      credit40: "40 % vähennys",
      deductible: "− omavastuu",
      result: "Arvioitu vähennys vuodessa",
      afterPerVisit: "Hinta / kerta vähennyksen jälkeen",
    },
    points: [
      "Vähennys haetaan itse OmaVerossa. Vero laskee omavastuun automaattisesti.",
      "Yksittäinen pieni siivous ei välttämättä yksin ylitä 150 €:n omavastuuta.",
      "Voit saada vähennyksen myös vanhempiesi tai isovanhempiesi kodin siivouksesta.",
      "Vähennystä ei saa, jos saat samaan työhön palvelusetelin tai lasku maksetaan taloyhtiölle.",
      "Vähennys riippuu omasta verotuksestasi, joten luvut ovat suuntaa-antavia.",
    ],
  },
  about: {
    eyebrow: "Meistä",
    title: "Kuka siivoaa kotisi?",
    body: "Olemme pieni paikallinen siivouspalvelu. Kuuntelemme toiveitasi ja siivoamme juuri niin kuin haluat. Kunnioitamme kotiasi, yksityisyyttäsi ja aikaasi.",
    bio: "Esittelyteksti siivoojasta: nimi, kokemus ja kielet",
    image: "Siivooja, luonnollinen muotokuva",
    why: [
      {
        title: "Kokeneet siivoojat",
        body: "Meillä on kokemusta monenlaisista siivoustöistä, ja kiinnitämme huomiota jokaiseen yksityiskohtaan.",
      },
      {
        title: "Tarpeidesi mukaan räätälöity siivous",
        body: "Kuuntelemme toiveitasi ja siivoamme juuri niin kuin haluat.",
      },
      { title: "Luotettava palvelu", body: "Kunnioitamme kotiasi, yksityisyyttäsi ja aikaasi." },
      {
        title: "Edullinen ja läpinäkyvä hinnoittelu",
        body: "Selkeä hinnoittelu ilman yllätyksiä.",
      },
      {
        title: "Henkilökohtainen palvelu",
        body: "Asioit suoraan niiden ihmisten kanssa, jotka huolehtivat kodistasi.",
      },
    ],
    areaTitle: "Palvelualue",
    area: "Kunnat ja kaupunginosat, joissa siivoamme",
  },
  promise: {
    eyebrow: "Lupauksemme",
    title: "Ei yllätyksiä",
    items: [
      { title: "Hyväksyt lisätyöt etukäteen", body: "Emme laskuta mitään, mistä ei ole sovittu." },
      { title: "Korjaamme veloituksetta", body: "Jos jokin jäi tekemättä, korjaamme sen. {terms}" },
      { title: "Vastaamme nopeasti", body: "Vastaamme tarjouspyyntöihin {response}." },
    ],
    reviewsNote: "Asiakasarviot lisätään tähän, kun niitä on kertynyt.",
  },
  faq: {
    eyebrow: "Usein kysyttyä",
    title: "Kysymyksiä ja vastauksia",
    items: [
      {
        q: "Saanko siivouksesta kotitalousvähennyksen?",
        a: "Kyllä, jos maksat veroja Suomessa ja tilaat siivouksen omaan kotiisi tai vapaa-ajan asuntoosi. Olemme ennakkoperintärekisterissä. Vuosina 2026–2027 vähennys on 40 % työn osuudesta, omavastuu 150 € ja enimmäismäärä 2 100 € henkilöä kohden.",
      },
      {
        q: "Miten haen vähennystä?",
        a: "Laskullamme työn osuus on eritelty. Voit hakea vähennystä OmaVerossa jo vuoden aikana tai myöhemmin esitäytetyllä veroilmoituksella. Laskun maksupäivä ratkaisee verovuoden.",
      },
      { q: "Tuotteko omat siivousvälineet ja -aineet?", a: "{supplies}" },
      {
        q: "Pitääkö minun olla kotona siivouksen aikana?",
        a: "Ei tarvitse. Voit päästää meidät sisään, tai sovimme avainten luovutuksesta kirjallisesti. {keys}",
      },
      {
        q: "Entä jos minulla on lemmikkejä?",
        a: "Lemmikit eivät haittaa. Kerro niistä tarjouspyynnössä. {pets}",
      },
      {
        q: "Miten peruutan tai siirrän siivouksen?",
        a: "Voit perua tai siirtää siivouksen viestillä tai puhelimella. {cancellation}",
      },
      {
        q: "Entä jos jotain rikkoutuu?",
        a: "Meillä on vastuuvakuutus. Ilmoita vahingosta mahdollisimman pian. {insurance}",
      },
      {
        q: "Mitä minun pitää tehdä ennen muuttosiivousta?",
        a: "Tyhjennä asunto, kaapit ja jääkaappi. Pakastimen pitää olla sulatettu. Ikkunanpesu, uuni ja sauna tilataan erikseen.",
      },
    ],
  },
  calculator: {
    eyebrow: "Hintalaskuri",
    title: "Näe hinta minuutissa",
    lead: "Valitse palvelu ja kotisi koko. Yhteystietoja ei tarvita.",
    serviceLegend: "Palvelu",
    sizeLabel: { m2: "Kodin koko", windows: "Ikkunoiden määrä" },
    sizeUnit: { m2: "m²", windows: "ikkunaa" },
    sizeError: "Anna kokonaisluku väliltä {min}–{max}.",
    less: "Vähemmän",
    more: "Enemmän",
    hoursLabel: "Siivoustunnit",
    hoursUnit: "h",
    hoursSuggested: "Ehdotus tälle koolle: {hours} h",
    hoursReset: "Käytä ehdotusta",
    frequencyLegend: "Kuinka usein?",
    frequencies: {
      weekly: "Viikoittain",
      biweekly: "Joka 2. viikko",
      monthly: "Kuukausittain",
      oneoff: "Kertasiivous",
    },
    addonsLegend: "Lisäpalvelut",
    addons: {
      oven: "Uuni",
      fridge: "Jääkaappi",
      microwave: "Mikroaaltouuni",
      sauna: "Sauna",
      windows: "Ikkunanpesu",
    },
    addonMinutes: "+{minutes} min",
    addonPerWindow: "{minutes} min / ikkuna",
    windowCount: "Pestävien ikkunoiden määrä",
    resultTitle: "Hinta-arviosi",
    estimateLabel: "Arvio – vahvistamme lopullisen hinnan",
    perVisit: "/ käynti",
    vatIncluded: "sis. ALV 25,5 %",
    workTime: "Työaika {hours} h",
    lineBase: "Siivous",
    afterCredit: "noin {price} kotitalousvähennyksen jälkeen*",
    afterCreditPerVisit: "noin {price} / käynti kotitalousvähennyksen jälkeen*",
    creditNote:
      "*Suuntaa-antava. Laskettu {visits} vuodessa: 40 % työn hinnasta, josta vähennetään vuoden 150 €:n omavastuu. Lopullinen vähennys riippuu omasta verotuksestasi.",
    visits: { one: "1 käynnillä", other: "{count} käynnillä" },
    noCredit:
      "Tämä työ yksin jää alle vuoden 150 €:n omavastuun, joten se ei välttämättä yksin oikeuta kotitalousvähennykseen. Myös muut saman vuoden kotitaloustyöt lasketaan mukaan.",
    quoteButton: "Pyydä tarjous tällä arviolla",
    quoteNote: "Maksuton eikä sitouta mihinkään.",
    announce: "Arvio {total}, {hours} h.",
    mobileTotal: "Arvio",
    showResult: "Katso erittely",
    invalid: "Tarkista koko, niin näet hinnan.",
  },
  sections: {
    calculatorTitle: "Hintalaskuri",
    quoteTitle: "Tarjouspyyntö",
    comingSoon: "Tämä osio on vielä rakenteilla.",
  },
  placeholders: {
    insurer: "vakuutusyhtiön nimi",
    terms: "ehdot vahvistetaan",
    supplies: "Kerromme tähän, sisältyvätkö siivousaineet, imuri ja matkat hintaan.",
    response: "saman arkipäivän aikana",
    keys: "avainkäytäntö vahvistetaan",
    pets: "lemmikkikäytäntö vahvistetaan",
    cancellation: "peruutusehdot vahvistetaan",
    insurance: "vakuutuksen tiedot vahvistetaan",
    minimum: "vahvistetaan",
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
