"""Shared paths and constants for the Helunar data pipeline."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
RAW = DATA / "raw"        # downloaded source files (gitignored)
WORK = DATA / "work"      # intermediate rasters (gitignored)
COG = DATA / "cog"        # global value rasters as Cloud-Optimized GeoTIFF
TILES = DATA / "tiles"    # XYZ geodetic tiles: tiles/<layer>/{z}/{x}/{y}.webp
GRIDS = DATA / "grids"    # Int16 point-query grids + manifest.json
IMAGES = DATA / "images"  # whole-globe equirectangular WebP for the story globe

MOON_RADIUS_M = 1737400.0
# Degrees on the 1737.4 km sphere. gdal2tiles only understands EPSG:4326 for the
# geodetic profile, so outputs are labelled EPSG:4326 (see README).
MOON_LL = "+proj=longlat +R=1737400 +no_defs"
TILE_SRS = "EPSG:4326"

GRID_PPD = 4               # point-query grid: 0.25 deg, 1440 x 720
GRID_W, GRID_H = 360 * GRID_PPD, 180 * GRID_PPD
GRID_NODATA = -32768

for p in (RAW, WORK, COG, TILES, GRIDS, IMAGES):
    p.mkdir(parents=True, exist_ok=True)
