import os
from PIL import Image, ImageDraw, ImageFont

BASE = "/home/claude/press-industrial/public"

# path -> (width, height)
images = {
    "images/hero-machine.webp": (1200, 1000),
    "images/factory.webp": (900, 1125),
    "images/factory-wide.webp": (1200, 900),
    "images/og-default.webp": (1200, 630),
    "images/applications/punching.webp": (900, 675),
    "images/applications/blanking.webp": (900, 675),
    "images/applications/bending.webp": (900, 675),
    "images/applications/forming.webp": (900, 675),
    "images/applications/stamping.webp": (900, 675),
    "images/applications/sheet-metal-processing.webp": (900, 675),
    "images/applications/component-manufacturing.webp": (900, 675),
    "images/industries/automotive-components.webp": (700, 875),
    "images/industries/electrical-equipment.webp": (700, 875),
    "images/industries/sheet-metal-fabrication.webp": (700, 875),
    "images/industries/appliances.webp": (700, 875),
    "images/industries/hardware-manufacturing.webp": (700, 875),
    "images/industries/industrial-components.webp": (700, 875),
    "images/industries/engineering-workshops.webp": (700, 875),
    "images/industries/general-manufacturing.webp": (700, 875),
    "images/infrastructure/machine-shop.webp": (1000, 900),
    "images/infrastructure/assembly-area.webp": (900, 675),
    "images/infrastructure/testing-area.webp": (900, 675),
    "images/infrastructure/factory.webp": (900, 675),
    "images/infrastructure/quality-inspection.webp": (900, 675),
    "images/infrastructure/engineering-team.webp": (900, 675),
    "images/products/pneumatic-power-press.webp": (1000, 750),
    "images/products/pneumatic-power-press-side.webp": (1000, 1000),
    "images/products/pneumatic-power-press-detail.webp": (1000, 1000),
    "images/products/c-frame-power-press.webp": (1000, 750),
    "images/products/c-frame-power-press-side.webp": (1000, 1000),
    "images/products/high-speed-power-press.webp": (1000, 750),
    "images/products/sheet-metal-power-press.webp": (1000, 750),
    "images/products/precision-power-press.webp": (1000, 750),
    "images/products/customized-power-press.webp": (1000, 750),
    "images/resources/what-is-pneumatic-power-press.webp": (1200, 675),
    "images/resources/how-to-choose-power-press.webp": (1200, 675),
    "images/resources/pneumatic-vs-mechanical.webp": (1200, 675),
}

NAVY = (18, 48, 74)
NAVY_LIGHT = (27, 63, 94)
STEEL = (40, 91, 120)
COPPER = (200, 135, 61)
BORDER = (220, 226, 230)

try:
    font_label = ImageFont.truetype(
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 22
    )
    font_small = ImageFont.truetype(
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 15
    )
except Exception:
    font_label = ImageFont.load_default()
    font_small = ImageFont.load_default()

for rel_path, (w, h) in images.items():
    full_path = os.path.join(BASE, rel_path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)

    img = Image.new("RGB", (w, h), NAVY)
    draw = ImageDraw.Draw(img)

    # subtle diagonal gradient-ish bands using steel/navy-light
    for i in range(0, w + h, 40):
        draw.line([(i, 0), (0, i)], fill=NAVY_LIGHT, width=1)

    # technical grid
    step = 48
    for x in range(0, w, step):
        draw.line([(x, 0), (x, h)], fill=(30, 66, 94), width=1)
    for y in range(0, h, step):
        draw.line([(0, y), (w, y)], fill=(30, 66, 94), width=1)

    # corner brackets (copper) — echoes the site's spec-frame motif
    bl = 40
    draw.line([(20, 20), (20 + bl, 20)], fill=COPPER, width=4)
    draw.line([(20, 20), (20, 20 + bl)], fill=COPPER, width=4)
    draw.line([(w - 20, h - 20), (w - 20 - bl, h - 20)], fill=COPPER, width=4)
    draw.line([(w - 20, h - 20), (w - 20, h - 20 - bl)], fill=COPPER, width=4)

    label = os.path.splitext(os.path.basename(rel_path))[0].replace("-", " ").upper()
    dims = f"{w} × {h}"

    tb = draw.textbbox((0, 0), label, font=font_label)
    tw, th = tb[2] - tb[0], tb[3] - tb[1]
    draw.text(((w - tw) / 2, (h - th) / 2 - 10), label, fill=(255, 255, 255), font=font_label)

    sb = draw.textbbox((0, 0), dims, font=font_small)
    sw, sh = sb[2] - sb[0], sb[3] - sb[1]
    draw.text(((w - sw) / 2, (h - th) / 2 + 22), dims, fill=(150, 180, 200), font=font_small)

    tag = "REPLACE WITH REAL PHOTOGRAPHY"
    tb2 = draw.textbbox((0, 0), tag, font=font_small)
    tw2 = tb2[2] - tb2[0]
    draw.text(((w - tw2) / 2, h - 34), tag, fill=COPPER, font=font_small)

    img.save(full_path, "WEBP", quality=82)

print(f"Generated {len(images)} placeholder images.")
