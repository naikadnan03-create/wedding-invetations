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
  {id:'i01', name:'Birthday Confetti Balloons', cat:'birthday', file:'birthday/birthday-01.jpg'},
  {id:'i02', name:'Night Match Cricket Tournament', cat:'cricket', file:'cricket/cricket-01.jpg', maker:'cricket/cricket-01'},
  {id:'i03', name:'Cloud Nine Baby Shower', cat:'baby-shower', file:'baby-shower/baby-shower-01.jpg'},
  {id:'i04', name:'Golden Rings Anniversary', cat:'anniversary', file:'anniversary/anniversary-01.jpg'},
  {id:'i05', name:'Warm Home Griha Pravesh', cat:'housewarming', file:'housewarming/housewarming-01.jpg'},
  {id:'i06', name:'Emerald Crescent Aqiqah', cat:'aqiqah', file:'aqiqah/aqiqah-01.jpg'},
  {id:'i07', name:'Blush Ring Ceremony', cat:'engagement', file:'engagement/engagement-01.jpg'},
  {id:'i08', name:'Navy Gold Graduation', cat:'graduation', file:'graduation/graduation-01.jpg'},
  {id:'i09', name:'Blue Chart Grand Opening', cat:'corporate-event', file:'corporate-event/corporate-event-01.jpg'},
  {id:'i10', name:'Rangoli Festival Night', cat:'festival-party', file:'festival-party/festival-party-01.jpg'},
  {id:'i11', name:'Cricket Call 1', cat:'cricket', file:'cricket/Cricket%2002%20(1).jpg', clean:'cricket/clean/cricket-1-clean.jpg', maker:'cricket/cricket-02'},
  {id:'i12', name:'Cricket Call 2', cat:'cricket', file:'cricket/Cricket%2002%20(2).jpg', clean:'cricket/clean/cricket-2-clean.jpg', maker:'cricket/cricket-03'},
  {id:'i13', name:'Cricket Call 3', cat:'cricket', file:'cricket/Cricket%2002%20(3).jpg', clean:'cricket/clean/cricket-3-clean.jpg', maker:'cricket/cricket-04'},
  {id:'i14', name:'Cricket Call 4', cat:'cricket', file:'cricket/Cricket%2002%20(4).jpg', clean:'cricket/clean/cricket-4-clean.jpg', maker:'cricket/cricket-05'},
  {id:'i15', name:'Cricket Call 5', cat:'cricket', file:'cricket/Cricket%2002%20(5).jpg', clean:'cricket/clean/cricket-5-clean.jpg', maker:'cricket/cricket-06'},
  {id:'i16', name:'Cricket Call 6', cat:'cricket', file:'cricket/Cricket%2002%20(6).jpg', clean:'cricket/clean/cricket-6-clean.jpg', maker:'cricket/cricket-07'},
  {id:'i17', name:'Cricket Call 7', cat:'cricket', file:'cricket/Cricket%2002%20(7).jpg', clean:'cricket/clean/cricket-7-clean.jpg', maker:'cricket/cricket-08'},
  {id:'i18', name:'Cricket Call 8', cat:'cricket', file:'cricket/Cricket%2002%20(8).jpg', clean:'cricket/clean/cricket-8-clean.jpg', maker:'cricket/cricket-09'},
];
