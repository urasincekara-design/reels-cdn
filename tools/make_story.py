"""taktik.ai AI-news story renderer: python make_story.py spec.json out.jpg
spec: {"date": "12 ARALIK 2026", "tag": "BİLİM", "title": "...", "bullets": ["..",".."], "source": "Kaynak: ..."}"""
import json, sys
from PIL import Image, ImageDraw, ImageFont
import os
F = '/usr/share/fonts/opentype/inter/Inter-%s.otf'
FALLBACK = {'Black': 'DejaVuSans-Bold', 'Bold': 'DejaVuSans-Bold', 'SemiBold': 'DejaVuSans-Bold', 'Medium': 'DejaVuSans'}
def font(w, s):
    if os.path.exists(F % w): return ImageFont.truetype(F % w, s)
    return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/%s.ttf' % FALLBACK[w], int(s * 0.92))
PAPER, INK, BLUE, CORAL, YEL, GREEN, WHITE = (243,237,226), (20,20,20), (58,91,255), (255,90,60), (255,210,63), (37,194,110), (255,255,255)
W, H = 1080, 1920

def wrap(d, text, f, maxw):
    lines, cur = [], ''
    for w in text.split():
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) <= maxw: cur = t
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines

def box(d, xy, fill, r=28, sh=14, bw=6):
    x0, y0, x1, y1 = xy
    d.rounded_rectangle((x0+sh, y0+sh, x1+sh, y1+sh), r, fill=INK)
    d.rounded_rectangle(xy, r, fill=fill, outline=INK, width=bw)

def render(spec, out):
    im = Image.new('RGB', (W, H), PAPER); d = ImageDraw.Draw(im)
    for y in range(40, H, 48):
        for x in range(40, W, 48): d.ellipse((x-2, y-2, x+2, y+2), fill=(222,214,200))
    # header pill
    hf = font('Black', 44); ht = 'AI GÜNDEM'
    hw = d.textlength(ht, font=hf)
    box(d, (80, 250, 80+hw+70, 340), INK, r=45, sh=0, bw=0)
    d.text((115, 268), ht, font=hf, fill=YEL)
    d.text((80+hw+100, 270), spec['date'], font=font('Bold', 38), fill=INK)
    # main card
    x0, x1, pad = 80, W-94, 56; inner = x1-x0-2*pad
    tf, bf = font('Black', 74), font('SemiBold', 38)
    tl = wrap(d, spec['title'], tf, inner)
    bl = [wrap(d, b, bf, inner-90) for b in spec['bullets']]
    tagf = font('Black', 34); tw = d.textlength(spec['tag'], font=tagf)
    h = pad + 70 + 30 + len(tl)*86 + 40 + sum(len(b)*50+30 for b in bl) + 20 + 50 + pad
    y0 = 400; y1 = y0 + h
    box(d, (x0, y0, x1, y1), WHITE)
    y = y0 + pad
    box(d, (x0+pad, y, x0+pad+tw+48, y+66), BLUE, r=18, sh=6, bw=4)
    d.text((x0+pad+24, y+12), spec['tag'], font=tagf, fill=WHITE)
    y += 70 + 30
    for l in tl: d.text((x0+pad, y), l, font=tf, fill=INK); y += 86
    y += 40
    cols = [CORAL, YEL, GREEN, BLUE]
    for i, b in enumerate(bl):
        box(d, (x0+pad, y+2, x0+pad+60, y+62), cols[i % 4], r=14, sh=5, bw=4)
        n = str(i+1); nf = font('Black', 38)
        d.text((x0+pad+30-d.textlength(n, font=nf)/2, y+9), n, font=nf, fill=INK)
        for j, l in enumerate(b): d.text((x0+pad+90, y + j*50), l, font=bf, fill=INK)
        y += len(b)*50 + 30
    y += 20
    d.line((x0+pad, y, x1-pad, y), fill=(225,220,210), width=3)
    d.text((x0+pad, y+16), spec['source'], font=font('Medium', 30), fill=(110,104,95))
    # footer CTA
    fy = max(y1 + 60, 1500)
    box(d, (80, fy, W-94, fy+110), YEL, r=55, sh=10, bw=5)
    cf = font('Black', 42); ct = 'Her gün yeni AI gelişmesi → @taktik.ai'
    d.text(((W-14)/2 - d.textlength(ct, font=cf)/2, fy+30), ct, font=cf, fill=INK)
    print('footer bottom', fy+120); assert fy + 120 < 1720, 'content too tall for story safe zone'
    im.save(out, 'JPEG', quality=92)

if __name__ == '__main__':
    render(json.load(open(sys.argv[1])), sys.argv[2])
