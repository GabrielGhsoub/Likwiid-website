"""Open Graph cards for the product pages (public/og-direct.png, one per language, and
public/og-frame.png) and for client work (public/og-escuela.png, public/og-padel.png).

Text is drawn as outlines from the site's own font files (Mona Sans, Inter), so the
render does not depend on installed fonts. The Likwiid wordmark comes from likwiid_logo.py.
Needs: fonttools, brotli, skia-pathops, uharfbuzz, pillow, imagequant, rsvg-convert, magick.

  python3 build_og_products.py /path/to/Likwiid-website [out_dir]
"""
import base64
import io
import os
import subprocess
import sys
import tempfile

import imagequant
import uharfbuzz as hb
from PIL import Image
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

from likwiid_logo import wordmark

SITE = sys.argv[1] if len(sys.argv) > 1 else os.getcwd()
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(SITE, "public")
PUB = os.path.join(SITE, "public")
TMP = os.environ.get("OG_TMP") or tempfile.mkdtemp(prefix="og-")

BG, FG, SUB, MUTED, ACC, TEAL = "#0F1115", "#E8EAF0", "#A3ABB8", "#6B7280", "#06B6D4", "#0E7490"
W, H = 1200, 630


def num(v):
    s = f"{v:.1f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


class Face:
    def __init__(self, path, **axes):
        self.tt = TTFont(path)
        buf = io.BytesIO()
        self.tt.flavor = None
        self.tt.save(buf)
        self.upem = self.tt["head"].unitsPerEm
        self.hbfont = hb.Font(hb.Face(buf.getvalue()))
        self.hbfont.set_variations(axes)
        self.gs = self.tt.getGlyphSet(location=axes)
        self.order = self.tt.getGlyphOrder()

    def path(self, text, size, tracking=0.0):
        """Shape with HarfBuzz (kerning on); return (svg path at origin baseline, advance width)."""
        buf = hb.Buffer()
        buf.add_str(text)
        buf.guess_segment_properties()
        hb.shape(self.hbfont, buf, {"kern": True, "liga": True})
        k = size / self.upem
        pen = SVGPathPen(self.gs, ntos=num)
        x = 0.0
        for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
            name = self.order[info.codepoint]
            self.gs[name].draw(TransformPen(pen, (k, 0, 0, -k, x + pos.x_offset * k, -pos.y_offset * k)))
            x += pos.x_advance * k + tracking
        return pen.getCommands(), x - tracking


MONA = Face(os.path.join(PUB, "fonts/MonaSans-Variable-latin.woff2"), wght=650)
INTER = Face(os.path.join(PUB, "fonts/Inter-Variable.woff2"), wght=400, opsz=32)
INTER_MED = Face(os.path.join(PUB, "fonts/Inter-Variable.woff2"), wght=500, opsz=14)

# One wordmark unit is 1/187 em of Mona Sans, so its x-height matches the product name below it.
wm = wordmark()
WM_LETTERS, WM_DOTS, WM_BASE, WM_EM = wm["letters"], wm["dots"], wm["base"], 187.0
WM_TRACK = -14 / 1000  # product name tracking, em


def screenshot(path, crop, width):
    """Trim the capture margins, resize to 2x the drawn width, embed as a JPEG data URI."""
    tmp = os.path.join(TMP, os.path.basename(path) + ".embed.jpg")
    subprocess.run(["magick", path, "-crop", crop, "+repage", "-resize", f"{width * 2}x", "-quality", "90", tmp], check=True)
    w, h = map(int, subprocess.run(["magick", "identify", "-format", "%w %h", tmp], capture_output=True, text=True, check=True).stdout.split())
    return "data:image/jpeg;base64," + base64.b64encode(open(tmp, "rb").read()).decode(), width * h / w


