# Valentines Invitation (Simple Web Page)

A minimal valentines invitation demo built with static HTML/CSS/JavaScript.

## What it does
- Collects a name on the landing page.
- Shows a dashboard with a photo and the message "Will you be my valentine, <name>?" and `YES` / `NO` buttons.
- The `NO` button toggles sides each click and disappears after 5 clicks.
- The `YES` button leads to a thank-you page with a photo and a caption.

## Files
- `index.html` — landing page with name input and Proceed button
- `dashboard.html` — shows photo, message, `YES` and `NO` buttons
- `thanks.html` — thank-you page with photo and caption
- `style.css` — styles
- `script.js` — page behaviour (uses `sessionStorage` to pass the name)
- images — placed in the same folder (e.g. `f3fdc8a41f3dc082977ce9c57cd0dde6.jpg`, `c171f368-54a7-4926-9ae8-aeba387c512f.jpg`)

## Run locally (XAMPP)
1. Ensure XAMPP (Apache) is running and the `htdocs` folder is served.
2. Place this project at `htdocs/valentines` (already in that path).
3. Open the page in your browser:

```bash
http://localhost/valentines/
```

## Notes
- The app uses `sessionStorage` to carry the entered name between pages. Clearing browser storage will remove the stored name.
- To change images, replace the image files in the `valentines` folder with new files and keep their filenames or update `script.js`/HTML accordingly.

If you want, I can: add a download/print button, record responses to a log file, or add animated confetti on `YES`.
