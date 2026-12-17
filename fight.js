window.installFight=function({cards,decks,deckLabels,img,openCard}){
 const $=id=>document.getElementById(id),host=$('fight'),board=$('battle'),db=deckStorage(cards,{getItem:k=>localStorage.getItem(k)})
 const choices=decks.map((d,i)=>db.template(d,deckLabels[i][1]))
 let game,undo=[],pick=null
 const zones=['vg','f1','f2','b1','b2','b3','hand','soul','drop','damage','bind','order','guard','ride','deck','out']
 const labels=['V','หน้าซ้าย','หน้าขวา','หลังซ้าย','หลังกลาง','หลังขวา','มือ','โซล','ดรอป','ดาเมจ','ไบน์ด','ออร์เดอร์','การ์เดียน','ไรด์','กอง','นำออก']
 const field=zones.slice(0,6)
 const label=z=>labels[zones.indexOf(z)],name=c=>SS22_THAI[c.id].name
 const el=(tag,t,cls)=>{const e=document.createElement(tag);if(t!=null)e.textContent=t;if(cls)e.className=cls;return e}
 function btn(t,f,cls){const b=el('button',t,cls);b.type='button';b.onclick=f;return b}
 function refresh(){
   choices.splice(26)
   try{choices.push(...db.read())}catch{}
   for(const id of ['p1','p2']){
     const s=$(id),i=s.selectedIndex
     s.replaceChildren(...choices.map((v,j)=>new Option((j<26?'':'★ ')+v.name,j)))
     s.selectedIndex=i>=0&&i<choices.length?i:id==='p2'?1:0
   }
 }
 function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}}
 function unit(id){return {id,buff:0,crit:1,rest:false}}
 function player(d){
   if(d.main.length!==50||d.ride.map(id=>cards[id].grade).sort().join()!=='-,0,1,2,3')throw Error('ใช้เมน 50 ใบและไรด์ G0–3 อย่างละใบ พร้อมเครสต์')
   const p={name:d.name,energy:0,...Object.fromEntries(zones.map(z=>[z,[]]))}
   p.deck=d.main.map(unit);shuffle(p.deck);p.hand=p.deck.splice(0,5)
   p.ride=d.ride.map(unit);p.vg=p.ride.splice(p.ride.findIndex(c=>cards[c.id].grade==='0'),1)
   return p
 }
 function log(t){game.log.unshift(t);game.log.length=Math.min(60,game.log.length)}
 function check(){
   const lost=game.ps.findIndex(p=>p.damage.length>=6||!p.deck.length)
   game.win=lost<0?null:1-lost
 }
 function action(fn){
   const prev=structuredClone(game)
   try{fn();check();undo.push(prev);if(undo.length>60)undo.shift();pick=null;render()}
   catch(e){game=prev;alert(e.message)}
 }
 function begin(){
   const p=game.ps[game.side];game.open={};game.turn++;game.phase=0
   for(const q of game.ps)for(const z of field)for(const c of q[z]){c.buff=0;c.crit=1;if(q===p)c.rest=false}
   if(p.crest)p.energy=Math.min(10,p.energy+3)
   draw(p);log('เทิร์น '+game.turn+' · P'+(game.side+1)+' จั่ว 1')
 }
 function draw(p){if(!p.deck.length)throw Error('กองหมด');p.hand.push(p.deck.shift())}
 function start(){
   try{
     const ps=['p1','p2'].map(id=>player(choices[+$(id).value]))
     if(game&&!confirm('เริ่มไฟท์ใหม่แทนไฟท์ปัจจุบัน?'))return
     game={ps,side:+$('first-side').value,turn:0,phase:0,log:[],win:null,mull:0}
     pick=null;undo=[];render()
   }catch(e){alert(e.message)}
 }
 function flip(p,damage){
   if(!p.deck.length)throw Error('กองหมด')
   const c=p.deck.shift(),t=cards[c.id].trigger,over=t.includes('オーバー'),heal=t.includes('ヒール')
   log((damage?'ดาเมจ':'ไดรฟ์')+' · '+name(c))
   if(over){p.out.push(c);if(p.deck.length)draw(p)}
   else if(damage){
     if(heal&&p.damage.length>=game.ps[1-game.ps.indexOf(p)].damage.length&&p.damage.length){
       const n=prompt('ฮีลใบที่เท่าไร นับจากซ้าย',1)
       if(!Number.isInteger(+n)||+n<1||+n>p.damage.length)throw Error('เลือกดาเมจเพื่อฮีลก่อน')
       p.drop.push(p.damage.splice(+n-1,1)[0])
     }
     p.damage.push(c)
   }else p.hand.push(c)
   if(t==='-')return
   if(t.includes('ドロー')&&p.deck.length)draw(p)
   const targets=field.filter(z=>p[z].length)
   const choose=msg=>{const n=prompt(msg+'\n'+targets.map((z,i)=>(i+1)+' '+label(z)+' '+name(p[z][0])).join('\n'),'1')
     if(!targets[n-1])throw Error('ยกเลิกการเช็ก');return p[targets[n-1]][0]}
   if(t.includes('フロント')){for(const z of targets.slice().filter(z=>['vg','f1','f2'].includes(z)))p[z][0].buff+=10000}
   else choose(name(c)+' · เลือกรับพลัง '+(over?'+100 ล้าน':'+10,000')).buff+=over?100000000:10000
   if(t.includes('クリティカル'))choose('เลือกรับคริติคอล +1').crit++
   if(over&&!damage)log('ใช้ผลเพิ่มเติมของโอเวอร์ทริกเกอร์เอง')
 }
 function move(p,z,i,to){
   const c=p[z][i]
   if(cards[c.id].grade==='-'&&z==='ride')throw Error('เครสต์ทำงานเมื่อไรด์จากไรด์เด็คครั้งแรก')
   if(to==='vg'){
     if(z==='ride'){
       if(game.ps[game.side]!==p||game.phase!==0||!p.vg.length||+cards[c.id].grade!==Number(cards[p.vg[0].id].grade)+1||p.rideTurn===game.turn)throw Error('ไรด์จากไรด์เด็คได้ครั้งเดียวในช่วงไรด์ โดยเพิ่ม 1 เกรด')
       const n=Number(prompt('เลือกใบที่จะทิ้งจากมือเพื่อไรด์\n'+p.hand.map((v,j)=>(j+1)+' '+name(v)).join('\n'),'1'))
       if(!p.hand[n-1])throw Error('ไม่ได้เลือกการ์ดที่จะทิ้ง')
       p.drop.push(p.hand.splice(n-1,1)[0]);p.rideTurn=game.turn
     }
     if(p.vg.length)p.soul.push(...p.vg.splice(0))
     if(z==='ride'&&!p.crest){p.crest=true;if(game.turn===2)p.energy=Math.min(10,p.energy+3)}
   }else if(field.includes(to)&&p[to].length)p.drop.push(...p[to].splice(0))
   p[z].splice(i,1);p[to].push(unit(c.id));log(name(c)+' → '+label(to))
 }
 function card(p,z,i){
   const c=p[z][i],d=cards[c.id],on=field.includes(z)
   const b=btn('',()=>{pick={side:game.ps.indexOf(p),z,i};render()},'piece'+(c.rest?' rested':''))
   if(z==='damage'&&c.rest)b.title='คว่ำ · '+name(c)
   if(game.turn===0)b.onclick=()=>{c.back=!c.back;render()}
   if(c.back||pick&&game.ps[pick.side]===p&&pick.z===z&&pick.i===i)b.classList.add('chosen')
   const image=img(d);image.alt=name(c);b.append(image,el('span',on?((+d.power||0)+c.buff)+' · ★'+c.crit:'G'+d.grade+' '+name(c)))
   b.title=name(c);return b
 }
 function controls(p){
   const bar=el('div',null,'tools')
   const act=(s,fn)=>bar.append(btn(s,()=>action(fn)))
   if(!pick){
     bar.append(el('b','P'+(game.side+1)+' · '+['ไรด์','เมน','แบทเทิล'][game.phase]))
     if(game.phase<2)act('ไป'+['เมน','แบทเทิล'][game.phase],()=>game.phase++)
     if(game.phase===2){
       act('ไดรฟ์ 1',()=>flip(p,false))
       act('คู่แข่งรับดาเมจ 1',()=>flip(game.ps[1-game.side],true))
     }
     act('จบเทิร์น',()=>{for(const q of game.ps)q.drop.push(...q.guard.splice(0));game.side=1-game.side;begin()})
   }else{
     const {side,z,i}=pick,q=game.ps[side],c=q[z][i]
     bar.append(btn('×',()=>{pick=null;render()}),btn('อ่านสกิล · '+name(c),()=>openCard(c)))
     if(field.includes(z)){
       act(c.rest?'สแตนด์':'เรสต์',()=>c.rest=!c.rest)
       act('ปรับพลัง',()=>{const n=Number(prompt('เพิ่มหรือลดพลัง เช่น -5000',5000));if(Number.isFinite(n))c.buff+=n})
       act('ปรับ ★',()=>{const n=Number(prompt('จำนวนคริติคอล',c.crit));if(n>0)c.crit=n})
       if(!c.rest&&side===game.side&&game.phase===2&&game.turn>1)act('โจมตี V',()=>{
         c.rest=true;const back=q[{vg:'b2',f1:'b1',f2:'b3'}[z]]?.[0]
         let pow=(+cards[c.id].power||0)+c.buff
         if(back&&!back.rest&&confirm('บูสต์ด้วย '+name(back)+'?')){back.rest=true;pow+=(+cards[back.id].power||0)+back.buff}
         log(name(c)+' โจมตี V · '+pow+' ★'+c.crit+' ก่อนเช็ก')
       })
     }
     if(z==='vg')return bar
     if(z==='damage')act(c.rest?'หงาย':'คว่ำ',()=>c.rest=!c.rest)
     const select=el('select');select.setAttribute('aria-label','ย้ายไปโซน')
     for(const a of zones)if(a!==z&&(a!=='vg'||z==='ride'||z==='hand'))select.add(new Option(a==='deck'?'ใต้กอง':label(a),a))
     select.value=z==='ride'?'vg':z==='hand'?'f1':'drop'
     bar.append(select);act('ย้าย',()=>move(q,z,i,select.value))
   }
   return bar
 }
 function half(p,i){
   const side=el('section',null,'side'),r=el('div',null,'tools')
   r.append(el('b','P'+(i+1)+' · '+p.name),el('span','กอง '+p.deck.length+'　ดาเมจ '+p.damage.length+'/6　EN '+p.energy))
   for(const [s,fn] of [['− EN',()=>p.energy=Math.max(0,p.energy-1)],['+ EN',()=>p.energy=Math.min(10,p.energy+1)],['จั่ว',()=>draw(p)],['สับ',()=>shuffle(p.deck)],['เก็บการ์ดป้องกัน',()=>p.drop.push(...p.guard.splice(0))]])r.append(btn(s,()=>action(fn)))
   r.append(el('span','ชิลด์รวม '+p.guard.reduce((n,c)=>n+(Number(cards[c.id].shield)||0),0)))
   const mat=el('div',null,'mat')
   for(const z of (i===game.side?['f1','vg','f2','b1','b2','b3']:['b3','b2','b1','f2','vg','f1']))mat.append(p[z].length?card(p,z,0):el('div',label(z),'slot'))
   side.append(r,mat)
   for(const z of zones.slice(6)){
     const row=el('details'),sum=el('summary',label(z)+' · '+p[z].length)
     const key=i+z;row.open=game.open?.[key]??(z==='hand'&&i===game.side)
     row.ontoggle=()=>{if(row.isConnected)(game.open??={})[key]=row.open}
     const fill=()=>{if(row.open&&row.children.length===1){const strip=el('div',null,'strip');p[z].forEach((_,j)=>strip.append(card(p,z,j)));row.append(strip)}}
     row.append(sum);row.addEventListener('toggle',fill);fill();side.append(row)
   }
   return side
 }
 function render(){
   board.replaceChildren()
   if(!game)return
   const p=game.ps[game.side]
   if(!game.turn){
     const q=game.ps[game.mull],row=el('div',null,'strip')
     q.hand.forEach((_,i)=>row.append(card(q,'hand',i)))
     board.append(el('h3','P'+(game.mull+1)+' · เลือกใบที่จะเปลี่ยนมือ'),row,btn('ยืนยันมือแรก',()=>action(()=>{
       const back=q.hand.filter(c=>c.back);q.hand=q.hand.filter(c=>!c.back)
       for(const c of back){delete c.back;draw(q)}q.deck.push(...back);shuffle(q.deck)
       if(++game.mull===2)begin()
     })));return
   }
   const head=el('div',null,'fight-bar')
   head.append(el('strong',game.win===null?'เทิร์น '+game.turn+' · '+(game.log[0]||''):'P'+(game.win+1)+' ชนะไฟท์'),btn('ย้อนกลับ',()=>{if(undo.length){game=undo.pop();pick=null;render()}}))
   if(game.win===null)head.append(controls(p))
   const table=el('div',null,'two-sides')
   table.append(half(p,game.side),half(game.ps[1-game.side],1-game.side))
   board.append(head,table)
   const history=el('details');history.append(el('summary','บันทึกไฟท์'),...game.log.map(t=>el('div',t)));board.append(history)
 }
 $('start-fight').onclick=start
 $('enter-fight').onclick=()=>{host.hidden=false;refresh();host.scrollIntoView()}
 $('fold-fight').onclick=()=>host.hidden=true
 window.addEventListener('hashchange',()=>{if(location.hash==='#fight')$('enter-fight').click()})
 if(location.hash==='#fight')$('enter-fight').click()
}
