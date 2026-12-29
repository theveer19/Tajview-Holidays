"""Paints the Pushkar arch (assets/img/finder/pushkar.webp).
There is no Pushkar photo in the project, so this is an illustration: the ghats at
first light, coloured and grained to sit beside the photographs. Replace the file
with a real photo (324x540) when one is available. Needs Playwright and Chrome."""
import random, sys, io
from playwright.sync_api import sync_playwright
from PIL import Image, ImageEnhance
random.seed(11)
W, H, LINE = 648, 1080, 640
def arch(x, y, w, h, c): return f'<path d="M{x} {y+h}V{y+w*.55:.1f}Q{x} {y+w*.12:.1f} {x+w/2} {y}Q{x+w} {y+w*.12:.1f} {x+w} {y+w*.55:.1f}V{y+h}z" fill="{c}"/>'
def dome(cx, y, r, c, hi): return f'<path d="M{cx-r} {y}C{cx-r*1.15} {y-r*.9} {cx-r*.35} {y-r*1.15} {cx} {y-r*1.6}C{cx+r*.35} {y-r*1.15} {cx+r*1.15} {y-r*.9} {cx+r} {y}z" fill="{c}"/><path d="M{cx-r} {y}C{cx-r*1.15} {y-r*.9} {cx-r*.35} {y-r*1.15} {cx} {y-r*1.6}C{cx-r*.1} {y-r} {cx-r*.35} {y-r*.5} {cx-r*.3} {y}z" fill="{hi}"/><path d="M{cx} {y-r*1.55}v{-r*.5:.1f}" stroke="{hi}" stroke-width="3"/>'
def chhatri(cx, y, w, c, hi, sh):
    s = f'<rect x="{cx-w*.6}" y="{y-6}" width="{w*1.2}" height="7" fill="{hi}"/>' + dome(cx, y-6, w*.44, c, hi)
    for i in range(4): s += f'<rect x="{cx-w/2+i*(w-6)/3:.1f}" y="{y}" width="6" height="{w*.62:.1f}" fill="{hi if i<2 else c}"/>'
    return s + f'<rect x="{cx-w*.42}" y="{y}" width="{w*.84}" height="{w*.62:.1f}" fill="{sh}" opacity=".45"/>'
