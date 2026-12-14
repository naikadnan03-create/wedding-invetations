/* ===== OTHER INVITATIONS (birthday, cricket, baby shower …) =====
   Har category ka apna folder hai:  invitations/<category>/
   Naya design add karna ho to:
   1. Image us category ke folder me daalo  (jaise invitations/birthday/birthday-02.jpg)
   2. Neeche INVITES me ek line jodo:
      {id:'i11', name:'Pink Princess Birthday', cat:'birthday', file:'birthday/birthday-02.jpg'},
      id hamesha 'i' se shuru ho (i01, i02 …). file = invitations ke andar ka path.
   3. Live edit ke liye invitations/fields.js me usi id ke fields do (cards wale fields.js jaisa).
   (Optional) clean: same design ki bina-text wali copy. Hone par edit karte waqt purana text
   blur box ki jagah isi saaf photo se hatta hai.
   (Optional) maker: invitation-maker/templates/ ke andar ka template folder. Hone par ye design
   naye layer wale editor me khulta hai (sirf text badalta hai, background waisa hi rehta hai).
   Nayi category chahiye? INVITE_CATS me line jodo, aur invitations/ me us naam ka folder banao.
*/
const INVITE_CATS = [
  {id:'birthday', name:'Birthday', icon:'🎂'},
  {id:'cricket', name:'Cricket', icon:'🏏'},
  {id:'baby-shower', name:'Baby Shower', icon:'🍼'},
  {id:'anniversary', name:'Anniversary', icon:'💍'},
  {id:'housewarming', name:'Housewarming', icon:'🏠'},
  {id:'aqiqah', name:'Aqiqah', icon:'🌙'},
  {id:'engagement', name:'Engagement / Ring Ceremony', icon:'💍'},
  {id:'graduation', name:'Graduation / Result Party', icon:'🎓'},
  {id:'corporate-event', name:'Corporate / Business Event', icon:'💼'},
  {id:'festival-party', name:'Festival / Eid / Diwali Party', icon:'🪔'},
];
const INVITES = [
  /* wedding cards moved to Engagement: useInstead = the wedding card's id (its editor is used, and it leaves the Wedding cards list) */
  {id:'i40', name:'Blush Engagement Ring', cat:'engagement', file:'../templates/card-25.jpg', useInstead:'25'},
  {id:'i41', name:'Wooden Arch Engagement', cat:'engagement', file:'../templates/card-82.jpg', useInstead:'82'},
  {id:'i42', name:'Royal Navy Rose', cat:'engagement', file:'../templates/card-01.jpg', useInstead:'01'},
  {id:'i43', name:'Ivory Lantern Peony', cat:'engagement', file:'../templates/card-02.jpg', useInstead:'02'},
  {id:'i44', name:'Dusty Blue Watercolour', cat:'engagement', file:'../templates/card-03.jpg', useInstead:'03'},
  {id:'i45', name:'Emerald Rose Frame', cat:'engagement', file:'../templates/card-04.jpg', useInstead:'04'},
  {id:'i46', name:'Temple Bells Lotus', cat:'engagement', file:'../templates/card-16.jpg', useInstead:'16'},
  {id:'i47', name:'Pink Lotus Arch', cat:'engagement', file:'../templates/card-17.jpg', useInstead:'17'},
  {id:'i48', name:'Pink Pearl Blossom', cat:'engagement', file:'../templates/card-27.jpg', useInstead:'27'},
  {id:'i49', name:'Crimson Bloom Bold', cat:'engagement', file:'../templates/card-28.jpg', useInstead:'28'},
  {id:'i50', name:'Jasmine Kraft Couple', cat:'engagement', file:'../templates/card-45.jpg', useInstead:'45'},
  {id:'i51', name:'Emerald Arch Couple', cat:'engagement', file:'../templates/card-55.jpg', useInstead:'55'},
  {id:'i52', name:'Jasmine Lily Mini', cat:'engagement', file:'../templates/card-56.jpg', useInstead:'56'},
  {id:'i53', name:'Ivory Lantern Peony III', cat:'engagement', file:'../templates/card-78.jpg', useInstead:'78'},
  {id:'i60', name:'Paisley Cottage Griha Pravesh', cat:'housewarming', file:'../invitation-maker/templates/housewarming/housewarming-01/preview.jpg', maker:'housewarming/housewarming-01'},
  {id:'i61', name:'Ivory Rose Crown Housewarming', cat:'housewarming', file:'../invitation-maker/templates/housewarming/housewarming-02/preview.jpg', maker:'housewarming/housewarming-02'},
  {id:'i62', name:'Golden Lantern Rose Housewarming', cat:'housewarming', file:'../invitation-maker/templates/housewarming/housewarming-03/preview.jpg', maker:'housewarming/housewarming-03'},
  {id:'i63', name:'Blush Arch Lantern Housewarming', cat:'housewarming', file:'../invitation-maker/templates/housewarming/housewarming-04/preview.jpg', maker:'housewarming/housewarming-04'},
  {id:'i64', name:'Palace Arch Lantern Housewarming', cat:'housewarming', file:'../invitation-maker/templates/housewarming/housewarming-05/preview.jpg', maker:'housewarming/housewarming-05'},
  {id:'i65', name:'Lavender Lantern Housewarming', cat:'housewarming', file:'../invitation-maker/templates/housewarming/housewarming-06/preview.jpg', maker:'housewarming/housewarming-06'},
  {id:'i66', name:'Sage Leaf Arch Housewarming', cat:'housewarming', file:'../invitation-maker/templates/housewarming/housewarming-07/preview.jpg', maker:'housewarming/housewarming-07'},
  /* wedding cards moved to Anniversary */
  {id:'i70', name:'Plum Night Jharokha', cat:'anniversary', file:'../templates/card-05.jpg', useInstead:'05'},
  {id:'i71', name:'Red Blossom Lace', cat:'anniversary', file:'../templates/card-14.jpg', useInstead:'14'},
  {id:'i72', name:'Crimson Rose Silk', cat:'anniversary', file:'../templates/card-15.jpg', useInstead:'15'},
  {id:'i73', name:'Emerald Mosque Arch', cat:'anniversary', file:'../templates/card-29.jpg', useInstead:'29'},
  {id:'i74', name:'Golden Damask Arch', cat:'anniversary', file:'../templates/card-32.jpg', useInstead:'32'},
  {id:'i75', name:'Burgundy Leaf Arch', cat:'anniversary', file:'../templates/card-42.jpg', useInstead:'42'},
  {id:'i76', name:'Blush Rose Couple', cat:'anniversary', file:'../templates/card-62.jpg', useInstead:'62'},
  {id:'i77', name:'Noir Rose Couple', cat:'anniversary', file:'../templates/card-79.jpg', useInstead:'79'},
  {id:'i21', name:'Pink Floral Arch Birthday', cat:'birthday', file:'../invitation-maker/templates/birthday/birthday-01/preview.jpg', maker:'birthday/birthday-01'},
  {id:'i22', name:'Blue Teddy First Birthday', cat:'birthday', file:'../invitation-maker/templates/birthday/birthday-02/preview.jpg', maker:'birthday/birthday-02'},
  {id:'i23', name:'Lavender Princess Birthday', cat:'birthday', file:'../invitation-maker/templates/birthday/birthday-03/preview.jpg', maker:'birthday/birthday-03'},
  {id:'i24', name:'Pink Girl & Kitty Birthday', cat:'birthday', file:'../invitation-maker/templates/birthday/birthday-04/preview.jpg', maker:'birthday/birthday-04'},
  {id:'i25', name:'Pink Gingham Cake Birthday', cat:'birthday', file:'../invitation-maker/templates/birthday/birthday-05/preview.jpg', maker:'birthday/birthday-05'},
  {id:'i02', name:'Night Match Cricket Tournament', cat:'cricket', file:'cricket/cricket-01.jpg', maker:'cricket/cricket-01'},
  {id:'i03', name:'Cloud Nine Baby Shower', cat:'baby-shower', file:'baby-shower/baby-shower-01.jpg'},
  {id:'i04', name:'Golden Rings Anniversary', cat:'anniversary', file:'anniversary/anniversary-01.jpg'},
  {id:'i05', name:'Warm Home Griha Pravesh', cat:'housewarming', file:'housewarming/housewarming-01.jpg'},
  {id:'i06', name:'Emerald Crescent Aqiqah', cat:'aqiqah', file:'aqiqah/aqiqah-01.jpg'},
  {id:'i07', name:'Blush Ring Ceremony', cat:'engagement', file:'engagement/engagement-01.jpg'},
  {id:'i08', name:'Navy Gold Graduation', cat:'graduation', file:'graduation/graduation-01.jpg'},
  {id:'i09', name:'Blue Chart Grand Opening', cat:'corporate-event', file:'corporate-event/corporate-event-01.jpg'},
  {id:'i10', name:'Rangoli Festival Night', cat:'festival-party', file:'festival-party/festival-party-01.jpg'},
  {id:'i12', name:'Cricket Premier League Night', cat:'cricket', file:'../invitation-maker/templates/cricket/cricket-03/preview.jpg', maker:'cricket/cricket-03'},
  {id:'i13', name:'Turf Box Cricket Tournament', cat:'cricket', file:'../invitation-maker/templates/cricket/cricket-04/preview.jpg', maker:'cricket/cricket-04'},
  {id:'i14', name:'Campus Cricket League', cat:'cricket', file:'../invitation-maker/templates/cricket/cricket-05/preview.jpg', maker:'cricket/cricket-05'},
  {id:'i15', name:'Friends Eleven Grand Final', cat:'cricket', file:'../invitation-maker/templates/cricket/cricket-06/preview.jpg', maker:'cricket/cricket-06'},
  {id:'i18', name:'Cricket Call 8', cat:'cricket', file:'cricket/Cricket%2002%20(8).jpg', maker:'cricket/cricket-09'},
];
