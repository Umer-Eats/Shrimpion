import { existsSync, readFileSync, writeFileSync } from 'node:fs';
const root = new URL('../node_modules/.cache/card-images/', import.meta.url);
const read = name => JSON.parse(readFileSync(new URL(name + '.json', root), 'utf8'));
const output = new URL('media-credits.json', root);
const credits = existsSync(output) ? JSON.parse(readFileSync(output, 'utf8')) : {};
const pages = read('lead-pages-v2');
const info = { ...read('fileinfo'), ...read('lead-files-v1') };
const unresolved = read('unresolved-card-photos').filter(row => ['movies', 'music', 'literature'].includes(row.category));
const files = [...new Set(unresolved.flatMap(row => row.candidates.map(title => pages[title]?.file)))]
  .filter(file => file && info[file]?.u && !info[file].a && !(file in credits));
const clean = raw => raw.replace(/<!--[^]*?-->/g, '').replace(/\[\[(?:[^|\]]+\|)?([^\]]+)\]\]/g, '$1')
  .replace(/<[^>]+>/g, '').replace(/''+/g, '').replace(/\s+/g, ' ').trim();
let next = 0, done = 0;
await Promise.all(Array.from({ length: 3 }, async () => {
  while (next < files.length) {
    const batch = files.slice(next, next += 40);
    try {
      const query = new URLSearchParams({ action: 'query', format: 'json', formatversion: 2, prop: 'revisions', titles: batch.join('|'), rvprop: 'content', rvslots: 'main' });
      const response = await fetch('https://en.wikipedia.org/w/api.php?' + query, { signal: AbortSignal.timeout(15000) });
      if (!response.ok) continue;
      const result = await response.json();
      for (const page of result.query?.pages || []) {
        const text = page.revisions?.[0]?.slots?.main?.content || '';
        let credit = null;
        for (const field of ['Author', 'Artist', 'Owner', 'Publisher', 'Distributor', 'Record_label']) {
          const value = clean(text.match(new RegExp('\\|\\s*' + field + '\\s*=([^\\n\\r]+)', 'i'))?.[1] || '');
          if (!value || value.length > 130 || /unknown|not (?:known|identified)|could be|obtained from|^https?:|\[|\{|\}|\|/i.test(value)) continue;
          credit = `${field.replaceAll('_', ' ')}: ${value}`;
          break;
        }
        credits[page.title] = credit ? { ...info[page.title], a: credit } : null;
      }
      writeFileSync(output, JSON.stringify(credits));
      console.log(`${done += batch.length}/${files.length} media source credits checked`);
    } catch (error) { console.warn(error.message); }
  }
}));
console.log(`${Object.values(credits).filter(Boolean).length} explicitly named media credits saved`);
