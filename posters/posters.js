/* ===== WEDDING POSTERS =====
   Naya poster add karna ho to:
   1. Poster ki JPG/PNG image is "posters" folder me daalo (jaise poster-01.jpg)
   2. Neeche POSTERS list me ek line jodo:
      {id:'p01', name:'Marigold Welcome Board', religion:'hindu', file:'poster-01.jpg'},
      id hamesha 'p' se shuru ho (p01, p02 …) taaki cards se alag rahe.
   3. Live edit ke liye (naam, date, venue badalna) POSTER_FIELDS me usi id ke liye boxes do —
      bilkul cards wale fields.js jaisa:  [key, label, sample text, x0, y0, x1, y1, font]
      x/y poster image ke pixels me hain; font: 's' script, 'C' caps serif, 't' serif, 'b' bold.
      Fields na do to bhi poster khulega: "Erase an area" + "Add text" se sab badal sakte hain.
*/
const POSTERS = [
  {id:'p01', name:'Rose Garden Welcome', religion:'hindu', file:'1796566141063.png'},
  {id:'p02', name:'Marigold Lantern Welcome', religion:'hindu', file:'1796566183920.png'},
  {id:'p03', name:'Ivory Gold Arch', religion:'hindu', file:'1796566207198.png'},
  {id:'p04', name:'Blush Ganesh Arch', religion:'hindu', file:'1796566235255.png'},
  {id:'p05', name:'Pink Reception Welcome', religion:'general', file:'1796566259982.png'},
  // {id:'p06', name:'Marigold Welcome Board', religion:'hindu', file:'poster-06.jpg'},
];
const POSTER_FIELDS = {
  p01: [
    ['welcome','Welcome line','WELCOME TO OUR',530,670,1166,730,'C'],
    ['tagline','Tagline','Happily Ever After',380,780,1310,940,'s'],
    ['names','Couple names','Rusha & Sahil',370,980,1320,1160,'s'],
    ['date','Date','21ST JANUARY 2024',574,1200,1116,1256,'C'],
  ],
  p02: [
    ['welcome','Welcome line','WELCOME TO THE WEDDING OF',424,790,1304,840,'C'],
    ['names','Couple names','Simran and Hardeep',210,900,1504,1050,'s'],
    ['date','Date','SATURDAY, MARCH 16TH, 202X',560,1144,1176,1188,'C'],
  ],
  p03: [
    ['quote','Top line','OM, TWO SOULS, ONE JOURNEY',504,736,1188,784,'C'],
    ['welcome','Welcome line','Welcome to The\nWedding of',524,844,1176,1000,'C'],
    ['groom','Groom name','Aahan',610,1120,1090,1270,'s'],
    ['bride','Bride name','Manav',620,1500,1116,1640,'s'],
    ['date','Date','10 | 08 | 2027',706,1776,996,1824,'C'],
  ],
  p04: [
    ['welcome','Welcome line','Welcome to the\nWedding of',624,510,1096,820,'s'],
    ['bride','Bride name','AASHNI',584,880,1120,960,'C'],
    ['groom','Groom name','ROHIT',630,1184,1090,1270,'C'],
    ['date','Date','24 | 08 | 2026',630,1356,1084,1404,'C'],
  ],
  p05: [
    ['welcome','Welcome line','WELCOME TO',530,480,1170,564,'C'],
    ['names','Couple names','Deekika & Ranveer',210,630,1490,860,'s'],
    ['event','Event name','RECEPTION',586,910,1106,990,'C'],
  ],
};
