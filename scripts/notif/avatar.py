"""Round avatar of Narendra Sir (notif-sir.png, 192x192) for the announcement pop-up and phone notifications.
Usage (from the repo root): python3 scripts/notif/avatar.py"""
from PIL import Image, ImageDraw
s = Image.open('scripts/carousel/sir.webp').convert('RGBA')
pad = Image.new('RGBA', (s.width + 200, s.height + 200)); pad.paste(s, (100, 100))
x0, y0, sz = 40, 65, 560                      # head and shoulders
f = pad.crop((x0, y0, x0 + sz, y0 + sz))
N = 192; f = f.resize((N, N), Image.LANCZOS)
bg = Image.new('RGBA', (N, N)); d = ImageDraw.Draw(bg)
for y in range(N):                            # purple gradient behind the cut-out
    t = y / N; d.line([(0, y), (N, y)], fill=(int(91 + 73 * t), int(46 + 77 * t), int(224 + 31 * t), 255))
bg.alpha_composite(f)
m = Image.new('L', (N * 4, N * 4), 0); ImageDraw.Draw(m).ellipse([0, 0, N * 4 - 1, N * 4 - 1], fill=255); m = m.resize((N, N), Image.LANCZOS)
out = Image.new('RGBA', (N, N)); out.paste(bg, (0, 0), m); out.save('notif-sir.png', optimize=True)
