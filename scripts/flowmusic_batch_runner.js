/**
 * HEDWIG OST Master Library — Google Flow Music Dual-Tab Batch Runner
 *
 * Designed for Playwright / Aside Browser REPL with 2 logged-in tabs on https://www.flowmusic.app/.
 * Automates:
 *   1. Muting audio playback during batch generation
 *   2. Seeding fresh sessions (rotating every ~85-90 songs per tab to stay under Flow Music's ~100-song session cap)
 *   3. Direct Compose panel submission with Instrumental mode enabled
 *   4. Resolving A/B preference dialogs ("Choose" -> "Keep Both")
 *   5. Matching generated song UUIDs back to exact cue_ids via quoted cue labels
 *   6. Checkpointing data/catalog_1000.json after every wave
 *
 * Usage inside Playwright / Aside REPL:
 *   - Load `cat` from `data/catalog_1000.json`
 *   - Attach `tab1` and `tab2` to two Google Flow Music tabs
 *   - Call `await rotateSessions(tab1, tab2, cat, catPath, 'account_label')`
 *   - Call `await waveRun(tab1, tab2, cat, catPath, 'account_label', 8)` repeatedly
 */

export const muteAudioScript = () => {
  if (!window.__hedwigMuted) {
    window.__hedwigMuted = true;
    const origPlay = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      this.muted = true;
      this.volume = 0;
      return origPlay.apply(this, arguments);
    };
    document.querySelectorAll('audio,video').forEach((m) => {
      m.muted = true;
      m.volume = 0;
    });
  }
};

export function extractCueKey(item) {
  const m = item.prompt_en.match(/'([^']+)'/);
  return m ? `'${m[1]}'` : item.prompt_en.slice(0, 60);
}

export function recordTrack(cat, cueId, songId, account) {
  const it = cat.find((x) => x.cue_id === cueId);
  if (!it) return;
  it.song_id = songId;
  it.song_url = `https://www.flowmusic.app/song/${songId}`;
  it.audio_url = `https://storage.googleapis.com/producer-app-public/clips/${songId}.m4a`;
  it.account = account;
  it.review_status = 'GENERATED';
}

export async function openComposePanel(pg, sleep) {
  const isOpen = await pg.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) => x.textContent?.trim() === 'Generate');
    if (!b) return false;
    const r = b.getBoundingClientRect();
    return r.width > 0 && r.x >= 0 && r.x < window.innerWidth;
  });
  if (!isOpen) {
    const toggle = pg.locator('button[aria-label="Toggle compose panel"]');
    if ((await toggle.count()) > 0) {
      await toggle.click();
      await sleep(500);
    }
  }
  const inst = pg.locator('button[role="switch"][aria-label="Toggle instrumental mode"]');
  if ((await inst.count()) > 0 && (await inst.getAttribute('aria-checked')) !== 'true') {
    await inst.click();
    await sleep(200);
  }
}

export async function resolveABDialogs(pg, sleep) {
  for (let i = 0; i < 10; i++) {
    try {
      const chooseBtn = pg.locator('button:has-text("Choose"):not([disabled])').first();
      if ((await chooseBtn.count()) > 0) {
        await chooseBtn.click({ timeout: 2000 });
        await sleep(400);
        const keepBtn = pg.locator('button:has-text("Keep Both"):not([disabled])');
        if ((await keepBtn.count()) > 0) {
          await keepBtn.click({ timeout: 2000 });
          await sleep(400);
        }
      } else {
        break;
      }
    } catch {
      break;
    }
  }
}

export async function scrapeSongs(pg) {
  return await pg.evaluate(() => {
    const results = [];
    for (const a of document.querySelectorAll('a[href*="/song/"]')) {
      const m = a.href.match(/\/song\/([a-f0-9-]+)/);
      if (!m) continue;
      const card = a.closest('button, div[role="button"], li, article') || a.parentElement?.parentElement;
      results.push({ id: m[1], snippet: (card ? card.innerText : a.textContent)?.slice(0, 220) });
    }
    return results;
  });
}

export async function submitBatchOnTab(pg, items, sleep) {
  for (const it of items) {
    await openComposePanel(pg, sleep);
    await pg.locator('[aria-label="Sound description"]').fill(it.prompt_en);
    await sleep(120);
    const btn = pg.locator('button:has-text("Generate")').last();
    for (let w = 0; w < 8; w++) {
      if (!(await btn.isDisabled())) break;
      await sleep(500);
    }
    if (!(await btn.isDisabled())) await btn.click();
    await sleep(1100);
  }
}
