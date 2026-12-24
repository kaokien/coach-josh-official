// Builds public/coach-josh-media-kit.pdf from app/ugc/printable-media-kit.tsx.
// Usage: start the site, then `npm run media-kit [-- http://localhost:3000]`.
import { createHash } from 'node:crypto';
import { readFile, stat, writeFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const PDF = 'public/coach-josh-media-kit.pdf';
const SOURCE = 'app/ugc/printable-media-kit.tsx';
const HASH = 'app/ugc/media-kit-source.sha256';
const base = process.argv[2] ?? 'http://localhost:3000';

async function launch() {
  for (const channel of ['chrome', 'msedge', undefined]) {
    try {
      return await chromium.launch({ channel });
    } catch {
      // Try the next browser
    }
  }
  throw new Error('No browser found. Install Chrome or run `npx playwright install chromium`.');
}

const browser = await launch();
try {
  const page = await browser.newPage();
  await page.goto(`${base}/ugc`, { waitUntil: 'load' });
  await page.emulateMedia({ media: 'print' });
  await page.evaluate(async () => {
    document.title = 'Coach Josh Official Sponsor Media Kit';
    await document.fonts.ready;
    await Promise.all([...document.querySelectorAll('.media-kit-print img')].map((img) => img.decode()));
  });

  // Each sheet hides its overflow, so catch copy that no longer fits
  const spills = await page.$$eval('.media-kit-print > section', (sheets) =>
    sheets.map((sheet) => sheet.scrollHeight - sheet.clientHeight),
  );
  if (spills.length !== 2 || spills.some((px) => px > 1)) {
    throw new Error(`Expected 2 sheets that fit; overflow in px: ${spills.join(', ')}`);
  }

  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true });
  const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g)?.length;
  if (pages !== 2) throw new Error(`Expected 2 pages, got ${pages}`);
  await writeFile(PDF, pdf);

  // Lets the tests notice when the component changes but the PDF was not rebuilt
  const source = (await readFile(SOURCE, 'utf8')).replace(/\r\n/g, '\n');
  await writeFile(HASH, `${createHash('sha256').update(source).digest('hex')}\n`);
  console.log(`${PDF}: ${pages} pages, ${Math.round((await stat(PDF)).size / 1024)} KB`);
} finally {
  await browser.close();
}
