export const site = {
  name: "Oslo Vest Elektro AS",
  tagline: "Autorisert elektrikerfirma",
  phoneDisplay: "+47 405 24 040",
  phoneTel: "+4740524040",
  email: "post@oslovestelektro.no",
  addressLine: "Ole Vigs gate 24D, 0366 Oslo",
  hours: "Åpningstider mandag–fredag 08:00–16:00",
} as const;

export type NavItem = {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
};

export const mainNav: NavItem[] = [
  {
    label: "Elektriker",
    children: [
      { label: "Oslo", href: "/elektriker/oslo" },
      { label: "Bærum", href: "/elektriker/baerum" },
      { label: "Asker", href: "/elektriker/asker" },
    ],
  },
  {
    label: "Tjenester",
    children: [
      { label: "Belysning", href: "/tjenester/belysning" },
      { label: "Bytte sikringsskap", href: "/tjenester/bytte-sikringsskap" },
      { label: "Gulvvarme", href: "/tjenester/gulvvarme" },
      { label: "Elbil-lader", href: "/tjenester/elbil-lader" },
      { label: "El-sjekk", href: "/tjenester/el-sjekk" },
      { label: "Smartbolig / smarthus", href: "/tjenester/smartbolig-smarthus" },
    ],
  },
  {
    label: "Om oss",
    children: [
      { label: "Om oss", href: "/om-oss" },
      { label: "Ansatte", href: "/om-oss/ansatte" },
      { label: "Ledige stillinger", href: "/om-oss/ledige-stillinger" },
      { label: "Prisliste", href: "/om-oss/prisliste" },
    ],
  },
  { label: "Referanser", href: "/referanser" },
  { label: "Kontakt", href: "/kontakt" },
];

export const partners = [
  "easee",
  "kundens beste",
  "defa",
  "varme comfort",
  "sensio",
  "xcomfort",
  "el-flex",
  "eaton",
] as const;

export const homeServices = [
  {
    title: "Elektriker",
    href: "/elektriker/oslo",
    description:
      "Alle typer oppdrag til privatmarkedet, næringslivet og det offentlige.",
  },
  {
    title: "Belysning",
    href: "/tjenester/belysning",
    description:
      "Vi monterer alle typer downlights, både LED/halogen i stue, bad, gang eller hvor du ønsker.",
  },
  {
    title: "Elbil lader",
    href: "/tjenester/elbil-lader",
    description: "Vi hjelper kunder i Oslo og Viken med montering av elbillader.",
  },
  {
    title: "Gulvvarme",
    href: "/tjenester/gulvvarme",
    description:
      "Det finnes flere ulike varianter elektrisk gulvvarme som er tilpasset ulike bruksområder.",
  },
  {
    title: "El-sjekk",
    href: "/tjenester/el-sjekk",
    description:
      "Vi utfører kontroller av det elektriske anlegget med tilstandsrapport.",
  },
  {
    title: "Smartbolig / smarthus",
    href: "/tjenester/smartbolig-smarthus",
    description: "Få et hjem som gjør livet enklere og mer komfortabelt.",
  },
] as const;

export const pageCopy: Record<
  string,
  { title: string; intro: string; sections: { heading: string; text: string }[] }
