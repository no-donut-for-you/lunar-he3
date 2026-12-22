"""Recolour the published helium-3 map without recalculating it: python -m pipeline.recolour_he3

Reads the published values (data/cog/he3.tif, data/cog/he3_fine.tif) and the "helio" ramp of ramps.py, and rewrites only
tiles/he3 (z0-3), tiles/he3_fine (z4-6), images/he3_{2048,1024}.webp and the legend colours in the manifest.
Values, grids, COGs, the model and the releases are never written.
"""
import json
import shutil
import tempfile
from pathlib import Path

from .catalog import LAYERS
from .config import COG, GRIDS, IMAGES, TILES, WORK
from .gdalutil import colorize, images, tiles
from .ramps import gdaldem_file, legend

MANIFEST = GRIDS / "manifest.json"


def names(layer):
    return {p.relative_to(TILES / layer) for p in (TILES / layer).rglob("*.webp")}


def recolour(layer, zmin, zmax, ramp, tmp, with_images=False):
    before = names(layer)
    rgba = colorize(COG / f"{layer}.tif", ramp, tmp / f"{layer}_rgba.tif")
    (TILES / layer / ".done").unlink(missing_ok=True)   # tiles() skips a layer whose stamp is newer than its input
    tiles(rgba, layer, zmax, zmin=zmin)
    if with_images:
        for p in IMAGES.glob(f"{layer}_[0-9]*.webp"):
            p.unlink()
        images(rgba, layer)
    after = names(layer)
    if before != after:
        raise SystemExit(f"{layer}: the tile set changed ({len(before)} to {len(after)} tiles)")
    print(f"{layer}: {len(after)} tiles recoloured")


def run():
    meta = LAYERS["he3"]
    ramp = gdaldem_file("he3", meta["ramp"], meta["vmin"], meta["vmax"])
    tmp = Path(tempfile.mkdtemp(dir=WORK))
    try:
        recolour("he3", 0, meta["zmax"], ramp, tmp, with_images=True)
        recolour("he3_fine", 4, 6, ramp, tmp)
    finally:
        shutil.rmtree(tmp)
    manifest = json.loads(MANIFEST.read_text())
    old = manifest["layers"]["he3"]["legend"]
    old["stops"] = legend(meta["ramp"], meta["vmin"], meta["vmax"], meta["units"])["stops"]
    MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n")


if __name__ == "__main__":
    run()
