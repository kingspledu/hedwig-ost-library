#!/usr/bin/env node
/**
 * HEDWIG OST Master Library — Integrity & Live Stream Verifier
 * Usage:
 *   node scripts/verify_library.mjs                # verify local data/catalog_1000.json + sample HEAD checks
 *   node scripts/verify_library.mjs --all          # HEAD check all 1,000 audio URLs (concurrency 20)
 *   node scripts/verify_library.mjs --live         # fetch live JSON from GitHub Pages
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const args = new Set(process.argv.slice(2));
const LIVE_URL = 'https://kingspledu.github.io/hedwig-ost-library/data/catalog_1000.json';

async function loadCatalog() {
  if (args.has('--live')) {
    const res = await fetch(`${LIVE_URL}?v=${Date.now()}`);
    if (!res.ok) throw new Error(`Failed to fetch live catalog: HTTP ${res.status}`);
    return await res.json();
  }
  const p = path.resolve(__dirname, '../data/catalog_1000.json');
  return JSON.parse(await fs.readFile(p, 'utf-8'));
}

async function headCheck(item) {
  const res = await fetch(item.audio_url, { method: 'HEAD' });
  return {
    cue_id: item.cue_id,
    status: res.status,
    bytes: Number(res.headers.get('content-length') || 0),
    type: res.headers.get('content-type') || '',
  };
}

async function main() {
  const data = await loadCatalog();
  const uniqueCues = new Set(data.map(x => x.cue_id));
  const songIds = data.map(x => x.song_id).filter(Boolean);
  const uniqueSongs = new Set(songIds);
  const bgmCount = data.filter(x => x.type === 'BGM').length;
  const stgCount = data.filter(x => x.type === 'STINGER').length;

  console.log('=== CATALOG INTEGRITY ===');
  console.log(`Total entries : ${data.length}`);
  console.log(`Unique cues   : ${uniqueCues.size}`);
  console.log(`BGM / Stinger : ${bgmCount} / ${stgCount}`);
  console.log(`With song_id  : ${songIds.length}`);
  console.log(`Unique songs  : ${uniqueSongs.size}`);

  if (uniqueCues.size !== 1000 || uniqueSongs.size !== 1000) {
    console.error('FAIL: Expected 1,000 unique cues and 1,000 unique songs.');
    process.exit(1);
  }

  const targets = args.has('--all')
    ? data
    : ['C001', 'C050', 'C250', 'C500', 'C678', 'C800', 'S001', 'S100', 'S197', 'S200']
        .map(id => data.find(x => x.cue_id === id))
        .filter(Boolean);

  console.log(`\n=== STREAM CHECK (${targets.length} URLs) ===`);
  let ok = 0;
  let fail = 0;
  const concurrency = 20;
  for (let i = 0; i < targets.length; i += concurrency) {
    const chunk = targets.slice(i, i + concurrency);
    const results = await Promise.all(chunk.map(headCheck));
    for (const r of results) {
      if (r.status === 200) ok++;
      else { fail++; console.error(`FAIL ${r.cue_id}: HTTP ${r.status}`); }
      if (!args.has('--all')) {
        console.log(`${r.cue_id}  HTTP ${r.status}  ${(r.bytes / 1024 / 1024).toFixed(2)} MB  ${r.type}`);
      }
    }
  }
  console.log(`\nResult: ${ok}/${targets.length} HTTP 200 OK (${fail} failed)`);
  if (fail > 0) process.exit(1);
}

main().catch(err => { console.error(err); process.exit(1); });
