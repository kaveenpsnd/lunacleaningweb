// Finnish texts. This file defines the shape every other language must match:
// a missing or extra key in en.ts fails the type check.
export const fi = {
  meta: {
    siteName: "Luna-siivouspalvelu",
    title: "Luna kotisiivous Pori – kotisiivous, muuttosiivous ja ikkunanpesu",
    description:
      "Kotisiivous, muuttosiivous ja ikkunanpesu Porissa selkeällä tuntihinnalla. Laske hinta-arvio ja pyydä ilmainen tarjous.",
  },
  common: {
    noScript:
      "Hintalaskuri ja tarjouslomake tarvitsevat JavaScriptin. Voit myös soittaa tai lähettää sähköpostia: yhteystiedot ovat sivun alalaidassa.",
    skipToContent: "Siirry sisältöön",
    logoAlt: "Luna-siivouspalvelu",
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
    /** Follows the title; the city in the right grammatical case. */
    inCity: "Porissa",
    /** Typed in turn on Home; the first one is the real heading and where it ends. */
    headlines: [
      "Enemmän aikaa sinulle. Siivous kuuluu meille.",
      "Puhdas koti, kevyempi arki.",
      "Siivousapua, johon voit luottaa.",
    ],
    points: ["Vastaus 24 tunnissa", "Tyytyväisyystakuu", "Paikallinen tiimi Porissa"],
    fromPrice: "alk.",
    perHour: "/h",
    vatNote: "sis. ALV 25,5 %",
    afterCredit: "noin {price}/h kotitalousvähennyksen jälkeen*",
    afterCreditNote:
      "*Suuntaa-antava. Vähennys on 40 % työn hinnasta, kun vuoden 150 €:n omavastuu on täyttynyt. Yksittäinen pieni siivous ei välttämättä yksin oikeuta vähennykseen.",
    calculate: "Laske hinta",
    requestQuote: "Pyydä ilmainen tarjous",
    image: "Siivooja pyyhkii työtasoa valoisassa keittiössä",
  },
  image: {
    label: "Kuva",
    alt: "Kuvan paikka",
  },
  trust: {
    eyebrow: "Miksi Luna",
    title: "Siivous, josta sinun ei tarvitse huolehtia",
    items: {
      register: {
        title: "Ennakkoperintärekisterissä",
        body: "Oikeuttaa kotitalousvähennykseen. Y-tunnus {id}.",
      },
      insured: { title: "Vastuuvakuutettu", body: "Vakuutusyhtiö {insurer}." },
      guarantee: {
        title: "Tyytyväisyystakuu",
        body: "Etkö ole tyytyväinen? Kerro 24 tunnin sisällä, niin etsimme yhdessä ratkaisun.",
      },
      reply: {
        title: "Nopea vastaus",
        body: "Vastaamme arkipäivisin 24 tunnin sisällä.",
      },
      local: {
        title: "Paikallinen Porissa",
        body: "Pieni tiimi, joka tuntee alueen.",
      },
      noLockIn: {
        title: "Ei sitoutumista",
        body: "Voit tauottaa tai lopettaa milloin vain. {terms}",
      },
      prices: { title: "Selkeät hinnat", body: "Tuntihinnat näet heti, ALV sisältyy." },
    },
  },
  services: {
    eyebrow: "Palvelut",
    title: "Mitä teemme",
    lead: "Tarjoamme säännöllistä kotisiivousta, muuttosiivousta sekä ikkunanpesua.",
    perHourVat: "/h sis. ALV",
    typical: "Tyypillisesti {hours}",
    seeIncluded: "Katso, mitä sisältyy",
    calculate: "Laske hinta",
    items: {
      regular: {
        title: "Säännöllinen kotisiivous",
        body: "Helpota arkeasi säännöllisillä siivouspalveluillamme. Siivoamme toiveidesi mukaisesti ja autamme pitämään kotisi raikkaana, siistinä ja viihtyisänä.",
        image: "Siivooja imuroi olohuoneen puulattiaa",
        points: [
          "Viikoittain, joka toinen viikko tai kerran kuussa",
          "Keittiö, kylpyhuone ja kaikki huoneet",
          "Lisäksi uuni, jääkaappi ja sauna",
        ],
        typical: "2–4 h",
      },
      moving: {
        title: "Muuttosiivous",
        body: "Muutto voi olla stressaavaa. Anna meidän huolehtia siivouksesta! Valmistelemme uuden kotisi ennen muuttoasi tai siivoamme entisen kotisi muuton jälkeen.",
        image: "Siivooja pyyhkii tyhjän asunnon kaappeja muuttolaatikoiden vieressä",
        points: [
          "Ennen muuttoa tai muuton jälkeen",
          "Jääkaapin puhdistus sisältyy",
          "Lisäksi ikkunat, uuni ja sauna",
        ],
        typical: "4–9 h",
      },
      windows: {
        title: "Ikkunanpesu",
        body: "Nauti valoisammista huoneista ja kirkkaista näkymistä. Huolehdimme ikkunoiden huolellisesta pesusta, jotta ne saadaan loistamaan.",
        image: "Siivooja pesee ikkunaa lastalla",
        points: [
          "Lasit sisä- ja ulkopuolelta, missä mahdollista",
          "Karmit, ikkunalaudat ja reunat",
          "Valoisammat huoneet ja kirkkaat näkymät",
        ],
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
    travelTitle: "Matkat",
    suppliesBody: "{supplies} {travel}",
    note: "*Suuntaa-antava hinta, kun vuoden 150 €:n omavastuu on täyttynyt. Laskuri näyttää oman arviosi. Vahvistamme lopullisen hinnan ennen siivousta.",
  },
  steps: {
    eyebrow: "Näin se toimii",
    title: "Neljä helppoa vaihetta",
    items: [
      { title: "Laske hinta", body: "Käytä laskuria tai kysy meiltä." },
      { title: "Vahvistamme", body: "Sisältö, hinta ja aika {response}." },
      { title: "Siivoamme", body: "Sovittuna aikana, tehtävälistan mukaan." },
      { title: "Selkeä lasku", body: "Työn osuus erikseen kotitalousvähennystä varten." },
    ],
  },
  tax: {
    eyebrow: "Kotitalousvähennys {years}",
    title: "40 % takaisin työn osuudesta",
    lead: "Kotitalousvähennys on 40 % arvonlisäverollisesta työn hinnasta. Omavastuu on 150 € vuodessa, ja vähennys on enintään 2 100 € henkilöä kohden.",
    exampleTitle: "Esimerkki ({date})",
    exampleSetup:
      "Kaksio, siivous joka toinen viikko, {hours} h kerralla ({visits} kertaa vuodessa)",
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
    body: "Olemme pieni ja omistautunut siivoustiimi, joka tarjoaa luotettavaa ja henkilökohtaista palvelua. Uskomme, että jokainen koti ansaitsee huolenpitoa ja huomiota. Tavoitteemme on helpottaa arkeasi tarjoamalla siivouspalveluita, joihin voit luottaa.",
    image: "Viisi siivoojaa Luna-työasuissa valoisassa olohuoneessa",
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
    area: "Pori ja lähialueet.",
    travel:
      "Yli 20 km:n etäisyydellä sijaitsevista kohteista voidaan periä erillinen matkakulu. Keskustelemme mahdollisista lisäkuluista aina asiakkaan kanssa ja sovimme niistä ennen työn aloittamista.",
  },
  promise: {
    eyebrow: "Lupauksemme",
    title: "Ei yllätyksiä",
    items: [
      { title: "Hyväksyt lisätyöt etukäteen", body: "Emme laskuta mitään, mistä ei ole sovittu." },
      {
        title: "Tyytyväisyystakuu",
        body: "Jos et ole tyytyväinen siivousjälkeen, ota meihin yhteyttä 24 tunnin kuluessa. Etsimme yhdessä ratkaisun tilanteen korjaamiseksi.",
      },
      { title: "Vastaamme nopeasti", body: "Vastaamme tarjouspyyntöihin {response}." },
    ],
    reviewsNote: "Asiakasarviot lisätään tähän, kun niitä on kertynyt.",
  },
  faq: {
    eyebrow: "Usein kysyttyä",
    title: "Käytännön kysymyksiä",
    pricesNote: "Hintaan ja kotitalousvähennykseen liittyvät kysymykset löydät {link}.",
    pricesLink: "hintalaskurin sivulta",
    items: [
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
  calcFaq: {
    eyebrow: "Hinnat ja vähennys",
    title: "Kysymyksiä hinnasta",
    items: [
      {
        q: "Miten hinta-arvio lasketaan?",
        a: "Arvio on tuntihinta kerrottuna tunneilla. Ehdotamme tunnit kodin koon mukaan, ja voit muuttaa niitä. Lisäpalvelut hinnoitellaan käytetyn ajan mukaan samalla tuntihinnalla. Kaikki hinnat sisältävät arvonlisäveron 25,5 %.",
      },
      {
        q: "Onko arvio lopullinen hinta?",
        a: "Ei. Laskurin luku on alustava arvio. Vahvistamme lopullisen hinnan ennen siivousta, kun tiedämme kotisi koon ja toiveesi.",
      },
      {
        q: "Saanko siivouksesta kotitalousvähennyksen?",
        a: "Kyllä, jos maksat veroja Suomessa ja tilaat siivouksen omaan kotiisi tai vapaa-ajan asuntoosi. {register} Vuosina 2026–2027 vähennys on 40 % työn osuudesta, omavastuu 150 € ja enimmäismäärä 2 100 € henkilöä kohden.",
      },
      {
        q: "Miksi yksittäinen pieni siivous ei näytä vähennystä?",
        a: "Vähennyksessä on 150 €:n vuotuinen omavastuu. Jos vuoden työn osuus jää pieneksi, sen 40 % ei ylitä omavastuuta. Muut samana vuonna teetetyt kotitaloustyöt kerryttävät kuitenkin samaa summaa.",
      },
      {
        q: "Mikä kerryttää vähennystä?",
        a: "Vain työn osuus. Meillä koko tuntihinta on työtä, myös lisäpalvelut, koska ne hinnoitellaan käytetyn ajan mukaan. Matkakulut eivät kerrytä vähennystä.",
      },
      {
        q: "Miten haen vähennystä?",
        a: "Laskullamme työn osuus on eritelty. Voit hakea vähennystä OmaVerossa jo vuoden aikana tai myöhemmin esitäytetyllä veroilmoituksella. Laskun maksupäivä ratkaisee verovuoden.",
      },
      { q: "Peritäänkö matkakuluja?", a: "{travel}" },
    ],
  },
  calculator: {
    eyebrow: "Hintalaskuri",
    title: "Näe hinta minuutissa",
    lead: "Valitse palvelu ja kotisi koko. Yhteystietoja ei tarvita.",
    serviceLegend: "Palvelu",
    sizeLabel: { m2: "Kodin koko", windows: "Ikkunoiden määrä", rooms: "Asunnon koko" },
    sizeUnit: { m2: "m²", windows: "ikkunaa", rooms: "" },
    homeTypes: ["Yksiö", "Kaksio", "Kolmio", "Isompi kuin kolmio"],
    typicalHours: "Yleensä {min}–{max} h",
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
  quote: {
    eyebrow: "Yhteystiedot",
    blockTitle: "Laitetaan kotisi loistamaan",
    blockLead: "Kerro, mitä tarvitset. Vahvistamme hinnan ennen kuin mitään varataan.",
    title: "Pyydä ilmainen tarjous",
    lead: "Maksuton eikä sido mihinkään. Vastaamme {response}.",
    nameLabel: "Nimi",
    phoneLabel: "Puhelin",
    emailLabel: "Sähköposti",
    contactHint: "Riittää, että annat toisen näistä.",
    contactOk: "Kiitos, tavoitamme sinut.",
    charsLeft: "{count} merkkiä jäljellä",
    messageLabel: "Viesti",
    messageHint:
      "Kerro esimerkiksi palvelu, kodin koko ja toivottu ajankohta. Älä kirjoita terveystietoja tai muita arkaluonteisia tietoja.",
    summary: {
      intro: "Hintalaskurista",
      estimate: "Arvio {price} / kerta (sis. ALV).",
      interested: "Olen kiinnostunut palvelusta",
    },
    privacy: "Käytämme tietojasi vain tähän pyyntöön vastaamiseen. Lue {link}.",
    privacyLink: "tietosuojaseloste",
    submit: "Lähetä",
    sending: "Lähetetään…",
    errorSummary: "Tarkista nämä kentät:",
    errors: {
      name: "Kirjoita nimesi.",
      phone: "Tarkista puhelinnumero, tai jätä kenttä tyhjäksi ja anna sähköposti.",
      email: "Tarkista sähköpostiosoite, esimerkiksi nimi@esimerkki.fi.",
      contact: "Anna puhelinnumero tai sähköposti, jotta voimme vastata.",
      messageTooLong: "Kirjoita enintään {max} merkkiä.",
    },
    successTitle: "Kiitos, pyyntösi on lähetetty",
    successBody: "Otamme yhteyttä {response}.",
    whatsappPhotos: "Lähetä kuvia WhatsAppissa",
    whatsappMessage: "Hei! Lähetin juuri tarjouspyynnön. Tässä kuvia.",
    failTitle: "Lähetys epäonnistui",
    failBody: "Tietosi ovat yhä lomakkeella. Yritä uudelleen tai soita tai lähetä sähköpostia.",
    rateLimited: "Liian monta pyyntöä juuri nyt. Odota hetki ja yritä uudelleen.",
    notConfigured:
      "Sähköiset tarjouspyynnöt eivät ole vielä käytössä. Soita tai lähetä sähköpostia.",
    retry: "Yritä uudelleen",
  },
  nav: {
    label: "Päävalikko",
    menu: "Valikko",
    home: "Etusivu",
    services: "Palvelut",
    calculator: "Hintalaskuri",
    about: "Meistä",
    faq: "Usein kysyttyä",
    faqShort: "UKK",
    contact: "Yhteystiedot",
    footerTitle: "Sivut",
  },
  pages: {
    services: {
      title: "Palvelut ja hinnat",
      lead: "Säännöllinen kotisiivous, muuttosiivous ja ikkunanpesu Porissa. Näet jokaisen palvelun tehtävälistan ja tuntihinnan.",
      description:
        "Kotisiivous, muuttosiivous ja ikkunanpesu Porissa: tehtävälistat huoneittain, lisäpalvelut ja tuntihinnat sis. ALV.",
    },
    calculator: {
      title: "Hintalaskuri",
      lead: "Laske siivouksen hinta-arvio ja kotitalousvähennyksen vaikutus. Yhteystietoja ei tarvita.",
      description:
        "Laske kotisiivouksen, muuttosiivouksen tai ikkunanpesun hinta-arvio Porissa ja näe hinta kotitalousvähennyksen jälkeen.",
    },
    about: {
      title: "Meistä",
      lead: "Pieni ja omistautunut siivoustiimi Porista.",
      description:
        "Luna-siivouspalvelu on pieni porilainen siivoustiimi. Lue lupauksemme, tyytyväisyystakuu ja palvelualue.",
    },
    faq: {
      title: "Usein kysyttyä",
      lead: "Vastauksia käytännön kysymyksiin siivouksesta, avaimista, lemmikeistä ja peruutuksista.",
      description:
        "Usein kysyttyä Luna-siivouspalvelusta: siivousvälineet, avaimet, lemmikit, peruutukset ja muuttosiivous.",
    },
    contact: {
      title: "Yhteystiedot ja tarjouspyyntö",
      lead: "Pyydä ilmainen tarjous tai ota yhteyttä puhelimella, WhatsAppilla tai sähköpostilla.",
      description:
        "Pyydä ilmainen tarjous kotisiivouksesta, muuttosiivouksesta tai ikkunanpesusta Porissa. Vastaamme 24 tunnin kuluessa arkipäivinä.",
    },
  },
  home: {
    readMore: "Lue lisää",
    aboutTitle: "Pieni tiimi, joka välittää kodistasi",
    aboutBody:
      "Pieni paikallinen tiimi Porissa. Reilut hinnat, huolellinen työ ja nopeat vastaukset.",
    aboutPoints: [
      "Tyytyväisyystakuu",
      "Vastaus 24 tunnissa",
      "Paikallinen Porissa",
      "Selkeät tuntihinnat",
    ],
    aboutLink: "Tutustu meihin",
    quoteTitle: "Valmis siistiin kotiin?",
    quoteBody: "Lähetä tarjouspyyntö, niin vastaamme {response}.",
    quoteButton: "Pyydä ilmainen tarjous",
    quoteOr: "tai soita",
  },
  serviceDetail: {
    calculate: "Laske tämän palvelun hinta",
    quote: "Pyydä tarjous",
    included: "Mitä hintaan sisältyy",
  },
  contactPage: {
    title: "Hyvä tietää",
    phone: "Soita meille",
    whatsapp: "WhatsApp",
    whatsappHint: "Lähetä viesti tai kuvia",
    email: "Sähköposti",
    responseTitle: "Vastausaika",
    cancellationTitle: "Peruutukset",
    areaTitle: "Palvelualue",
    travelShort: "Yli 20 km:n matkoista sovitaan etukäteen.",
  },
  terms: {
    response: "24 tunnin kuluessa arkipäivinä",
    cancellation:
      "Ilmoitathan meille vähintään 24 tuntia etukäteen, mikäli joudut perumaan varauksesi tai siirtämään sitä.",
    register: "Olemme ennakkoperintärekisterissä.",
  },
  placeholders: {
    insurer: "vakuutusyhtiön nimi",
    terms: "ehdot vahvistetaan",
    supplies: "Kerromme tähän, sisältyvätkö siivousaineet ja imuri hintaan.",
    keys: "avainkäytäntö vahvistetaan",
    pets: "lemmikkikäytäntö vahvistetaan",
    insurance: "vakuutuksen tiedot vahvistetaan",
    minimum: "vahvistetaan",
  },
  privacy: {
    title: "Tietosuojaseloste",
    description: "Miten Luna-siivouspalvelu käsittelee tarjouspyynnössä lähettämiäsi tietoja.",
    lead: "Tässä selosteessa kerromme, mitä lähettämillesi tiedoille tapahtuu. Päivitetty {date}.",
    contents: "Tällä sivulla",
    placeholders: {
      emailProvider: "sähköpostipalvelun nimi",
      transfers: "vahvistettaviin suojatoimiin, esimerkiksi EU:n vakiosopimuslausekkeisiin",
      retention: "12 kuukautta, ellei sinusta tule asiakasta (vahvistetaan)",
    },
  },
  footer: {
    contactTitle: "Yhteystiedot",
    companyTitle: "Yritys",
    businessId: "Y-tunnus",
    checkBusinessId: "Tarkista Y-tunnus YTJ:stä",
    serviceArea: "Palvelualue",
    tagline: "Kotisiivous, muuttosiivous ja ikkunanpesu Porissa.",
    socialLabel: "Luna sosiaalisessa mediassa",
    privacy: "Tietosuojaseloste",
    privacyHref: "/fi/tietosuojaseloste/",
    accessibility: "Saavutettavuuspalaute",
    accessibilityHref: "/fi/tietosuojaseloste/#accessibility",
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
