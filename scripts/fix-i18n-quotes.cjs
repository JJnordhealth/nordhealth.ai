const fs = require('fs');
const path = require('path');

const i18nDir = path.join(__dirname, '..', 'src', 'i18n');

// Proper quotes from CSVs - without the fancy quote characters
const fixes = {
  en: {
    speechTherapists: {
      quotes: [
        "I'm watching the client, not the screen. The draft is there when we finish.",
        "My notes are more consistent, especially for repeated exercises and language samples.",
        "It saves time, but more importantly it protects attention during the session."
      ]
    },
    psychologists: {
      quotes: [
        "Private Notes lets me keep my thinking separate from the official note.",
        "I don't carry documentation into the evening anymore.",
        "It supports my workflow without intruding on the session."
      ]
    },
    physiotherapists: {
      quotes: [
        "I finish notes the same day, usually between patients.",
        "It fits how physio sessions actually work.",
        "Draft first, then I adjust and sign."
      ]
    },
    allSpecialties: {
      testimonialTitle: "Who it's for",
      quotes: ["Nurses, nutritionists, occupational therapists, chiropractors, specialists, and anyone who documents conversations and needs drafts that are fast to review and safe to use."],
      ctaButton: "Try Nora"
    }
  },
  fi: {
    speechTherapists: {
      quotes: [
        "Seuraan asiakasta, en näyttöä. Luonnos on valmis, kun lopetamme.",
        "Kirjaukseni ovat johdonmukaisempia, erityisesti toistuvien harjoitusten ja kielellisen sisällön osalta.",
        "Se säästää aikaa, mutta mikä tärkeämpää, se suojaa keskittymistäni istunnon aikana."
      ]
    },
    psychologists: {
      quotes: [
        "Yksityisten muistiinpanojen avulla voin pitää ajatteluni erillään virallisesta kirjauksesta.",
        "En enää kanna dokumentointia mukanani iltaan asti.",
        "Se tukee työnkulkuani häiritsemättä istuntoa."
      ]
    },
    physiotherapists: {
      quotes: [
        "Viimeistelen kirjaukset samana päivänä, yleensä potilaiden välissä.",
        "Se sopii siihen, miten fysioterapiaistunnot todellisuudessa toimivat.",
        "Ensin luonnos, sitten muokkaus ja allekirjoitus."
      ]
    },
    allSpecialties: {
      testimonialTitle: "Kenelle se on tarkoitettu",
      quotes: ["Sairaanhoitajille, ravitsemusterapeuteille, toimintaterapeuteille, kiropraktikoille, lääkäreille ja kaikille, jotka dokumentoivat keskusteluja ja tarvitsevat kirjauksia, jotka ovat nopeita tarkistaa ja turvallisia käyttää."],
      ctaButton: "Kokeile Noraa"
    }
  },
  dk: {
    speechTherapists: {
      quotes: [
        "Jeg ser på klienten, ikke på skærmen. Udkastet er der, når vi er færdige.",
        "Mine noter er mere ensartede, især for gentagne øvelser og sprogprøver.",
        "Det sparer tid, men endnu vigtigere beskytter det opmærksomheden under sessionen."
      ]
    },
    psychologists: {
      quotes: [
        "Private Noter lader mig holde mine tanker adskilt fra den officielle note.",
        "Jeg tager ikke længere dokumentation med hjem om aftenen.",
        "Det understøtter min arbejdsgang uden at forstyrre sessionen."
      ]
    },
    physiotherapists: {
      quotes: [
        "Jeg færdiggør noter samme dag, som regel mellem patienter.",
        "Det passer til, hvordan fysioterapisessioner rent faktisk fungerer.",
        "Først udkast, så justerer og underskriver jeg."
      ]
    },
    allSpecialties: {
      testimonialTitle: "Hvem det er til",
      quotes: ["Sygeplejersker, diætister, ergoterapeuter, kiropraktorer, speciallæger og alle andre, der dokumenterer samtaler og har brug for udkast, der er hurtige at gennemse og sikre at bruge."],
      ctaButton: "Prøv Nora"
    }
  },
  no: {
    speechTherapists: {
      quotes: [
        "Jeg ser på klienten, ikke skjermen. Utkastet er der når vi er ferdige.",
        "Notatene mine er mer konsistente, spesielt for gjentatte øvelser og språkprøver.",
        "Det sparer tid, men enda viktigere beskytter det oppmerksomheten under økten."
      ]
    },
    psychologists: {
      quotes: [
        "Private notater lar meg holde tankene mine adskilt fra det offisielle notatet.",
        "Jeg tar ikke lenger med dokumentasjon hjem om kvelden.",
        "Det støtter arbeidsflyten min uten å forstyrre økten."
      ]
    },
    physiotherapists: {
      quotes: [
        "Jeg fullfører notater samme dag, vanligvis mellom pasienter.",
        "Det passer til hvordan fysioterapiøkter faktisk fungerer.",
        "Først utkast, så justerer og signerer jeg."
      ]
    },
    allSpecialties: {
      testimonialTitle: "Hvem det er for",
      quotes: ["Sykepleiere, ernæringsfysiologer, ergoterapeuter, kiropraktorer, spesialister og alle som dokumenterer samtaler og trenger utkast som er raske å gjennomgå og trygge å bruke."],
      ctaButton: "Prøv Nora"
    }
  }
};

for (const [lang, langFixes] of Object.entries(fixes)) {
  const filePath = path.join(i18nDir, `${lang}.json`);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  for (const [specialty, fix] of Object.entries(langFixes)) {
    if (data.solutions[specialty]) {
      if (fix.quotes) {
        data.solutions[specialty].testimonial.quotes = fix.quotes;
      }
      if (fix.testimonialTitle) {
        data.solutions[specialty].testimonial.title = fix.testimonialTitle;
      }
      if (fix.ctaButton) {
        data.solutions[specialty].cta.button = fix.ctaButton;
      }
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
  console.log(`Fixed ${lang}.json`);
}

console.log('Done!');
