/*
 * Core registries. Everything else plugs into these:
 *   LD.registerSize({...})   -> js/sizes.js
 *   LD.registerTheme({...})  -> js/themes/*.js
 * Plain scripts (no modules) so index.html also works when opened from disk.
 */
window.LD = (function () {
  const sizes = [];
  const themes = [];

  function registerSize(s) {
    if (!s.id || !s.widthMm || !s.heightMm) throw new Error('Size needs id, widthMm, heightMm');
    const dpmm = s.dpmm || 8; // 203 dpi ≈ 8 dots per mm (Niimbot uses exactly 8)
    sizes.push(Object.assign({
      name: s.id,
      dpmm,
      widthPx: Math.round(s.widthMm * dpmm),
      heightPx: Math.round(s.heightMm * dpmm),
      labelType: 1,        // 1 = labels with gaps (the normal B21 roll)
      printRotate: 0       // degrees to rotate before sending; B21 = 0 (niimbluelib printDirection "top")
    }, s));
  }

  function registerTheme(t) {
    if (!t.id || !t.name) throw new Error('Theme needs id and name');
    themes.push(Object.assign({
      accent: '#333',
      category: 'Other',   // groups themes in the picker, e.g. 'Celebrations'
      fonts: [],
      decorations: {},     // key -> { name, viewBox:[w,h], draw(ctx, opts) }
      borders: {},         // key -> { name, draw(ctx, W, H, el) }
      templates: []        // [{ name, build(size) -> elements[] }]
    }, t));
  }

  return {
    sizes, themes, registerSize, registerTheme,
    getSize: id => sizes.find(s => s.id === id) || sizes[0],
    getTheme: id => themes.find(t => t.id === id) || themes[0],
    // Find a decoration/border in any theme (designs may mix themes).
    findDecoration(key) {
      for (const t of themes) if (t.decorations[key]) return t.decorations[key];
      return null;
    },
    findBorder(key) {
      for (const t of themes) if (t.borders[key]) return t.borders[key];
      return null;
    }
  };
})();
