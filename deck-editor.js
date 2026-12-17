window.installEditor=function({decks,cards,deckLabels,openCard,img,current}){
 const $=id=>document.getElementById(id)
 const panel=$('editor'), name=$('list-name'), saved=$('saved-list'),status=$('editor-message')
 const db=deckStorage(cards,{getItem:k=>localStorage.getItem(k),setItem:(k,v)=>localStorage.setItem(k,v)})
 let deck, dirty=false
 const run=fn=>{try{return fn()}catch(e){status.textContent='ดำเนินการไม่ได้ · '+e.message}}
 const button=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>run(fn);return b}
 const title=id=>SS22_THAI[id]?.name||cards[id].name
 function refresh(){
   saved.replaceChildren(new Option('เลือกเด็คที่บันทึก',''))
   for(const d of db.read())saved.add(new Option(d.name,d.name))
 }
 function edit(){dirty=true;status.textContent='มีการแก้ไขที่ยังไม่ได้บันทึก'}
 name.oninput=edit
 function load(d){
   if(dirty&&!confirm('เปลี่ยนเด็คและทิ้งการแก้ไขที่ยังไม่ได้บันทึก?'))return
   deck=db.validate(d);name.value=deck.name;dirty=false;status.textContent='';draw()
 }
 function start(blank=false){
   const i=current()
   load(blank?{name:'เด็คใหม่',main:[],ride:[]}:db.template(decks[i],deckLabels[i][1]+' ของฉัน'))
 }
 $('edit-copy').onclick=()=>{panel.hidden=false;run(()=>{if(!deck)start();refresh()});panel.scrollIntoView({block:'start'})}
 $('close-editor').onclick=()=>panel.hidden=true
 $('copy-list').onclick=()=>run(()=>start())
 $('new-list').onclick=()=>run(()=>start(true))
 $('load-list').onclick=()=>run(()=>{if(saved.value)load(db.read().find(d=>d.name===saved.value))})
 $('save-list').onclick=()=>run(()=>{
   const d={...deck,name:name.value}
   if(!db.save(d)){if(!confirm('บันทึกทับ “'+name.value.trim()+'” ในเครื่องนี้?'))return;db.save(d,true)}
   dirty=false;refresh();saved.value=name.value.trim();status.textContent='บันทึกแล้วในเบราว์เซอร์นี้'
 })
 $('delete-list').onclick=()=>run(()=>{
   if(saved.value&&confirm('ลบ “'+saved.value+'” จากรายการที่บันทึกไว้?')){db.remove(saved.value);refresh();status.textContent='ลบจากคลังแล้ว'}
 })
 $('export-list').onclick=()=>run(()=>{
   const d=db.validate({...deck,name:name.value}),a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)],{type:'application/json'}))
   a.download=d.name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 })
 $('import-list').onchange=async e=>{
   const f=e.target.files[0];e.target.value='';if(!f)return
   try{if(f.size>30000)throw Error('ไฟล์ใหญ่เกินไป');load(db.validate(JSON.parse(await f.text())));edit()}catch(err){status.textContent=err.message}
 }
 function tile(id){
   const el=document.createElement('article'),b=button('',()=>openCard({id})),label=document.createElement('span')
   label.textContent=title(id);b.append(img(cards[id]),label);b.title=id;b.className='cover'
   el.append(b);return el
 }
 function add(id,z){
   if(deck[z].length>=(z==='main'?100:10))throw Error('เกินขนาดร่างเด็ค')
   deck[z].push(id);edit();draw()
 }
 function draw(){
   for(const z of ['ride','main']){
     const row=$('list-'+z);row.replaceChildren()
     for(const id of new Set(deck[z])){
       const el=tile(id)
       el.append(button('−',()=>{deck[z].splice(deck[z].indexOf(id),1);edit();draw()}),' ×'+deck[z].filter(v=>v===id).length+' ',button('+',()=>add(id,z)))
       row.append(el)
     }
   }
   const t=deck.main.filter(id=>cards[id].trigger!=='-').length
   $('list-count').textContent='เมน '+deck.main.length+'/50　ทริกเกอร์ '+t+'/16　ไรด์รวมเครสต์ '+deck.ride.length+'/5'
   $('opening').replaceChildren()
 }
 $('deal').onclick=()=>run(()=>{
   const pile=deck.main.slice(),hand=$('opening');hand.replaceChildren()
   if(pile.length<5)throw Error('ต้องมีเมนอย่างน้อย 5 ใบ')
   for(let i=0;i<5;i++)hand.append(tile(pile.splice(Math.floor(Math.random()*pile.length),1)[0]))
 })
 const pool=$('library'),q=$('filter-name'),grade=$('filter-grade'),source=$('filter-deck')
 deckLabels.forEach(([p,n],i)=>source.add(new Option(n,i)))
 for(const g of ['0','1','2','3','4','10','-'])grade.add(new Option(g==='-'?'เครสต์':'G'+g,g))
 function search(){
   const ids=source.value===''?Object.keys(cards):[...new Set(decks[+source.value].cards.map(c=>c.id))]
   const matches=ids.filter(id=>(!grade.value||cards[id].grade===grade.value)&&(id+' '+title(id)+' '+cards[id].name).toLowerCase().includes(q.value.trim().toLowerCase()))
   pool.replaceChildren();let pos=0
   function more(){
     for(const id of matches.slice(pos,pos+24)){
       const el=tile(id);el.append(button('+ เมน',()=>add(id,'main')),button('+ ไรด์',()=>add(id,'ride')));pool.append(el)
     }
     pos+=24;$('more').hidden=pos>=matches.length
   }
   $('results').textContent=matches.length+' รายการ';$('more').onclick=more;more()
 }
 q.oninput=grade.onchange=source.onchange=search
 $('edit-copy').addEventListener('click',()=>{if(!pool.children.length)search()})
 window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=true}})
 window.addEventListener('hashchange',()=>{if(location.hash==='#editor')$('edit-copy').click()})
 if(location.hash==='#editor')$('edit-copy').click()
}
