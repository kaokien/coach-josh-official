import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('media kit PDF', () => {
  const pdf = readFileSync('public/coach-josh-media-kit.pdf').toString('latin1');

  it('is exactly two pages', () => {
    expect(pdf.match(/\/Type\s*\/Page\b(?!s)/g)).toHaveLength(2);
  });

  it('was rebuilt after the last change to the kit (run `npm run media-kit` if this fails)', () => {
    const source = readFileSync('app/ugc/printable-media-kit.tsx', 'utf8').replace(/\r\n/g, '\n');
    const built = readFileSync('app/ugc/media-kit-source.sha256', 'utf8').trim();
    expect(createHash('sha256').update(source).digest('hex')).toBe(built);
  });
});
