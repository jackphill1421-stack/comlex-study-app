"""Regenerate the lecture inventory.

Reads tools/lectures.txt (every source lecture) and src/data/manifest.js (finished blocks),
plus tools/needs_review.txt (block ids flagged for fixes), then writes:
  - src/data/inventory.js   every lecture with course/group/title/id, used by the Library
  - PROGRESS.md             the status table between the AUTO markers (rest of the file is kept)

Run from the repo root:  python3 -I tools/inventory.py
"""
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Hand-tuned titles / ids. Key = the raw lecture path in lectures.txt.
OVERRIDES = {
    "ANATOMY/UE 06_Brachial Plexus (with voiceover).pptx": {"title": "Brachial Plexus", "slug": "brachial-plexus"},
    "OPP/Somatic Dysfunction F26.pptx": {"title": "Somatic Dysfunction", "slug": "somatic-dysfunction"},
    "ANATOMY/UE 11_Joints (with voiceover).pptx": {"title": "Upper Limb Joints (Elbow, Wrist, Hand)", "slug": "upper-limb-joints"},
    "ANATOMY/OMS1 General Introduction to Anatomy.pptx": {"title": "General Introduction to Anatomy"},
    "ANATOMY/OMS1 Overview of system-based Anatomy.pptx": {"title": "Overview of System-Based Anatomy"},
    "ANATOMY/OMS MSK An Overview on the Anatomy of the Skull, Cervical Vertebrae and Cranial nerves (With Voiceover).pptx": {"title": "Skull, Cervical Vertebrae & Cranial Nerves Overview", "slug": "skull-cervical-vertebrae-cranial-nerves"},
    "ANATOMY/UE 01_IntroConceptualOverveiw (with voiceover).pptx": {"title": "Upper Limb Intro & Conceptual Overview", "slug": "upper-limb-intro"},
    "ANATOMY/ANATOMY OF BONY PELVIS, JOINTS, AND SUPPORTING LIGAMENTS (WITH VOICEOVER).pptx": {"title": "Bony Pelvis, Joints & Supporting Ligaments", "slug": "bony-pelvis"},
    "OPP/F26 Articulatory - Cervical, Thoracic and Lumbar -Updated-1-1-1 (1).pptx": {"title": "Articulatory - Cervical, Thoracic & Lumbar", "slug": "articulatory-cervical-thoracic-lumbar"},
    "OPP/F26 Intro to Spinal Biomechanics - Thoracic and Lumbar Regions EBW.pptx": {"title": "Intro to Spinal Biomechanics - Thoracic & Lumbar", "slug": "spinal-biomechanics-thoracic-lumbar"},
    "OPP/22 Things to Know Now and Forever OPP.pdf": {"title": "22 Things to Know Now and Forever", "slug": "22-things"},
    "OPP/KMP - MET Lumbar-1 (1).pptx": {"title": "MET Lumbar", "slug": "met-lumbar"},
    "OPP/Muscle Energy Upper Extremity and Spencer Technique-1 (1).pptx": {"title": "Muscle Energy Upper Extremity & Spencer Technique", "slug": "met-upper-extremity-spencer"},
    "FMM1/Genetics.zip::Gene Regulation and Epigenetics  -  Roark.pptx": {"title": "Gene Regulation and Epigenetics", "slug": "gene-regulation-epigenetics"},
    "FMM4/Biochemistry.zip::DSR_Micronutrients_1_(Monday 11-2 8am).pptx": {"title": "Micronutrients 1", "slug": "micronutrients-1"},
    "FMM4/Biochemistry.zip::DSR_Micronutrients_2_(Monday 11-2 9am).pptx": {"title": "Micronutrients 2", "slug": "micronutrients-2"},
    "FMM4/Biochemistry.zip::DSR_Micronutrients_3_(Wednesday 11-4 8am).pptx": {"title": "Micronutrients 3", "slug": "micronutrients-3"},
    "FMM2/Biochemistry.zip::Coagulation and Fibrinolysis1 FA26 CANVAS.pptx": {"title": "Coagulation and Fibrinolysis 1", "slug": "coagulation-fibrinolysis-1"},
    "FMM2/Biochemistry.zip::Coagulation and Fibrinolysis2 FA26 CANVAS.pptx": {"title": "Coagulation and Fibrinolysis 2", "slug": "coagulation-fibrinolysis-2"},
    "FMM2/Physiology.zip::CV Curve Lab SG.pptx": {"title": "CV Curve Lab", "slug": "cv-curve-lab"},
    "FMM1/Biochemistry.zip::Regulation of Glucose Metabolism-Introduction to the Feed-Fast Cycle LG (Wednesday, 8-12 10AM).pptx": {"title": "Regulation of Glucose Metabolism & the Feed-Fast Cycle", "slug": "feed-fast-cycle"},
}

