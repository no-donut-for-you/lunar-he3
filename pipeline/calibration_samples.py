"""LHA-1.3 step 1: per-sample calibration dataset (data/calibration/) and the pre-registered analyses.

Inputs, all in data/calibration/sources/ (written by hand or by transcription, each row with the URL it came from):
  hls_soils.csv          Handbook of Lunar Soils (Morris et al. 1983) soil sheets: TiO2, FeO, Is/FeO, Mz, location
  station_positions.csv  station coordinates and their source
  he_*.csv               helium analyses as printed (see data/calibration/README.md)
Run: pipeline/.venv/bin/python -m pipeline.calibration_samples [stations|samples|analyse]
"""
import csv
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CAL = ROOT / "data" / "calibration"
SRC = CAL / "sources"
HLS_URL = "https://www.lpi.usra.edu/lunar/samples/LunarSoils.pdf"

# Site-average soil TiO2 where no Handbook sheet exists (Luna, Chang'e); same values as LHA-1.2 section 2.
SITE_TIO2 = {
    "Luna 16": (3.4, "Lunar Sourcebook Table 7.15, https://www.lpi.usra.edu/publications/books/lunar_sourcebook/pdf/Chapter07.pdf"),
    "Luna 20": (0.55, "Lunar Sourcebook Table 7.15 (as Luna 16)"),
    "Luna 24": (1.3, "Lunar Sourcebook Table 7.15 (as Luna 16)"),
    "Chang'e-5": (5.0, "Li C. et al. 2022, Natl Sci. Rev. 9, nwab188, doi:10.1093/nsr/nwab188, Table 1"),
    "Chang'e-6": (2.7, "Li C. et al. 2024, Natl Sci. Rev. 11, nwae328, doi:10.1093/nsr/nwae328, Table 2"),
}
A16_STATION_DIGIT = {"0": "Station 10", "1": "Station 1", "2": "Station 2", "3": "Station 13", "4": "Station 4",
                     "5": "Station 5", "6": "Station 6", "7": "Station 11", "8": "Station 8", "9": "Station 9"}
A12_FEATURES = ["Sharp", "Head", "Bench", "Halo", "Surveyor"]


def read(path):
    with open(path, newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def write(path, rows, fields):
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=fields, extrasaction="ignore")
        w.writeheader()
        w.writerows(rows)


def mission_of(sample_id):
    s = str(sample_id)
    if re.fullmatch(r"\d{5}", s):
        return {"10": "Apollo 11", "12": "Apollo 12", "14": "Apollo 14", "15": "Apollo 15"}.get(s[:2]) or \
            {"6": "Apollo 16", "7": "Apollo 17"}.get(s[0], "")
    return ""


def station_of(sample_id, mission, location):
    """Station key for a soil from its sample number and the Handbook location comment."""
    loc = (location or "").upper()
    s = str(sample_id)
    if mission in ("Luna 16", "Luna 20", "Luna 24", "Chang'e-5", "Chang'e-6"):
        return "lander"
    if mission == "Apollo 11":
        return "LM"
    if mission == "Apollo 12":
        for f in A12_FEATURES:
            if f.upper() in loc:
                return f
        return "LM"
    if mission == "Apollo 14":
        m = re.search(r"STATION\s+([A-Z])\b", loc)
        return f"Station {m.group(1)}" if m and m.group(1) in "CG" else "LM"
    if (m := re.search(r"LRV[- ]?(\d+)", loc)):
        return "LRV-" + m.group(1)
    if mission == "Apollo 16":
        return A16_STATION_DIGIT.get(s[1], "LM")
    if mission == "Apollo 17":
        return "LM" if s[1] == "0" else f"Station {s[1]}" if not (m := re.search(r"STATION\s*([0-9][A]?)\b", loc)) \
            else f"Station {m.group(1)}"
    if mission == "Apollo 15":
        m = re.search(r"STATION\s*([0-9]{1,2}[A]?)\b", loc)
        return f"Station {m.group(1)}" if m else "LM"
    return ""


def fnum(v):
    s = str(v).strip().replace(" ", "")
    if re.fullmatch(r"[-+]?\d{1,3}(,\d{3})+(\.\d+)?", s):     # thousands separators, as in "1,290,000"
        s = s.replace(",", "")
    try:
        return float(s.replace(",", "."))
    except (TypeError, ValueError):
        return None


NUM = r"([0-9]+(?:[.,][0-9]+)?)"


def _grab(lines, pat, flags=re.I):
    for line in lines:
        if (m := re.search(pat, line, flags)):
            return m.group(1).replace(",", ".")
    return ""


