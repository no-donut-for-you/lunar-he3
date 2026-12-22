# Helunar

**An open, versioned helium-3 atlas of the Moon, with error ranges.**

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25450716.svg)](https://doi.org/10.5281/zenodo.25450716)

[helunar.com](https://helunar.com) · [Atlas](https://helunar.com/en/atlas/) · [Method](https://helunar.com/en/learn/method/) · [Predictions](https://helunar.com/en/learn/predictions/) · [Data](https://helunar.com/en/learn/data/)

Helium-3 is almost absent on Earth. It cools the dilution refrigerators behind quantum computers, it is used in neutron detectors, and it might one day fuel fusion. On the Moon it sits in the top few metres of dust, implanted by the solar wind over billions of years, at a few parts per billion.

Companies have already signed contracts to buy lunar helium-3 that nobody has collected yet. Yet the estimates that policy papers, journalists and investors cite still come from papers published in 1999 and 2007: single numbers, no error bars, no way to check them. Helunar exists to change that.

## Why we built it

- **There was no open map you could check.** Before Helunar we found no public helium-3 map that is downloadable, versioned, and says how wrong it can be. The numbers that circulate are copied from paper to paper.
- **A number without a range is a guess dressed as a fact.** Every value here comes with a low, central and high estimate, a label (measured, modelled or claimed), and a link to where it comes from.
- **Being wrong in public is the point.** The model is tested against soil that was actually brought back from the Moon. Every miss and every weak point is shown plainly, not in a footnote: LHA-1.2 read twice the measured value at Chang'e-6, and the LHA-1.3 release says that its margin over a refit rests on that one site.
- **Predictions before results.** We register dated predictions for upcoming landing sites in frozen files, one per registered model, and score them when measurements arrive. The files are hashed and never edited.

## What is in it

- **The atlas.** A 3D Moon with helium-3 (low, central, high), titanium, maturity, slopes, rock cover, workable terrain, regolith depth and sunlight; a report for any point, side-by-side comparison, CSV export, and a site-screening panel (max slope, max rock cover, min helium-3, near side only).
- **Fine near side.** About 400 m detail over the near-side maria (60S to 60N, 90W to 90E), same model and same uncertainty as the global grid.
- **The story.** Nine short chapters, from the Sun to the soil to who wants it and what we still do not know.
- **The market tracker.** Deals, missions, prices and supply claims with dates, confidence labels and sources; also as CSV, JSON, an Atom feed and a calendar.
- **Place pages.** One page per landing site and named region, each with its own share card and a "cite this value" text.
- **Eight languages.** English, Chinese, Japanese, Korean, Portuguese, Spanish, German and French.

## The model in one paragraph

**LHA-1.3** (2026-12-20, data version 1.3.2 of 2026-12-22) estimates helium-3 from titanium dioxide mapped from orbit, because ilmenite, the titanium mineral, holds solar-wind helium well. The titanium is the mean of two Kaguya Multiband Imager maps (Yang et al. 2023; Zhang et al. 2023). The relation He-3 = 1.21 + 1.00 x TiO2 (ppb, wt%) is fitted between sites on 63 bulk soils from 6 Apollo sites, and the map is scored against the mean of the published bulk-soil analyses at each of 9 landing sites (Apollo 11, 12, 14, 15, 16, 17 and Luna 16, 20, 24), not against the site values compiled in 2007 that earlier versions used (only Luna 16 and Luna 24 keep them, because no other value is available). Leaving one site out at a time, the map is off by 0.99 ppb; at Chang'e-6, never fitted, it reads 4.82 ppb against 4.45 measured, inside its range of 1.72 to 7.92. Below 65 degrees latitude, in the top 3 m, the central estimate is about **433,000 t** (433,000 to 548,000 t across defensible relations; cell bounds sum to 167,000 and 979,000 t). Above 65 degrees there is no estimate: the Kaguya titanium maps end there and no polar soil has ever been returned, so the poles are blank on purpose. Data version 1.3.2 is the same model on a smaller map: it removes the filled band from 65 to 70 degrees and 298 filled cells below it that read clearly more than any Kaguya cell near them (see [`research/lha-1.3-data-1.3.2.md`](research/lha-1.3-data-1.3.2.md)).

The weak points are part of the release: the gain over a refit of LHA-1.2 rests on Chang'e-6 alone, the Kaguya titanium maps were trained on the same Apollo and Luna soils (so the site tests are optimistic), and nine sites cannot show that a 90% range holds 90% of the time. See [`research/lha-1.3-release-notes.md`](research/lha-1.3-release-notes.md).

Every model change follows the same path: rules written down before the test, an adversarial review, and publication only if the new version beats the old one. LHA-1.2's first candidate and LHA-1.3's first candidate were both held back by that review; the amended runs passed.

## Where it is going

- **The next model version comes only with a reason:** a new measurement or an outside review. Open items for it: deduplicate same-lab helium rows split across papers, a quality threshold for the titanium co-registration, a maturity term only if a held-out test supports it, and more bulk analyses for Apollo 12, 14, 15 and Luna 16, 24.
- **Scored predictions.** As missions land and measurements are published, each registered prediction is scored in public, hit or miss.
- **Polar estimates, only when evidence allows.** Most upcoming missions go to the south pole. We will not publish a polar number until there is data to calibrate it.
- **Peer review.** An abstract for LPSC 2027, and direct review by the scientists whose work the model rests on.
- **What it will not do:** tell anyone where to dig. From orbit this is a screening tool. Below kilometre scale, only instruments on the surface can answer.

## Repository

| Folder | What |
|---|---|
| [`pipeline/`](pipeline/) | Python + GDAL pipeline: downloads public rasters, builds grids, COGs and tiles, calibrates and validates the model, writes the release packages. See [`pipeline/README.md`](pipeline/README.md). |
| [`research/`](research/) | Expert reviews, independent checks, plans for the next model. |
| [`web/`](web/) | The site: Astro, Preact islands, CesiumJS for the globe. Static, no backend. |
| [`content/`](content/) | Story, methodology and FAQ text, one folder per language, same numbers in all. |
| [`data/`](data/) | Point-query grids and the manifest the site reads. Large products (GeoTIFFs, tiles, release packages) are served from the site. |

### Run it

```bash
# site
cd web && npm install && npm run dev        # http://localhost:4321

# pipeline (needs GDAL 3.8+ with WebP; about 7 GB of downloads)
python3 -m venv --system-site-packages pipeline/.venv
pipeline/.venv/bin/python -m pipeline build
```

## Cite

Use [`CITATION.cff`](CITATION.cff) (GitHub shows a "Cite this repository" button). Please also cite the source datasets listed in each release README: NASA LRO (WAC, LOLA, Diviner), Lunar Prospector, Kaguya (including the Yang et al. 2023 and Zhang et al. 2023 titanium maps), and the Apollo, Luna and Chang'e sample papers. The concept DOI [10.5281/zenodo.25450716](https://doi.org/10.5281/zenodo.25450716) always resolves to the latest version; v1.3.1 is [10.5281/zenodo.25452987](https://doi.org/10.5281/zenodo.25452987) and v1.3.0 is [10.5281/zenodo.25450717](https://doi.org/10.5281/zenodo.25450717).

## Contribute

Found a wrong number, a missing sample, a better titanium map, or a mistranslation? Open an issue with the source, or write to **contact@helunar.com**. Corrections that change a number go into the next model version and the changelog, never silently.

## Licence

Code: MIT ([`LICENSE`](LICENSE)). Maps, data and text: CC BY 4.0 ([`LICENSE-DATA.md`](LICENSE-DATA.md)). Source datasets keep their own terms.

Helunar is free, has no ads and sells nothing.
