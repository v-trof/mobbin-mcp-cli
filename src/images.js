import { appendFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const PARALLEL = 6;
const TYPES = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' };

// Records with an image, at any depth: screens and sections are flat, a flow holds its screens.
export function findImages(value, parent = {}) {
  if (Array.isArray(value)) return value.flatMap((item) => findImages(item, parent));
  if (!value || typeof value !== 'object') return [];
  const own = {
    app: value.app_name ?? value.site_name ?? parent.app,
    mobbin_url: value.mobbin_url ?? parent.mobbin_url,
    id: value.id ?? parent.id
  };
  const nested = Object.values(value).flatMap((item) => (item && typeof item === 'object' ? findImages(item, own) : []));
  return typeof value.image_url === 'string' ? [{ ...own, image_url: value.image_url }, ...nested] : nested;
}

const slug = (text) => String(text ?? 'app').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'app';

async function readIndex(file) {
  try { return (await readFile(file, 'utf8')).split('\n').filter(Boolean).map((line) => JSON.parse(line)); }
  catch (error) { if (error.code === 'ENOENT') return []; throw error; }
}

/** Downloads the full-size images that are not in the folder yet. Image hosts never get the Mobbin token. */
export async function saveImages(payload, { dir, query, fetchImpl = globalThis.fetch }) {
  await mkdir(dir, { recursive: true });
  const index = path.join(dir, 'index.jsonl');
  const known = new Set((await readIndex(index)).map(({ key }) => key));
  const keyOf = ({ image_url }) => { const url = new URL(image_url); return `${url.origin}${url.pathname}`; };
  const wanted = [...new Map(findImages(payload).map((image) => [keyOf(image), image])).entries()].filter(([key]) => !known.has(key));
  const saved = [];
  const failed = [];
  let number = known.size;
  const queue = wanted.map(([key, image]) => ({ key, image, name: `${String(++number).padStart(3, '0')}-${slug(image.app)}` }));
  const work = async () => {
    for (let job = queue.shift(); job; job = queue.shift()) {
      const { key, image, name } = job;
      try {
        const response = await fetchImpl(image.image_url);
        const extension = TYPES[(response.headers.get('content-type') ?? '').split(';')[0]];
        if (!response.ok || !extension) throw new Error(response.ok ? 'not an image' : `HTTP ${response.status}`);
        const file = `${name}.${extension}`;
        await writeFile(path.join(dir, file), Buffer.from(await response.arrayBuffer()));
        const record = { file, app: image.app, query, mobbin_url: image.mobbin_url, id: image.id, key };
        await appendFile(index, `${JSON.stringify(record)}\n`);
        saved.push(record);
      } catch (error) {
        failed.push({ app: image.app, mobbin_url: image.mobbin_url, reason: error.message });
      }
    }
  };
  await Promise.all(Array.from({ length: PARALLEL }, work));
  return { saved: saved.sort((a, b) => a.file.localeCompare(b.file)), failed, had: known.size };
}
