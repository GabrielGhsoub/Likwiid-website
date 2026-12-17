"""Geometry of the Likwiid logo ("Flow"): wordmark and mark drawn from round-ended strokes.

Every letter is one stroke weight with round ends. The last two letters i bend like moving
water; on their own they are the mark. Strokes are converted to outlines so the paths work
with a plain fill. Units: baseline y=0, y down, x-height 100, ascender 152.

Needs: skia-pathops, fonttools.
"""
import pathops
from fontTools.pens.svgPathPen import SVGPathPen

T = 24.0  # stroke weight
XH, ASC = 100.0, 152.0
DOT_R, DOT_Y = 15.0, -143.0
PITCH = 50.0  # stem to stem
BEND = 10.0  # how far the flowing i leans each way

KAPPA = 0.5522847498


def num(v):
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


def line(x1, y1, x2, y2):
    return [("M", x1, y1), ("L", x2, y2)]


def flow(x, top, bottom, bend, ease=0.40):
    """One S stroke: both ends vertical, the top `bend` to the right, the bottom to the left."""
    h = bottom - top
    return [
        ("M", x + bend, top),
        ("C", x + bend, top + h * ease, x - bend, bottom - h * ease, x - bend, bottom),
    ]


def wave(x, width, top, bottom, middle):
    """The w as one line with round troughs and a round middle."""
    q, h = width / 4, bottom - top
    return [
        ("M", x, top),
        ("C", x + q * 0.28, top + h * 0.62, x + q * 0.42, bottom, x + q, bottom),
        ("C", x + q * 1.58, bottom, x + q * 1.5, middle, x + 2 * q, middle),
        ("C", x + q * 2.5, middle, x + q * 2.42, bottom, x + 3 * q, bottom),
        ("C", x + q * 3.58, bottom, x + q * 3.72, top + h * 0.62, x + width, top),
    ]


def ring(cx, cy, r):
    k = r * KAPPA
    return [
        ("M", cx + r, cy),
        ("C", cx + r, cy + k, cx + k, cy + r, cx, cy + r),
        ("C", cx - k, cy + r, cx - r, cy + k, cx - r, cy),
        ("C", cx - r, cy - k, cx - k, cy - r, cx, cy - r),
        ("C", cx + k, cy - r, cx + r, cy - k, cx + r, cy),
        ("Z",),
    ]


def outline(strokes, weight, transform=lambda x, y: (x, y)):
    """Stroke each line with round ends, merge the result, return an SVG path."""
    merged = pathops.Path()
    for cmds in strokes:
        p = pathops.Path()
        for c in cmds:
            pts = [transform(c[i], c[i + 1]) for i in range(1, len(c), 2)]
            if c[0] == "M":
                p.moveTo(*pts[0])
            elif c[0] == "L":
                p.lineTo(*pts[0])
            elif c[0] == "C":
                p.cubicTo(*pts[0], *pts[1], *pts[2])
            else:
                p.close()
        p.stroke(weight, pathops.LineCap.ROUND_CAP, pathops.LineJoin.ROUND_JOIN, 4)
        p.convertConicsToQuads(0.02)
        merged = pathops.op(merged, p, pathops.PathOp.UNION)
    pen = SVGPathPen(None, ntos=num)
    merged.draw(pen)
    return pen.getCommands()


def dot(cx, cy, r):
    return f"M{num(cx - r)} {num(cy)}a{num(r)} {num(r)} 0 1 0 {num(2 * r)} 0a{num(r)} {num(r)} 0 1 0 {num(-2 * r)} 0Z"


def wordmark():
    """Paths with the top of the dots at y=0. Returns letters, dots, w, h, base (baseline y)."""
    r = T / 2
    top, asc, base = -(XH - r), -(ASC - r), -r
    s, d = [], []
    x = r
    s.append(line(x, asc, x, base))  # l
    x += PITCH
    s.append(line(x, top, x, base))  # i
    d.append((x, DOT_Y))
    x += PITCH
    s += [line(x, asc, x, base), line(x + 50, top, x + 3, -43), line(x + 19, -56, x + 55, base)]  # k
    x += 97
    s.append(wave(x, 118, top, base, top * 0.86))  # w
    x += 118 + 52
    for _ in range(2):  # ii
        s.append(flow(x, top, base, BEND))
        d.append((x + BEND, DOT_Y))
        x += PITCH
    bowl = (XH - T) / 2
    cx = x - 6 + bowl
    s += [ring(cx, -XH / 2, bowl), line(cx + bowl, asc, cx + bowl, base)]  # d
    lift = -(DOT_Y - DOT_R)
    return dict(
        letters=outline(s, T, lambda px, py: (px, py + lift)),
        dots="".join(dot(px, py + lift, DOT_R) for px, py in d),
        w=cx + bowl + r,
        h=lift,
        base=lift,
    )


def mark(scale=1.0, weight=8.0, gap=8.8, bend=3.6, top=27.0, bottom=50.5, dot_y=14.4, dot_r=5.1):
    """The two flowing letters i in a 64 box, scaled about the centre."""
    cy = ((dot_y - dot_r) + (bottom + weight / 2)) / 2
    tf = lambda px, py: (32 + (px - 32.75) * scale, 32 + (py - cy) * scale)
    strokes = [flow(32 - gap, top, bottom, bend), flow(32 + gap, top, bottom, bend)]
    dots = [tf(32 - gap + bend, dot_y), tf(32 + gap + bend, dot_y)]
    return dict(
        stems=outline(strokes, weight * scale, tf),
        dots="".join(dot(px, py, dot_r * scale) for px, py in dots),
    )
