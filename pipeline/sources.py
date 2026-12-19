"""Public source datasets: where each file comes from and how to credit it."""
LROC = ("https://pds.mcp.nasa.gov/data/store/img/lunar_reconnaissance_orbiter/"
        "pds4/lroc/lro-l-lroc-5-rdr/LROLRC_2001")
LOLA = ("https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/"
        "data/lola_gdr/cylindrical/img")
USGS = "https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic"
TIO2_TILES = [f"WAC_TIO2_E350{h}{lon}" for h in "NS" for lon in ("0450", "1350", "2250", "3150")]

SOURCES = {
    "wac": {
        "title": "LRO LROC WAC Global Morphology Mosaic, 64 ppd",
        "files": [f"{LROC}/DATA/BDR/WAC_GLOBAL/WAC_GLOBAL_E000N0000_064P.{e}" for e in ("xml", "IMG")],
        "credit": "NASA/GSFC/Arizona State University (LROC)",
        "licence": "NASA PDS data, public domain (credit requested)",
        "resolution": "64 ppd (~474 m/px), global",
        "citation": "Speyerer et al. (2011); LROC RDR WAC_GLOBAL, PDS Imaging Node",
    },
    "lola": {
        "title": "LRO LOLA Gridded Data Record LDEM_64",
        "files": [f"{LOLA}/ldem_64.{e}" for e in ("lbl", "img")],
        "credit": "NASA/GSFC LOLA Science Team",
        "licence": "NASA PDS data, public domain (credit requested)",
        "resolution": "64 ppd (~474 m/px), global",
        "citation": "Smith et al. (2010); LRO-L-LOLA-4-GDR-V1.0, PDS Geosciences Node",
    },
    "tio2": {
        "title": "LROC WAC TiO2 abundance (Sato et al. 2017)",
        "files": [f"{LROC}/DATA/SDP/WAC_TIO2/{t}.{e}" for t in TIO2_TILES for e in ("xml", "IMG")],
        "credit": "NASA/GSFC/Arizona State University (LROC); Sato et al. 2017",
        "licence": "NASA PDS data, public domain (credit requested)",
        "resolution": "400 m/px, 70S to 70N; values <2 wt% set to 1 wt% by the producers",
        "citation": "Sato, H. et al. (2017) Icarus 296, 216-238, doi:10.1016/j.icarus.2017.06.013",
    },
    "mi": {
        "title": "Kaguya Multiband Imager mineral and FeO/OMAT maps, 4 ppd (Lemelin et al.)",
        "files": [f"{USGS}/Lunar_MI_mineral_maps/4ppd/"
                  "Lunar_Kaguya_MIMap_MineralDeconv_FeOWeightPercent_50N50S.tif",
                  f"{USGS}/Lunar_MI_mineral_maps/4ppd/"
                  "Lunar_Kaguya_MIMap_MineralDeconv_OpticalMaturityIndex_50N50S.tif"],
        "credit": "JAXA/SELENE MI; Lemelin et al. (2019); USGS Astrogeology",
        "licence": "Derived product hosted by USGS Astrogeology (public); JAXA data policy for source images",
        "resolution": "4 ppd (0.25 deg), 50S to 50N; one single-band file each for FeO wt% and OMAT",
        "citation": "Lemelin, M. et al. (2019) Planet. Space Sci. 165, 230-243, doi:10.1016/j.pss.2018.10.003",
    },
}

DIVINER = "https://luna1.diviner.ucla.edu/~jpierre/diviner/level4_raster_data"
ILLUM = "https://imbrium.mit.edu/EXTRAS/ILLUMINATION/IMG"
POLAR = [f"{k}_65{h}_240M_201608" for k in ("AVGVISIB", "LPSR") for h in "NS"]

