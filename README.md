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