def card(product, lines, shot, crop, url_text):
    x0 = 80
    size = 112
    k = size / WM_EM
    wm_top = 118
    base1 = wm_top + WM_BASE * k
    base2 = base1 + size * 0.98
    prod_path, prod_w = MONA.path(product, size, tracking=WM_TRACK * size)
    if prod_w > 455:  # keep a long name clear of the screenshot, which starts at x = 592
        fit = size * 455 / prod_w
        prod_path, _ = MONA.path(product, fit, tracking=WM_TRACK * fit)

    hero_size, hero_lead = 40, 52
    hero_y = base2 + 82
    hero = []
    for i, line in enumerate(lines):
        p, _ = INTER.path(line, hero_size)
        hero.append(f'<path transform="translate({x0} {num(hero_y + i * hero_lead)})" d="{p}" fill="{SUB}"/>')

    url_path, _ = INTER_MED.path(url_text, 24, tracking=0.2)
    url_y = H - 74

    # Screenshot in a minimal browser frame on the right.
    cw = 552
    uri, ih = screenshot(shot, crop, cw)
    bar = 34
    ch = ih + bar
    cx = W - 56 - cw
    cy = (H - ch) / 2
    dots = "".join(
        f'<circle cx="{num(cx + 22 + i * 18)}" cy="{num(cy + bar / 2)}" r="5.5" fill="{c}"/>'
        for i, c in enumerate(("#3A3F4B", "#3A3F4B", "#3A3F4B"))
    )

    return f"""<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
  <defs>
    <radialGradient id="glow" cx="{num(cx + cw / 2)}" cy="{num(H / 2)}" r="520" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="{TEAL}" stop-opacity="0.42"/>
      <stop offset="1" stop-color="{TEAL}" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="frame"><rect x="{num(cx)}" y="{num(cy)}" width="{cw}" height="{num(ch)}" rx="14"/></clipPath>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="18"/>
      <feOffset dy="14"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.55"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <rect width="{W}" height="{H}" fill="{BG}"/>
  <rect width="{W}" height="{H}" fill="url(#glow)"/>
  <rect x="0" y="0" width="{W}" height="6" fill="{ACC}"/>
  <g transform="translate({x0} {wm_top}) scale({k:.4f})">
    <path d="{WM_LETTERS}" fill="{FG}"/>
    <path d="{WM_DOTS}" fill="{ACC}"/>
  </g>
  <path transform="translate({x0 - 2} {num(base2)})" d="{prod_path}" fill="{ACC}"/>
  {"".join(hero)}
  <path transform="translate({x0} {url_y})" d="{url_path}" fill="{MUTED}"/>
  <g filter="url(#shadow)">
    <rect x="{num(cx)}" y="{num(cy)}" width="{cw}" height="{num(ch)}" rx="14" fill="#1B1E25"/>
  </g>
  <g clip-path="url(#frame)">
    <rect x="{num(cx)}" y="{num(cy)}" width="{cw}" height="{bar}" fill="#1B1E25"/>
    {dots}
    <image x="{num(cx)}" y="{num(cy + bar)}" width="{cw}" height="{num(ih)}" preserveAspectRatio="xMidYMid slice" xlink:href="{uri}"/>
  </g>
  <rect x="{num(cx + 0.5)}" y="{num(cy + 0.5)}" width="{cw - 1}" height="{num(ch - 1)}" rx="13.5" fill="none" stroke="#2A2E38"/>
</svg>
"""


def phone_shot(path, width):
    """Resize a phone capture to 2x the drawn width and embed it as a JPEG data URI."""
    tmp = os.path.join(TMP, os.path.basename(path) + ".phone.jpg")
    subprocess.run(["magick", path, "-resize", f"{width * 2}x", "-quality", "90", tmp], check=True)
    w, h = map(int, subprocess.run(["magick", "identify", "-format", "%w %h", tmp], capture_output=True, text=True, check=True).stdout.split())
    return "data:image/jpeg;base64," + base64.b64encode(open(tmp, "rb").read()).decode(), width * h / w


