const fs = require('fs');
const path = require('path');

// Read the generated solutions data
const solutionsData = JSON.parse(fs.readFileSync('/tmp/solutions-i18n.json', 'utf8'));

const i18nDir = path.join(__dirname, '..', 'src', 'i18n');
const languages = ['en', 'fi', 'dk', 'no'];

for (const lang of languages) {
  const filePath = path.join(i18nDir, `${lang}.json`);
  const existing = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  // Build new solutions object with both nav dropdown labels and page-specific content
  const newSolutions = {
    // Nav dropdown items
    dropdown: {
      speechTherapists: solutionsData[lang].speechTherapists.nav,
      generalPractitioners: solutionsData[lang].generalPractitioners.nav,
      psychologists: solutionsData[lang].psychologists.nav,
      physiotherapists: solutionsData[lang].physiotherapists.nav,
      allSpecialties: solutionsData[lang].allSpecialties.nav
    },
    // Page content for each specialty
    speechTherapists: {
      meta: {
        title: `${solutionsData[lang].speechTherapists.nav} - Nordhealth Nora`,
        description: solutionsData[lang].speechTherapists.hero.description
      },
      hero: solutionsData[lang].speechTherapists.hero,
      features: solutionsData[lang].speechTherapists.features,
      trust: solutionsData[lang].speechTherapists.trust,
      testimonial: solutionsData[lang].speechTherapists.testimonial,
      cta: solutionsData[lang].speechTherapists.cta
    },
    generalPractitioners: {
      meta: {
        title: `${solutionsData[lang].generalPractitioners.nav} - Nordhealth Nora`,
        description: solutionsData[lang].generalPractitioners.hero.description
      },
      hero: solutionsData[lang].generalPractitioners.hero,
      features: solutionsData[lang].generalPractitioners.features,
      trust: solutionsData[lang].generalPractitioners.trust,
      testimonial: solutionsData[lang].generalPractitioners.testimonial,
      cta: solutionsData[lang].generalPractitioners.cta
    },
    psychologists: {
      meta: {
        title: `${solutionsData[lang].psychologists.nav} - Nordhealth Nora`,
        description: solutionsData[lang].psychologists.hero.description
      },
      hero: solutionsData[lang].psychologists.hero,
      features: solutionsData[lang].psychologists.features,
      trust: solutionsData[lang].psychologists.trust,
      testimonial: solutionsData[lang].psychologists.testimonial,
      cta: solutionsData[lang].psychologists.cta
    },
    physiotherapists: {
      meta: {
        title: `${solutionsData[lang].physiotherapists.nav} - Nordhealth Nora`,
        description: solutionsData[lang].physiotherapists.hero.description
      },
      hero: solutionsData[lang].physiotherapists.hero,
      features: solutionsData[lang].physiotherapists.features,
      trust: solutionsData[lang].physiotherapists.trust,
      testimonial: solutionsData[lang].physiotherapists.testimonial,
      cta: solutionsData[lang].physiotherapists.cta
    },
    allSpecialties: {
      meta: {
        title: `${solutionsData[lang].allSpecialties.nav} - Nordhealth Nora`,
        description: solutionsData[lang].allSpecialties.hero.description
      },
      hero: solutionsData[lang].allSpecialties.hero,
      features: solutionsData[lang].allSpecialties.features,
      trust: solutionsData[lang].allSpecialties.trust,
      testimonial: solutionsData[lang].allSpecialties.testimonial,
      cta: solutionsData[lang].allSpecialties.cta
    },
    // Keep common trust badges (from existing)
    trustBadges: existing.solutions?.trust?.badges || {
      euHosted: lang === 'en' ? 'EU-hosted' : (lang === 'fi' ? 'Ylläpito EU-alueella' : (lang === 'dk' ? 'Hosted i EU' : 'EU-hostet')),
      gdpr: lang === 'en' ? 'GDPR compliant' : (lang === 'fi' ? 'GDPR-yhteensopiva' : (lang === 'dk' ? 'GDPR-kompatibel' : 'GDPR-kompatibel')),
      noAudio: lang === 'en' ? 'No audio stored' : (lang === 'fi' ? 'Ääntä ei tallenneta' : (lang === 'dk' ? 'Ingen lyd gemt' : 'Ingen lyd lagret')),
      noTraining: lang === 'en' ? 'No training on patient data' : (lang === 'fi' ? 'Potilastietoja ei käytetä kouluttamiseen' : (lang === 'dk' ? 'Ingen træning på patientdata' : 'Ingen trening på pasientdata')),
      clinicallyValidated: lang === 'en' ? 'Clinically validated' : (lang === 'fi' ? 'Kliinisesti validoitu' : (lang === 'dk' ? 'Klinisk valideret' : 'Klinisk validert'))
    }
  };

  // Replace the solutions object
  existing.solutions = newSolutions;

  // Write back
  fs.writeFileSync(filePath, JSON.stringify(existing, null, 2) + '\n', 'utf8');
  console.log(`Updated ${lang}.json`);
}

console.log('Done!');
