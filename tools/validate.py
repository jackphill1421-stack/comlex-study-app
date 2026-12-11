"""Check every finished block for structural and content problems.

Usage:
  node tools/dump_blocks.mjs /tmp/bank.json
  python3 -I tools/validate.py /tmp/bank.json            # summary + errors/warnings
  python3 -I tools/validate.py /tmp/bank.json --all      # also list info-level notes

Exit code 1 if any ERROR is found (something that would break or mislead in the app).
"""
import json
import os
import re
import sys
from collections import Counter, defaultdict
from xml.dom import minidom

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SLIDES = os.path.join(ROOT, "public", "slides")

NODE_TYPES = {"p", "heading", "list", "table", "callout", "svg", "slide"}
CALLOUT_VARIANTS = {"boards", "mechanism", "omm", "warn", "mnemonic", "note"}
NODE_KEYS = {
    "p": {"type", "text", "beyondLecture"},
    "heading": {"type", "text", "beyondLecture"},
    "list": {"type", "title", "items", "ordered", "beyondLecture"},
    "table": {"type", "title", "head", "rows", "caption", "beyondLecture"},
    "callout": {"type", "variant", "title", "text", "items", "beyondLecture"},
    "svg": {"type", "title", "svg", "caption", "beyondLecture"},
    "slide": {"type", "n", "caption", "identify", "beyondLecture"},
}
Q_KEYS = {"id", "stem", "choices", "answer", "explanation", "omm", "beyondLecture"}
OMM_WORDS = re.compile(
    r"\b(OMT|OMM|OPP|muscle energy|counterstrain|HVLA|high-velocity|myofascial|Chapman|TART|somatic dysfunction|"
    r"viscerosomatic|somatovisceral|sacral (torsion|shear|base)|sacrum|innominate|cranial (rhythmic|osteopathy)|CRI|"
    r"Still technique|FPR|facilitated positional|lymphatic pump|rib raising|soft tissue technique|articulatory|"
    r"Fryette|tender point|ERS|FRS|NRS|BLT|balanced ligamentous|osteopathic)\b",
    re.I,
)
# Mirrors TOKEN in src/lib/text.jsx
TOKEN = re.compile(r"\*\*\*[^*]+\*\*\*|\*\*(?:[^*]|\*[^*\s][^*]*\*)+\*\*|\*[^*\s][^*]*\*")

problems = []  # (level, block, where, message)


def add(level, block, where, msg):
    problems.append((level, block, where, msg))


def strip_tokens(text):
    return TOKEN.sub("", text)


def check_text(bid, where, text, required=True):
    if text is None or (isinstance(text, str) and not text.strip()):
        if required:
            add("ERROR", bid, where, "empty text")
        return
    if not isinstance(text, str):
        add("ERROR", bid, where, f"text is {type(text).__name__}, expected string")
        return
    left = strip_tokens(text)
    # a lone trailing or leading * is a footnote marker ("**PIR** *", "* = most common")
    if "*" in re.sub(r"^\s*\*(?=\s|[A-Z])|\*\s*$", "", left):
        add("WARN", bid, where, f"stray * left after formatting: …{text[:90]}")
    if re.search(r"\bundefined\b|\bNaN\b|\[object Object\]|TODO|FIXME|lorem ipsum", text, re.I):
        add("WARN", bid, where, f"placeholder-looking text: …{text[:90]}")
    if re.search(r"\s{2,}\S", text.strip()) and "\n" not in text:
        add("INFO", bid, where, "double space")
    if re.search(r"(\b\w+\b) \1\b", text) and not re.search(r"\b(that that|had had|is is)\b", text):
        m = re.search(r"(\b[A-Za-z]{3,}\b) \1\b", text)
        if m:
            add("WARN", bid, where, f"repeated word '{m.group(0)}'")


