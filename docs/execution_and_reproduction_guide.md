# HEDWIG OST — Execution & Reproduction Guide

This document records the complete technical architecture, empirical findings from **Google Flow Music (`flowmusic.app`)**, and step-by-step instructions to reproduce the entire 1,000-track Audio Drama OST Reference Library from scratch.

---

## 1. Architecture Overview

```mermaid
flowchart LR
  MP["Masterplan Spec\n(hedwig_audio_drama_ost_masterplan.md)"] --> GEN["scripts/lint_prompts.py\n1,000 Cues + Strict Prompt Linter"]
  GEN --> JSON["data/catalog_1000.json\n(Checkpointed State)"]
  JSON --> RUN["scripts/flowmusic_batch_runner.js\nDual-Tab Compose Automation"]
  RUN --> FM["Google Flow Music\n(flowmusic.app · Lyria)"]
  FM --> GCS["Public CORS M4A CDN\nstorage.googleapis.com/producer-app-public/clips/<id>.m4a"]
  FM -->|"Scrape song UUID + prompt match"| JSON
  JSON --> TSV["scripts/sync_tsv.py\ndata/hedwig_ost_catalog.tsv"]
  JSON --> WEB["GitHub Pages Static Web App\nindex.html + docs.html"]
  GCS -->|"Direct HTML5 Audio Stream"| WEB
```

### Why Zero-Bloat GitHub Pages Works for 1,000 Tracks
- Hosting 1,000 audio files directly in Git would exceed GitHub Pages' 1 GB soft limit (~2–25 GB depending on format).
- Every track generated on Google Flow Music (`https://www.flowmusic.app/song/<uuid>`) is automatically published to Google Cloud Storage as an auth-free, CORS-enabled (`Access-Control-Allow-Origin: *`), browser-native `audio/mp4` stream:
  ```text
  https://storage.googleapis.com/producer-app-public/clips/<uuid>.m4a
  ```
- Therefore, the GitHub Pages repository stores only the lightweight static web app (`index.html`, `docs.html`, `styles.css`, `app.js`), structured metadata (`catalog_1000.json` ~1.1 MB, `hedwig_ost_catalog.tsv` ~0.9 MB), and documentation/scripts—total repository size **< 3 MB** with instant global streaming and direct `.m4a` download for all 1,000 tracks.

---

## 2. Empirical Findings on Google Flow Music (`flowmusic.app`)

Per Masterplan §8 (*"Do not assume generation tool features without verification"*), all platform behaviors were measured empirically:

1. **Direct Compose Panel vs. Producer Chat:**
   - Sending prompts via Producer Chat invokes an LLM wrapper that rewrites the prompt and takes extra time.
   - Once a session URL (`/session/<uuid>`) exists, opening the right-hand **Compose** panel (`Toggle compose panel`), enabling the **Instrumental** switch (`Toggle instrumental mode`), filling `Sound description`, and clicking `Generate` triggers music generation directly and preserves the exact prompt text on the generated song card.
2. **Exact Prompt-to-Cue Matching:**
   - Because Compose preserves the prompt verbatim on each song card, scraping `a[href*="/song/"]` and matching the quoted cue label (`'<Cue Name>'`) inside the card snippet maps every generated `song_id` back to its exact `cue_id` with 100% accuracy—even when multiple generations finish out of order.
3. **A/B Feedback Dialogs:**
   - Flow Music occasionally returns two takes with `"Which do you prefer?"` (`Choose` → `"Delete the other song?"` → `Keep Both`). Clicking `Choose` + `Keep Both` unlocks the `<a href="/song/<uuid>">` links cleanly.
4. **Credit Cost & Concurrency:**
   - PLUS accounts provide ~10,000+ monthly credits (~10 credits per generation wave / ~5 credits per track).
   - PLUS supports up to 12 concurrent generations per account. Running **2 parallel tabs × 8 tracks per wave (16 tracks/wave, ~1.1s spacing)** yields ~12–16 tracks every ~80–85 seconds (~10–12 tracks/minute) with minimal drops.
5. **Session Cap & Rate Limits (Critical Operational Rules):**
   - **Per-session limit (~100 songs):** After ~100 songs in a single `/session/<uuid>`, Flow Music displays *"This session is too long. Start a fresh one to keep going."* and disables `Generate`. Always rotate to a fresh session around **85–90 songs per tab**.
   - **Conversation creation / burst rate limit (`HTTP 429` / `"Slow down!"`):** Sustained bursts of ~370–400 tracks per account trigger a temporary cooldown (`HTTP 429` on `/__api/conversation` or `"Slow down! Producer is busy helping others, try again in a bit"`). Spreading the 1,000-track run across multiple accounts or across cooldown windows avoids throttling cleanly.

---

## 3. Step-by-Step Reproduction Instructions

### Prerequisites
- Python 3.10+ (for catalog generation & TSV export)
- Node.js 18+ (for live verification)
- Git + GitHub CLI (`gh`) authenticated with `repo` scope
- A Playwright-compatible browser session (e.g., Aside Browser REPL) logged into Google Flow Music (PLUS plan recommended)

### Step 1: Audit & Lint the 1,000-Track Catalog
```bash
python scripts/lint_prompts.py
```
This generates:
- `data/catalog_1000.json`: 800 BGM (`C001`–`C800`) + 200 Stingers (`S001`–`S200`), structured across Phases P1 (70), P2 (+130), P3 (+200), P4 (+350), P5 (+250).
- Runs a strict regex linter verifying **0 forbidden terms** (no instruments, BPM, keys, chords, meters, music genres, or playing techniques) and **0 duplicate keys**.

### Step 2: Lock the Original Master Theme (`M00`)
1. Open Google Flow Music (`https://www.flowmusic.app/`).
2. Submit the `C001` (`M00 — Original Master Theme`) prompt via Chat to establish the anchor track and record its UUID into `C001` in `data/catalog_1000.json`.

### Step 3: Run Dual-Tab Batch Generation
1. Open two tabs on `https://www.flowmusic.app/` in your logged-in Playwright/Aside browser session.
2. Load `scripts/flowmusic_batch_runner.js` in the REPL context (pointing `catPath` to `data/catalog_1000.json`).
3. Call `seedPair()` to create 2 fresh sessions, then run `waveRun(8)` repeatedly until `dom` approaches ~85–90 per tab.
4. Rotate to 2 fresh sessions with `rotateSessions()` every ~175 tracks, checkpointing `catalog_1000.json` automatically after every wave.
5. Continue until `total === 1000`.

### Step 4: Audit, Export TSV, and Verify Live Audio
```bash
python scripts/sync_tsv.py
node scripts/verify_library.mjs
```
Confirm:
- `total: 1000`
- `unique_cues: 1000`
- `unique_songs: 1000` (if any duplicate `song_id` exists, regenerate that single cue)
- Sample/all `.m4a` URLs return `HTTP 200`.

### Step 5: Deploy to GitHub Pages
```bash
git add index.html docs.html styles.css app.js README.md data/ docs/ scripts/
git commit -m "feat: deploy HEDWIG 1,000-track OST Reference Library"
git push origin main
gh api -X POST repos/<owner>/<repo>/pages -f "source[branch]=main" -f "source[path]=/"
```
