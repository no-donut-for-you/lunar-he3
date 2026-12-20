# Helunar

An open, versioned helium-3 atlas of the Moon, with error ranges: https://helunar.com

- `pipeline/`: Python pipeline that builds the maps from public data (TiO2, slopes, rocks, regolith) and calibrates them on returned soil samples. Rules are pre-registered in `decisions/log.md` before each model is tested.
- `web/`: the site (Astro, Preact, CesiumJS), 8 languages.
- `content/`: story, methodology and FAQ text per language.
- `data/`: grids and manifest used by the site. Large products (GeoTIFFs, tiles, release packages) are on https://helunar.com/learn/data and in the Zenodo record.
- `research/`: reviews, independent checks and plans.

Model: LHA-1.2 (2026-12-20). How it works and where it fails: https://helunar.com/en/learn/method/

Licences: code MIT (`LICENSE`); data and text CC BY 4.0 (`LICENSE-DATA.md`). Cite with `CITATION.cff`.

Contact: contact@helunar.com