def check_items(bid, where, items):
    if not isinstance(items, list) or not items:
        add("ERROR", bid, where, "list items missing/empty")
        return
    for i, it in enumerate(items):
        w = f"{where}.items[{i}]"
        if isinstance(it, str):
            check_text(bid, w, it)
        elif isinstance(it, dict):
            extra = set(it) - {"text", "beyondLecture", "sub"}
            if extra:
                add("WARN", bid, w, f"unknown item keys {sorted(extra)}")
            check_text(bid, w, it.get("text"))
            if "sub" in it:
                check_items(bid, w + ".sub", it["sub"])
        else:
            add("ERROR", bid, w, f"item is {type(it).__name__}")


def check_svg(bid, where, svg, ids_seen):
    if not isinstance(svg, str) or not svg.strip().startswith("<svg"):
        add("ERROR", bid, where, "svg string missing or not starting with <svg")
        return
    try:
        doc = minidom.parseString(svg.encode("utf-8"))
    except Exception as e:
        add("ERROR", bid, where, f"SVG is not well-formed XML: {e}")
        return
    root = doc.documentElement
    if not root.getAttribute("viewBox"):
        add("WARN", bid, where, "svg has no viewBox (won't scale)")
    if not root.getAttribute("aria-label"):
        add("INFO", bid, where, "svg has no aria-label")
    # element ids must be unique on the page (markers/gradients collide otherwise)
    for el in doc.getElementsByTagName("*"):
        i = el.getAttribute("id")
        if i:
            if i in ids_seen:
                add("ERROR", bid, where, f"duplicate SVG element id '{i}' (also in {ids_seen[i]}): markers/gradients will resolve to the wrong element")
            else:
                ids_seen[i] = where
    # url(#id) references must resolve inside this svg
    own = {el.getAttribute("id") for el in doc.getElementsByTagName("*") if el.getAttribute("id")}
    for ref in set(re.findall(r"url\(#([^)]+)\)", svg)):
        if ref not in own:
            add("ERROR", bid, where, f"url(#{ref}) points to an id not defined in this svg")
    for ref in set(re.findall(r'href="#([^"]+)"', svg)):
        if ref not in own:
            add("ERROR", bid, where, f"href #{ref} not defined in this svg")
    # hard-coded colours break dark mode (text in particular)
    hard = re.findall(r'(?:fill|stroke|color)\s*[:=]\s*"?(#[0-9a-fA-F]{3,6}|black|white|rgb\([^)]*\))', svg)
    if hard:
        add("WARN", bid, where, f"hard-coded colours {sorted(set(hard))[:6]} (may vanish in dark mode)")
    sizes = [float(x) for x in re.findall(r"font-size\s*[:=]\s*\"?([0-9.]+)", svg)]
    if sizes and min(sizes) < 8.5:
        add("INFO", bid, where, f"smallest font-size {min(sizes)}px")
    # class prefix consistency
    classes = set(re.findall(r'class="([^"]+)"', svg))
    prefixes = {c.split("-")[0] for cl in classes for c in cl.split() if "-" in c}
    if len(prefixes) > 1:
        add("INFO", bid, where, f"svg uses several class prefixes {sorted(prefixes)}")
    return prefixes


