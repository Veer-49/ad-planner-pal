#!/usr/bin/env python3
"""
Generates 1200x630 branded Open Graph cards into public/og/.
Run: python3 scripts/generate-og-images.py   (needs Pillow + Roboto variable font)
Re-run whenever a tool's name/tagline in src/lib/seo-data.ts changes.
"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os

W, H = 1200, 630
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONT = "/usr/share/fonts/truetype/google-fonts/ofl/roboto/Roboto[wdth,wght].ttf"
BLUE_BG = (221, 238, 250)     # light sky blue (smartads-blue)
BLUE_DK = (45, 96, 140)
RED = (255, 30, 45)
INK = (38, 62, 84)

def font(size, weight):
    f = ImageFont.truetype(FONT, size)
    try: f.set_variation_by_axes([weight, 100])  # Weight, Width
    except Exception: pass
    return f

CARDS = [
    # file, image, channel label, title, tagline
    ("home.png", "smartads-hero.jpg", "India's media planning platform", "Free Ad Planning Tools", "Plan, price and pace campaigns across every major Indian media channel"),
    ("ctv-planner.png", "tool-ctv.jpg", "Connected TV", "CTV Planner", "Plan Connected TV campaigns and get an instant estimate"),
    ("radio-planner.png", "tool-radio.jpg", "Radio", "Radio Planner", "FM radio rates and campaign estimates across 23 cities"),
    ("newspaper-planner.png", "tool-newspaper.jpg", "Newspaper", "Newspaper Planner", "Compare print formats and get instant rate estimates"),
    ("dooh-planner.png", "tool-dooh.jpg", "Digital Out-of-Home", "DOOH Planner", "Target by city, venue and screen type"),
    ("programmatic-planner.png", "tool-programmatic.jpg", "Programmatic", "Programmatic Planner", "Display, video, native and audio campaign estimates"),
    ("ipl-budget-estimator.png", "tool-ipl.jpg", "IPL", "IPL Budget Estimator", "Plan your IPL advertising budget in minutes"),
    ("budget-estimator.png", "tool-budget.jpg", "Multi-channel", "Budget Estimator", "Allocate budget across digital, TV, radio, print and outdoor"),
    ("tv-planner.png", "tool-tv.jpg", "Television", "TV Advertising Tool", "Explore Indian TV ad formats with an interactive visualiser"),
    ("influencer-planner.png", "tool-influencer.jpg", "Influencer", "Influencer Planner", "Creator recommendations, budget and expected reach"),
    ("mash-insights.png", "tool-analytics.jpg", "Analytics", "MASH Insights", "Audience, market and location-level media insights"),
    ("competition-benchmarking.png", "tool-benchmarking.jpg", "Benchmarking", "Competition Benchmarking", "See where your brand stands against competitors"),
]

def wrap(draw, text, fnt, max_w):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if draw.textlength(t, font=fnt) <= max_w: cur = t
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines

def rounded(im, radius):
    mask = Image.new("L", im.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, *im.size), radius, fill=255)
    out = Image.new("RGBA", im.size); out.paste(im, (0, 0), mask); return out

logo = Image.open(os.path.join(ROOT, "public/smartadslogo.png")).convert("RGBA")
logo = logo.resize((250, int(250 * logo.height / logo.width)), Image.LANCZOS)

os.makedirs(os.path.join(ROOT, "public/og"), exist_ok=True)
for fname, img, label, title, tag in CARDS:
    canvas = Image.new("RGB", (W, H), BLUE_BG)
    d = ImageDraw.Draw(canvas)
    # white panel on the right for the image
    px, py, pw, ph = 690, 60, 450, 510
    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle((px, py + 10, px + pw, py + ph + 10), 28, fill=(30, 60, 90, 60))
    canvas.paste(Image.alpha_composite(canvas.convert("RGBA"), shadow.filter(ImageFilter.GaussianBlur(16))).convert("RGB"))
    d = ImageDraw.Draw(canvas)
    src = Image.open(os.path.join(ROOT, "src/assets", img)).convert("RGB")
    # cover-crop to panel
    r = max(pw / src.width, ph / src.height)
    src = src.resize((int(src.width * r) + 1, int(src.height * r) + 1), Image.LANCZOS)
    l, t = (src.width - pw) // 2, (src.height - ph) // 2
    src = src.crop((l, t, l + pw, t + ph))
    canvas.paste(rounded(src, 28), (px, py), rounded(src, 28))

    # left column
    x = 70
    canvas.paste(logo, (x, 62), logo)
    d.rounded_rectangle((x, 190, x + 64, 196), 3, fill=RED)
    d.text((x, 214), label.upper(), font=font(24, 700), fill=BLUE_DK)
    tf = font(70, 800)
    y = 258
    for line in wrap(d, title, tf, 560):
        d.text((x, y), line, font=tf, fill=INK); y += 80
    gf = font(30, 400)
    y += 14
    for line in wrap(d, tag, gf, 560):
        d.text((x, y), line, font=gf, fill=(70, 96, 120)); y += 40
    d.text((x, H - 70), "tools.smartads.in", font=font(26, 600), fill=RED)
    canvas.save(os.path.join(ROOT, "public/og", fname), optimize=True)
    print("wrote", fname)