SOURCES.update({
    "lp": {
        "title": "Lunar Prospector GRS elemental abundances, 2 deg equal-area pixels (Prettyman et al. 2006)",
        "files": ["https://pds-geosciences.wustl.edu/lunar/lp-l-grs-5-elem-abundance-v1/lp_9001/data/"
                  f"lpgrs_high1_elem_abundance_2deg.{e}" for e in ("lbl", "tab")],
        "credit": "Prettyman, T.H. et al. (2006); LANL/PSI; NASA PDS Geosciences Node",
        "licence": "NASA PDS data, public domain (credit requested)",
        "resolution": "2 deg equal-area bins, high-altitude phase (~5 deg / 150 km footprint), global; TiO2 g/g",
        "citation": "Prettyman, T.H. et al. (2006) JGR 111, E12007, doi:10.1029/2005JE002656; "
                    "LP-L-GRS-5-ELEM-ABUNDANCE-V1.0",
    },
    "diviner": {
        "title": "LRO Diviner bolometric temperature, max and min (Williams et al. 2017)",
        "files": [f"{DIVINER}/diviner_tbol_{k}.xyz" for k in ("max", "min")],
        "credit": "NASA/GSFC/UCLA Diviner Lunar Radiometer Experiment team",
        "licence": "Derived from NASA PDS GCP data, public (credit requested)",
        "resolution": "0.5 deg (0.5 x 0.5 deg bins, data 2009-07-05 to 2015-04-01), global",
        "citation": "Williams, J.-P. et al. (2017) Icarus 283, 300-325, doi:10.1016/j.icarus.2016.08.012",
    },
    "illum": {
        "title": "LOLA average solar visibility and permanently shadowed regions, 65-90 deg (Mazarico et al. 2011)",
        "files": [f"{ILLUM}/{n}.{e}" for n in POLAR for e in ("LBL", "IMG")],
        "credit": "NASA/GSFC LOLA Science Team; Mazarico et al. (2011)",
        "licence": "NASA PDS data, public domain (credit requested)",
        "resolution": "240 m/px polar stereographic, poleward of 65 deg N and S",
        "citation": "Mazarico, E. et al. (2011) Icarus 211, 1066-1081, doi:10.1016/j.icarus.2010.10.030",
    },
})

# Operational layers for site screening (rocks, regolith, fine slope).
DIVINER_GDR = ("https://pds-geosciences.wustl.edu/lro/urn-nasa-pds-lro_diviner_derived1/"
               "data_derived_gdr_l3/cylindrical/img")
REGOLITH_REPO = "https://raw.githubusercontent.com/mattjsquared/lunar-surface-regolith/v2.0.0"

SOURCES.update({
    "rocks": {
        "title": "LRO Diviner rock abundance, nighttime average, 128 ppd (Bandfield et al. 2011, 2016)",
        "files": [f"{DIVINER_GDR}/dgdr_ra_avg_cyl_128_img.{e}" for e in ("lbl", "img")],
        "credit": "NASA/GSFC/UCLA Diviner Lunar Radiometer Experiment team; Bandfield et al. (2011, 2016)",
        "licence": "NASA PDS data, public domain (credit requested)",
        "resolution": "128 ppd (~237 m/px), 80S to 80N; most pixels hold one nighttime observation",
        "citation": "Bandfield, J.L. et al. (2011) JGR 116, E00H02, doi:10.1029/2011JE003866; "
                    "local-slope correction per Bandfield et al. (2016) as described in the PDS label; "
                    "LRO-L-DLRE-5-GDR-V1.0 DGDR_RA_AVG_CYL_128, PDS Geosciences Node",
    },
    "lola128": {
        "title": "LRO LOLA Gridded Data Record LDEM_128",
        "files": [f"{LOLA}/ldem_128.{e}" for e in ("lbl", "img")],
        "credit": "NASA/GSFC LOLA Science Team",
        "licence": "NASA PDS data, public domain (credit requested)",
        "resolution": "128 ppd (~237 m/px), global; pixels between LOLA tracks are interpolated",
        "citation": "Smith et al. (2010) GRL 37, L18204, doi:10.1029/2010GL043751; "
                    "LRO-L-LOLA-4-GDR-V1.0 LDEM_128, PDS Geosciences Node",
    },
    "regolith": {
        "title": "Lunar surface regolith thickness, IDW of 67 point estimates (Rajsic et al. 2026)",
        "files": [f"{REGOLITH_REPO}/reproduce/data/RegolithData_Literature.xlsx"],
        "credit": "Rajsic, A., Jones, M.J. et al. (2026), Brown University; literature estimates they compiled",
        "licence": "Code and tables GPL-3.0 (github.com/mattjsquared/lunar-surface-regolith v2.0.0); cite the paper",
        "resolution": "67 point estimates (54 published + 13 crater-group estimates), inverse-distance "
                      "weighted (k = 9, p = 2); the field varies over hundreds of km, not km",
        "citation": "Rajsic, A. et al. (2026) Planet. Sci. J., doi:10.3847/PSJ/ae7a6f; software Jones, M.J. and "
                    "Rajsic, A. (2026) v2.0.0, doi:10.5281/zenodo.18829373",
    },
})