def check_question(bid, kind, q, i, seen_ids):
    where = f"{kind}[{i}]"
    if not isinstance(q, dict):
        add("ERROR", bid, where, "question is not an object")
        return
    qid = q.get("id")
    where = f"{kind}:{qid}"
    extra = set(q) - Q_KEYS
    if extra:
        add("WARN", bid, where, f"unknown question keys {sorted(extra)}")
    exp_prefix = "f" if kind == "foundation" else "c"
    if not isinstance(qid, str) or not re.fullmatch(exp_prefix + r"\d+", qid or ""):
        add("ERROR", bid, where, f"question id {qid!r} should look like {exp_prefix}N")
    if qid in seen_ids:
        add("ERROR", bid, where, "duplicate question id")
    seen_ids.add(qid)
    check_text(bid, where + ".stem", q.get("stem"))
    check_text(bid, where + ".explanation", q.get("explanation"))
    ch = q.get("choices")
    if not isinstance(ch, list) or len(ch) != 5:
        add("ERROR", bid, where, f"needs exactly 5 choices, has {len(ch) if isinstance(ch, list) else ch!r}")
        ch = ch if isinstance(ch, list) else []
    texts = []
    for j, c in enumerate(ch):
        if not isinstance(c, dict):
            add("ERROR", bid, where, f"choice {j} is not an object")
            continue
        check_text(bid, f"{where}.choice[{j}].text", c.get("text"))
        check_text(bid, f"{where}.choice[{j}].why", c.get("why"))
        texts.append(re.sub(r"\s+", " ", str(c.get("text", ""))).strip().lower())
        if set(c) - {"text", "why"}:
            add("WARN", bid, where, f"choice {j} unknown keys {sorted(set(c) - {'text', 'why'})}")
    dup = [t for t, n in Counter(texts).items() if n > 1 and t]
    if dup:
        add("ERROR", bid, where, f"duplicate answer choices {dup}")
    ans = q.get("answer")
    if not isinstance(ans, int) or isinstance(ans, bool) or not (0 <= ans < max(1, len(ch))):
        add("ERROR", bid, where, f"answer index {ans!r} out of range")
        return
    if not isinstance(q.get("omm"), bool):
        add("ERROR", bid, where, f"omm must be true/false, is {q.get('omm')!r}")
    if "beyondLecture" in q and not isinstance(q["beyondLecture"], bool):
        add("ERROR", bid, where, "beyondLecture must be boolean")
    # answer-key sanity from the per-choice explanations
    whys = [str(c.get("why", "")) if isinstance(c, dict) else "" for c in ch]
    # "Correct." / "Correct:" / "Correct answer" mark the key; "Correct technique" etc. describe a distractor.
    says_correct = [j for j, w in enumerate(whys) if re.match(r"\s*(\*\*)?correct\b(?! (technique|statement|position|order|step|form|use|but|for|about|in|as))", w, re.I)]
    says_wrong_on_key = re.match(r"\s*(\*\*)?(incorrect|wrong|false|no[,.]|not\b)", whys[ans], re.I) if ans < len(whys) else None
    if says_correct and ans not in says_correct:
        add("ERROR", bid, where, f"possible mis-key: answer={ans} but choice {says_correct} explanation starts 'Correct'")
    elif len(says_correct) > 1:
        add("WARN", bid, where, f"more than one choice explanation starts 'Correct' {says_correct} (key {ans})")
    if says_wrong_on_key:
        add("ERROR", bid, where, f"keyed choice {ans} explanation starts negatively: {whys[ans][:70]}")
    for opt in texts:
        if re.search(r"\b(all|none) of the above\b|\bboth [a-e] and [a-e]\b", opt):
            add("WARN", bid, where, f"'{opt}' style choice (not COMLEX format; breaks when choices are shuffled)")
        if re.fullmatch(r"[a-e] and [a-e]|[a-e]|choices? [a-e].*", opt):
            add("ERROR", bid, where, f"choice refers to another letter '{opt}' (breaks when choices are shuffled)")
    for j, w in enumerate(whys + [str(q.get("explanation", ""))]):
        if re.search(r"\b(choice|option|answer) [A-E]\b|\([A-E]\) is|\b[A-E] is (correct|wrong|incorrect)", w):
            add("WARN", bid, where, f"explanation refers to a letter ('{re.search(r'(choice|option|answer) [A-E]|[A-E] is (correct|wrong|incorrect)|[(][A-E][)] is', w).group(0)}'): letters change when choices are shuffled")
    stem = str(q.get("stem", ""))
    if kind == "clinical":
        if len(stem) < 160 or not re.search(r"\d+-(year|month|week|day)-old|\bnewborn\b|\binfant\b|\bneonate\b|\b\d+ (years|months) old\b", stem):
            add("INFO", bid, where, f"clinical stem may not be a vignette ({len(stem)} chars): {stem[:80]}")
    blob = " ".join([stem] + [str(c.get("text", "")) for c in ch if isinstance(c, dict)])
    if q.get("omm") is False and OMM_WORDS.search(blob):
        add("INFO", bid, where, f"omm:false but mentions '{OMM_WORDS.search(blob).group(0)}'")