COURSE_ORDER = ["anatomy", "fmm1", "fmm2", "fmm3", "fmm4", "opp", "pop-health"]


def anatomy_group(name):
    n = name.lower()
    if n.startswith("ue "):
        return "upper-limb"
    if "emb_" in n or "develop" in n or "pharyngeal" in n:
        return "embryology"
    if re.match(r"^(0\d|1\d)_", n):
        return "lower-limb"
    if any(k in n for k in ["neck", "scalp", "temporal", "skull"]):
        return "head-neck"
    if any(k in n for k in ["back region", "vertebral", "suboccipital"]):
        return "back"
    if any(k in n for k in ["thoracic wall", "abdom", "pelvis", "perineum"]):
        return "trunk"
    return "intro"


def opp_group(name):
    n = name.lower()
    if "lymphatic" in n or "articulatory" in n:
        return "articulatory-lymphatics"
    if "met" in n or "muscle energy" in n:
        return "muscle-energy"
    if "mfr" in n or "soft tissue" in n or "myofascial" in n:
        return "mfr-soft-tissue"
    return "foundations"


def fmm_group(zipname, inner):
    z = zipname.lower()
    if "biochem" in z:
        return "biochemistry"
    if "genetic" in z:
        return "genetics"
    if "histo" in z:
        return "histology"
    if "physio" in z:
        return "physiology"
    return "genetics" if "genetic" in inner.lower() else "other"


def clean_title(raw):
    t = os.path.basename(raw)
    t = re.sub(r"\.(pptx|pdf)$", "", t, flags=re.I)
    t = re.sub(r"\((with )?voice ?over\)|with \(voice over\)|with voice over|\(with voiceover\)", "", t, flags=re.I)
    t = re.sub(r"\((?:Mon|Tues|Wednes|Thurs|Fri)day[^)]*\)|\(\d{1,2}-\d{1,2} [^)]*\)|\(supplemental\)", "", t, flags=re.I)
    t = re.sub(r"\(Monday, 9-28 8AM", "", t)
    t = re.sub(r"_?(Fall|Spring)_?\d{4}.*$", "", t)  # histology date suffixes
    t = re.sub(r"\((\d|Genetics)\)", "", t)
    t = re.sub(r"\b(F26|FA26|S26|KMP26|KMP|CANVAS|Canvas|DSR|LG|OMS|Fall 2021|Fall 2026|2026|CAI 2021|EAR-1|PPT)\b", "", t)
    t = re.sub(r"- ?(Roark|EW|TW|EBW|SG)\b", "", t)
    t = re.sub(r"^(UE \d+_|\d+EMB_|\d+&\d+ |\d+_|\d+ |PHY ?L?#\d+ ?-?|PHY\^N\d+ ?-?|L#\d+ ?(\(\d\))? ?-?|PHY#\d+ ?-?)", "", t)
    t = re.sub(r"Module \d+ - |Week \d+, Module \d+, |Lesson \d+, Part \d+_| - slide deck|_Reference Version| - Reference|, Dr Hall", "", t)
    t = t.replace("_", " ").replace("..", "")
    t = re.sub(r"([a-z])([A-Z])", r"\1 \2", t)  # PosteriorLeg -> Posterior Leg
    t = re.sub(r"\s+", " ", t).strip(" -,.")
    fixes = {"Inroduction": "Introduction", " riangle": " Triangle", "Overveiw": "Overview", "Developmet": "Development",
             "Musculosketeal": "Musculoskeletal", "femal ": "female ", "Hemoglobinapathies": "Hemoglobinopathies"}
    for a, b in fixes.items():
        t = t.replace(a, b)
    return t


