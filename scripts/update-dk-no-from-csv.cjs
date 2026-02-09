const fs = require('fs');
const path = require('path');

const i18nDir = path.join(__dirname, '..', 'src', 'i18n');

// Fresh DK translations from CSVs
const dkData = {
  speechTherapists: {
    nav: "Logopæder og talepædagoger",
    hero: {
      title: "Dybden i dine observationer er dit vigtigste kliniske redskab.",
      description: "Nora sørger for transskriberingen, så du kan bevare dit fulde fokus der, hvor det hører hjemme – på patienten.",
      extendedDescription: "Inden for logopædi arbejder din opmærksomhed på mange planer: fonetiske detaljer, nonverbale signaler, engagement og svarmønstre. Det er en udfordring at fastholde den dybde i observationerne, samtidig med at du dokumenterer."
    },
    features: {
      heading: "Sådan støtter Nora dit arbejde",
      items: [
        { title: "Live-transskribering", description: "Fang sproglige detaljer i realtid – herunder eksempler, fejl, prompts, responser og fremskridt – uden at skulle forlade dig på hukommelsen efter sessionen." },
        { title: "Strukturerede udkast", description: "Få klare, strukturerede udkast til dine noter, som er organiserede og klar til gennemsyn." },
        { title: "Ensartede formuleringer", description: "Standardiser protokoller med Fraser. Indsæt øvelser og gentagne kliniske vendinger med en kort kommando – konsistent på tværs af alle klienter." },
        { title: "Legende tilgang", description: "Støtter pædiatriske og legebaserede sessioner. Bevar flowet i interaktionen, mens Nora forbereder et udkast, som du kan færdiggøre med det samme bagefter." },
        { title: "Fuld kontrol", description: "Bevar den fulde kontrol. Intet gemmes uden din godkendelse." }
      ]
    },
    trust: {
      title: "Klinisk sikkerhed",
      description: "Hosted i EU. Ingen patientdata bruges til at træne AI-modeller. Ingen autogem-funktion. Du forbliver den eneste forfatter af journalen."
    },
    testimonial: {
      title: "Dette siger klinikere",
      quotes: [
        "\"Jeg kigger på klienten, ikke på skærmen. Udkastet ligger klar, når vi er færdige.\"",
        "\"Mine noter er blevet mere konsistente, især når det gælder gentagne øvelser og sprogprøver.\"",
        "\"Det sparer tid, men vigtigst af alt beskytter det min opmærksomhed under sessionen.\""
      ]
    },
    cta: { button: "Prøv Nora" }
  },
  psychologists: {
    nav: "Psykologer & psykoterapeuter",
    hero: {
      title: "En reflekterende partner til moderne psykoterapi.",
      description: "Det vigtigste arbejde i psykoterapi sker i det uforstyrrede nærvær. Nora bliver diskret i baggrunden og støtter din dokumentation, mens det terapeutiske rum og din kliniske tænkning beskyttes.",
      extendedDescription: ""
    },
    features: {
      heading: "Sådan støtter Nora dit arbejde",
      items: [
        { title: "Optagelse af sessionen", description: "Vær til stede i sessionen. Fang samtalen uden at tastaturet er udgangspunktet." },
        { title: "Strukturerede udkast", description: "Få udkast til noter i din egen struktur og dit eget sprog, klar til gennemsyn." },
        { title: "Privat refleksion", description: "Hold den terapeutiske refleksion adskilt fra selve journalen. Brug Private noter til tanker, hypoteser og kontekst." },
        { title: "Hurtigt gennemsyn", description: "Færdiggør dokumentationen på få minutter. Generer et udkast med det samme efter sessionen, rediger det og godkend." },
        { title: "Fuld kontrol", description: "Bevar den fulde kontrol. Intet gemmes uden din godkendelse." }
      ]
    },
    trust: {
      title: "Klinisk sikkerhed",
      description: "Hosted i EU. Ingen patientdata bruges til at træne AI-modeller. Ingen autogem-funktion. Ingen klinisk beslutningsstøtte. Nora stiller ikke diagnoser og foreslår ikke behandling."
    },
    testimonial: {
      title: "Det siger terapeuterne",
      quotes: [
        "\"Med Private noter kan jeg holde mine egne overvejelser adskilt fra den officielle journal.\"",
        "\"Jeg tager ikke længere dokumentationsarbejdet med hjem om aftenen.\"",
        "\"Det understøtter mit workflow uden at forstyrre selve sessionen.\""
      ]
    },
    cta: { button: "Prøv Nora" }
  },
  physiotherapists: {
    nav: "Fysioterapeuter",
    hero: {
      title: "Dine hænder er til behandling. Lad Nora klare skrivebordsarbejdet.",
      description: "Fysioterapi handler om bevægelse, men dokumentation trækker dig ofte tilbage til tastaturet mellem patienterne. Nora er bygget til virkeligheden i en travl klinik og forvandler mundtlige vurderinger og stikord til struktureret og korrekt dokumentation, mens du er på farten.",
      extendedDescription: ""
    },
    features: {
      heading: "Sådan støtter Nora dit arbejde",
      items: [
        { title: "Håndfri registrering", description: "Registrer dine fund håndfrit via stemmen under sessionen – herunder testresultater, ændringer i øvelser, smerterespons og tolerance." },
        { title: "Strukturerede noter", description: "Modtag automatisk strukturerede journaludkast, hvor fund, vurdering, plan og opfølgning er overskueligt organiseret." },
        { title: "Standardprotokoller", description: "Genbrug dine standardprotokoller. Gem almindelige test, øvelser og instruktioner med Fraser." },
        { title: "Fleksible formater", description: "Generer ekstra dokumentation, når der er brug for det – herunder opsummeringer eller henvisninger – baseret på den samme konsultation." },
        { title: "Fuld kontrol", description: "Bevar den fulde kontrol. Du gennemser og godkender hver eneste note. Intet gemmes automatisk." }
      ]
    },
    trust: {
      title: "Klinisk sikkerhed",
      description: "Hosted i EU. Ingen patientdata bruges til at træne AI-modeller. Ingen autogem-funktion. Altid godkendt af klinikeren."
    },
    testimonial: {
      title: "Det siger kollegerne",
      quotes: [
        "\"Jeg færdiggør mine noter samme dag, som regel mellem patienterne.\"",
        "\"Det passer til, hvordan en fysioterapeutisk session rent faktisk foregår.\"",
        "\"Først kommer udkastet, så tilretter jeg og godkender.\""
      ]
    },
    cta: { button: "Prøv Nora" }
  },
  generalPractitioners: {
    nav: "Praktiserende læger og speciallæger",
    hero: {
      title: "Mere tid til kliniske beslutninger. Mindre tid på gentagelser.",
      description: "Nora skriver udkastet til din dokumentation baseret på konsultationen, så du kan bevare fokus på patienten. Bagefter gennemser og godkender du det, der bliver til den endelige journal.",
      extendedDescription: "I primærsektoren er dokumentationen konstant: Notater, henvisninger, resuméer og attester. At skulle indtaste de samme oplysninger i flere forskellige dokumenter dræner både tid og opmærksomhed."
    },
    features: {
      heading: "Sådan støtter Nora dit arbejde",
      items: [
        { title: "Registrering af konsultationen", description: "Få udkast til noter i din egen stil og tone, hvor de væsentlige detaljer er fanget." },
        { title: "Opfølgende dokumenter", description: "Opret opfølgende dokumenter med det samme. Henvisninger, resuméer, attester og sygemeldinger genereres ud fra den samme konsultation." },
        { title: "Ingen kliniske beslutninger tages af systemet", description: "Nora stiller ikke diagnoser og foreslår ikke behandling." },
        { title: "Fuld kontrol", description: "Bevar den fulde kontrol. Du redigerer og godkender. Intet gemmes automatisk." }
      ]
    },
    trust: {
      title: "Klinisk sikkerhed",
      description: "Hosted i EU. Ingen patientdata bruges til at træne AI-modeller. Ingen autogem-funktion. Altid lægeligt godkendt."
    },
    testimonial: {
      title: "Det siger kollegerne",
      quotes: [
        "\"Jeg bruger ikke længere den sidste time af arbejdsdagen på at indhente dagens noter.\"",
        "\"Henvisninger og attester forstyrrer ikke længere tidsplanen.\"",
        "\"Nora skriver udkastet. Jeg bestemmer, hvad der er korrekt.\""
      ]
    },
    cta: { button: "Prøv Nora" }
  },
  allSpecialties: {
    nav: "Alle specialer",
    hero: {
      title: "Den kliniske motor til den moderne praksis.",
      description: "Nora er skabt til klinikere, der har brug for dokumentation, som holder i virkelighedens praksis.",
      extendedDescription: "Klar struktur, de rigtige formater og skarpe rammer. Nora skriver udkast ud fra din konsultation. Du gennemser og godkender. Intet bliver en del af journalen som standard."
    },
    features: {
      heading: "Sådan støtter Nora dit arbejde",
      items: [
        { title: "Ingen kliniske beslutninger tages af systemet", description: "Forvandl konsultationer til strukturerede udkast ved hjælp af SOAP, DAP eller dit helt eget format." },
        { title: "Flere formater fra samme session", description: "Opret flere dokumenter ud fra én session – herunder journalnotater, opsummeringer, henvisninger og attester." },
        { title: "Private noter", description: "Hold din kliniske tænkning adskilt. Private noter understøtter refleksion og kontekst uden for den officielle journal." },
        { title: "Faste vendinger", description: "Arbejd hurtigere med faste vendinger. Standardinstruktioner og gentagne formuleringer gemmes med Fraser." }
      ]
    },
    trust: {
      title: "Klinisk sikkerhed",
      description: "Hold dig inden for de sikre rammer. Hosted i EU, ingen lagring af rå lydfiler, ingen patientdata bruges til træning af AI-modeller, ingen autogem."
    },
    testimonial: {
      title: "Hvem er det til?",
      quotes: [
        "Sygeplejersker, diætister, ergoterapeuter, kiropraktorer, speciallæger og alle andre, der dokumenterer samtaler og har brug for udkast, der er hurtige at gennemse og sikre at bruge."
      ]
    },
    cta: { button: "Prøv Nora" }
  }
};

