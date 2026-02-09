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
const fiRows = parseCSV(fiCSV);

console.log('=== Full row list (EN-FI) ===');
fiRows.forEach((row, i) => {
  const text = row[0] || '';
  console.log(i + ': ' + text.substring(0, 60));
});