def slugify(t):
    s = re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")
    return s[:60].rstrip("-")


def parse():
    out = []
    with open(os.path.join(ROOT, "tools", "lectures.txt")) as f:
        for line in f:
            line = line.rstrip("\n")
            if not line.strip() or line.startswith("#"):
                continue
            folder = line.split("/")[0]
            if "::" in line:
                zippath, inner = line.split("::", 1)
                file_label = f"{zippath.split('/')[1]} › {inner}"
                course = folder.lower()
                group = fmm_group(zippath, inner)
                basename = inner
            else:
                file_label = line.split("/", 1)[1]
                basename = file_label
                if folder == "ANATOMY":
                    course, group = "anatomy", anatomy_group(basename)
                elif folder == "OPP":
                    course, group = "opp", opp_group(basename)
                elif folder == "POP HEALTH":
                    course, group = "pop-health", "pop-health"
                else:  # loose file in an FMM folder
                    course, group = folder.lower(), fmm_group("", basename)
            ov = OVERRIDES.get(line, {})
            title = ov.get("title") or clean_title(basename)
            slug = ov.get("slug") or slugify(title)
            out.append({
                "id": f"{course}/{slug}",
                "course": course,
                "group": group,
                "title": title,
                "source": line,
                "file": file_label,
                "kind": "pdf" if basename.lower().endswith(".pdf") or "." not in basename[-6:] else "pptx",
            })
    # make ids unique
    seen = {}
    for item in out:
        if item["id"] in seen:
            seen[item["id"]] += 1
            item["id"] += f"-{seen[item['id']]}"
        else:
            seen[item["id"]] = 1
    out.sort(key=lambda x: (COURSE_ORDER.index(x["course"]), x["group"], x["source"]))
    return out


def done_ids():
    with open(os.path.join(ROOT, "src", "data", "manifest.js")) as f:
        return set(re.findall(r"id:\s*'([^']+)'", f.read()))


def review_ids():
    p = os.path.join(ROOT, "tools", "needs_review.txt")
    if not os.path.exists(p):
        return set()
    with open(p) as f:
        return {l.strip() for l in f if l.strip() and not l.startswith("#")}


def main():
    items = parse()
    with open(os.path.join(ROOT, "src", "data", "inventory.js"), "w") as f:
        f.write("// GENERATED by tools/inventory.py from tools/lectures.txt. Do not edit by hand.\n")
        f.write("export const inventory = ")
        f.write(json.dumps(items, indent=1))
        f.write("\n")

    done, review = done_ids(), review_ids()
    lines = []
    total = len(items)
    n_done = sum(1 for i in items if i["id"] in done)
    lines.append(f"**Total lectures: {total}** · Completed: {n_done} · Pending: {total - n_done}\n")
    lines.append("| Course | Lectures | Done |\n|---|---|---|")
    for c in COURSE_ORDER:
        cs = [i for i in items if i["course"] == c]
        lines.append(f"| {c} | {len(cs)} | {sum(1 for i in cs if i['id'] in done)} |")
    lines.append("")
    current = None
    for i in items:
        key = (i["course"], i["group"])
        if key != current:
            current = key
            lines.append(f"\n### {i['course']} / {i['group']}\n")
        mark = "[!]" if i["id"] in review else ("[x]" if i["id"] in done else "[ ]")
        lines.append(f"- {mark} `{i['id']}` — {i['title']}  \n  <sub>{i['file']}</sub>")
    block = "\n".join(lines)

    path = os.path.join(ROOT, "PROGRESS.md")
    text = open(path).read()
    start, end = "<!-- AUTO:START -->", "<!-- AUTO:END -->"
    a, b = text.index(start) + len(start), text.index(end)
    with open(path, "w") as f:
        f.write(text[:a] + "\n" + block + "\n" + text[b:])
    print(f"{total} lectures, {n_done} done")


if __name__ == "__main__":
    main()
