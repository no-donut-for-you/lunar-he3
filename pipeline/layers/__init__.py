"""One module per source. prepare() returns {layer: {"value": path|None, "display": path|None}}.
value = Float32 physical values on the global grid (NaN = no data);
display = ready-to-tile raster (grey or RGBA); if None, value is colourised with the catalog ramp."""