// Fresh NO translations from CSVs
const noData = {
  speechTherapists: {
    nav: "Logopeder",
    hero: {
      title: "Din evne til å observere i dybden er ditt viktigste kliniske verktøy.",
      description: "Nora håndterer transkriberingen, slik at du kan ha fullt fokus der det hører hjemme – på pasienten.",
      extendedDescription: "I logopedisk arbeid jobber oppmerksomheten din på flere nivåer samtidig. Fonetiske detaljer, ikke-verbale signaler, engasjement og responsmønstre. Å bevare denne dybden samtidig som du dokumenterer, er krevende."
    },
    features: {
      heading: "Slik støtter Nora arbeidet ditt",
      items: [
        { title: "Live opptak", description: "Fang språklige detaljer i sanntid, inkludert eksempler, feil, prompting, responser og progresjon, uten å være avhengig av hukommelsen etter timen." },
        { title: "Strukturerte utkast", description: "Lag tydelige, strukturerte notater som er organisert og klare for gjennomgang." },
        { title: "Konsistent formulering", description: "Standardiser rutiner med Frasebibliotek. Sett inn øvelser og gjentakende klinisk formulering med et kort signal, konsekvent på tvers av pasienter." },
        { title: "Lek-vennlig", description: "Støtter pediatriske og lekbaserte økter. Hold samspillet flytende mens Nora forbereder et utkast du kan ferdigstille rett etter timen." },
        { title: "Full kontroll", description: "Du har full kontroll. Ingenting lagres uten din godkjenning." }
      ]
    },
    trust: {
      title: "Kliniske sikkerhetsmekanismer",
      description: "EU-hostet. Ingen pasientdata brukes til å trene AI-modeller. Ingen automatisk lagring. Du forblir eneste forfatter av journalen."
    },
    testimonial: {
      title: "Dette sier klinikere",
      quotes: [
        "\"Jeg følger med på pasienten, ikke skjermen. Utkastet er klart når vi er ferdige.\"",
        "\"Notatene mine er mer konsistente, særlig ved gjentakende øvelser og språklige prøver.\"",
        "\"Det sparer tid, men viktigst av alt beskytter det oppmerksomheten i timen.\""
      ]
    },
    cta: { button: "Prøv Nora" }
  },
  psychologists: {
    nav: "Psykologer og psykiatere",
    hero: {
      title: "En refleksjonspartner for moderne terapi.",
      description: "Det viktigste arbeidet i terapi skjer i uavbrutt tilstedeværelse. Nora jobber stille i bakgrunnen, støtter dokumentasjonen og ivaretar det terapeutiske rommet og din kliniske tenkning.",
      extendedDescription: ""
    },
    features: {
      heading: "Slik støtter Nora arbeidet ditt",
      items: [
        { title: "Øktopptak", description: "Vær til stede i timen. Samtalen fanges uten at skriving er utgangspunktet." },
        { title: "Strukturerte utkast", description: "Lag journalutkast i din egen struktur og med ditt språk, klare til gjennomgang." },
        { title: "Private notater", description: "Hold terapeutisk refleksjon adskilt fra journalen. Bruk Private notater til tanker, hypoteser og kontekst." },
        { title: "Rask gjennomgang", description: "Fullfør dokumentasjonen på minutter. Generer et utkast umiddelbart etter timen, og rediger og godkjenn." },
        { title: "Full kontroll", description: "Behold full kontroll. Ingenting lagres uten din godkjenning." }
      ]
    },
    trust: {
      title: "Kliniske sikkerhetsmekanismer",
      description: "EU-hostet. Ingen pasientdata brukes til å trene AI-modeller. Ingen automatisk lagring. Ingen kliniske beslutninger tas av systemet. Nora stiller ikke diagnoser eller foreslår behandling."
    },
    testimonial: {
      title: "Dette sier terapeuter",
      quotes: [
        "\"Private notater gjør at jeg kan holde tankene mine adskilt fra journalen.\"",
        "\"Jeg tar ikke med meg dokumentasjonen inn i kvelden lenger.\"",
        "\"Det støtter arbeidsflyten min uten å forstyrre timen.\""
      ]
    },
    cta: { button: "Prøv Nora" }
  },
  physiotherapists: {
    nav: "Fysioterapeuter",
    hero: {
      title: "Hendene dine er til for behandling. La Nora ta seg av skrivebordsarbeidet.",
      description: "Fysioterapi er bevegelsesbasert, men dokumentasjon trekker deg ofte tilbake til tastaturet mellom pasienter. Nora er bygget for hverdagen i en travel klinikk, og gjør muntlige vurderinger og instruksjoner om til strukturert, journalførbar dokumentasjon mens du holder deg i bevegelse.",
      extendedDescription: ""
    },
    features: {
      heading: "Slik støtter Nora arbeidet ditt",
      items: [
        { title: "Håndfri registrering", description: "Registrer funn håndfritt med stemmen under timen, inkludert tester, øvelsesendringer, smerterespons og toleranse." },
        { title: "Strukturerte journalnotater", description: "Motta strukturerte journalutkast automatisk, med funn, vurdering, plan og oppfølging tydelig organisert." },
        { title: "Standardiserte protokoller", description: "Gjenbruk standardoppsett. Lagre vanlige tester, øvelser og instruksjoner med Frasebibliotek." },
        { title: "Fleksible utdata", description: "Generer ekstra utdata ved behov, inkludert besøksoppsummeringer eller henvisninger, basert på samme økt." },
        { title: "Full kontroll", description: "Du har full kontroll. Du gjennomgår og godkjenner hvert notat. Ingenting lagres automatisk." }
      ]
    },
    trust: {
      title: "Kliniske sikkerhetsmekanismer",
      description: "EU-hostet. Ingen pasientdata brukes til å trene AI-modeller. Ingen automatisk lagring. Klinikerstyrt, alltid."
    },
    testimonial: {
      title: "Dette sier kolleger",
      quotes: [
        "\"Jeg blir ferdig med notatene samme dag, ofte mellom pasientene.\"",
        "\"Det passer slik fysioterapitimer faktisk gjennomføres.\"",
        "\"Utkast først, så justerer og signerer jeg.\""
      ]
    },
    cta: { button: "Prøv Nora" }
  },
  generalPractitioners: {
    nav: "Fastleger / leger",
    hero: {
      title: "Mer tid til kliniske beslutninger. Mindre tid på omskriving.",
      description: "Nora lager dokumentasjonsutkast basert på konsultasjonen, slik at du kan holde fokus på pasienten, og deretter gjennomgå og godkjenne det som blir journalført.",
      extendedDescription: "I primærhelsetjenesten er dokumentasjon konstant. Journalnotater, henvisninger, sammendrag og attester. Å føre inn den samme informasjonen på tvers av dokumenter tapper både tid og oppmerksomhet."
    },
    features: {
      heading: "Slik støtter Nora arbeidet ditt",
      items: [
        { title: "Konsultasjonsopptak", description: "Lag journalutkast i din egen stil og tone, med nødvendige detaljer fanget." },
        { title: "Oppfølgingsdokumenter", description: "Opprett oppfølgingsdokumenter umiddelbart. Henvisninger, sammendrag, attester og sykmeldinger kommer fra samme konsultasjon." },
        { title: "Ingen kliniske beslutninger tas av systemet", description: "Nora stiller ikke diagnoser og foreslår ikke behandling." },
        { title: "Full kontroll", description: "Behold full kontroll. Du redigerer og godkjenner. Ingenting lagres automatisk." }
      ]
    },
    trust: {
      title: "Kliniske sikkerhetsmekanismer",
      description: "EU-hostet. Ingen pasientdata brukes til å trene AI-modeller. Ingen automatisk lagring. Klinikerstyrt, alltid."
    },
    testimonial: {
      title: "Dette sier kolleger",
      quotes: [
        "\"Jeg bruker ikke den siste timen av dagen på å ta igjen notater.\"",
        "\"Henvisninger og attester avbryter ikke timeplanen lenger.\"",
        "\"Den lager et utkast. Jeg avgjør hva som er korrekt.\""
      ]
    },
    cta: { button: "Prøv Nora" }
  },
  allSpecialties: {
    nav: "Alle fagområder",
    hero: {
      title: "Den kliniske motoren for moderne praksis.",
      description: "Nora er bygget for klinikere som trenger dokumentasjon som fungerer i reell klinisk hverdag.",
      extendedDescription: "Tydelig struktur, riktige utdata og strenge rammer. Den lager utkast basert på konsultasjonen. Du gjennomgår og godkjenner. Ingenting blir journalført som standard."
    },
    features: {
      heading: "Slik støtter Nora arbeidet ditt",
      items: [
        { title: "Ingen kliniske beslutninger tas av systemet", description: "Gjør konsultasjoner om til strukturerte utkast med SOAP, DAP eller ditt eget format." },
        { title: "Flere utdata", description: "Opprett flere dokumenter fra én økt, inkludert journalnotater, sammendrag, henvisninger og attester." },
        { title: "Private notater", description: "Hold klinisk tenkning adskilt. Private notater støtter refleksjon og kontekst utenfor journalen." },
        { title: "Gjenbrukbart språk", description: "Jobb raskere med gjenbrukbare formuleringer. Standardinstruksjoner og gjentakende språk lagres med Frasebibliotek." }
      ]
    },
    trust: {
      title: "Kliniske sikkerhetsmekanismer",
      description: "Hold deg innenfor tydelige rammer. EU-hostet, ingen rå lyd lagres, ingen pasientdata brukes til å trene AI-modeller, ingen automatisk lagring."
    },
    testimonial: {
      title: "Hvem er det for",
      quotes: [
        "Sykepleiere, ernæringsfysiologer, ergoterapeuter, kiropraktorer, spesialister og alle som dokumenterer samtaler og trenger utkast som er raske å gjennomgå og trygge å bruke."
      ]
    },
    cta: { button: "Prøv Nora" }
  }
};

// Update function
function updateLang(langCode, data) {
  const filePath = path.join(i18nDir, `${langCode}.json`);
  const existing = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  // Update dropdown
  existing.solutions.dropdown = {
    speechTherapists: data.speechTherapists.nav,
    generalPractitioners: data.generalPractitioners.nav,
    psychologists: data.psychologists.nav,
    physiotherapists: data.physiotherapists.nav,
    allSpecialties: data.allSpecialties.nav
  };

  // Update each specialty
  for (const [specKey, specData] of Object.entries(data)) {
    existing.solutions[specKey].hero = specData.hero;
    existing.solutions[specKey].features = specData.features;
    existing.solutions[specKey].trust = specData.trust;
    existing.solutions[specKey].testimonial = specData.testimonial;
    existing.solutions[specKey].cta = specData.cta;

    // Update meta
    existing.solutions[specKey].meta = {
      title: `${specData.nav} - Nordhealth Nora`,
      description: specData.hero.description
    };
  }

  fs.writeFileSync(filePath, JSON.stringify(existing, null, 2) + '\n', 'utf8');
  console.log(`Updated ${langCode}.json`);
}

updateLang('dk', dkData);
updateLang('no', noData);

console.log('Done!');
