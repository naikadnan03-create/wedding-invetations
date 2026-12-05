# Wedding Card Studio

Open `index.html` (or publish with GitHub Pages: Settings → Pages → Branch `main` / root).

## Naya template kaise add karein
1. Card image `templates/` folder me upload karo (e.g. `card-20.jpg`).
2. `templates/templates.js` me ek line jodo:
   ```js
   {id:'20', religion:'hindu', file:'card-20.jpg', box:[.15,.10,.85,.90]},
   ```
3. Commit karo — site par Samples aur Template picker dono me naya card aa jayega.

`box` = card par jis jagah text likhna hai: `[left, top, right, bottom]`, image width/height ke 0–1 fraction me.

## Live edit fields
Sample choose karne par sirf naam, parents, family, events, date, time aur venue edit hote hain — baaki text image me waisa hi rehta hai.
Har card ki edit wali jagah `templates/fields.js` me hai (pixels me). Naya card add karo to uske fields bhi wahan jodo.

## Posters and video invites

The samples section has three tabs: **Wedding cards**, **Wedding posters** and **Video invites**.

- **Posters** — put the image in `posters/` and add a line to `posters/posters.js` (ids start with `p`).
  Editable boxes go in `POSTER_FIELDS`, in the same format as the cards' `fields.js`. Posters open in the same live editor as cards.
- **Videos** — put the MP4 (and an optional cover JPG) in `videos/` and add an entry to `videos/videos.js` (ids start with `v`).
  Each entry lists the texts to draw on the video: position, size, font, colour and the seconds when each one shows.
  Visitors type their names, drag texts into place and press **Make my video**; the browser records the result (MP4 in Chrome/Edge, WebM elsewhere) with its sound.

Until a tab has samples, it shows a short "on their way" note.
