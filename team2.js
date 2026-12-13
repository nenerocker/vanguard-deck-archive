const pick=(id,count)=>({...baseCards.find(c=>c.id===id),count});
const extra=(id,en,th,count,group,type,image,time,note)=>({id,en,th,count,group,type,image,time,note});
const team2Cards=[
 pick(9,3),pick(12,3),
 extra('blaster','Blaster Dark','บลาสเตอร์・ดาร์ค',1,'g2','GRADE 2 · V','cards/blaster-dark.webp',574),
 extra('dumphood','Dumphood Dragon','ดัมป์ฮูด・ดราก้อน',1,'g2','GRADE 2 · V',null,590),
 pick(17,3),pick(13,1),pick(14,2),
 pick(24,2),pick(23,1),
 extra('swordbreaker','Black-winged Swordbreaker','ซอร์ดเบรกเกอร์ปีกดำ — ภาค G',1,'g1','GRADE 1 · ORIGINAL',null,720),
 pick(19,2),
 extra('branwen-g','Cherishing Knight, Branwen','อัศวินผู้ทะนุถนอม, บรานเวน — พลัง 7000',2,'g1','GRADE 1 · G',null,749),
 pick(20,2),pick(22,4),
 extra('pg','PG — identities not confirmed','PG อีก 3 ใบ — ยังยืนยันชื่อไม่ได้',3,'g1','GRADE 1 · PERFECT GUARD',null,806,'ในคลิปใช้ PG คละกัน รวม 4 ใบ นับ Palladium Shield Dragon 1 ใบด้านข้างแล้ว อีก 3 ใบยังอ่านชื่อไม่ชัด ผู้ทำคลิปแนะนำ Dragsaver, Esras หากมี แต่ไม่ได้ยืนยันว่าเป็น 3 ใบนี้'),
 extra('palladium','Palladium Shield Dragon','พาลาเดียมชีล・ดราก้อน',1,'g1','GRADE 1 · PERFECT GUARD','cards/palladium.webp',806),
 pick(35,1),
 extra(25,'Dragwizard, Vicreau','แดรกวิซาร์ด, วิกเรโอ',1,'g0','GRADE 0 · NORMAL','cards/VG_PFD02_025.webp',911),
 extra(26,'Dagger of Peaceful Passing, Pryderi','คมมีดแห่งการไปสู่สุคติ เพรเดริ',2,'trigger','CRITICAL','cards/VG_PFD02_026.webp',960),
 pick(31,2),pick(28,3),pick(30,4),pick(34,2),pick(33,2),pick(32,1),
 pick(1,2),pick(3,2),
 extra('strider','Dragstrider, Luard','แดรกสไตรเดอร์, ลูอาร์ด',1,'g','G UNIT · STRIDE',null,216),
 pick(2,2),pick(4,4),pick(6,1),
 extra('bronach','Dragwiser, Bronach','แดรกไวเซอร์, โบรนัค',1,'g','G GUARDIAN',null,374),
 pick(7,1),
 extra('ludvik','Dark Knight, Ludvik','อัศวินทมิฬ, ลุดวิก',1,'g','G GUARDIAN',null,393),
 pick(8,1)
];
