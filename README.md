# Helunar

**An open, versioned helium-3 atlas of the Moon, with error ranges.**

[helunar.com](https://helunar.com) · [Atlas](https://helunar.com/en/atlas/) · [Method](https://helunar.com/en/learn/method/) · [Predictions](https://helunar.com/en/learn/predictions/) · [Data](https://helunar.com/en/learn/data/)

Helium-3 is almost absent on Earth. It cools the dilution refrigerators behind quantum computers, it is used in neutron detectors, and it might one day fuel fusion. On the Moon it sits in the top few metres of dust, implanted by the solar wind over billions of years, at a few parts per billion.

Companies have already signed contracts to buy lunar helium-3 that nobody has collected yet. Yet the estimates that policy papers, journalists and investors cite still come from papers published in 1999 and 2007: single numbers, no error bars, no way to check them. Helunar exists to change that.

## Why we built it

- **There was no open map you could check.** Before Helunar we found no public helium-3 map that is downloadable, versioned, and says how wrong it can be. The numbers that circulate are copied from paper to paper.
- **A number without a range is a guess dressed as a fact.** Every value here comes with a low, central and high estimate, a label (measured, modelled or claimed), and a link to where it comes from.
- **Being wrong in public is the point.** The model is tested against soil that was actually brought back from the Moon. Where it misses (Chang'e-6: measured 4.4 ppb, map about twice that), the site says so plainly, not in a footnote.
- **Predictions before results.** We register dated predictions for upcoming landing sites in a frozen file and score them when measurements arrive. The file is hashed and never edited.

## What is in it

- **The atlas.** A 3D Moon with helium-3 (low, central, high), titanium, maturity, slopes, rock cover, workable terrain, regolith depth and sunlight; a report for any point, side-by-side comparison, CSV export, and a site-screening panel (max slope, max rock cover, min helium-3, near side only).
- **Fine near side.** About 400 m detail over the near-side maria (60S to 60N, 90W to 90E), same model and same uncertainty as the global grid.
- **The story.** Nine short chapters, from the Sun to the soil to who wants it and what we still do not know.
- **The market tracker.** Deals, missions, prices and supply claims with dates, confidence labels and sources; also as CSV, JSON, an Atom feed and a calendar.
- **Place pages.** One page per landing site and named region, each with its own share card and a "cite this value" text.
- **Eight languages.** English, Chinese, Japanese, Korean, Portuguese, Spanish, German and French.

## The model in one paragraph

**LHA-1.2** (2026-12-20) estimates helium-3 from titanium dioxide mapped from orbit, because ilmenite, the titanium mineral, holds solar-wind helium well. It is calibrated on returned soil from 9 landing sites (Apollo 11, 12, 14, 15, 16, 17 and Luna 16, 20, 24) and checked against two sites never used in the fit (Chang'e-5 and Chang'e-6). The width of the range comes from leave-one-out error: 7 of 9 landing sites fall inside their range when each one is left out of the fit. Below 70 degrees latitude, in the top 3 m, the central estimate is about **449,000 t** (range 197,000 to 1,254,000 t). Above 70 degrees there is no estimate: no polar soil has ever been returned, so the poles are blank on purpose.

Every model change follows the same path: rules written in [`decisions/log.md`](decisions/log.md) before the test, an adversarial review, and publication only if the new version beats the old one. LHA-1.2's first candidate was held back by that review; the second passed.

## Where it is going

- **LHA-1.3, towards the ceiling of what orbit can tell.** Calibration on 106 individual soil samples instead of 9 site means (first test: leave-one-site-out error from 2.49 to 1.32 ppb), a titanium map combining every public product with a bias correction at the landing stations, and narrower ranges near landing sites. Published only if it passes its pre-registered test.
- **Scored predictions.** As missions land and measurements are published, each registered prediction is scored in public, hit or miss.
- **Polar estimates, only when evidence allows.** Most upcoming missions go to the south pole. We will not publish a polar number until there is data to calibrate it.
- **Peer review.** An abstract for LPSC 2027, and direct review by the scientists whose work the model rests on.
- **What it will not do:** tell anyone where to dig. From orbit this is a screening tool. Below kilometre scale, only instruments on the surface can answer.

## Repository

| Folder | What |
|---|---|
| [`pipeline/`](pipeline/) | Python + GDAL pipeline: downloads public rasters, builds grids, COGs and tiles, calibrates and validates the model, writes the release packages. See [`pipeline/README.md`](pipeline/README.md). |
| [`web/`](web/) | The site: Astro, Preact islands, CesiumJS for the globe. Static, no backend. |
| [`content/`](content/) | Story, methodology and FAQ text, one folder per language, same numbers in all. |
| [`data/`](data/) | Point-query grids and the manifest the site reads. Large products (GeoTIFFs, tiles, release packages) are served from the site. |
| [`decisions/`](decisions/) | Pre-registered rules and every model decision, dated. |
| [`research/`](research/) | Expert reviews, independent checks, plans for the next model. |
| [`infra/`](infra/) | Terraform for hosting (S3, CloudFront, Route 53, mail) and the deploy script. |

### Run it

```bash
# site
cd web && npm install && npm run dev        # http://localhost:4321

# pipeline (needs GDAL 3.8+ with WebP; about 7 GB of downloads)
python3 -m venv --system-site-packages pipeline/.venv
pipeline/.venv/bin/python -m pipeline build
```

## Cite

Use [`CITATION.cff`](CITATION.cff) (GitHub shows a "Cite this repository" button). Please also cite the source datasets listed in each release README: NASA LRO (WAC, LOLA, Diviner), Lunar Prospector, Kaguya, and the Apollo, Luna and Chang'e sample papers. A Zenodo DOI is coming with release v1.2.1.

## Contribute

Found a wrong number, a missing sample, a better titanium map, or a mistranslation? Open an issue with the source, or write to **contact@helunar.com**. Corrections that change a number go into the next model version and the changelog, never silently.

## Licence

Code: MIT ([`LICENSE`](LICENSE)). Maps, data and text: CC BY 4.0 ([`LICENSE-DATA.md`](LICENSE-DATA.md)). Source datasets keep their own terms.

Helunar is free, has no ads and sells nothing.