def _sheet(lines):
    return dict(is_feo=_grab(lines[:60], r"[Il1]s\s*/\s*Fe[O0]\s*[:;.]?\s*" + NUM),
                maturity=_grab(lines[:60], r"[Il1]s\s*/\s*Fe[O0][^a-z]*[0-9.,]+\s*[,.]?\s*(immature|submature|mature)"),
                mz_um=_grab(lines[:60], r"\bM[zZ][^0-9]{0,12}" + NUM + r"\s*(?:µm|um|μm|pm|jim|\bm)", 0),
                tio2=_grab(lines, r"Ti[O0]2\s+" + NUM), feo=_grab(lines, r"^\s*Fe[O0]\s+" + NUM))


def hls_parse(txt_path):
    """Soil sheets of the Handbook of Lunar Soils from `pdftotext -layout LunarSoils.pdf` (OCR text).
    Sheets are found two ways (title line 'SOIL: nnnnn', and the '1. nnnnn (... gm) < 1 mm' generic split line);
    the union is kept, title-based values first filled from the split-based parse."""
    txt = Path(txt_path).read_text(encoding="utf-8", errors="replace").splitlines()
    title = re.compile(r"^\s*(?:SOIL|S0IL|SOlL|SO1L)\s*[:;.]?\s*([0-9]{5})")
    anchor = re.compile(r"^\s*[1lI]\s*[.,]\s*([0-9]{5})\s*\(.*<\s*1\s*mm", re.I)
    out = {}
    idx = [i for i, l in enumerate(txt) if anchor.match(l)]
    for k, i in enumerate(idx):
        s = max(i - 14, idx[k - 1] + 1 if k else 0)
        e = idx[k + 1] - 14 if k + 1 < len(idx) else len(txt)
        head = txt[s:i]
        sid = ""
        for l in head:
            if (m := re.search(r"(?:SOIL|S0IL|SOlL|SO1L)\s*[:;.]?\s*([0-9]{5})", l, re.I)):
                sid = m.group(1)
        loc = ""
        for n, l in enumerate(head):
            if "LOCATION COMMENTS" in l.upper():
                loc = " ".join([l.split(":", 1)[-1].strip()] + [x.strip() for x in head[n + 1:]
                                                                if x.strip() and "GENERIC" not in x.upper()])
        fines = anchor.match(txt[i]).group(1)
        if not sid or sid[:4] != fines[:4]:        # title missing or picked from a neighbouring sheet
            sid = fines[:-1] + "0"
        if sid not in out:
            out[sid] = dict(soil_id=sid, fines_id=fines, hls_line=i + 1,
                            location=re.sub(r"\s+", " ", loc)[:400], **_sheet(txt[i:e]))
    starts = [(i, m.group(1)) for i, l in enumerate(txt) if (m := title.match(l))]
    for k, (i, sid) in enumerate(starts):
        b = txt[i:starts[k + 1][0] if k + 1 < len(starts) else len(txt)]
        loc = ""
        for n, l in enumerate(b):
            if "LOCATION COMMENTS" in l.upper():
                loc = " ".join([l.split(":", 1)[-1].strip()] + [x.strip() for x in b[n + 1:n + 4]
                                                                if x.strip() and "GENERIC" not in x.upper()])
                break
        o = out.setdefault(sid, dict(soil_id=sid, fines_id="", hls_line=i + 1, location="", is_feo="",
                                     maturity="", mz_um="", tio2="", feo=""))
        for key, v in dict(location=re.sub(r"\s+", " ", loc)[:400], **_sheet(b)).items():
            if not o[key] and v:
                o[key] = v
    rows = []
    for o in sorted(out.values(), key=lambda r: r["soil_id"]):
        o["mission"] = mission_of(o["soil_id"])
        if not o["mission"]:
            continue
        o["station"] = station_of(o["soil_id"], o["mission"], o["location"])
        o["source"] = f"{HLS_URL} (OCR text line {o['hls_line']})"
        rows.append(o)
    write(SRC / "hls_soils.csv", rows, ["soil_id", "fines_id", "mission", "station", "tio2", "feo", "is_feo",
                                        "maturity", "mz_um", "location", "source"])
    return rows


