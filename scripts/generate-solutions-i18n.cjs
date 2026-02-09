const fs = require('fs');
const path = require('path');

function parseCSV(content) {
  const lines = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < content.length; i++) {
    const char = content[i];
    if (char === '"') {
      inQuotes = !inQuotes;
      current += char;
    } else if (char === '\n' && !inQuotes) {
      if (current.trim()) lines.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  if (current.trim()) lines.push(current);

  return lines.map(line => {
    const result = [];
    let cell = '';
    let inQ = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (c === '"') {
        inQ = !inQ;
      } else if (c === ',' && !inQ) {
        result.push(cell.trim());
        cell = '';
      } else {
        cell += c;
      }
    }
    result.push(cell.trim());
    return result;
  });
}

const csvDir = '/mnt/c/Users/JonatanJansson/Downloads';
const fiCSV = fs.readFileSync(path.join(csvDir, 'Nora Solutions Page - EN-FI.csv'), 'utf8');
const dkCSV = fs.readFileSync(path.join(csvDir, 'Nora Solutions Page - EN-DK.csv'), 'utf8');
const noCSV = fs.readFileSync(path.join(csvDir, 'Nora Solutions Page - EN-NO.csv'), 'utf8');

const fiRows = parseCSV(fiCSV);
const dkRows = parseCSV(dkCSV);
const noRows = parseCSV(noCSV);

// Specialty row ranges (0-indexed)
const ranges = {
  speechTherapists: { start: 0, end: 20 },
  psychologists: { start: 20, end: 39 },
  physiotherapists: { start: 39, end: 58 },
  generalPractitioners: { start: 58, end: 78 },
  allSpecialties: { start: 78, end: 95 }
};

function buildSpecialtyTranslations(rows, range, colIndex) {
  const slice = rows.slice(range.start, range.end);
  const get = (i) => slice[i] ? (slice[i][colIndex] || slice[i][0]) : '';

  // Different specialties have slightly different structures
  // Common pattern:
  // 0: Title (nav label)
  // 1: Hero subtitle
  // 2: Hero description
  // 3: Extended description (or "How Nora supports...")
  // Then features vary

  const title = get(0);
  const heroSubtitle = get(1);
  const heroDescription = get(2);

  // Find "How Nora supports your work" row
  let featuresHeadingIdx = slice.findIndex(r => (r[0] || '').includes('How Nora supports'));
  if (featuresHeadingIdx === -1) featuresHeadingIdx = 3;

  const extendedDescription = featuresHeadingIdx > 3 ? get(3) : '';
  const featuresHeading = get(featuresHeadingIdx);

  // Find Clinical safeguards/trust row
  let trustIdx = slice.findIndex(r => (r[0] || '').toLowerCase().includes('clinical safeguard'));
  if (trustIdx === -1) trustIdx = slice.length - 6;

  // Find testimonial heading
  let testimonialIdx = slice.findIndex(r => (r[0] || '').includes('What ') && (r[0] || '').includes(' say'));
  if (testimonialIdx === -1) testimonialIdx = trustIdx + 2;

  // Find CTA
  let ctaIdx = slice.findIndex(r => (r[0] || '').includes('Try Nora'));
  if (ctaIdx === -1) ctaIdx = slice.length - 1;

  // Extract features (between featuresHeading and trust)
  const features = [];
  for (let i = featuresHeadingIdx + 1; i < trustIdx; i += 2) {
    if (slice[i] && slice[i + 1]) {
      features.push({
        title: slice[i][colIndex] || slice[i][0],
        description: slice[i + 1] ? (slice[i + 1][colIndex] || slice[i + 1][0]) : ''
      });
    }
  }

  // Extract testimonial quotes
  const testimonialQuotes = [];
  for (let i = testimonialIdx + 1; i < ctaIdx; i++) {
    if (slice[i]) {
      const quote = slice[i][colIndex] || slice[i][0];
      if (quote && !quote.includes('Try Nora')) {
        testimonialQuotes.push(quote);
      }
    }
  }

  return {
    nav: title,
    hero: {
      title: heroSubtitle,
      description: heroDescription,
      extendedDescription: extendedDescription
    },
    features: {
      heading: featuresHeading,
      items: features
    },
    trust: {
      title: get(trustIdx),
      description: get(trustIdx + 1)
    },
    testimonial: {
      title: get(testimonialIdx),
      quotes: testimonialQuotes
    },
    cta: {
      button: get(ctaIdx)
    }
  };
}

// Build translations for all languages
const solutions = {
  en: {},
  fi: {},
  dk: {},
  no: {}
};

for (const [key, range] of Object.entries(ranges)) {
  solutions.en[key] = buildSpecialtyTranslations(fiRows, range, 0); // EN from col 0
  solutions.fi[key] = buildSpecialtyTranslations(fiRows, range, 1); // FI from col 1
  solutions.dk[key] = buildSpecialtyTranslations(dkRows, range, 1); // DK from col 1
  solutions.no[key] = buildSpecialtyTranslations(noRows, range, 1); // NO from col 1
}

// Output as JSON
console.log(JSON.stringify(solutions, null, 2));
