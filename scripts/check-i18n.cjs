const en = require('../src/i18n/en.json');
const fi = require('../src/i18n/fi.json');
const dk = require('../src/i18n/dk.json');
const no = require('../src/i18n/no.json');

const specialties = ['speechTherapists', 'generalPractitioners', 'psychologists', 'physiotherapists', 'allSpecialties'];
const langs = {fi, dk, no};

console.log('=== Checking testimonial quotes ===\n');
for (const spec of specialties) {
  const enQuotes = en.solutions[spec]?.testimonial?.quotes || [];
  console.log(spec + ' EN quotes: ' + enQuotes.length);
  enQuotes.forEach((q, i) => console.log('  [' + i + '] ' + q.substring(0, 60) + (q.length > 60 ? '...' : '')));

  for (const [lang, data] of Object.entries(langs)) {
    const quotes = data.solutions[spec]?.testimonial?.quotes || [];
    console.log('  ' + lang.toUpperCase() + ': ' + quotes.length + ' quotes');
    if (quotes.length !== enQuotes.length) {
      console.log('    WARNING: Quote count mismatch!');
    }
    quotes.forEach((q, i) => {
      if (q.length > 200) {
        console.log('    Quote ' + i + ' very long (' + q.length + ' chars) - possibly merged');
      }
    });
  }
  console.log('');
}

console.log('=== Checking CTA buttons ===\n');
for (const spec of specialties) {
  const enCta = en.solutions[spec]?.cta?.button || '';
  console.log(spec);
  console.log('  EN: "' + enCta + '" (' + enCta.length + ')');
  for (const [lang, data] of Object.entries(langs)) {
    const cta = data.solutions[spec]?.cta?.button || '';
    console.log('  ' + lang.toUpperCase() + ': "' + cta + '" (' + cta.length + ')');
  }
  console.log('');
}

console.log('=== Checking feature items count ===\n');
for (const spec of specialties) {
  const enItems = en.solutions[spec]?.features?.items || [];
  console.log(spec + ' EN features: ' + enItems.length);
  for (const [lang, data] of Object.entries(langs)) {
    const items = data.solutions[spec]?.features?.items || [];
    if (items.length !== enItems.length) {
      console.log('  ' + lang.toUpperCase() + ': ' + items.length + ' - MISMATCH!');
    }
  }
}
