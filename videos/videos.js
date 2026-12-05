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
        cover  : (optional) text ke peeche patti ka rang, agar video me pehle se likha naam chhupana ho
*/
const VIDEOS = [
  // {id:'v01', name:'Golden Petals Nikah', religion:'muslim', file:'video-01.mp4', poster:'video-01.jpg',
  //  texts:[
  //    {key:'bride', label:'Bride name', text:'Areeba', x:.5, y:.40, size:.08, font:'Great Vibes', color:'#C9962E', from:2, to:9},
  //    {key:'groom', label:'Groom name', text:'Zain',   x:.5, y:.52, size:.08, font:'Great Vibes', color:'#C9962E', from:2, to:9},
  //    {key:'date',  label:'Date', text:'Sunday, 26th October 2026', x:.5, y:.66, size:.035, font:'Cormorant Garamond', color:'#ffffff', from:4},
  //  ]},
];
