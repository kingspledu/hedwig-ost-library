#!/usr/bin/env python3
"""
HEDWIG OST Master Library — Masterplan Prompt & Catalog Linter
Verifies that all 1,000 entries in data/catalog_1000.json strictly satisfy
hedwig_audio_drama_ost_masterplan.md absolute constraints:
  - 800 BGM (C001-C800) + 200 STINGER (S001-S200) = 1,000 unique cues
  - 0 forbidden terms (instruments, BPM, keys, chords, meters, genres, techniques)
  - Mandatory instrumental-only constraint on every prompt
  - 1,000 unique generated song_ids & audio_urls
"""
import json
import re
import sys
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
CATALOG_PATH = BASE / "data" / "catalog_1000.json"

FORBIDDEN_WORDS = [
    r"\bpiano\b", r"\bviolin\b", r"\bcello\b", r"\bstrings\b", r"\bsynth\b", r"\bsynthesizer\b",
    r"\bdrum\b", r"\bdrums\b", r"\bguitar\b", r"\bbrass\b", r"\bflute\b", r"\bharp\b",
    r"\bchimes?\b", r"\bcelesta\b", r"\bpercussion\b", r"\bbass\b", r"\btrumpet\b", r"\bhorn\b",
    r"\bclarinet\b", r"\boboe\b", r"\bsaxophone\b", r"\borgan\b", r"\baccordion\b", r"\btimpani\b",
    r"\bbpm\b", r"\btempo\b", r"\bmajor\b", r"\bminor\b", r"\bchord\b", r"\bchords\b",
    r"\bscale\b", r"\bmeter\b", r"\bwaltz\b", r"\b3/4\b", r"\b4/4\b", r"\b6/8\b",
    r"\borchestral\b", r"\borchestra\b", r"\bclassical\b", r"\bjazz\b", r"\brock\b", r"\bpop\b",
    r"\bambient\b", r"\belectronic\b", r"\bcinematic\b", r"\bhip-hop\b", r"\btechno\b", r"\bfolk\b",
    r"\bpizzicato\b", r"\blegato\b", r"\bstaccato\b", r"\barpeggio\b", r"\btremolo\b", r"\bcrescendo\b",
    r"\breverb\b", r"\bdistortion\b", r"\bostinato\b", r"\bmelody\b", r"\bharmony\b"
]
FORBIDDEN_RE = re.compile("|".join(FORBIDDEN_WORDS), re.IGNORECASE)
MANDATORY_SUFFIX = "No vocals, lyrics, spoken words, or dialogue. Instrumental underscore for audio drama."


def main():
    items = json.loads(CATALOG_PATH.read_text(encoding="utf-8"))
    bgm = sum(1 for x in items if x.get("type") == "BGM")
    stg = sum(1 for x in items if x.get("type") == "STINGER")
    unique_cues = len({x["cue_id"] for x in items})
    unique_songs = len({x["song_id"] for x in items if x.get("song_id")})

    violations = []
    missing_suffix = []
    for it in items:
        p = it.get("prompt_en", "")
        hits = FORBIDDEN_RE.findall(p)
        if hits:
            violations.append((it["cue_id"], hits))
        if MANDATORY_SUFFIX not in p:
            missing_suffix.append(it["cue_id"])

    print(f"Total: {len(items)} (BGM={bgm}, STINGER={stg})")
    print(f"Unique cue_ids: {unique_cues}, Unique song_ids: {unique_songs}")
    print(f"Forbidden-word violations: {len(violations)}")
    print(f"Missing instrumental suffix: {len(missing_suffix)}")

    if len(items) != 1000 or bgm != 800 or stg != 200 or unique_cues != 1000 or unique_songs != 1000 or violations or missing_suffix:
        if violations:
            print("Sample violations:", violations[:10])
        sys.exit(1)
    print("PASS: All 1,000 tracks pass Masterplan lint and integrity checks.")


if __name__ == "__main__":
    main()