def stations():
    """data/calibration/stations.csv: one row per station, coordinates and mean Handbook soil TiO2."""
    pos = read(SRC / "station_positions.csv")
    soils = read(SRC / "hls_soils.csv")
    by = {}
    for s in soils:
        t = fnum(s["tio2"])
        if t is not None:
            by.setdefault((s["mission"], s["station"]), []).append((s["soil_id"], t))
    rows = []
    for p in pos:
        key = (p["site"], p["station"])
        vals = by.get(key, [])
        if vals:
            tio2 = sum(v for _, v in vals) / len(vals)
            src = f"mean of {len(vals)} soil sheets, Handbook of Lunar Soils (Morris et al. 1983), {HLS_URL}: " + \
                  " ".join(f"{i}={v:g}" for i, v in vals)
        elif p["site"] in SITE_TIO2:
            tio2, src = SITE_TIO2[p["site"]]
        else:
            tio2, src = None, ""
        rows.append(dict(station_key=f"{p['site']}|{p['station']}", site=p["site"], station=p["station"],
                         lat=p["lat"], lon=p["lon"], position_uncertainty_km=p["uncertainty_km"],
                         position_source=p["position_source"],
                         sample_tio2=None if tio2 is None else round(tio2, 3), sample_tio2_n=len(vals) or "",
                         sample_tio2_source=src,
                         held_out="yes" if p["site"] in ("Chang'e-5", "Chang'e-6") else "no"))
    write(CAL / "stations.csv", rows, list(rows[0]))
    return rows


CC_TO_PPB = 3.016 / 22414.0 * 1e9      # 1 cm3 STP/g of 3He = 1.3456e5 ppb by mass (as pipeline/calibrate.py)
WPPM_HE4_TO_CC = 22414.0 / 4.0026 * 1e-6   # 1 ug/g of 4He = 5.6e-3 cm3 STP/g


def unit_factor(unit):
    """Multiplier from a printed concentration unit to cm3 STP/g (e.g. '1e-8 cm3 STP/g', '10^-4 cc/g', 'ppm')."""
    u = (unit or "").replace("\u2212", "-").replace("−", "-").replace(" ", "").lower()
    if not u:
        return None
    if "ppm" in u or "ug/g" in u or "µg/g" in u or "wppm" in u:
        return WPPM_HE4_TO_CC
    if "ppb" in u or "ng/g" in u:
        return None                      # mass unit of 3He, handled by the caller
    m = re.search(r"(?:1e|10\^?|x10|×10)\(?([-+]?\d+)\)?", u)
    return 10.0 ** int(m.group(1)) if m else 1.0


def ratio_to_he3(he4_cc, ratio, kind):
    if he4_cc is None or ratio is None:
        return None
    k = (kind or "").lower().replace(" ", "")
    if k.startswith("4he/3he"):
        return he4_cc / ratio
    if k.startswith("3he/4he"):
        m = re.search(r"(?:1e|10\^?)([-+]?\d+)", k)
        return he4_cc * ratio * (10.0 ** int(m.group(1)) if m else 1.0)
    return None


def soil_key(sample_id, hls):
    """Handbook soil number for a printed sample number (fines numbers such as 15251 map to soil 15250)."""
    s = str(sample_id).strip()
    if s in hls:
        return s
    if re.fullmatch(r"\d{5}", s) and (s[:-1] + "0") in hls:
        return s[:-1] + "0"
    for soil in hls.values():
        if soil["fines_id"] == s:
            return soil["soil_id"]
    return ""


SAMPLE_FIELDS = ["row_id", "sample_id", "split", "soil_id", "mission", "station", "lat", "lon", "material", "fraction",
                 "is_bulk", "depth_cm", "he4_ccstp_g", "he3_ccstp_g", "he4_he3", "he3_ppb", "he3_derivation",
                 "tio2_wt", "feo_wt", "is_feo", "maturity", "mz_um", "chem_source", "paper", "bibcode_or_doi",
                 "url_opened", "page_table", "he_source_file", "notes"]
BULK = re.compile(r"^\s*(bulk|fines|<\s*1\s*mm|unsieved|whole|total)", re.I)


def chem_lookup():
    """soil key -> chemistry: Handbook sheet, then chem_extra.csv (gap fills and Luna / Chang'e), by sample id."""
    hls = {r["soil_id"]: r for r in read(SRC / "hls_soils.csv")}
    extra = {}
    for f in sorted(SRC.glob("chem_*.csv")):
        for r in read(f):
            extra.setdefault(r["sample_id"].strip(), r)
    return hls, extra


