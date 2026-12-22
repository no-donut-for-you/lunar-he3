"""Run layer modules, then COGs, point-query grids, colour tiles, images and the manifest."""
import datetime
import json
from . import grids, he3_model, inventory
from .catalog import HE3, LAYERS
from .config import GRID_H, GRID_NODATA, GRID_PPD, GRID_W, GRIDS
import numpy as np
from .gdalutil import colorize, done, images, map_strips, tiles, write_cog
from .layers import diviner, fine_slope, he3, illum, lola, mi, regolith, rocks, tio2, wac
from .ramps import gdaldem_file, legend
from .sources import SOURCES

MODULES = [wac, lola, tio2, mi, diviner, illum, rocks, fine_slope, regolith]
MANIFEST = GRIDS / "manifest.json"


def grid_header():
    return {
        "width": GRID_W, "height": GRID_H, "ppd": GRID_PPD, "cell_deg": 1 / GRID_PPD,
        "bounds": {"west": -180, "south": -90, "east": 180, "north": 90},
        "registration": "pixel-is-area: row 0 spans 90N..89.75N, col 0 spans 180W..179.75W",
        "index": "row = floor((90 - lat) * 4), col = floor((lon + 180) * 4) % 1440, i = row * 1440 + col",
        "dtype": "int16", "endianness": "little", "nodata": GRID_NODATA,
        "decode": "physical = raw * scale + offset (raw == nodata means no data)",
        "aggregation": "mean of finer source pixels inside each cell (NaN ignored) unless noted",
        "crs": "Moon sphere R = 1737400 m (IAU_2015:30100), planetocentric lat, lon east -180..180",
    }


def source_info(key):
    if key == HE3:
        return {"title": f"Helunar He-3 model {he3_model.VERSION}",
                "credit": he3_model.meta(he3.calibration())["credit"]}
    return {k: SOURCES[key].get(k) for k in ("title", "credit", "licence", "resolution", "citation")}


def masked(value, above_lat):
    """Display copy with no data poleward of above_lat (tiles and images; the He-3 values are already no data there)."""
    if not above_lat:
        return value
    out = value.with_name(f"{value.stem}_display.tif")
    if not done(out, value):
        map_strips(value, out, lambda a, lat: np.where(np.abs(lat)[:, None] > above_lat, np.nan, a))
    return out


def publish(name, prod, with_tiles=True):
    entry = publish_base(name, prod, with_tiles)
    meta = LAYERS[name]
    if meta["source"] == HE3:
        entry["model"] = he3_model.VERSION
        entry["he3UnconstrainedAboveLat"] = he3_model.UNCONSTRAINED_ABOVE_LAT
        entry["rangeWidenPpb"] = he3.calibration()["rangeWidenPpb"]
        entry["lowTiExtraPpb"] = he3_model.LOW_TI_EXTRA
    if name == "he3":
        cal = he3.calibration()
        entry["legend"]["overflowAbove"] = he3_model.OVERFLOW_ABOVE
        entry["fit"] = he3_model.meta(cal)["fit"]
        entry["validation"] = cal["sites"]
        entry["validationLoo"] = cal["looValidation"]
        entry["inventory"] = inventory.summary(he3.PATHS, cal, he3.FLOOR_ALT)
    return entry


def publish_base(name, prod, with_tiles=True):
    """COG, Int16 grid, legend, colour tiles and images of one layer; no model-specific keys."""
    meta = LAYERS[name]
    src = source_info(meta["source"])
    entry = {"title": meta["title"], "units": meta["units"], "note": meta.get("note"),
             "credit": src["credit"], "source": src}
    if meta.get("kind"):
        entry["kind"] = meta["kind"]
    value = prod["value"]
    if value:
        entry["cog"] = f"cog/{write_cog(value, name).name}"
    if value and meta["grid"]:
        entry["grid"] = grids.write(value, name, *meta["grid"], agg=meta.get("agg", "average"))
    if meta["ramp"]:
        entry["legend"] = legend(meta["ramp"], meta["vmin"], meta["vmax"], meta["units"])
    if meta["zmax"] is not None:
        display = prod["display"] or colorize(
            masked(value, meta.get("mask_above_lat")),
            gdaldem_file(name, meta["ramp"], meta["vmin"], meta["vmax"]),
            value.with_name(f"{name}_rgba.tif"))
        if with_tiles:
            tiles(display, name, meta["zmax"])
            entry["images"] = [f"images/{p.name}" for p in images(display, name)]
        entry["tiles"] = {"url": f"tiles/{name}/{{z}}/{{x}}/{{y}}.webp", "minimumLevel": 0,
                          "maximumLevel": meta["zmax"]}
    if meta.get("mask_above_lat"):
        entry["maskAboveLat"] = meta["mask_above_lat"]
    return entry


def frozen_model(manifest):
    """The live model id if it is not the one he3_model builds (set by a promotion such as promote_lha13), else None.
    Then the He-3 layers and model keys of the manifest are left as promoted."""
    live = manifest.get("model")
    return live if live and live != he3_model.VERSION else None


def run(step, names=None):
    with_tiles = step != "grids"
    manifest = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {"layers": {}}
    old = manifest["layers"]
    values, products = {}, {}
    for mod in MODULES:
        products.update(mod.prepare())
    values = {k: p["value"] for k, p in products.items()}
    frozen = frozen_model(manifest)
    if frozen:
        print(f"live model {frozen} was promoted from its candidate: He-3 layers and model keys kept as they are")
    else:
        products.update(he3.prepare(values))
    for name, prod in products.items():
        if not names or name in names:
            old[name] = publish(name, prod, with_tiles)
    if not frozen:
        manifest.update({"model": he3_model.VERSION, "modelDate": he3_model.DATE, "previousModel": he3_model.PREVIOUS,
                         "he3Model": he3_model.meta(he3.calibration()),
                         "he3UnconstrainedAboveLat": he3_model.UNCONSTRAINED_ABOVE_LAT})
    manifest.update({
        "product": "Helunar", "generated": datetime.date.today().isoformat(),
        "grid": grid_header(),
        "tiles": {"scheme": "geodetic (equirectangular) XYZ, 2x1 tiles at level 0, 256 px, y=0 at north",
                  "cesium": "UrlTemplateImageryProvider + GeographicTilingScheme({ellipsoid: Ellipsoid.MOON})",
                  "format": "webp"},
        "images": "images/<layer>_{2048,1024}.webp: whole globe, equirectangular 2:1, lon -180 at left, "
                  "north up, same colours as the tiles, transparent where no data",
    })
    manifest["layers"] = {k: old[k] for k in LAYERS if k in old}
    MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n")
    print(f"wrote {MANIFEST}")
