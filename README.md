# Beaver Project · Nature Builds Together

A mobile-first static site for the public art experience in Trafalgar Square. Open `index.html` for the site or `animation.html` for the illustration preview.

## Local preview

From the repository root:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Open `http://127.0.0.1:8765/`.

## GitHub Pages

In this repository, open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save. GitHub shows the live URL after the deployment succeeds. The root contains `.nojekyll` and `index.html`. Runtime assets are local and use relative paths.

## Media

The public preview uses neutral placeholders at `assets/images/hero-poster.jpg` and `assets/images/beaver-dam.jpg` while the documentary footage and dam photograph await publication clearance.

After clearance, replace these two files with the approved stills, provide descriptive alt text for the dam photograph, and put the optimised H.264 video at `assets/videos/beaver-hero.mp4`. Add `data-source="assets/videos/beaver-hero.mp4"` to the `#hero-video` element in `index.html` to enable playback. The illustration layers are in `assets/images/build-*.webp`, with their timing in `css/animation.css`. The Inter font licence is in `assets/fonts/OFL.txt`.
