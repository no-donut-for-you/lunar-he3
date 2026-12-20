## $version ($date), dataset version $cff_version

Data fix, same model. The fit, the truth, every validation score and the gate are unchanged (decisions/log.md, 2026-12-20, "LHA-1.3 data 1.3.1: MI orbit gaps"). Dataset 1.3.0 stays downloadable unchanged at https://helunar.com/downloads/lha-1.3/ .

- **Kaguya MI orbit gaps.** The two MI TiO2 maps share the MI orbit gaps, but not exactly. Inside the Zhang 2023 gaps the Yang 2023 map carries strips of fill near 0.7 wt%, and where only one map has data the two differ by 1 to 2 wt%. Dataset 1.3.0 averaged whatever was there, which drew low holes and vertical stripes in the He-3 layers, for example over Mare Tranquillitatis.
  - The MI mean is now taken only where both maps have data (at 0.25 deg: over the jointly valid 128 ppd pixels, if they cover at least half the cell).
  - Elsewhere the documented fallback, the R1 TiO2 ensemble, is used with both MI members limited to that joint coverage. In the MI gaps (65 S to 65 N) it is shifted by the local step between MI and the ensemble at the gap edges (mean over 1 deg around, not below 0 wt%), because there it reads about 1 wt% above MI. `he3_quality` 1 now marks these gap cells too.
- **Totals for the Moon below $maxlat deg** (top 3 m): low $tonnes_low t, central $tonnes t, high $tonnes_high t (dataset 1.3.0: 172,319 / 448,335 / 1,014,375 t). Central over the defensible relations $range_lo to $range_hi t (1.3.0: 448,335 to 567,763 t). Leaving one site out: $loso_b t (between-site) and $loso_r t (REML).
- **Near-side box** mean $fine_mean ppb (1.3.0: 2.89).