def town():
    s = ''
    # far row, hazy
    x = -20
    while x < W:
        w, h = random.randint(60, 120), random.randint(70, 150)
        s += f'<rect x="{x}" y="{LINE-110-h}" width="{w}" height="{h+20}" fill="{random.choice(["#C99B86","#BE8E7C","#D3A88F"])}"/>'
        for i in range(w//24): s += f'<rect x="{x+9+i*24}" y="{LINE-96-h+random.randint(0,20)}" width="9" height="16" fill="#8A5B57" opacity=".6"/>'
        if random.random() < .5: s += dome(x+w/2, LINE-110-h, 20, "#CFA08B", "#E9C3A0")
        x += w - 4
    # temple tower
    s += f'<path d="M410 {LINE-96}L418 {LINE-240}Q436 {LINE-352} 452 {LINE-378}Q468 {LINE-352} 486 {LINE-240}L494 {LINE-96}z" fill="#B4563A"/><path d="M410 {LINE-96}L418 {LINE-240}Q436 {LINE-352} 452 {LINE-378}Q446 {LINE-300} 442 {LINE-96}z" fill="#DB8A5C"/><path d="M452 {LINE-376}v-34" stroke="#F2C777" stroke-width="4"/><path d="M452 {LINE-408}l26 8-26 9z" fill="#D8552F"/>'
    for k in range(7): s += f'<path d="M{416+k*2} {LINE-130-k*30}h{72-k*4}" stroke="#7E3425" stroke-width="3" opacity=".5"/>'
    # near row, whitewashed and sunlit from the left
    x = -14
    for w, h in [(118,132),(92,176),(136,118),(104,96),(98,150),(140,122)]:
        c, sh = random.choice([("#F1DCC0","#C79C83"),("#EBCFAF","#BE8F77"),("#F6E6CE","#CDA58C")])
        y = LINE-52-h
        s += f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}"/><rect x="{x+w*.72:.0f}" y="{y}" width="{w*.28:.0f}" height="{h}" fill="{sh}"/><rect x="{x-3}" y="{y-5}" width="{w+6}" height="9" fill="#FBEBD0"/>'
        for r in range(int(h//52)):
            for i in range(int(w//30)): s += arch(x+9+i*30, y+18+r*52, 15, 27, "#7A4A45")
        s += chhatri(x+w*.32, y-28, 40, "#DDB591", "#FBE9CB", "#A46A58")
        x += w - 2
    # the ghats: long steps down to the lake
    for k in range(9):
        s += f'<rect x="-10" y="{LINE-54+k*6}" width="{W+20}" height="6.500" fill="{["#EBCDA9","#C39678"][k%2]}"/>'
    for cx in (150, 330, 560): s += chhatri(cx, LINE-70, 52, "#E6C19B", "#FFEFD2", "#9C6152")
    for _ in range(26):
        px, k = random.randint(10, W-10), random.randint(1, 7); s += f'<path d="M{px} {LINE-50+k*6}q3 -15 6 0z" fill="{random.choice(["#B9361F","#E08A1E","#7A2B47","#F4E3C6","#35506B"])}"/>'
    return s
T = town()
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 {W} {H}" width="{W}" height="{H}">
<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#53617F"/><stop offset=".3" stop-color="#A58791"/><stop offset=".62" stop-color="#EDB48C"/><stop offset="1" stop-color="#F9D9A3"/></linearGradient>
<linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D79C7C" stop-opacity=".25"/><stop offset=".5" stop-color="#6C5B70" stop-opacity=".6"/><stop offset="1" stop-color="#232E4C" stop-opacity=".95"/></linearGradient>
<radialGradient id="g"><stop offset="0" stop-color="#FFF1C9"/><stop offset=".18" stop-color="#FFDF9E" stop-opacity=".85"/><stop offset="1" stop-color="#F6B983" stop-opacity="0"/></radialGradient>
<filter id="r" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".006 .085" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="34" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="1.6 2.6"/></filter>
<filter id="p" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".055" numOctaves="3" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7"/><feGaussianBlur stdDeviation=".9"/></filter>
<filter id="c" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".004 .018" numOctaves="4" seed="3"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 .84 0 0 0 0 .7 0 0 0 1.9 -.85"/></filter>
<filter id="b"><feGaussianBlur stdDeviation="5"/></filter></defs>
<rect width="{W}" height="{LINE}" fill="url(#s)"/><rect width="{W}" height="{LINE-120}" filter="url(#c)" opacity=".55"/><circle cx="190" cy="380" r="260" fill="url(#g)"/>
<path d="M-20 {LINE-150}Q90 {LINE-330} 210 {LINE-236}T430 {LINE-262}T680 {LINE-190}V{LINE}H-20z" fill="#A87C84" opacity=".75" filter="url(#b)"/>
<g filter="url(#p)">{T}</g>
<rect y="{LINE}" width="{W}" height="{H-LINE}" fill="#C08E77"/>
<g filter="url(#r)" opacity=".9"><g transform="matrix(1 0 0 -1 0 {LINE*2})">{T}</g></g>
<rect y="{LINE}" width="{W}" height="{H-LINE}" fill="url(#w)"/><path d="M0 {LINE}H{W}" stroke="#5E3B3C" stroke-width="4" opacity=".55"/></svg>'''
out = sys.argv[1] if len(sys.argv) > 1 else "assets/img/finder/pushkar.webp"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"]); g = b.new_page(viewport={"width": W, "height": H})
    g.set_content(f'<body style="margin:0">{svg}'); im = Image.open(io.BytesIO(g.screenshot())).convert("RGB"); b.close()
im = im.resize((W // 2, H // 2), Image.LANCZOS)
im = ImageEnhance.Color(ImageEnhance.Contrast(im).enhance(1.28)).enhance(1.45)
noise = Image.effect_noise(im.size, 26).convert("RGB")
Image.blend(im, Image.composite(im, noise, Image.new("L", im.size, 128)), .16).save(out, quality=80, method=6)
