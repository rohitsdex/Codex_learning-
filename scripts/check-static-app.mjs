import { readFileSync } from 'node:fs';

const requiredFiles = ['index.html', 'src/styles.css', 'src/app.js', 'docs/contextos-prd-summary.md'];
const requiredCopy = ['ContextOS', 'Gmail', 'Calendar', 'Jira', 'GitHub', 'No covert recording'];

for (const file of requiredFiles) {
  readFileSync(file, 'utf8');
}

const html = readFileSync('index.html', 'utf8');
for (const copy of requiredCopy) {
  if (!html.includes(copy)) {
    throw new Error(`Missing required copy in index.html: ${copy}`);
  }
}

console.log('Static ContextOS prototype passed content checks.');
