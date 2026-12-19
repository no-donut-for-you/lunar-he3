"""Regolith thickness (m): Rajsic et al. (2026) point estimates, inverse-distance weighted on the 0.25 deg grid.

Reproduces the map of the paper (github.com/mattjsquared/lunar-surface-regolith v2.0.0, reproduce.ipynb cells
54 to 58): 54 published estimates (RegolithData_Literature.xlsx) plus 13 crater-group estimates of that work,
IDW with the 9 nearest points and power 2 (pyinterp RTree, ECEF chord distance). The field is smooth over
hundreds of km: it is a regional estimate, not a local measurement. regolith_nearest = great-circle distance
to the nearest estimate, so a reader can tell interpolation from support."""
import re
import zipfile
import xml.etree.ElementTree as ET
import numpy as np
from ..cells import write_grid
from ..config import GRID_H, GRID_PPD, GRID_W, MOON_RADIUS_M, RAW, WORK
from ..gdalutil import done

SRC = RAW / "regolith" / "RegolithData_Literature.xlsx"
K, POWER = 9, 2
# Rajsic et al. 2026, "this work": N_local-weighted logistic crossover per crater group (notebook cell 54 output).
CRATER_GROUPS = [  # lat, lon, thickness m
    (27.111220, -71.214867, 4.521834), (11.244084, -40.676062, 3.997960), (18.442517, -58.089406, 3.466899),
    (13.419242, -54.883216, 3.777655), (17.941186, -76.061500, 4.606600), (41.354966, -55.378698, 3.533305),
    (42.574076, -99.031315, 6.745197), (23.140423, -149.706098, 5.248255), (-7.527028, -134.086720, 5.108240),
    (23.375056, -108.009476, 7.016597), (16.583773, -76.045511, 5.268340), (28.564781, -135.758478, 4.942530),
    (10.362722, -139.743401, 5.059156),
]
NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}


def xlsx_rows(path):
    """First sheet as a list of {header: value} (stdlib only; numbers as float, text as str)."""
    z = zipfile.ZipFile(path)
    shared = [("".join(t.text or "" for t in si.iter(f"{{{NS['m']}}}t")))
              for si in ET.fromstring(z.read("xl/sharedStrings.xml")).findall("m:si", NS)]
    sheet = ET.fromstring(z.read("xl/worksheets/sheet1.xml"))
    table = []
    for row in sheet.iter(f"{{{NS['m']}}}row"):
        cells = {}
        for c in row.findall("m:c", NS):
            col = re.match(r"[A-Z]+", c.get("r")).group()
            v = c.find("m:v", NS)
            if v is None:
                continue
            cells[col] = shared[int(v.text)] if c.get("t") == "s" else float(v.text)
        table.append(cells)
    head = table[0]
    return [{head[k]: r.get(k) for k in head} for r in table[1:] if r]


def thickness(v):
    """Same rule as the authors' parse_measurements: first number of '4-5 m' or '6 ± 1'."""
    if isinstance(v, float):
        return v
    return float(str(v).strip(" m").split("-")[0].split("±")[0])


def points():
    rows = [r for r in xlsx_rows(SRC) if r.get("lat") is not None]
    lit = [(float(r["lat"]), float(r["lon"]), thickness(r["regolith_thickness (m)"])) for r in rows]
    p = np.array(lit + CRATER_GROUPS, dtype=np.float64)
    p[:, 1] = np.where(p[:, 1] > 180, p[:, 1] - 360, p[:, 1])
    return p


def unit(lat, lon):
    la, lo = np.radians(lat), np.radians(lon)
    return np.stack([np.cos(la) * np.cos(lo), np.cos(la) * np.sin(lo), np.sin(la)], axis=-1)


def idw(pts, lat, lon):
    """IDW of the K nearest points (chord distance in 3D, like pyinterp), plus arc distance to the nearest (km)."""
    q, p = unit(lat, lon), unit(pts[:, 0], pts[:, 1])
    chord = np.linalg.norm(q[:, None, :] - p[None, :, :], axis=-1) * MOON_RADIUS_M
    near = np.argsort(chord, axis=1)[:, :K]
    d = np.take_along_axis(chord, near, axis=1)
    w = 1.0 / np.maximum(d, 1e-6) ** POWER
    value = (w * pts[near, 2]).sum(axis=1) / w.sum(axis=1)
    arc_km = 2 * MOON_RADIUS_M * np.arcsin(np.clip(d[:, 0] / (2 * MOON_RADIUS_M), 0, 1)) / 1000
    return value, arc_km


def prepare():
    out = {"regolith": WORK / "regolith_4.tif", "regolith_nearest": WORK / "regolith_nearest_4.tif"}
    if not done(out["regolith"], SRC, __file__) or not done(out["regolith_nearest"], SRC, __file__):
        pts = points()
        lat = 90 - (np.arange(GRID_H) + 0.5) / GRID_PPD
        lon = -180 + (np.arange(GRID_W) + 0.5) / GRID_PPD
        val, near = np.empty((GRID_H, GRID_W)), np.empty((GRID_H, GRID_W))
        for y in range(0, GRID_H, 24):
            la, lo = np.meshgrid(lat[y:y + 24], lon, indexing="ij")
            v, n = idw(pts, la.ravel(), lo.ravel())
            val[y:y + 24], near[y:y + 24] = v.reshape(la.shape), n.reshape(la.shape)
        write_grid(val, out["regolith"])
        write_grid(near, out["regolith_nearest"])
    return {k: {"value": p, "display": None} for k, p in out.items()}
