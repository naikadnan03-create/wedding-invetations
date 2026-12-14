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
        (ya phir fields + cards + track: video ke cards par chalta hua text — video-01 dekho)
        cover  : (optional) text ke peeche patti ka rang, agar video me pehle se likha naam chhupana ho
*/
const VIDEOS = [
  // Rose Nikah Cards — 40 sec, 720x1280, no sound (client apna music upload karta hai).
  // Video me jo kaale cards hain un par client ke naam/date/venue chhapte hain: camera hilta hai to text bhi
  // card ke saath chalta hai (tracking: video-01-track.js). cards = kis card par kaunsi line, card ke apne
  // units me (card ki chaudai = 1000). {key} ki jagah form ki value aati hai.
  {id:'v01', name:'Rose Nikah Cards', religion:'muslim', file:'video-01.mp4', poster:'video-01.jpg', track:'video-01-track.js', previewAt:16.5,
   tags:'save the date nikah wedding muslim roses bismillah reception two couples',
   fields:[
     {key:'c1a', group:'First couple', label:'Name 1', text:'Zaid Ahmed'},
     {key:'c1b', group:'First couple', label:'Name 2', text:'Ayesha'},
     {key:'c1d', group:'First couple', label:'Nikah date', text:'14 . 02 . 2027'},
     {key:'c1t', group:'First couple', label:'Nikah time', text:'AT 04:00 PM'},
     {key:'c1x', group:'First couple', label:'Time note', text:'AFTER NAMAZ-E-ASAR'},
     {key:'c1v', group:'First couple', label:'Nikah venue', text:'JAMA MASJID, OLD CITY ROAD, HYDERABAD'},
     {key:'rt',  group:'Reception', label:'Heading', text:'Reception:'},
     {key:'rd',  group:'Reception', label:'Date & day', text:'15 . FEB . 2027 | MONDAY'},
     {key:'rtm', group:'Reception', label:'Time', text:'FROM 01:00PM ONWARDS'},
     {key:'rv',  group:'Reception', label:'Venue', text:'AT ROYAL GARDEN, BANJARA HILLS'},
     {key:'c2a', group:'Second couple', label:'Name 1', text:'Sana Begum'},
     {key:'c2b', group:'Second couple', label:'Name 2', text:'Imran Khan'},
     {key:'c2d', group:'Second couple', label:'Nikah date', text:'15 . 02 . 2027'},
     {key:'c2t', group:'Second couple', label:'Nikah time', text:'AT 12:15 PM'},
     {key:'c2v', group:'Second couple', label:'Nikah venue', text:'ROYAL GARDEN, BANJARA HILLS, HYDERABAD'},
     {key:'inv', group:'Card wording', label:'Invite line', text:'REQUEST THE PLEASURE OF YOUR COMPANY AT OUR NIKAH CEREMONY'},
   ],
   cards:(()=>{
     const small=(a,b,d)=>[
       {text:`{${a}}`, y:125, size:125, font:'Great Vibes', maxW:900},
       {text:'&', y:243, size:72, font:'Great Vibes'},
       {text:`{${b}}`, y:352, size:125, font:'Great Vibes', maxW:900},
       {text:`{${d}}`, y:470, size:60, font:'Cormorant Garamond', weight:500, maxW:800}];
     const big=(a,b,d,t,x,v,o)=>[
       {text:`{${a}}`, x:95, y:o.n1, size:185, font:'Ms Madi', align:'left', maxW:800},
       {text:'and', x:100, y:o.and, size:62, font:'Ms Madi', align:'left'},
       {text:`{${b}}`, x:225, y:o.n2, size:185, font:'Ms Madi', align:'left', maxW:690},
       {text:'{inv}', x:65, y:o.inv, size:35, font:'Montserrat', weight:500, align:'left', wrap:850, lh:42},
       {text:`{${d}}`, x:65, y:o.d, size:66, font:'Montserrat', weight:500, align:'left', maxW:860},
       {text:`{${t}}`, x:65, y:o.t, size:38, font:'Montserrat', weight:400, align:'left', maxW:860},
       ...(x?[{text:`{${x}}`, x:65, y:o.t+50, size:38, font:'Montserrat', weight:400, align:'left', maxW:860}]:[]),
       {text:`{${v}}`, x:65, y:o.v, size:44, font:'Montserrat', weight:500, align:'left', wrap:860, lh:52}];
     return {
       c2L:small('c1a','c1b','c1d'), c3:small('c1a','c1b','c1d'), c9L:small('c1a','c1b','c1d'),
       c2R:small('c2a','c2b','c2d'), c6:small('c2a','c2b','c2d'), c9R:small('c2a','c2b','c2d'),
       c4:big('c1a','c1b','c1d','c1t','c1x','c1v',{n1:250,and:470,n2:440,inv:695,d:850,t:965,v:1150}),
       c7:big('c2a','c2b','c2d','c2t','','c2v',{n1:240,and:480,n2:430,inv:735,d:940,t:1060,v:1140}),
       c5:[{text:'{c1a} & {c1b}', y:82, size:82, font:'Great Vibes', maxW:880},
           {text:'{rt}', y:180, size:58, font:'Cormorant Garamond', weight:700, maxW:860},
           {text:'{rd}', y:272, size:46, font:'Montserrat', weight:500, maxW:880},
           {text:'{rtm}', y:350, size:34, font:'Montserrat', weight:400, color:'#BDBDBD', maxW:860},
           {text:'{rv}', y:445, size:46, font:'Montserrat', weight:500, wrap:800, lh:62}],
     }; })()},
  // {id:'v01', name:'Golden Petals Nikah', religion:'muslim', file:'video-01.mp4', poster:'video-01.jpg',
  //  texts:[
  //    {key:'bride', label:'Bride name', text:'Areeba', x:.5, y:.40, size:.08, font:'Great Vibes', color:'#C9962E', from:2, to:9},
  //    {key:'groom', label:'Groom name', text:'Zain',   x:.5, y:.52, size:.08, font:'Great Vibes', color:'#C9962E', from:2, to:9},
  //    {key:'date',  label:'Date', text:'Sunday, 26th October 2026', x:.5, y:.66, size:.035, font:'Cormorant Garamond', color:'#ffffff', from:4},
  //  ]},
];
