"""Downloads for the TiO2 ensemble (tio2_products.py). Run: python -m pipeline tio2 fetch.

Kept small on disk (research/tio2-ensemble.md, "Housekeeping"):
- Clementine: only bands 1 and 2 (415, 750 nm) of the 14.9 GB USGS mosaic, by byte range (6.0 GB, 12 parallel ranges);
  delete data/raw/tio2_alt/clementine/bands12_head.raw after `tio2 products`.
- Yang et al. (2023): each 1.5 GB .ovr is downloaded, its 128 ppd level cut out, and the .ovr deleted (the figshare
  links expire after 10 s, so remote reads do not work).
- Zhang et al. (2023): the 49 GB file is streamed once (8 parallel ranges, ~16 min at ~50 MB/s) into 4 x 4 block
  sums at 128 ppd; nothing of the source is stored. Delete the .npy accumulators after `tio2 products`.
"""
import json
import os
import subprocess
import threading
import time
import urllib.request
import numpy as np
from osgeo import gdal
from .tio2_products import ALT, CF, CLEM_H, CLEM_OFFSET, CLEM_RAW, CLEM_W, YANG, ZHANG

gdal.UseExceptions()
S3 = "https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic"
CLEM_URL = f"{S3}/Lunar_Clementine_UVVIS_WarpMosaic_5Bands_200m.tif"
CF_URL = ("https://pds-geosciences.wustl.edu/lro/urn-nasa-pds-lro_diviner_derived1/data_derived_gdr_l3/"
          "cylindrical/img/dgdr_nen_cf_clc_cyl_032_img")
YANG_ARTICLE = "https://api.figshare.com/v2/articles/24081438"
ZHANG_URL = "https://zenodo.org/api/records/7264329/files/TiO2.tif/content"
UA = {"User-Agent": "helunar-pipeline"}


def curl(url, out, rng=None):
    subprocess.run(["curl", "-sSfL", "--retry", "5", *(["-r", rng] if rng else []), "-o", str(out), url], check=True)


def diviner_cf():
    CF.parent.mkdir(parents=True, exist_ok=True)
    for ext in ("lbl", "img"):
        p = CF.with_suffix("." + ext)
        if not p.exists():
            curl(f"{CF_URL}.{ext}", p)


def clementine(parts=12):
    if CLEM_RAW.exists():
        return
    CLEM_RAW.parent.mkdir(parents=True, exist_ok=True)
    end = CLEM_OFFSET + 2 * CLEM_W * CLEM_H * 2           # bands are sequential Int16: stop after band 2
    step = -(-end // parts)
    names = [CLEM_RAW.with_suffix(f".part{i:02d}") for i in range(parts)]
    ts = [threading.Thread(target=curl, args=(CLEM_URL, n, f"{i * step}-{min(end, (i + 1) * step) - 1}"))
          for i, n in enumerate(names)]
    [t.start() for t in ts]
    [t.join() for t in ts]
    with open(CLEM_RAW, "wb") as f:
        for n in names:
            f.write(n.read_bytes())
            n.unlink()


def yang2023():
    YANG.mkdir(parents=True, exist_ok=True)
    files = {f["name"]: f["download_url"] for f in json.load(urllib.request.urlopen(YANG_ARTICLE))["files"]}
    for t in sorted(n[:-4] for n in files if n.startswith("TiO2_") and n.endswith(".tif")):
        out = YANG / f"{t}_128ppd.tif"
        if out.exists():
            continue
        tfw = urllib.request.urlopen(files[t + ".tfw"]).read().decode().split()
        px, x0, y0 = float(tfw[0]), float(tfw[4]), float(tfw[5])
        signed = subprocess.run(["curl", "-s", "-o", "/dev/null", "-w", "%{redirect_url}", files[t + ".tif"]],
                                capture_output=True, text=True).stdout
        base = gdal.Open("/vsicurl/" + signed)                 # header only: base size
        W, H = base.RasterXSize, base.RasterYSize
        base = None
        local = YANG / f"{t}.tif.ovr"
        curl(files[t + ".tif.ovr"], local)
        ovr = gdal.Open(str(local))
        b = ovr.GetRasterBand(1).GetOverview(0)                 # .ovr holds 256 ppd; level 0 = 128 ppd
        w, h = b.XSize, b.YSize
        left, top = x0 - px / 2, y0 + px / 2                    # tfw gives the first pixel centre
        ds = gdal.Translate(str(out) + ".part", ovr, format="GTiff", width=w, height=h, resampleAlg="nearest",
                            creationOptions=["TILED=YES", "COMPRESS=DEFLATE", "PREDICTOR=3"],
                            outputType=gdal.GDT_Float32, outputSRS="+proj=longlat +R=1737400 +no_defs",
                            outputBounds=[left, top, left + W * px, top - H * px])
        ds.GetRasterBand(1).SetNoDataValue(-32768)
        ds = ovr = None
        os.rename(str(out) + ".part", out)
        local.unlink()


def zhang2023(n_threads=8):
    if (ZHANG / "complete").exists():
        return
    ZHANG.mkdir(parents=True, exist_ok=True)
    W, H, F = 184320, 66560, 4
    b = gdal.Open("/vsicurl/" + ZHANG_URL).GetRasterBand(1)
    offs = np.array([int(b.GetMetadataItem(f"BLOCK_OFFSET_0_{r}", "TIFF")) for r in range(H)], np.int64)
    order = np.argsort(offs)
    so = offs[order]
    assert np.all(np.diff(so) == W * 4), "strips not contiguous"
    s = np.lib.format.open_memmap(ZHANG / "sum128.npy", "w+", np.float32, (H // F, W // F))
    c = np.lib.format.open_memmap(ZHANG / "cnt128.npy", "w+", np.uint8, (H // F, W // F))
    lock = threading.Lock()

    def worker(k0, k1):
        k = k0
        while k < k1:
            rng = f"bytes={int(so[k])}-{int(so[k1 - 1]) + W * 4 - 1}"
            try:
                r = urllib.request.urlopen(urllib.request.Request(ZHANG_URL, headers={"Range": rng, **UA}), timeout=120)
                while k < k1:
                    buf = bytearray()
                    while len(buf) < W * 4:
                        chunk = r.read(W * 4 - len(buf))
                        if not chunk:
                            raise IOError("short read")
                        buf += chunk
                    a = np.frombuffer(bytes(buf), "<f4").reshape(W // F, F)
                    ok = np.isfinite(a) & (a >= 0) & (a <= 40)
                    ss, cc = np.where(ok, a, 0).sum(1), ok.sum(1).astype(np.uint8)
                    row = int(order[k]) // F
                    with lock:
                        s[row] += ss
                        c[row] += cc
                    k += 1
            except (OSError, IOError) as e:
                print("retry", k, repr(e), flush=True)
                time.sleep(15)

    bounds = np.linspace(0, H, n_threads + 1).astype(int)
    ts = [threading.Thread(target=worker, args=(bounds[j], bounds[j + 1])) for j in range(n_threads)]
    [t.start() for t in ts]
    [t.join() for t in ts]
    s.flush()
    c.flush()
    (ZHANG / "complete").touch()


def run():
    ALT.mkdir(parents=True, exist_ok=True)
    for f in (diviner_cf, clementine, yang2023, zhang2023):
        f()
