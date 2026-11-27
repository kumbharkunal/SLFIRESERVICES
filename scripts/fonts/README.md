# Fonts

`big-shoulders-latin.woff2` is the latin subset of **Big Shoulders 2.002**, the variable display face the site loads through `next/font/google`.

- Copyright 2019 The Big Shoulders Project Authors (https://github.com/xotypeco/big_shoulders)
- Licensed under the SIL Open Font License 1.1 (https://openfontlicense.org)

`npm run fonts:hero` turns it into `src/app/hero-font.css`. That file holds a 36-glyph static instance (weight 800, optical size 72), inlined as a data URL. The hero headline uses it to paint in its real face in the first frame. Re-run the script if the source font or the headline's weight or optical size changes.