def work_card(headline, small, shot, url_text):
    """Client work: a headline that says what was built, one line of proof, the page on a phone.

    The wordmark stays small so the card reads as the client's project, not as a Likwiid product.
    """
    x0 = 80
    k = 44 / WM_EM
    wm_top = 70

    head_size, head_lead = 62, 72
    block = (len(headline) - 1) * head_lead + 64
    head_y = (H - block) / 2 + 40
    head = []
    room = W - 96 - 268 - 10 - 36 - x0  # up to the phone, with a gap
    for i, line in enumerate(headline):
        p, width = MONA.path(line, head_size, tracking=-0.012 * head_size)
        if width > room:
            raise ValueError(f"headline line too wide ({width:.0f} > {room}): {line}")
        head.append(f'<path transform="translate({x0 - 2} {num(head_y + i * head_lead)})" d="{p}" fill="{FG}"/>')
    small_path, small_width = INTER.path(small, 28)
    if small_width > room:
        raise ValueError(f"small line too wide ({small_width:.0f} > {room}): {small}")
    small_y = head_y + (len(headline) - 1) * head_lead + 64

    url_path, _ = INTER_MED.path(url_text, 24, tracking=0.2)
    url_y = H - 74

    # The phone stands on the right, cut off by the bottom edge of the card.
    pw = 268
    uri, ih = phone_shot(shot, pw)
    bezel = 10
    px = W - 96 - pw
    py = 62
    return f"""<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
  <defs>
    <radialGradient id="glow" cx="{num(px + pw / 2)}" cy="{num(H / 2)}" r="460" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="{TEAL}" stop-opacity="0.45"/>
      <stop offset="1" stop-color="{TEAL}" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="screen"><rect x="{num(px)}" y="{num(py)}" width="{pw}" height="{num(ih)}" rx="26"/></clipPath>
    <filter id="shadow" x="-30%" y="-20%" width="160%" height="140%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="18"/>
      <feOffset dy="14"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.55"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <rect width="{W}" height="{H}" fill="{BG}"/>
  <rect width="{W}" height="{H}" fill="url(#glow)"/>
  <rect x="0" y="0" width="{W}" height="6" fill="{ACC}"/>
  <g transform="translate({x0} {wm_top}) scale({k:.4f})">
    <path d="{WM_LETTERS}" fill="{FG}"/>
    <path d="{WM_DOTS}" fill="{ACC}"/>
  </g>
  {"".join(head)}
  <path transform="translate({x0} {num(small_y)})" d="{small_path}" fill="{SUB}"/>
  <path transform="translate({x0} {url_y})" d="{url_path}" fill="{MUTED}"/>
  <g filter="url(#shadow)">
    <rect x="{num(px - bezel)}" y="{num(py - bezel)}" width="{pw + 2 * bezel}" height="{num(ih + 2 * bezel)}" rx="36" fill="#1B1E25"/>
  </g>
  <rect x="{num(px - bezel + 0.5)}" y="{num(py - bezel + 0.5)}" width="{pw + 2 * bezel - 1}" height="{num(ih + 2 * bezel - 1)}" rx="35.5" fill="none" stroke="#2A2E38"/>
  <g clip-path="url(#screen)">
    <image x="{num(px)}" y="{num(py)}" width="{pw}" height="{num(ih)}" preserveAspectRatio="xMidYMin slice" xlink:href="{uri}"/>
  </g>
</svg>
"""


ESCUELA_SHOT = os.path.join(PUB, "images", "projects", "escuela-nautica", "phone-top.webp")
WORK_CARDS = {
    "og-escuela": dict(
        headline=["A booking page for", "a boat licence school", "in Valencia"],
        small="Live with real payments since 15 October 2026",
        shot=ESCUELA_SHOT,
        url_text="likwiid.com/work/escuela-nautica-valencia",
    ),
    "og-escuela-es": dict(
        headline=["Página de reservas", "para una escuela", "náutica de Valencia"],
        small="Con pagos reales desde el 15 de octubre de 2026",
        shot=ESCUELA_SHOT,
        url_text="likwiid.com/es/work/escuela-nautica-valencia",
    ),
    "og-escuela-fr": dict(
        headline=["Page de réservation", "pour une école", "nautique à Valence"],
        small="De vrais paiements depuis le 15 octobre 2026",
        shot=ESCUELA_SHOT,
        url_text="likwiid.com/fr/work/escuela-nautica-valencia",
    ),
    "og-escuela-it": dict(
        headline=["Pagina di prenotazione", "per una scuola nautica", "di Valencia"],
        small="Attiva con pagamenti reali dal 15 ottobre 2026",
        shot=ESCUELA_SHOT,
        url_text="likwiid.com/it/work/escuela-nautica-valencia",
    ),
    "og-escuela-pt": dict(
        headline=["Página de reservas", "para uma escola", "náutica em Valência"],
        small="Com pagamentos reais desde 15 de outubro de 2026",
        shot=ESCUELA_SHOT,
        url_text="likwiid.com/pt/work/escuela-nautica-valencia",
    ),
    "og-padel": dict(
        headline=["Padel booking", "and league app", "in Lebanon"],
        small="On the App Store and Google Play",
        shot=os.path.join(PUB, "images", "projects", "padel", "league.webp"),
        url_text="likwiid.com/work/padel-booking",
    ),
}

