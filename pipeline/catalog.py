"""Every published layer: units, legend range, grid encoding, tile depth, source."""
# grid: Int16 value = round((physical - offset) / scale); None = no point-query grid.
# ramp None = tiles are pre-rendered grey or RGBA (basemap, hillshade, elevation).
# zmax None = grid only, no tiles or images.
HE3 = "he3_model"
LAYERS = {
    "basemap": dict(title="LROC WAC global mosaic", units="reflectance (I/F)", source="wac",
                    ramp=None, vmin=None, vmax=None, grid=None, zmax=6),
    "hillshade": dict(title="LOLA hillshade", units="shade", source="lola",
                      ramp=None, vmin=None, vmax=None, grid=None, zmax=6),
    "elevation": dict(title="Elevation (LOLA)", units="m", source="lola",
                      ramp="batlow", vmin=-8000, vmax=8000, grid=(1.0, 0.0), zmax=6,
                      note="Height above the 1737.4 km reference sphere"),
    "slope": dict(title="Slope (LOLA, 474 m baseline)", units="deg", source="lola",
                  ramp="cividis", vmin=0, vmax=30, grid=(0.01, 0.0), zmax=5,
                  note="Grid cell value is the mean slope of 64 ppd pixels in the cell; "
                       "unreliable poleward of 85 deg (source is interpolated there)"),
    "tio2": dict(title="TiO2 abundance (LROC WAC)", units="wt%", source="tio2",
                 ramp="viridis", vmin=1, vmax=12, grid=(0.001, 0.0), zmax=6,
                 note="Producers set values <2 wt% (detection limit) to 1 wt%; >15 wt% unreliable"),
    "feo": dict(title="FeO abundance (Kaguya MI)", units="wt%", source="mi",
                ramp="magma", vmin=2, vmax=22, grid=(0.001, 0.0), zmax=2),
    "omat": dict(title="Optical maturity OMAT (Kaguya MI)", units="index", source="mi",
                 ramp="cividis", vmin=0.05, vmax=0.35, grid=(0.0001, 0.0), zmax=2,
                 note="Lower OMAT = more mature (longer exposed) soil"),
    "temp_max": dict(title="Maximum surface temperature (Diviner)", units="K", source="diviner",
                     ramp=None, vmin=None, vmax=None, grid=(0.1, 0.0), zmax=None,
                     note="0.5 deg bins, bilinear-resampled to 0.25 deg"),
    "temp_min": dict(title="Minimum surface temperature (Diviner)", units="K", source="diviner",
                     ramp=None, vmin=None, vmax=None, grid=(0.1, 0.0), zmax=None,
                     note="0.5 deg bins, bilinear-resampled to 0.25 deg"),
    "temperature": dict(title="Surface temperature, midpoint of max and min (Diviner)", units="K",
                        source="diviner", ramp="inferno", vmin=40, vmax=300, grid=(0.1, 0.0), zmax=2,
                        note="(Tmax + Tmin) / 2, a display summary, not a time average"),
    "illumination": dict(title="Average sunlight, poles (LOLA)", units="% of time", source="illum",
                         ramp="cividis", vmin=0, vmax=80, grid=(0.01, 0.0), zmax=4,
                         note="Average solar-disc visibility; only poleward of 65 deg (display fades in over 65-66 deg), no data elsewhere"),
    "psr": dict(title="Permanently shadowed regions (LOLA)", units="% of area", source="illum",
                ramp="psr", vmin=0, vmax=100, grid=(0.01, 0.0), zmax=4,
                note="Share of each cell in permanent shadow; only poleward of 65 deg"),
    "he3": dict(mask_above_lat=70, title="Helium-3 surface concentration (LHA-1.2, central)", units="ppb", source=HE3,
                ramp="helio", vmin=0, vmax=18, grid=(0.01, 0.0), zmax=3,
                note="Central B = a + b TiO2. Values above 18 ppb are extrapolation (highest bulk sample 17.9 ppb); "
                     "no data above 70 deg latitude, where no sample constrains the model; see he3_quality"),
    "he3_low": dict(mask_above_lat=70, title="Helium-3, low bound", units="ppb", source=HE3, ramp=None,
                    vmin=None, vmax=None, grid=(0.01, 0.0), zmax=None,
                    note="min(A, max(0.85, min(A, B, C) - w)); w = larger leave-one-out RMSE of A and B, +1 ppb x "
                         "Lunar Prospector share; 0.85 ppb floor is an assumption (alternative 0.47 ppb)"),
    "he3_high": dict(mask_above_lat=70, title="Helium-3, high bound", units="ppb", source=HE3, ramp=None,
                     vmin=None, vmax=None, grid=(0.01, 0.0), zmax=None,
                     note="max(A, B, C) + w; w = larger leave-one-out RMSE of A and B, +1 ppb x Lunar Prospector share"),
    "he3_alt_a": dict(mask_above_lat=70, title="Helium-3, alternative A (with solar-wind fluence)", units="ppb",
                      source=HE3, ramp=None, vmin=None, vmax=None, grid=(0.01, 0.0), zmax=None,
                      note="A = (a + b TiO2) Fn / F_ref, the LHA-1.1 central, kept as the declared alternative"),
    "he3_quality": dict(mask_above_lat=70, title="He-3 input quality", units="code", source=HE3,
                        ramp=None, vmin=None, vmax=None, grid=(1.0, 0.0), zmax=None, agg="mode",
                        note="Majority code per cell: 0 = WAC TiO2 >= 2 wt%, 1 = Lunar Prospector TiO2 "
                             "(WAC below detection limit, range +1 ppb); no data above 70 deg"),
    # From LHA-1.3 on (pipeline/promote_lha13.py); not built by layers/he3.py, so no LHA-1.2 manifest has it.
    "he3_sigma": dict(mask_above_lat=70, title="Helium-3, one-sigma uncertainty of the central", units="ppb",
                      source=HE3, ramp=None, vmin=None, vmax=None, grid=(0.01, 0.0), zmax=None,
                      note="s, with s^2 = tau^2 + Var(a + b T) + b^2 sigma_T^2 + s_struct^2; low/high = central -/+ "
                           "1.645 s (low not below the floor); no data above 70 deg"),
}

