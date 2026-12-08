"""Render selected slides of a lecture PDF (made by LibreOffice from the .pptx) to WebP.

Usage:
  soffice --headless --convert-to pdf --outdir /tmp/pdf "<lecture>.pptx"
  python3 -I tools/render_slides.py <lecture.pdf> <out_dir> <slide numbers...>

Example:
  python3 -I tools/render_slides.py /tmp/pdf/bp.pdf public/slides/anatomy/brachial-plexus 3 8 14

Writes slide-NN.webp files, max 1600 px wide, quality tuned to stay near 150 KB.
"""
import os
import subprocess
import sys
import tempfile

from PIL import Image


def render(pdf, out_dir, slides):
    os.makedirs(out_dir, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        for n in slides:
            prefix = os.path.join(tmp, f"s{n}")
            subprocess.run(
                ["pdftoppm", "-png", "-f", str(n), "-l", str(n), "-scale-to-x", "1600", "-scale-to-y", "-1", pdf, prefix],
                check=True,
            )
            png = next(os.path.join(tmp, f) for f in os.listdir(tmp) if f.startswith(f"s{n}-") and f.endswith(".png"))
            im = Image.open(png).convert("RGB")
            dst = os.path.join(out_dir, f"slide-{n:02d}.webp")
            for q in (80, 70, 60, 50):
                im.save(dst, "WEBP", quality=q, method=6)
                if os.path.getsize(dst) <= 160_000:
                    break
            print(f"{dst}  {os.path.getsize(dst) // 1024} KB")
            os.remove(png)


if __name__ == "__main__":
    render(sys.argv[1], sys.argv[2], [int(x) for x in sys.argv[3:]])