> = {
  "elektriker/oslo": {
    title: "Elektriker i Oslo",
    intro:
      "Vi leverer elektrotjenester til bolig, næring og offentlig sektor i Oslo. Alt fra små reparasjoner til større prosjekter og totalentreprise.",
    sections: [
      {
        heading: "Trygghet og kvalitet",
        text: "Som registrert el-installatør følger vi gjeldende forskrifter og sikrer dokumentasjon på utført arbeid.",
      },
      {
        heading: "Rask respons",
        text: "Ta kontakt for befaring eller akutt behov. Vi prioriterer klar kommunikasjon og forutsigbare tidsplaner.",
      },
    ],
  },
  "elektriker/baerum": {
    title: "Elektriker i Bærum",
    intro:
      "Lokalkjent team for oppdrag i Bærum – fra bolig og hytte til næringsbygg. Vi kjenner kravene i området og samarbeider tett med kunden.",
    sections: [
      {
        heading: "Privat og næring",
        text: "Vi utfører installasjoner, oppgraderinger og service for både private hjem og bedrifter.",
      },
    ],
  },
  "elektriker/asker": {
    title: "Elektriker i Asker",
    intro:
      "Vi tar elektrooppdrag i Asker med fokus på kvalitet, ryddig utførelse og god oppfølging fra befaring til ferdig attest.",
    sections: [
      {
        heading: "Komplett leveranse",
        text: "Prosjektledelse, materiell og utførelse – vi kan ta ansvar for hele elektrodelen av prosjektet ditt.",
      },
    ],
  },
  "tjenester/belysning": {
    title: "Belysning",
    intro:
      "Riktig belysning handler om komfort, sikkerhet og energieffektivitet. Vi monterer downlights, spott, utebelysning og mer.",
    sections: [
      {
        heading: "Downlights og spotter",
        text: "LED og halogenløsninger tilpasset rom og fuktighetsklasse – for eksempel bad, gang og stue.",
      },
      {
        heading: "Planlegging",
        text: "Vi hjelper deg med plassering, dimming og styring slik at resultatet blir både praktisk og pent.",
      },
    ],
  },
  "tjenester/bytte-sikringsskap": {
    title: "Bytte sikringsskap",
    intro:
      "Et oppdatert sikringsskap gir tryggere anlegg og bedre plass til moderne kurser. Vi bytter og oppgraderer i henhold til gjeldende norm.",
    sections: [
      {
        heading: "Befaring og tilbud",
        text: "Vi vurderer eksisterende anlegg, kapasitet og behov før vi foreslår løsning og fast pris der det er mulig.",
      },
    ],
  },
  "tjenester/gulvvarme": {
    title: "Gulvvarme",
    intro:
      "Elektrisk gulvvarme gir jevn varme og komfort. Vi installerer løsninger tilpasset romtype og gulvoppbygging.",
    sections: [
      {
        heading: "Riktig produkt til riktig rom",
        text: "Fuktige soner, tørrsoner og last – vi velger materiell og utførelse som tåler bruken over tid.",
      },
    ],
  },
  "tjenester/elbil-lader": {
    title: "Elbil-lader",
    intro:
      "Ladere hjemme eller på jobb gir hverdagsfordeler. Vi monterer ladestasjoner og sørger for sikker tilkobling mot ditt anlegg.",
    sections: [
      {
        heading: "Kapasitet og sikring",
        text: "Vi dimensjonerer kurser og vern slik at lading skjer trygt uten å overbelaste sikringsskapet.",
      },
    ],
  },
  "tjenester/el-sjekk": {
    title: "El-sjekk",
    intro:
      "Periodisk kontroll og tilstandsrapport gir oversikt over anlegget. Nyttig ved kjøp/salg, utleie eller generell trygghet.",
    sections: [
      {
        heading: "Dokumentasjon",
        text: "Du får rapport som beskriver funn og anbefalinger, slik at du kan prioritere tiltak.",
      },
    ],
  },
  "tjenester/smartbolig-smarthus": {
    title: "Smartbolig / smarthus",
    intro:
      "Automatisering av lys, varme, porter og mer gir bedre komfort. Vi integrerer elektro og styring på en oversiktlig måte.",
    sections: [
      {
        heading: "Skalerbare løsninger",
        text: "Start enkelt og utvid senere – vi planlegger for fremtidige behov der det gir mening.",
      },
    ],
  },
  "om-oss": {
    title: "Om oss",
    intro:
      "Oslo Vest Elektro AS er et autorisert elektrikerfirma med fokus på faglig kvalitet, tydelige avtaler og god kundeoppfølging.",
    sections: [
      {
        heading: "Våre verdier",
        text: "Trygghet, kompetanse og respekt for kundens hjem og arbeidsplass står sentralt i alt vi gjør.",
      },
    ],
  },
  "om-oss/ansatte": {
    title: "Ansatte",
    intro:
      "Vi er et team av elektrikere og prosjektstøtte som samarbeider for å levere forutsigbare resultater.",
    sections: [
      {
        heading: "Faglige roller",
        text: "Elektrikere, lærlinger og administrasjon – felles mål er god kvalitet og god dialog med deg som kunde.",
      },
    ],
  },
  "om-oss/ledige-stillinger": {
    title: "Ledige stillinger",
    intro:
      "Vi ser etter dyktige folk som vil være med å bygge trygge og moderne elektriske anlegg.",
    sections: [
      {
        heading: "Søknad",
        text: "Send oss en kort presentasjon og CV via kontaktskjemaet, eller ring oss for en uformell prat.",
      },
    ],
  },
  "om-oss/prisliste": {
    title: "Prisliste",
    intro:
      "Priser avhenger av omfang og tilkomst. Vi gir gjerne fastpris etter befaring på definerte jobber.",
    sections: [
      {
        heading: "Timepris og tilbud",
        text: "Ta kontakt for oppdatert timepris eller pristilbud tilpasset ditt prosjekt.",
      },
    ],
  },
  referanser: {
    title: "Referanser",
    intro:
      "Vi har levert elektrotjenester til bolig, næring og offentlige bygg. Her er et utvalg av typiske oppdrag.",
    sections: [
      {
        heading: "Prosjekter",
        text: "Oppgradering av sikringsskap, elbil-ladere, belysningsprosjekter, gulvvarme og smarthus-løsninger.",
      },
      {
        heading: "Kundetilfredshet",
        text: "Vi bygger langvarige relasjoner gjennom ryddig utførelse og tydelig kommunikasjon.",
      },
    ],
  },
};
