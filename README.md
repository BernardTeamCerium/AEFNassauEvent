# Allied Elite Financial — Nassau Event Thank-You Site

A static two-page site with an Atlantis / Nassau, Bahamas theme:

- **`index.html`**: thank-you page with the President's video message and a button to the gallery.
- **`gallery.html`**: event photos and videos. Guests can filter, view full-screen (arrow keys / swipe) and download.

There is no build step. Everything you need to change is in **`assets/js/config.js`**.

## Setup checklist

1. **Logo**: already in place, made from the official logo: `logo.png` (full), `mark.png` (icon), `wordmark.png` (header text) in `assets/img/`.
   - **Hero photo (optional):** set `event.heroImage` to a wide photo from the trip. It appears behind the headline under a dark brand-color overlay.
2. **President's video**:
   - *Self-hosted:* save it as `media/videos/president-thank-you.mp4`, or
   - *YouTube/Vimeo:* set `president.video.type` to `"youtube"` or `"vimeo"` and paste the link into `src`. An unlisted video works.
3. **Recap video (optional):** add a highlight video under `recap.video` (same options as the President's video). Until then the section shows "Recap video coming soon"; set `recap.enabled: false` to hide it.
4. **President's name, title and message**: edit `president.name`, `president.title` and `president.message`.
4. **Photos and videos**: copy them into `media/photos/` and `media/videos/`, then list each one in `gallery.items`:
   ```js
   { type: "photo", src: "media/photos/IMG_0012.jpg", title: "Welcome Dinner", category: "Gala" },
   { type: "video", src: "media/videos/highlights.mp4", thumb: "media/photos/highlights.jpg", title: "Highlights" },
   ```
   Videos go in the same list with `type: "video"` and appear in the gallery's separate **Videos** section. A video can be an MP4 or a YouTube/Vimeo link, with optional `duration`, `description` and `download` link (see the comments in `config.js`).
   The homepage previews 8 photos; choose which with `gallery.featured` (leave it empty to pick automatically).
5. **Optional:**
   - `downloadAllUrl`: a link to a shared Google Drive, Dropbox or OneDrive folder, or a .zip file, for one-click "Download All".
   - `accessCode`: a simple code guests must enter to open the gallery. This keeps casual visitors out but is **not** real security.

## Tips

- Large video files: GitHub blocks files over 100 MB. Host big videos on YouTube or Vimeo (for viewing) or on Drive/Dropbox (for downloading), and link them with full `https://` URLs.
- Resize photos to about 2500px on the long edge so the gallery loads quickly.

## Preview locally

```bash
python3 -m http.server 8000
```
Then open http://localhost:8000.

## Publish

Upload the folder to any static host: GitHub Pages (Settings → Pages → deploy from branch), Netlify, Vercel, or your own web server.