def main():
    path = sys.argv[1]
    show_all = "--all" in sys.argv
    bank = json.load(open(path, encoding="utf-8"))
    courses = {c["id"]: c for c in bank["courses"]}
    systems = set(bank["systems"])
    inv = {l["id"]: l for l in bank["inventory"]}
    for e in bank["errors"]:
        add("ERROR", e["id"], "load", e["error"][:300])

    ids = Counter(b["meta"]["id"] for b in bank["blocks"])
    for i, n in ids.items():
        if n > 1:
            add("ERROR", i, "manifest", "duplicate block id")

    referenced_slides = set()
    stems = defaultdict(list)
    totals = Counter()
    svg_prefix_owner = {}
    answer_pos = Counter()

    for b in bank["blocks"]:
        m, d = b["meta"], b["data"]
        bid = m["id"]
        # ----- manifest -----
        c = courses.get(m.get("course"))
        if not c:
            add("ERROR", bid, "manifest", f"unknown course {m.get('course')}")
        else:
            if m.get("group") not in {g["id"] for g in c["groups"]}:
                add("ERROR", bid, "manifest", f"group {m.get('group')} not in course {c['id']}")
        if not bid.startswith(f"{m.get('course')}/"):
            add("ERROR", bid, "manifest", "id prefix doesn't match course")
        exp_path = f"./blocks/{bid}.js"
        if exp_path not in b["loader"]:
            add("ERROR", bid, "manifest", f"loader doesn't import {exp_path}: {b['loader']}")
        for k in ("title", "lecturer", "source", "discipline", "added"):
            if not m.get(k):
                add("WARN", bid, "manifest", f"missing {k}")
        if not m.get("systems"):
            add("ERROR", bid, "manifest", "no systems tags")
        for s in m.get("systems", []):
            if s not in systems:
                add("ERROR", bid, "manifest", f"unknown system '{s}' (won't show in filters)")
        if len(set(m.get("systems", []))) != len(m.get("systems", [])):
            add("WARN", bid, "manifest", "duplicate system tag")
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(m.get("added", ""))):
            add("WARN", bid, "manifest", f"added date {m.get('added')!r}")
        il = inv.get(bid)
        if not il:
            add("ERROR", bid, "manifest", "block id not in inventory.js (Library won't list it under its course)")
        else:
            if il["course"] != m.get("course") or il["group"] != m.get("group"):
                add("ERROR", bid, "manifest", f"inventory says {il['course']}/{il['group']}, manifest {m.get('course')}/{m.get('group')}")
            inner = il["source"].split("::")[-1]
            if inner.split("/")[-1].lower() not in m.get("source", "").lower():
                add("INFO", bid, "manifest", f"source differs from inventory: {m.get('source')} vs {inner}")

        if not isinstance(d, dict):
            add("ERROR", bid, "data", "default export missing")
            continue
        extra = set(d) - {"summary", "sections", "foundation", "clinical"}
        if extra:
            add("WARN", bid, "data", f"unknown top-level keys {sorted(extra)}")
        # ----- summary -----
        summ = d.get("summary")
        if not isinstance(summ, list) or not summ:
            add("ERROR", bid, "summary", "missing")
        else:
            if not 3 <= len(summ) <= 6:
                add("INFO", bid, "summary", f"{len(summ)} bullets (spec 3-5)")
            for i, s in enumerate(summ):
                check_text(bid, f"summary[{i}]", s)
        # ----- sections -----
        secs = d.get("sections") or []
        if not secs:
            add("ERROR", bid, "sections", "no sections")
        sec_ids = Counter(s.get("id") for s in secs)
        for s, n in sec_ids.items():
            if n > 1 or not s:
                add("ERROR", bid, "sections", f"duplicate/missing section id {s!r} (React key + report target)")
        svg_ids = {}
        kinds = Counter()
        for si, sec in enumerate(secs):
            sw = f"section:{sec.get('id')}"
            if not sec.get("title"):
                add("ERROR", bid, sw, "no title")
            if set(sec) - {"id", "title", "beyondLecture", "nodes"}:
                add("WARN", bid, sw, f"unknown section keys {sorted(set(sec) - {'id', 'title', 'beyondLecture', 'nodes'})}")
            nodes = sec.get("nodes")
            if not isinstance(nodes, list) or not nodes:
                add("ERROR", bid, sw, "no nodes")
                continue
            for ni, n in enumerate(nodes):
                w = f"{sw}[{ni}]"
                t = n.get("type") if isinstance(n, dict) else None
                if t not in NODE_TYPES:
                    add("ERROR", bid, w, f"unknown node type {t!r} (renders nothing)")
                    continue
                kinds[t] += 1
                extra = set(n) - NODE_KEYS[t]
                if extra:
                    add("WARN", bid, w, f"{t} has unknown keys {sorted(extra)} (ignored by renderer)")
                if "beyondLecture" in n and not isinstance(n["beyondLecture"], bool):
                    add("ERROR", bid, w, "beyondLecture must be boolean")
                if t in ("p", "heading"):
                    check_text(bid, w, n.get("text"))
                elif t == "list":
                    if n.get("title") is not None:
                        check_text(bid, w + ".title", n.get("title"))
                    check_items(bid, w, n.get("items"))
                elif t == "table":
                    head, rows = n.get("head"), n.get("rows")
                    if not isinstance(head, list) or not head:
                        add("ERROR", bid, w, "table head missing")
                        continue
                    if not isinstance(rows, list) or not rows:
                        add("ERROR", bid, w, "table rows missing")
                        continue
                    for h in head:
                        check_text(bid, w + ".head", h, required=False)
                    for ri, r in enumerate(rows):
                        if not isinstance(r, list):
                            add("ERROR", bid, w, f"row {ri} not an array")
                            continue
                        if len(r) != len(head):
                            add("ERROR", bid, w, f"row {ri} has {len(r)} cells, head has {len(head)}")
                        for ci, cell in enumerate(r):
                            if isinstance(cell, (int, float)):
                                continue
                            check_text(bid, f"{w}.r{ri}c{ci}", cell, required=False)
                    for k in ("title", "caption"):
                        if n.get(k) is not None:
                            check_text(bid, f"{w}.{k}", n.get(k))
                elif t == "callout":
                    if n.get("variant") not in CALLOUT_VARIANTS:
                        add("WARN", bid, w, f"callout variant {n.get('variant')!r} falls back to 'note'")
                    if not n.get("text") and not n.get("items"):
                        add("ERROR", bid, w, "callout has no text or items")
                    if n.get("text"):
                        check_text(bid, w, n.get("text"))
                    if n.get("items"):
                        check_items(bid, w, n.get("items"))
                elif t == "svg":
                    prefixes = check_svg(bid, w, n.get("svg"), svg_ids) or set()
                    for p in prefixes:
                        owner = svg_prefix_owner.setdefault(p, bid)
                        if owner != bid:
                            add("INFO", bid, w, f"svg class prefix '{p}-' also used in {owner} (harmless unless both render on one page)")
                    if n.get("caption"):
                        check_text(bid, w + ".caption", n.get("caption"))
                elif t == "slide":
                    num = n.get("n")
                    if not isinstance(num, int) or num < 1:
                        add("ERROR", bid, w, f"slide n {num!r} invalid")
                        continue
                    f = os.path.join(SLIDES, bid, f"slide-{num:02d}.webp")
                    referenced_slides.add(os.path.normpath(f))
                    if not os.path.exists(f):
                        add("ERROR", bid, w, f"slide image missing: public/slides/{bid}/slide-{num:02d}.webp")
                    check_text(bid, w + ".caption", n.get("caption"))
                    if n.get("identify") is not None:
                        if not isinstance(n["identify"], list):
                            add("ERROR", bid, w, "identify must be a list")
                        else:
                            check_items(bid, w + ".identify", n["identify"])
        if kinds["svg"] == 0:
            add("INFO", bid, "visuals", "no SVG diagram")
        # ----- questions -----
        for kind in ("foundation", "clinical"):
            qs = d.get(kind)
            if not isinstance(qs, list) or not qs:
                add("ERROR", bid, kind, "no questions")
                continue
            if not 8 <= len(qs) <= 12:
                add("WARN", bid, kind, f"{len(qs)} questions (spec 8-12)")
            seen = set()
            for i, q in enumerate(qs):
                check_question(bid, kind, q, i, seen)
                totals[kind] += 1
                if isinstance(q, dict):
                    if q.get("omm"):
                        totals["omm"] += 1
                    if q.get("beyondLecture"):
                        totals["beyond_q"] += 1
                    if isinstance(q.get("answer"), int):
                        answer_pos[q["answer"]] += 1
                    key = re.sub(r"\W+", " ", str(q.get("stem", ""))).strip().lower()
                    stems[key].append(f"{bid}:{q.get('id')}")
            nums = sorted(int(q["id"][1:]) for q in qs if isinstance(q, dict) and re.fullmatch(r"[fc]\d+", str(q.get("id"))))
            if nums and nums != list(range(1, len(nums) + 1)):
                add("INFO", bid, kind, f"question ids not contiguous: {nums}")
        totals["blocks"] += 1
        totals["sections"] += len(secs)
        for k, v in kinds.items():
            totals["node_" + k] += v

    for key, where in stems.items():
        if len(where) > 1:
            add("WARN", where[0].split(":")[0], "duplicate stem", f"same stem in {where}")

    # ----- slide files on disk -----
    big = []
    for dirpath, _, files in os.walk(SLIDES):
        for f in files:
            p = os.path.normpath(os.path.join(dirpath, f))
            rel = os.path.relpath(p, SLIDES)
            if not f.endswith(".webp"):
                add("WARN", rel, "slides", "non-webp file in public/slides")
                continue
            if p not in referenced_slides:
                add("INFO", os.path.dirname(rel), "slides", f"orphan image {f} (not referenced; still deployed)")
            size = os.path.getsize(p)
            if size > 160 * 1024:
                big.append((size, rel))
    for size, rel in sorted(big, reverse=True):
        add("INFO", os.path.dirname(rel), "slides", f"{os.path.basename(rel)} is {size // 1024} KB (target ≤150)")
    try:
        from PIL import Image

        for p in sorted(referenced_slides):
            if os.path.exists(p):
                with Image.open(p) as im:
                    if im.width > 1600:
                        add("WARN", os.path.relpath(os.path.dirname(p), SLIDES), "slides", f"{os.path.basename(p)} is {im.width}px wide")
    except ImportError:
        pass

    for lid, l in inv.items():
        if lid not in ids:
            add("INFO", lid, "inventory", "lecture not built yet")

    # ----- report -----
    lv = Counter(p[0] for p in problems)
    print("=== Totals ===")
    print(f"blocks {totals['blocks']} / inventory {len(inv)} · sections {totals['sections']}")
    print("nodes: " + ", ".join(f"{k[5:]} {v}" for k, v in sorted(totals.items()) if k.startswith("node_")))
    nq = totals["foundation"] + totals["clinical"]
    print(f"questions {nq} (foundation {totals['foundation']}, clinical {totals['clinical']}) · omm {totals['omm']} · beyond-lecture {totals['beyond_q']}")
    print("answer key positions in source (A-E): " + " ".join(f"{'ABCDE'[k]}={answer_pos[k]}" for k in range(5)))
    print(f"slide images referenced {len(referenced_slides)}")
    print(f"problems: {dict(lv)}")
    order = {"ERROR": 0, "WARN": 1, "INFO": 2}
    by_msg = Counter()
    for level, block, where, msg in sorted(problems, key=lambda p: (order[p[0]], p[1], p[2])):
        if level == "INFO" and not show_all:
            by_msg[re.sub(r"[\d.]+|'[^']*'|\([^)]*\)|:.*", "#", msg)[:60]] += 1
            continue
        print(f"[{level}] {block} › {where}: {msg}")
    if not show_all and by_msg:
        print("\nINFO categories (use --all to list):")
        for k, v in by_msg.most_common():
            print(f"  {v:5d}  {k}")
    sys.exit(1 if lv["ERROR"] else 0)


if __name__ == "__main__":
    main()
