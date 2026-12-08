import json
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
items = json.loads((BASE / "data" / "catalog_1000.json").read_text(encoding="utf-8"))

headers = [
    "cue_id", "family_id", "name_ko", "name_en", "variant", "identity_level",
    "intensity", "emotional_arc", "scene_use", "avoid_use", "priority",
    "target_duration", "actual_duration", "loop_verified", "master_version",
    "prompt_ko", "prompt_en", "tool", "model_version", "rights_status",
    "review_score", "review_status", "file_path", "usage_count", "notes"
]
lines = ["\t".join(headers)]
for it in items:
    row = [
        it["cue_id"], it["family_id"], it["name_ko"], it["name_en"], it["variant"],
        it["identity_level"], str(it["intensity"]), it["emotional_arc"], it["scene_use"],
        it["avoid_use"], it["priority"], it["target_duration"], "", it["loop_verified"],
        it["master_version"], it["prompt_ko"], it["prompt_en"], it["tool"], "Lyria/FlowMusic",
        it["rights_status"], "", it["review_status"], it.get("audio_url", ""), "0", it["phase"]
    ]
    lines.append("\t".join(c.replace("\t", " ").replace("\n", " ") for c in row))

(BASE / "data" / "hedwig_ost_catalog.tsv").write_text("\n".join(lines), encoding="utf-8")
ready = sum(1 for x in items if x.get("audio_url"))
print(f"TSV updated: {ready}/{len(items)} tracks with audio_url")
