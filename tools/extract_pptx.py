"""Extract slide text, speaker notes, and picture info from a .pptx.

Usage: python3 -I extract.py <pptx> <out.md>
"""
import sys
from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE_TYPE


def shape_text(shape, out):
    if shape.shape_type == MSO_SHAPE_TYPE.GROUP:
        for s in shape.shapes:
            shape_text(s, out)
        return
    if shape.has_text_frame:
        for p in shape.text_frame.paragraphs:
            t = "".join(r.text for r in p.runs).strip()
            if t:
                out.append("  " * p.level + "- " + t)
    if getattr(shape, "has_table", False) and shape.has_table:
        for row in shape.table.rows:
            out.append("| " + " | ".join(c.text.strip().replace("\n", " ") for c in row.cells) + " |")


def count_pics(shapes):
    n = 0
    for s in shapes:
        if s.shape_type == MSO_SHAPE_TYPE.PICTURE:
            n += 1
        elif s.shape_type == MSO_SHAPE_TYPE.GROUP:
            n += count_pics(s.shapes)
    return n


def main(src, dst):
    prs = Presentation(src)
    lines = []
    for i, slide in enumerate(prs.slides, 1):
        lines.append(f"\n## Slide {i}  (pictures: {count_pics(slide.shapes)})")
        body = []
        for shape in slide.shapes:
            shape_text(shape, body)
        lines.extend(body)
        if slide.has_notes_slide and slide.notes_slide.notes_text_frame is not None:
            notes = slide.notes_slide.notes_text_frame.text.strip()
            if notes:
                lines.append("NOTES: " + notes.replace("\n", " "))
    with open(dst, "w") as f:
        f.write("\n".join(lines))
    print(f"{len(prs.slides)} slides -> {dst}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
