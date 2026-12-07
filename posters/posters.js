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
  // p01: [
  //   ['bride','Bride name','Riya',300,420,780,520,'s'],
  //   ['groom','Groom name','Aarav',300,560,780,660,'s'],
  //   ['date','Date','Sunday, 22nd June 2026',260,760,820,810,'C'],
  //   ['venue','Venue','The Royal Gardens, New Delhi',220,840,860,890,'t'],
  // ],
};
