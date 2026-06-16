import { readFileSync } from 'node:fs';

const requiredFiles = ['index.html', 'src/styles.css', 'src/app.js', 'docs/contextos-prd-summary.md', 'docs/prototype-output.md', 'README.md'];
const requiredCopy = ['ContextOS', 'Gmail', 'Calendar', 'Jira', 'GitHub', 'No covert recording'];
const requiredOutputCopy = ['Project Atlas', 'Payments Retry Design Review', 'Connectors → Async ingestion'];

for (const file of requiredFiles) {
  readFileSync(file, 'utf8');
}

const html = readFileSync('index.html', 'utf8');
for (const copy of requiredCopy) {
  if (!html.includes(copy)) {
    throw new Error(`Missing required copy in index.html: ${copy}`);
  }
}

const output = readFileSync('docs/prototype-output.md', 'utf8');
for (const copy of requiredOutputCopy) {
  if (!output.includes(copy)) {
    throw new Error(`Missing required copy in docs/prototype-output.md: ${copy}`);
  }
}

console.log('Static ContextOS prototype passed content and output checks.');
