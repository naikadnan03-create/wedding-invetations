/* ===== WEDDING VIDEO INVITES =====
   Naya video add karna ho to:
   1. Video (MP4, bina naam wala ya sample naam wala) is "videos" folder me daalo (jaise video-01.mp4)
      Chaho to ek cover image bhi daalo (jaise video-01.jpg) — gallery me wahi dikhegi.
   2. Neeche VIDEOS list me ek entry jodo. id hamesha 'v' se shuru ho (v01, v02 …).
   3. texts = video par kaunsa text kahan aur kab dikhe:
        key    : naam (bride, groom, date, venue …) — form me isi se box banta hai
        label  : form me dikhne wala naam
        text   : sample text
        x, y   : text ka beech ka point, video ki chaudai/unchai ke hisaab se 0 se 1 tak (0.5 = beech)
        size   : text ki unchai, video ki unchai ka hissa (0.06 = 6%)
        font   : koi bhi font naam (Great Vibes, Cormorant Garamond, Poppins …)
        color  : text ka rang
        from,to: kitne second se kitne second tak dikhe (to na do to end tak)
        previewAt: (entry par) editor kholte hi kis second ka frame dikhe
        cover  : (optional) text ke peeche patti ka rang, agar video me pehle se likha naam chhupana ho
*/
const VIDEOS = [
  // Rose & Bismillah Nikah — 23 sec, 720x1280, no sound (client apna music upload karta hai).
  // 8.6–14s: blurred roses par names, 16.6–23s: blurred roses par date & venue.
  {id:'v01', name:'Rose & Bismillah Nikah', religion:'muslim', file:'video-01.mp4', poster:'video-01.jpg', previewAt:11,
   tags:'save the date nikah wedding muslim roses bismillah',
   texts:[
     {key:'intro',  label:'Top line',        text:'TOGETHER WITH THEIR FAMILIES', x:.5, y:.31, size:.022, font:'Poppins', color:'#ffffff', from:8.7, to:13.9},
     {key:'bride',  label:'Bride name',      text:'Ayesha',  x:.5, y:.40, size:.095, font:'Great Vibes', color:'#FBE9C6', from:8.9, to:13.9},
     {key:'and',    label:'Between names',   text:'&',       x:.5, y:.475, size:.05, font:'Great Vibes', color:'#ffffff', from:9.1, to:13.9},
     {key:'groom',  label:'Groom name',      text:'Rehan',   x:.5, y:.55, size:.095, font:'Great Vibes', color:'#FBE9C6', from:9.3, to:13.9},
     {key:'invite', label:'Invite line',     text:'request the pleasure of your company', x:.5, y:.645, size:.03, font:'Cormorant Garamond', color:'#ffffff', from:9.6, to:13.9},
     {key:'event',  label:'Event',           text:'NIKAH CEREMONY', x:.5, y:.30, size:.032, font:'Poppins', color:'#FBE9C6', from:16.7},
     {key:'date',   label:'Date',            text:'Sunday, 14 February 2027', x:.5, y:.39, size:.048, font:'Cormorant Garamond', color:'#ffffff', from:16.9},
     {key:'time',   label:'Time',            text:'at 7:00 PM', x:.5, y:.45, size:.034, font:'Cormorant Garamond', color:'#ffffff', from:17.1},
     {key:'venue',  label:'Venue',           text:'Royal Garden Banquet', x:.5, y:.56, size:.048, font:'Cormorant Garamond', color:'#ffffff', from:17.4},
     {key:'city',   label:'City',            text:'Hyderabad', x:.5, y:.62, size:.032, font:'Cormorant Garamond', color:'#ffffff', from:17.6},
     {key:'closing',label:'Closing line',    text:'Insha Allah, see you there', x:.5, y:.75, size:.055, font:'Great Vibes', color:'#FBE9C6', from:18},
   ]},
  // {id:'v01', name:'Golden Petals Nikah', religion:'muslim', file:'video-01.mp4', poster:'video-01.jpg',
  //  texts:[
  //    {key:'bride', label:'Bride name', text:'Areeba', x:.5, y:.40, size:.08, font:'Great Vibes', color:'#C9962E', from:2, to:9},
  //    {key:'groom', label:'Groom name', text:'Zain',   x:.5, y:.52, size:.08, font:'Great Vibes', color:'#C9962E', from:2, to:9},
  //    {key:'date',  label:'Date', text:'Sunday, 26th October 2026', x:.5, y:.66, size:.035, font:'Cormorant Garamond', color:'#ffffff', from:4},
  //  ]},
];
