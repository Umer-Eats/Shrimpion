import { existsSync, readFileSync, writeFileSync } from 'node:fs';
const here = new URL('./', import.meta.url);
const output = new URL('../node_modules/.cache/card-images/override-image-checks.json', import.meta.url);
const checks = existsSync(output) ? JSON.parse(readFileSync(output, 'utf8')) : {};
const images = new Map();
for (const file of ['card-image-web-matches.json','card-image-reviewed-web.json']) {
  for (const picture of Object.values(JSON.parse(readFileSync(new URL(file, here), 'utf8')))) images.set(picture.u, picture);
}
let next = 0;
const entries = [...images.values()];
await Promise.all(Array.from({ length: 3 }, async () => {
 while (next < entries.length) {
  const picture = entries[next++];
  if (checks[picture.u]?.ok && !process.argv.includes('--refresh')) continue;
  try {
   const response = await fetch(picture.u, { signal: AbortSignal.timeout(12000) });
   let type = response.headers.get('content-type') || '';
   // Some publishers omit Content-Type on valid images. Check file signatures
   // rather than rejecting those files or accepting a successful HTML response.
   const reader = response.body?.getReader();
   const chunk = await reader?.read();
   const bytes = chunk?.value || new Uint8Array();
   const head = Buffer.from(bytes.subarray(0, 512));
   if (!type.startsWith('image/')) {
    if (head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff) type = 'image/jpeg';
    else if (head.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) type = 'image/png';
    else if (/^GIF8[79]a/.test(head.toString('ascii'))) type = 'image/gif';
    else if (head.subarray(0, 4).toString() === 'RIFF' && head.subarray(8, 12).toString() === 'WEBP') type = 'image/webp';
    else if (/<svg\b/i.test(head.toString())) type = 'image/svg+xml';
   }
   checks[picture.u] = { status: response.status, ok: response.ok && type.startsWith('image/'), type };
   await reader?.cancel();
  } catch (error) { checks[picture.u] = { status: 0, ok: false, error: error.message }; }
  writeFileSync(output, JSON.stringify(checks));
  console.log(checks[picture.u].status, picture.s);
 }
}));
console.log(JSON.stringify({ checked: images.size, usable: entries.filter(image => checks[image.u]?.ok).length,
 blocked: entries.filter(image => [403,404,410].includes(checks[image.u]?.status)).map(image => ({ source: image.p, image: image.u })) }, null, 2));
