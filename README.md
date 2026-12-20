# In5perat0r Pages

A small collection of browser tools, hosted on GitHub Pages at
**https://in5perat0r.github.io/**.

Plain HTML, CSS and JavaScript with no build step, framework or dependencies.
The only external resources are the Rajdhani and IBM Plex Mono fonts from
Google Fonts.

## Pages

| Page | Path | What it does |
|---|---|---|
| **Index** | `/index.html` | Start page. Builds its list of cards from `data.json`. |
| **Redirect** | `/redirect/index_redirect.html` | Opens a URL in the current tab, a new tab or a new window, with optional `http(s)://` validation. |
| **Diagnostics** | `/diagnostics/index_diagnostics.html` | Reads out everything the browser exposes without a permission prompt (user agent, screen, WebGL, media formats, storage and more) and lets you copy the report. |
| **Advanced Calculator** | `/advanced_calculator/index_advanced_calculator.html` | Build your own calculation presets, either as a chain of operations (Simple) or as JavaScript (Advanced, run in a sandboxed Web Worker). Presets are stored in `localStorage` and can be exported or imported as JSON. |
| **Sounds** | `/sounds/index_sounds.html` | Lists the MP3 files in `sounds/sounds/`. Clicking a sound opens its MP3 URL. |

## Structure

```
/
├── index.html, index.css, index.js   start page
├── data.json                         entries shown on the start page
├── favicon/                          favicons in all sizes (own_<size>.png)
├── redirect/
├── diagnostics/
├── advanced_calculator/
└── sounds/
    ├── index_sounds.html / .css / .js
    ├── data_sounds.json              generated list of sounds (title, path, duration)
    └── sounds/                       the MP3 files
```

Every page lives in its own folder and uses the naming scheme
`index_<name>.html`, `index_<name>.css` and `index_<name>.js`.
Sub-pages link back to the start page with `‹ Index`.

## Adding a page

1. Create a folder `<name>/` containing `index_<name>.html`, `.css` and `.js`.
   Copy the `<head>` (favicons, fonts) and the back link from an existing
   sub-page so the new page matches the others.
2. Add an entry to `data.json`:

   ```json
   {
       "title": "My Page",
       "sub_index": "/<name>/index_<name>.html"
   }
   ```

The start page numbers its cards automatically (`0x01`, `0x02`, …).

## Adding sounds

The Sounds page reads `sounds/data_sounds.json`. Each entry looks like this:

```json
{
  "title": "Finish Track",
  "path": "/sounds/sounds/finish.mp3",
  "duration": 1.03
}
```

`title` comes from the MP3's `title` tag, read with `ffprobe`. If a file has
no title tag, the file name is used instead. `duration` is in seconds.

To add a sound:

1. Put the `.mp3` into `sounds/sounds/` (subfolders are fine too).
2. Regenerate `sounds/data_sounds.json` by running the local helper script
   `sounds/generate_data_sounds.ps1`. It needs
   [FFmpeg](https://ffmpeg.org/) (`ffprobe`) on your `PATH`:

   ```powershell
   pwsh ./sounds/generate_data_sounds.ps1
   ```

   The script is excluded from the repository by `.gitignore`, like every
   other `*.ps1`, so only the generated JSON gets committed.

## Running locally

The pages load their JSON with `fetch()`, and the links use paths that start
at the site root (`/…`). Opening the files directly with `file://` therefore
does not work. Serve the repository root over HTTP instead, for example:

```bash
python -m http.server 8000
```

Then open http://localhost:8000/.
