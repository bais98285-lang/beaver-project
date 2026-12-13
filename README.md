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

The hero serves the approved, muted H.264 edit at `assets/videos/beaver-hero.mp4`. Its still is `assets/images/hero-poster.jpg`, and the dam photograph is `assets/images/beaver-dam.jpg`. The original source video is kept with the local project.

The illustration layers are in `assets/images/build-*.webp`, with their timing in `css/animation.css`. The Inter font licence is in `assets/fonts/OFL.txt`.
