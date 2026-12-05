/* ===== WEDDING CARD TEMPLATES =====
   Naya template add karna ho to:
   1. Card ki JPG/PNG image is "templates" folder me daalo (jaise card-20.jpg)
   2. Neeche list me ek nayi line jodo:
      {id:'20', religion:'hindu', file:'card-20.jpg', box:[.15,.10,.85,.90]},
   religion : 'hindu' | 'muslim' | 'christian' | 'general'
   box      : card par text wali jagah  [left, top, right, bottom]  (0 se 1 tak, image ke hisaab se)
              is area ko card ke kaagaz ke rang se dhak kar client ka text likha jaata hai
   inPicker:false  -> sirf samples me dikhega, form ke template picker me nahi
   useInstead:'02' -> "Use this template" dabane par yeh template chunega
*/
const TEMPLATES = [
  {id:'01', religion:'general', file:'card-01.jpg', box:[.12,.07,.88,.99]},
  {id:'02', religion:'muslim', file:'card-02.jpg', box:[.15,.08,.85,.93]},
  {id:'03', religion:'muslim', file:'card-03.jpg', box:[.15,.09,.85,.83]},
  {id:'04', religion:'muslim', file:'card-04.jpg', box:[.15,.12,.85,.99]},
  {id:'05', religion:'muslim', file:'card-05.jpg', box:[.14,.07,.86,.96]},
  {id:'06', religion:'muslim', file:'card-06.jpg', box:[.2,.14,.8,.92]},
  {id:'07', religion:'muslim', file:'card-07.jpg', box:[.12,.07,.88,.96]},
  {id:'08', religion:'muslim', file:'card-08.jpg', box:[.12,.07,.88,.95]},
  {id:'09', religion:'muslim', file:'card-09.jpg', box:[.15,.32,.85,.95]},
  {id:'10', religion:'muslim', file:'card-10.jpg', box:[.22,.2,.92,.92]},
  {id:'11', religion:'muslim', file:'card-11.jpg', box:[.15,.08,.85,.93], inPicker:false, useInstead:'02'},
  {id:'12', religion:'muslim', file:'card-12.jpg', box:[.15,.05,.85,.92]},
  {id:'13', religion:'hindu', file:'card-13.jpg', box:[.2,.05,.8,.96]},
  {id:'14', religion:'general', file:'card-14.jpg', box:[.12,.12,.88,.55]},
  {id:'15', religion:'muslim', file:'card-15.jpg', box:[.13,.08,.86,.8]},
  {id:'16', religion:'hindu', file:'card-16.jpg', box:[.18,.1,.82,.9]},
  {id:'17', religion:'hindu', file:'card-17.jpg', box:[.2,.08,.82,.7]},
  {id:'18', religion:'hindu', file:'card-18.jpg', box:[.15,.06,.85,.95]},
  {id:'19', religion:'hindu', file:'card-19.jpg', box:[.2,.06,.8,.5]},
];
