# HEDWIG — Audio Drama OST Master Reference Library (1,000 Cues)

> **Live Web App:** [https://kingspledu.github.io/hedwig-ost-library/](https://kingspledu.github.io/hedwig-ost-library/)  
> **Docs & Reproduction Hub:** [https://kingspledu.github.io/hedwig-ost-library/docs.html](https://kingspledu.github.io/hedwig-ost-library/docs.html)

A complete **1,000-track** reusable Audio Drama OST Master Reference Library (`800 BGM Cues C001–C800` + `200 Short Stingers S001–S200`), built on an original narrative master theme (`M00`) inspired aesthetically by *Hedwig's Theme* (`R00` reference only; original `M00` rights path), generated via **Google Flow Music (Lyria)** and deployed as a zero-backend static web archive on **GitHub Pages**.

## Highlights

- **1,000 / 1,000 Unique Tracks Live:** Every single cue has a unique Google Flow Music song UUID and a publicly streamable, CORS-enabled `.m4a` audio URL (`https://storage.googleapis.com/producer-app-public/clips/<song_id>.m4a`).
- **Masterplan-Compliant Prompts (0 Lint Violations):** All 1,000 prompts are strictly emotion- and narrative-driven—no instrument names, BPM, keys, chords, meters, music genres, or playing techniques—and strictly instrumental (`No vocals, lyrics, spoken words, or dialogue. Instrumental underscore for audio drama.`).
- **Interactive Reference Studio (`index.html`):** Instant search, multi-facet filtering (Type, Phase P1–P5, 21+ Families, Identity Level I1–I3, 15 Variants, Intensity 1–5), built-in HTML5 audio player, one-click **M00 A/B comparison**, prompt copy, direct `.m4a` download, and full JSON/TSV export.
- **Full Reproducibility (`docs/` & `scripts/`):** Includes the original masterplan, execution & reproduction guide, production verification report, catalog generator + linter, TSV exporter, Playwright/Aside batch runner, and live integrity verifier.

## Repository Structure

```text
hedwig-ost-library/
├── index.html                                # Interactive 1,000-track OST Reference Studio
├── docs.html                                 # Web-browsable Documentation & Reproduction Hub
├── styles.css                                # Studio dark/gold theme stylesheet
├── app.js                                    # Catalog search, filter, player & M00 A/B engine
├── README.md                                 # Project overview & quickstart
├── data/
│   ├── catalog_1000.json                     # Complete 1,000-track metadata + live audio URLs
│   └── hedwig_ost_catalog.tsv                # Masterplan §11 25-column TSV catalog
├── docs/
│   ├── hedwig_audio_drama_ost_masterplan.md  # Original OST Masterplan specification
│   ├── execution_and_reproduction_guide.md   # Architecture, Flow Music findings & repro steps
│   └── production_report.md                  # Final 1,000-track audit & verification report
└── scripts/
    ├── lint_prompts.py                       # 1,000-track Masterplan prompt & integrity linter
    ├── sync_tsv.py                           # JSON -> 25-column Masterplan TSV exporter
    ├── flowmusic_batch_runner.js             # Playwright / Aside REPL dual-tab batch runner
    └── verify_library.mjs                    # Integrity & live HTTP 200 audio verifier
```

## Quick Reproduction

```bash
# 1. Verify & lint all 1,000 prompts in data/catalog_1000.json (0 forbidden-word violations)
python scripts/lint_prompts.py

# 2. Run batch generation in a logged-in Google Flow Music Playwright/Aside REPL
#    See docs/execution_and_reproduction_guide.md and scripts/flowmusic_batch_runner.js

# 3. Export Masterplan §11 25-column TSV
python scripts/sync_tsv.py

# 4. Verify 1,000/1,000 unique songs & live HTTP 200 streaming URLs
node scripts/verify_library.mjs
```

## Rights & Attribution Note

- `R00` (*Hedwig's Theme*) is referenced strictly as an aesthetic/emotional planning benchmark and is **never** uploaded, sampled, or reproduced.
- All 1,000 generated cues follow the **Original `M00` Master Path** (`rights_status: ORIGINAL_M00_PATH`). Commercial distribution rights remain subject to Google Flow Music's applicable Terms of Service for your subscription tier.