def samples():
    hls, extra = chem_lookup()
    pos = {(p["site"], p["station"]): p for p in read(SRC / "station_positions.csv")}
    rows, ratios = [], {}
    raw = [(f.name, r) for f in sorted(SRC.glob("he_*.csv")) for r in read(f)]
    for fname, r in raw:                                # documented corrections (sources/corrections.csv)
        for c in read(SRC / "corrections.csv"):
            if c["he_source_file"] == fname and c["bibcode_or_doi"] in r["bibcode_or_doi"] and \
                    c["page_contains"] in r["page_table"] and c["notes_contains"] in r["notes"] and \
                    (not c["sample_id"] or c["sample_id"] == r["sample_id"]):
                r[c["field"]] = c["new_value"]
                r["notes"] = f"{r['notes']} [corrected {c['field']}: {c['reason']}]"
    for _, r in raw:                                   # mission median 4He/3He of bulk analyses, for imputation
        f4 = unit_factor(r["he4_unit"])
        v4, rr = fnum(r["he4_value"]), fnum(r["he4_he3_ratio"])
        if f4 and v4 and rr and BULK.match(r["fraction"] or "") and (h3 := ratio_to_he3(v4 * f4, rr, r["ratio_kind"])):
            ratios.setdefault(r["mission"], []).append(v4 * f4 / h3)
    med = {m: sorted(v)[len(v) // 2] for m, v in ratios.items()}
    for n, (fname, r) in enumerate(raw, 1):
        f4, v4 = unit_factor(r["he4_unit"]), fnum(r["he4_value"])
        he4 = v4 * f4 if (f4 and v4 is not None) else None
        he3, how = None, ""
        v3 = fnum(r["he3_value"])
        if v3 is not None and "ppb" in (r["he3_unit"] or "").lower():
            he3, how = v3 / CC_TO_PPB, "printed_3He_ppb"
        elif v3 is not None and unit_factor(r["he3_unit"]):
            he3, how = v3 * unit_factor(r["he3_unit"]), "printed_3He"
        elif (h := ratio_to_he3(he4, fnum(r["he4_he3_ratio"]), r["ratio_kind"])) is not None:
            he3, how = h, "derived_ratio"
        elif he4 is not None and r["mission"] in med:
            he3, how = he4 / med[r["mission"]], f"ratio_imputed (median 4He/3He {med[r['mission']]:.0f}, {r['mission']} bulk)"
        key = soil_key(r["sample_id"], hls)
        sheet = hls.get(key, {})
        ex = extra.get(r["sample_id"].strip()) or extra.get(key) or {}
        mission = r["mission"] or sheet.get("mission", "")
        station = sheet.get("station") or station_of(key or r["sample_id"], mission, "")
        p = pos.get((mission, station), {})
        def pick(k, ke):
            return sheet.get(k) or ex.get(ke, "")
        chem_src = []
        if sheet:
            chem_src.append(sheet["source"])
        if ex and (not sheet.get("tio2") or not sheet.get("is_feo")):
            chem_src.append(ex.get("source", "") or f"{ex.get('paper', '')} {ex.get('url_opened', '')}".strip())
        rows.append(dict(row_id=n, sample_id=r["sample_id"], split=r["split"], soil_id=key, mission=mission,
                         station=station, lat=p.get("lat", ""), lon=p.get("lon", ""), material=r["material"],
                         fraction=r["fraction"], is_bulk="yes" if BULK.match(r["fraction"] or "") else "no",
                         depth_cm=r["depth_cm"],
                         he4_ccstp_g="" if he4 is None else f"{he4:.4g}", he3_ccstp_g="" if he3 is None else f"{he3:.4g}",
                         he4_he3="" if not (he3 and he4) else f"{he4 / he3:.0f}",
                         he3_ppb="" if he3 is None else round(he3 * CC_TO_PPB, 3), he3_derivation=how,
                         tio2_wt=pick("tio2", "tio2_wt"), feo_wt=pick("feo", "feo_wt"), is_feo=pick("is_feo", "is_feo"),
                         maturity=sheet.get("maturity", ""), mz_um=pick("mz_um", "mean_grain_um"),
                         chem_source=" ; ".join(c for c in chem_src if c), paper=r["paper"],
                         bibcode_or_doi=r["bibcode_or_doi"], url_opened=r["url_opened"], page_table=r["page_table"],
                         he_source_file=fname, notes=r["notes"]))
    write(CAL / "samples.csv", rows, SAMPLE_FIELDS)
    return rows


def map_tio2_grid():
    """The LHA-1.2 TiO2 blend at 16 ppd, recovered exactly from the published central layer (C = B0 + B1 T)."""
    import json
    import numpy as np
    from osgeo import gdal
    gdal.UseExceptions()
    fit = json.loads((ROOT / "data" / "grids" / "manifest.json").read_text())["he3Model"]["fit"]["B"]["coef"]
    he3 = gdal.Open(str(ROOT / "data" / "work" / "he3_16.tif")).ReadAsArray().astype(np.float64)
    return (he3 - fit[0]) / fit[1], 16


if __name__ == "__main__":
    step = sys.argv[1] if len(sys.argv) > 1 else "stations"
    if step == "hls":
        r = hls_parse(sys.argv[2])
        print(len(r), "Handbook soil sheets")
    elif step == "stations":
        r = stations()
        print(len(r), "stations;", sum(1 for x in r if x["sample_tio2"] is not None), "with sample TiO2")
    elif step == "samples":
        r = samples()
        print(len(r), "rows;", len({x["soil_id"] or x["sample_id"] for x in r}), "samples")
