# Brontosaurus Bulletin

`Brontosaurus Bulletin` is a static, source-led microsite about the thunder
lizard name: Marsh, Apatosaurus priority, Riggs's 1903 synonymy, public museum
mounts, skull corrections and the 2015 revival of Brontosaurus as a distinct
genus.

## Files

- `index.html` - complete static page shell
- `styles.css` - responsive bulletin/newspaper styling
- `app.js` - interactive specimen, anatomy, scale, feeding, growth, quarry,
  taxonomy and bibliography renderers
- `data/brontosaurus-bulletin-data.js` - site content and annotated sources
- `assets/` - generated reconstruction and evidence plates
- `design/` - concept images, QA renders and fidelity notes

## Local Preview

```bash
python3 -m http.server 4180 --directory brontosaurus-bulletin
```

Then open `http://127.0.0.1:4180/`.

## Notes

Images are generated educational plates, not photographs of individual
specimens. Skull-forward imagery is avoided because classic Brontosaurus and
Apatosaurus mounts have a documented history of incorrect or comparison-based
skull reconstructions.
