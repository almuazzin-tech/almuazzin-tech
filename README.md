# Almuazzin Tech — static frontend

## Preview on Windows
Do **not** double-click `index.html`. This website uses JavaScript ES modules and root-relative assets; browsers restrict these when opened with the `file://` protocol. Instead, double-click **`OPEN_WEBSITE.bat`**. It starts Python's built-in local web server and opens `http://127.0.0.1:8000/`.

Python 3 must be installed. To stop the preview server, close the command window titled `Almuazzin Tech local preview` (or end its `python -m http.server` process).

## Deploy
Deploy this folder as the publish directory of a Render Static Site. No build command is required. Render serves the files over HTTPS, where the ES modules, images, and PWA service worker work as intended.

See `RENDER_DEPLOYMENT.md`, `CUSTOMIZATION_GUIDE.md`, and `STATIC_SITE_LIMITATIONS.md` for details.


Recent frontend updates: improved text contrast on light sections, direct call/WhatsApp/email/location cards on the Contact page, a floating quick-contact menu on every public page, and a responsive founder portrait/gallery. Configure extra founder photos in `js/site-config.js` under `founder.photos`.
