"""Places the site's real board pages (PDF raster) onto the blank sheets of the Flow table scene.

usage: python3 compose.py <scene.jpg> <out.jpg>
"""
import sys
from PIL import Image, ImageChops, ImageDraw, ImageFilter

scene_path, out_path = sys.argv[1:3]
scene = Image.open(scene_path).convert('RGB')

# Sheet corners (TL, TR, BR, BL) found by flood fill on the blank sheets.
SHEETS = [
    [(91, 330), (362, 270), (442, 626), (172, 687)],
    [(453, 279), (727, 265), (744, 625), (470, 637)],
    [(827, 223), (1097, 273), (1034, 626), (762, 577)],
]
PAGES = ['tablero-1.png', 'tablero-2.png', 'tablero-3.png']


def solve(a, b):
    n = len(b)
    m = [row[:] + [b[i]] for i, row in enumerate(a)]
    for c in range(n):
        p = max(range(c, n), key=lambda r: abs(m[r][c]))
        m[c], m[p] = m[p], m[c]
        for r in range(n):
            if r != c:
                f = m[r][c] / m[c][c]
                for k in range(c, n + 1):
                    m[r][k] -= f * m[c][k]
    return [m[i][n] / m[i][i] for i in range(n)]


def perspective_coeffs(dst, src):
    """Coefficients mapping output points (dst) to input points (src), as PIL expects."""
    a, b = [], []
    for (x, y), (u, v) in zip(dst, src):
        a.append([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.append(u)
        a.append([0, 0, 0, x, y, 1, -v * x, -v * y]); b.append(v)
    return solve(a, b)


def board_only(path):
    """The cream board of the printed page, without the white margins and crop marks."""
    page = Image.open(path).convert('RGB')
    w, h = page.size
    px = page.load()
    xs, ys = [], []
    for y in range(0, h, 2):
        for x in range(0, w, 2):
            r, g, bl = px[x, y]
            if r > 225 and g > 215 and 180 < bl < 238:
                xs.append(x); ys.append(y)
    return page.crop((min(xs), min(ys), max(xs) + 2, max(ys) + 2))


def dist(p, q):
    return ((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2) ** 0.5


def lighting(region_mask):
    """The light on the blank sheet, scaled so its brightest part is white: multiplies the board like a print."""
    hist = [scene.getchannel(c).histogram(mask=region_mask) for c in range(3)]
    refs = []
    for h in hist:
        total, acc, ref = sum(h), 0, 255
        for v in range(255, -1, -1):
            acc += h[v]
            if acc >= total * 0.03:
                ref = v; break
        refs.append(ref)
    # Half way between the raw sheet (warm, as lit) and the normalized light, so the print keeps the warm light.
    bands = [scene.getchannel(c).point(lambda v, r=refs[c]: min(255, round(0.5 * v * 255 / r + 0.5 * v))) for c in range(3)]
    return Image.merge('RGB', bands)


out = scene.copy()
for quad, page_path in zip(SHEETS, PAGES):
    board = board_only(page_path)
    sheet_w = (dist(quad[0], quad[1]) + dist(quad[3], quad[2])) / 2
    sheet_h = (dist(quad[0], quad[3]) + dist(quad[1], quad[2])) / 2
    ch = 2000
    cw = round(ch * sheet_w / sheet_h)
    # The board fills the sheet's height with a small margin, centered: same proportions as the site's board.
    bh = round(ch * 0.93)
    bw = round(bh * board.width / board.height)
    # The board's cream reaches the sheet's edges, so the whole sheet reads as one printed board.
    cream = board.getpixel((6, board.height // 2))
    canvas = Image.new('RGB', (cw, ch), cream)
    ox, oy = (cw - bw) // 2, (ch - bh) // 2
    canvas.paste(board.resize((bw, bh), Image.LANCZOS), (ox, oy))
    coeffs = perspective_coeffs(quad, [(0, 0), (cw, 0), (cw, ch), (0, ch)])
    warped = canvas.transform(scene.size, Image.PERSPECTIVE, coeffs, Image.BICUBIC, fillcolor=cream)
    sheet_mask = Image.new('L', scene.size, 0)
    ImageDraw.Draw(sheet_mask).polygon(quad, fill=255)
    printed = ImageChops.multiply(warped, lighting(sheet_mask))
    out.paste(printed, (0, 0), sheet_mask.filter(ImageFilter.GaussianBlur(0.6)))

# Same 3:2 frame as before (1200x800): trim a little from the top and bottom.
out = out.crop((0, 40, 1200, 840))
out.save(out_path, quality=84, optimize=True, progressive=True)
print('saved', out_path, out.size)
