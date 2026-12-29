"""Puts close-up screenshots of one full-size picture back together (used when the workspace can't download the picture itself).
1. Open the picture's address in the cloud browser at 1920 x 992, so it fits the window (an ad is then 799 px wide, from x 560 to 1360).
2. Take PNG close-ups with region + scale. Four tiles at scale 2.4 give the full 2K: [560,0,960,496] [960,0,1360,496] [560,496,960,992] [960,496,1360,992].
   Two tiles at 1.5 give 1200 px wide: [560,0,1360,496] [560,496,1360,992]. The PNGs land in /tmp/claude-tool-results/.
3. python3 stitch.py <out.webp> <width> <height> <columns> <tile> <tile> ...      (tiles row by row; width and height = final size)"""
import sys
import numpy as np
from PIL import Image
out, w, h, cols = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]); t = [Image.open(f).convert('RGB') for f in sys.argv[5:]]
rows = len(t) // cols; W = sum(i.width for i in t[:cols]); H = sum(t[r * cols].height for r in range(rows)); a = Image.new('RGB', (W, H)); y = 0
for r in range(rows):
    x = 0
    for i in t[r * cols:(r + 1) * cols]: a.paste(i, (x, y)); x += i.width
    y += t[r * cols].height
c = np.where(np.asarray(a).max(2).mean(0) > 30)[0]  # cut off the black sides of the image viewer
a.crop((int(c[0]) + 1, 0, int(c[-1]), H)).resize((w, h), Image.LANCZOS).save(out, quality=90, method=6); print(out, (w, h))