DIRECT_SHOT = dict(shot=os.path.join(PUB, "direct-demo-atelier-preview.jpg"), crop="1200x820+0+8")

PIE_HOME_SHOT = dict(shot=os.path.join(PUB, "images", "projects", "pie-home", "wall-home.webp"), crop="1600x938+0+0")


CARDS = {
    "og-direct": dict(
        product="Direct",
        lines=["Bookings that flow", "straight to you."],
        shot=os.path.join(PUB, "direct-demo-atelier-preview.jpg"),
        crop="1200x820+0+8",
        url_text="likwiid.com/direct",
    ),
    # The Direct card in each page language: the hero title of that language's Direct page.
    "og-direct-fr": dict(product="Direct", lines=["Des réservations", "qui arrivent directement", "chez vous."], url_text="likwiid.com/fr/direct", **DIRECT_SHOT),
    "og-direct-es": dict(product="Direct", lines=["Reservas que llegan", "directamente a ti."], url_text="likwiid.com/es/direct", **DIRECT_SHOT),
    "og-direct-it": dict(product="Direct", lines=["Prenotazioni che", "arrivano dritte a te."], url_text="likwiid.com/it/direct", **DIRECT_SHOT),
    "og-direct-pt": dict(product="Direct", lines=["Reservas que chegam", "diretamente até si."], url_text="likwiid.com/pt/direct", **DIRECT_SHOT),
    "og-frame": dict(
        product="Frame",
        lines=["A portfolio you own,", "down to the files."],
        shot=os.path.join(PUB, "frame-demo-ana-preview.jpg"),
        crop="1264x756+8+8",
        url_text="likwiid.com/frame",
    ),
    "og-sems": dict(
        product="SEMS",
        lines=["Power per circuit,", "control that stays home."],
        shot=os.path.join(PUB, "images", "projects", "sems", "wall-power.webp"),
        crop="960x600+0+0",
        url_text="likwiid.com/work/sems-energy-management",
    ),
    # Pie Home in each page language. Its case study under /work/ uses the same card.
    "og-pie-home": dict(product="Pie Home", lines=["A home that works", "without internet."], url_text="likwiid.com/pie-home", **PIE_HOME_SHOT),
    "og-pie-home-fr": dict(product="Pie Home", lines=["Une maison qui", "fonctionne sans internet."], url_text="likwiid.com/fr/pie-home", **PIE_HOME_SHOT),
    "og-pie-home-es": dict(product="Pie Home", lines=["Una casa que funciona", "sin internet."], url_text="likwiid.com/es/pie-home", **PIE_HOME_SHOT),
    "og-pie-home-it": dict(product="Pie Home", lines=["Una casa che funziona", "senza internet."], url_text="likwiid.com/it/pie-home", **PIE_HOME_SHOT),
    "og-pie-home-pt": dict(product="Pie Home", lines=["Uma casa que funciona", "sem internet."], url_text="likwiid.com/pt/pie-home", **PIE_HOME_SHOT),
    "og-gite": dict(
        product="Gîte",
        lines=["Changes made as asked,", "a preview made for phones."],
        shot=os.path.join(PUB, "images", "projects", "gite-de-la-gorge", "desktop-home.webp"),
        crop="960x480+0+0",
        url_text="likwiid.com/work/gite-de-la-gorge",
    ),
}

# Optional third argument: comma separated card names, to rebuild only those.
ONLY = set(sys.argv[3].split(",")) if len(sys.argv) > 3 else None
SVGS = {name: card(**spec) for name, spec in CARDS.items() if not ONLY or name in ONLY}
SVGS.update({name: work_card(**spec) for name, spec in WORK_CARDS.items() if not ONLY or name in ONLY})

for name, svg in SVGS.items():
    svg_path = os.path.join(TMP, f"{name}.svg")
    raw_png = os.path.join(TMP, f"{name}.raw.png")
    open(svg_path, "w").write(svg)
    subprocess.run(["rsvg-convert", "-w", str(W), svg_path, "-o", raw_png], check=True)
    out = os.path.join(OUT, f"{name}.png")
    # Palette PNG via libimagequant keeps the photo and the glow clean at a small size.
    img = imagequant.quantize_pil_image(Image.open(raw_png).convert("RGBA"), dithering_level=1.0, max_quality=100, min_quality=85)
    img.save(out, optimize=True)
    print(name, os.path.getsize(out), "bytes")
