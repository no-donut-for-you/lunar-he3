"""Colour ramps (colour-blind-safe) and their gdaldem / legend forms."""
import numpy as np

from .config import WORK

RAMPS = {
    "viridis": ["#440154", "#482878", "#3e4a89", "#31688e", "#26828e",
                "#1f9e89", "#35b779", "#6ece58", "#b5de2b", "#fde725"],
    "cividis": ["#00224e", "#123570", "#3b496c", "#575d6d", "#707173",
                "#8a8678", "#a59c74", "#c3b369", "#e1cc55", "#fee838"],
    "inferno": ["#000004", "#1b0c41", "#4a0c6b", "#781c6d", "#a52c60",
                "#cf4446", "#ed6925", "#fb9b06", "#f7d13d", "#fcffa4"],
    "magma":   ["#000004", "#180f3d", "#440f76", "#721f81", "#9e2f7f",
                "#cd4071", "#f1605d", "#fd9668", "#feca8d", "#fcfdbf"],
    "batlow":  ["#011959", "#10405f", "#285f5c", "#50704a", "#807a36",
                "#b48a3e", "#e09a6b", "#fbb0a8", "#faccfa"],
    "gray":    ["#000000", "#ffffff"],
    "psr":     ["#08306b00", "#2171b5ff", "#6baed6ff", "#c6dbefff"],   # 0 = transparent
    # Helunar He-3 ramp v2 (2026-12): wine to peach, high values light. The even five-stop ramp
    # #3B1B2E #7A2E3A #D9542A #FF8A4C #FFE0B8 sampled at the earlier stop positions, so the legend values stay the same.
    # (position 0..1, colour); alpha ramps with value, transparent below 1.5 ppb
    "helio":   [(0, "#3b1b2e"), (0.20, "#6d2a38"), (0.40, "#b34530"), (0.55, "#e15f31"),
                (0.70, "#f77f45"), (0.85, "#ffac77"), (1.00, "#ffe0b8")],
}
RENDER = {"helio": {"alphaRamp": [[1.5, 0.12], [6, 0.55], [11, 0.92]], "transparentBelow": round(1.5 / 18, 6)}}  # [value, alpha]


def positions(ramp):
    cols = RAMPS[ramp]
    if isinstance(cols[0], tuple):
        return cols
    return [(i / (len(cols) - 1), c) for i, c in enumerate(cols)]


def rgba(c):
    return [int((c + "ff")[i:i + 2], 16) for i in (1, 3, 5, 7)]


def colour_at(ramp, x):
    """Interpolated [r, g, b, a] at position x on the ramp."""
    pts = positions(ramp)
    for (x0, c0), (x1, c1) in zip(pts, pts[1:]):
        if x0 <= x <= x1:
            k = (x - x0) / (x1 - x0)
            return [round(a + (b - a) * k) for a, b in zip(rgba(c0), rgba(c1))]
    return rgba(pts[-1][1])


def stops(ramp, vmin, vmax):
    return [[round(vmin + (vmax - vmin) * x, 6), c] for x, c in positions(ramp)]


def alpha_at(ramp_pts, v):
    """Linear alpha between [value, alpha] points, held constant outside."""
    xs, ys = zip(*ramp_pts)
    return float(np.interp(v, xs, ys))


def gdaldem_file(name, ramp, vmin, vmax):
    """Write a gdaldem color-relief table; NaN nodata becomes transparent."""
    path = WORK / f"{name}_ramp.txt"
    opts = RENDER.get(ramp, {})
    cut, aramp = opts.get("transparentBelow"), opts.get("alphaRamp")
    xs = sorted({x for x, _ in positions(ramp)} |
                {(v - vmin) / (vmax - vmin) for v, _ in (aramp or [])} | ({cut} if cut else set()))
    lines = ["nv 0 0 0 0"]
    if cut:
        lines += [f"{vmin} 0 0 0 0", f"{round(vmin + (vmax - vmin) * (cut - 1e-6), 6)} 0 0 0 0"]
        xs = [x for x in xs if x >= cut]
    for x in xs:
        v = round(vmin + (vmax - vmin) * x, 6)
        r, g, b, a = colour_at(ramp, x)
        if aramp:
            a = round(255 * alpha_at(aramp, v))
        lines.append(f"{v} {r} {g} {b} {a}")
    text = "\n".join(lines) + "\n"
    if not path.exists() or path.read_text() != text:   # keep mtime so finished steps stay skipped
        path.write_text(text)
    return path


def legend(ramp, vmin, vmax, units):
    out = {"min": vmin, "max": vmax, "units": units, "ramp": ramp,
           "stops": [{"value": v, "color": c} for v, c in stops(ramp, vmin, vmax)]}
    out.update(RENDER.get(ramp, {}))
    return out
