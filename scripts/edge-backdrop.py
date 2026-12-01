# Makes a "backdrop" image for a Playground station that is shown whole (fit: 'contain'):
# the visual sits in the middle third, and its outermost edge strips are stretched outward
# and softened, so the space around the visual continues its own background (fabric,
# marble...) instead of a flat colour. Used by src/components/StationMedia.jsx.
#   python3 scripts/edge-backdrop.py <poster image> <output .webp>
import sys
from PIL import Image, ImageFilter

src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB')
W = 240
im = im.resize((W, round(W * im.height / im.width)), Image.LANCZOS)
w, h = im.size
k = max(2, round(min(w, h) * 0.03))  # edge strip thickness: 3% of the short side
soft = ImageFilter.GaussianBlur(3)

def band(box, size, full):
    # an edge strip, softened, stretched outward to fill a band, then softened again on its own
    # (PIL repeats a tile's own border pixels while blurring, so no dark seam forms at its edges)
    return im.crop(box).filter(soft).resize(size, Image.BILINEAR).resize(full, Image.BILINEAR).filter(ImageFilter.GaussianBlur(6))

canvas = Image.new('RGB', (w * 3, h * 3))
canvas.paste(band((0, 0, w, k), (w, 1), (w, h)), (w, 0))             # top
canvas.paste(band((0, h - k, w, h), (w, 1), (w, h)), (w, 2 * h))     # bottom
canvas.paste(band((0, 0, k, h), (1, h), (w, h)), (0, h))             # left
canvas.paste(band((w - k, 0, w, h), (1, h), (w, h)), (2 * w, h))     # right
for (x, y, box) in [(0, 0, (0, 0, k, k)), (2 * w, 0, (w - k, 0, w, k)), (0, 2 * h, (0, h - k, k, h)), (2 * w, 2 * h, (w - k, h - k, w, h))]:
    canvas.paste(im.crop(box).resize((1, 1), Image.BOX).resize((w, h)), (x, y))  # corners
canvas.paste(im, (w, h))  # the visual itself (hidden behind the video)
canvas.save(out, 'WEBP', quality=72, method=6)
print(out, canvas.size)
