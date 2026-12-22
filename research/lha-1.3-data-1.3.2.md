# LHA-1.3, dataset 1.3.2: values left out near the poles and in the orbit gaps

2026-12-22. Code: `pipeline/cut_rule.py` (the rule and the totals) and `pipeline/promote_lha13_cut.py` (the steps). Input: the published files of dataset 1.3.1. Output: the same values, with some cells empty. No fit, relation, truth value or validation score changes.

## Why

The two Kaguya Multiband Imager (MI) titanium maps are the input of LHA-1.3. They end at 65 degrees latitude and have gaps between orbits. Dataset 1.3.1 filled both with an ensemble of other titanium products (`he3_quality` 1). An independent read of the map found that the fill puts high values on pale highland soil, where there is little titanium:

- The 18 highest cells of the 1.3.1 map (13.0 to 14.9 ppb) are all between 65 and 70 degrees latitude, and all of them are fill. The highest value the MI maps give anywhere is 12.84 ppb, in Mare Tranquillitatis.
- Below 65 degrees some gap cells do the same. The highest reads 12.4 ppb at 61.9 S, 136.9 W, where no MI cell within 2 degrees reads more than 3.5 ppb.

A map that shows its highest values where the input is weakest is wrong in the place a reader looks first.

## The rule

1. No helium-3 value above 65 degrees latitude, north or south.
2. In the orbit gaps, a filled value stays only if it is no more than 1.0 ppb above the highest MI value within 2 degrees of latitude and longitude. In the 400 m near-side files the same limit applies to every filled pixel, and the pixels of a 0.25 degree cell that is left out go with it.

A value from the MI maps below 65 degrees is never left out. The 1.0 ppb and the 2 degrees are choices, not measurements. The second table shows how much depends on them.

## What goes, by latitude (0.25 degree cells below 65 degrees)

| Latitude, N and S | Filled cells | Left out | Highest left out | Highest MI value |
|---|---|---|---|---|
| 0 to 40 | 6,283 | 0 | | 12.8 ppb |
| 40 to 50 | 2,103 | 0 | | 7.8 ppb |
| 50 to 55 | 334 | 1 | 4.9 ppb | 6.1 ppb |
| 55 to 60 | 649 | 14 | 6.1 ppb | 4.9 ppb |
| 60 to 62.5 | 816 | 44 | 12.4 ppb | 3.4 ppb |
| 62.5 to 65 | 3,579 | 239 | 11.2 ppb | 3.2 ppb |

How much the two choices matter (cells left out below 65 degrees, and the tonnes they held):

| Limit above the MI maximum | Window 1 degree | Window 2 degrees | Window 3 degrees |
|---|---|---|---|
| 0.5 ppb | 499 cells, 287 t | 418 cells, 257 t | 388 cells, 244 t |
| 1.0 ppb | 340 cells, 224 t | **298 cells, 207 t** | 280 cells, 198 t |
| 2.0 ppb | 206 cells, 157 t | 179 cells, 145 t | 174 cells, 142 t |

Any of these choices moves the total by less than 0.1%.

Above 65 degrees 57,600 cells go. They held 14,525 t of the central total. The 298 gap cells held 207 t. In the 400 m files 28,949 of 3,019,094 filled pixels go; the highest read 34.7 ppb.

## Totals (top 3 m, 1660 kg/m3)

| | 1.3.1, below 70 degrees | 1.3.2, below 65 degrees |
|---|---|---|
| Low, central, high | 172,259 / 447,882 / 1,012,924 t | 166,876 / 433,151 / 979,188 t |
| Central over the fair relations | 447,882 to 567,450 t | 433,151 to 548,051 t |
| One site left out, between-site relation | 444,595 to 469,561 t | 429,980 to 454,262 t |
| One site left out, REML relation | 469,467 to 640,463 t | 454,163 to 618,426 t |
| LHA-1.2 on the same cells, central | 449,487 t | 439,541 t |

The totals fall by 3% because the area is smaller, not because the soil is poorer. The area above 65 degrees is 9% of the Moon. Its helium-3 is unknown, not zero.

## Checks

- The same code first reproduces the published 1.3.1 totals to the tonne, then counts the cells that stay.
- `verify` compares every value of the new files with 1.3.1: each one is equal or empty. The layers that are not helium-3 have the same checksums.
- Dataset 1.3.1 and the earlier releases are checked before and after the step and do not change.

## What this does not fix

- The gaps below 65 degrees are still filled where the fill looks like its surroundings. `he3_quality` 1 marks them.
- The rule catches false high values only. A filled value that is too low stays.
- The Kaguya maps carry faint north to south stripes and the helium-3 map keeps them. They are about 1.1 degrees apart; at 100 km altitude the Moon turns 1.08 degrees under the spacecraft in one orbit. In the column means of 5 degree latitude bands their amplitude is at most about 0.3 ppb, in western Procellarum and Imbrium, and about 0.03 ppb in the far-side highlands.
- Nothing here tests the map beyond the latitude of the Chang'e-6 site (41.6 S). No returned soil comes from closer to a pole.
