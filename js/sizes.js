/*
 * Label sizes. The first one is the default.
 * To add a size, copy a line: id must be unique, sizes are in millimetres
 * (width = the long side as you look at the label, height = the short side).
 * Pixel size is mm × 8 (203 dpi).
 */
LD.registerSize({ id: 'T50x30', name: 'T50*30 (50 × 30 mm)', widthMm: 50, heightMm: 30 });
LD.registerSize({ id: 'T40x30', name: 'T40*30 (40 × 30 mm)', widthMm: 40, heightMm: 30 });
LD.registerSize({ id: 'T50x50', name: 'T50*50 (50 × 50 mm)', widthMm: 50, heightMm: 50 });
