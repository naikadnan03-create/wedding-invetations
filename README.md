# Nimantran Studio — invitation creator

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

## Other invitations (birthday, cricket, baby shower …)

New tab **Other invitations** with a category filter. Every category has its own folder inside `invitations/`:

```
invitations/
  birthday/  cricket/  baby-shower/  anniversary/  housewarming/
  aqiqah/  engagement/  graduation/  corporate-event/  festival-party/
  invitations.js   <- list of categories + designs
  fields.js        <- live-edit boxes for each design
```

### Naya design add karna (same category me)
1. Image us category ke folder me daalo, jaise `invitations/birthday/birthday-02.jpg`
2. `invitations/invitations.js` ke `INVITES` me line jodo:
   ```js
   {id:'i11', name:'Pink Princess Birthday', cat:'birthday', file:'birthday/birthday-02.jpg'},
   ```
3. (Optional) `invitations/fields.js` me `'i11':[ ... ]` jodo taaki naam/date/venue live edit ho. Na do to bhi **Erase an area + Add text** se edit hoga.

### Nayi category add karna
1. `invitations/<new-category>/` folder banao aur usme image daalo.
2. `INVITE_CATS` me line jodo: `{id:'new-category', name:'Display Name', icon:'🎉'},`
3. `INVITES` me us category ka design jodo (`cat:'new-category'`).

### Clean (bina text) copy — photo wale designs ke liye
Photo wale posters par purana text blur box se dhakne ki jagah ek **saaf copy** se hatta hai.
Design ki bina-text wali image `invitations/<category>/clean/` me rakho aur `INVITES` ki line me `clean` jodo:
```js
{id:'i19', name:'My Design', cat:'birthday', file:'birthday/birthday-02.jpg', clean:'birthday/clean/birthday-02-clean.jpg'},
```
Saaf copy me sirf `fields.js` wale boxes ka text hata ho; baaki design bilkul original jaisa rahe.

## Invitation Maker (cricket templates, layer wala editor)
Folder `invitation-maker/` me 9 cricket templates hain jinme har text alag layer hai — background image kabhi nahi badalti, sirf text badalta hai.
Site par kholo: `/invitation-maker/demo/` (poori jaankari `invitation-maker/README.md` me).
