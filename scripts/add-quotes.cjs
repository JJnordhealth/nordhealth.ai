const fs = require('fs');
const path = require('path');

const i18nDir = path.join(__dirname, '..', 'src', 'i18n');
const languages = ['en', 'fi', 'dk', 'no'];
const specialties = ['speechTherapists', 'generalPractitioners', 'psychologists', 'physiotherapists'];

for (const lang of languages) {
  const filePath = path.join(i18nDir, `${lang}.json`);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  for (const spec of specialties) {
    if (data.solutions[spec]?.testimonial?.quotes) {
      data.solutions[spec].testimonial.quotes = data.solutions[spec].testimonial.quotes.map(quote => {
        // Remove existing quote characters (both straight and curly)
        let cleaned = quote.replace(/^[""\u201C\u201D]+/, '').replace(/[""\u201C\u201D]+$/, '').trim();
        // Add curly quotes
        return '"' + cleaned + '"';
      });
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
  console.log(`Added quotes to ${lang}.json`);
}

console.log('Done!');