# Operational layers for site screening (research/operational-layers.md). kind: measured from orbit / modelled.
OPS = "Screening aid at 7.6 km cells, not a landing-site certification: "
LAYERS.update({
    "rocks": dict(kind="measured from orbit", title="Rock abundance (Diviner)", units="% of area", source="rocks",
                  ramp="inferno", vmin=0, vmax=5, grid=(0.01, 0.0), zmax=2,
                  note=OPS + "mean share of the surface covered by rocks about 1 m and larger, from nighttime "
                       "cooling (237 m pixels, 80 S to 80 N); smaller rocks and boulders below a pixel's "
                       "detection limit are not counted"),
    "workable10": dict(kind="measured from orbit", title="Ground at most 10° slope (LOLA)", units="% of area",
                       source="lola128", ramp="cividis", vmin=0, vmax=100, grid=(0.01, 0.0), zmax=2,
                       note=OPS + "share of 237 m LDEM_128 pixels with slope <= 10 deg (474 m baseline); "
                            "DEM interpolated between LOLA tracks smooths slopes; unreliable poleward of 85 deg"),
    "workable5": dict(kind="measured from orbit", title="Ground at most 5° slope (LOLA)", units="% of area",
                      source="lola128", ramp="cividis", vmin=0, vmax=100, grid=(0.01, 0.0), zmax=2,
                      note=OPS + "share of 237 m LDEM_128 pixels with slope <= 5 deg (474 m baseline); "
                           "DEM interpolated between LOLA tracks smooths slopes; unreliable poleward of 85 deg"),
    "slope_median": dict(kind="measured from orbit", title="Median slope, 237 m pixels (LOLA)", units="deg",
                         source="lola128", ramp="cividis", vmin=0, vmax=20, grid=(0.01, 0.0), zmax=2,
                         note="Median of the 1,024 LDEM_128 slope pixels in each cell; unreliable poleward of 85 deg"),
    "regolith": dict(kind="modelled", title="Regolith thickness (interpolated)", units="m", source="regolith",
                     ramp="viridis", vmin=2, vmax=10, grid=(0.001, 0.0), zmax=2,
                     note="Inverse-distance interpolation (9 nearest, power 2) of 67 point estimates (radar, "
                          "seismic, crater-based); varies over hundreds of km, says nothing about a given km; "
                          "see regolith_nearest"),
    "regolith_nearest": dict(kind="modelled", title="Distance to nearest regolith estimate", units="km",
                             source="regolith", ramp=None, vmin=None, vmax=None, grid=(1.0, 0.0), zmax=None,
                             note="Great-circle distance from the cell centre to the nearest of the 67 point "
                                  "estimates behind the regolith layer"),
})
