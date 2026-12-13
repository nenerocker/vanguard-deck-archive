const cards=window.team2 ? team2Cards : baseCards;
let zone='main',filter='all';
const grid=document.querySelector('#grid'), search=document.querySelector('#search'), modal=document.querySelector('#detail');
function render(){
 const query=search.value.trim().toLocaleLowerCase();
 const visible=cards.filter(c=>(zone==='g'?c.group==='g':c.group!=='g')&&(filter==='all'||c.group===filter)&&`${c.en} ${c.th} ${c.type}`.toLocaleLowerCase().includes(query));
 grid.replaceChildren();
 for(const c of visible){
  const article=document.createElement('article');article.className='card';
  const button=document.createElement('button');button.className='card-image';button.setAttribute('aria-label',`ดูภาพ ${c.th} จำนวน ${c.count} ใบ`);
  const img=document.createElement('img');img.src=c.image || 'missing.svg';img.alt=c.th;img.loading='lazy';img.width=600;img.height=874;
  const badge=document.createElement('span');badge.className='quantity';badge.textContent=`×${c.count}`;
  button.append(img,badge);button.addEventListener('click',()=>openCard(c));
  const label=document.createElement('div');label.className='card-label';label.textContent=c.type;
  const title=document.createElement('h3');title.textContent=c.th;
  const en=document.createElement('p');en.className='en';en.textContent=c.en;
  article.append(button,label,title,en);grid.append(article);
 }
 if(!visible.length){const empty=document.createElement('p');empty.className='empty';empty.textContent='ไม่พบการ์ด ลองค้นหาชื่ออื่นหรือเลือก “ทั้งหมด”';grid.append(empty)}
 document.querySelector('#result').textContent=`${visible.length} รายการ · รวม ${visible.reduce((s,c)=>s+c.count,0)} ใบ`;
}
function openCard(c){document.querySelector('#detail-note').textContent=c.note || (c.image ? 'อ่านข้อความความสามารถภาษาไทยจากภาพการ์ด' : 'ยังไม่พบภาพเวอร์ชันนี้บน Thai Vanguard กดปุ่มด้านล่างเพื่อดูช่วงแนะนำการ์ดในคลิป');document.querySelector('#detail-image').src=c.image || 'missing.svg';document.querySelector('#detail-image').alt=c.th;document.querySelector('#detail-title').textContent=c.th;document.querySelector('#detail-en').textContent=c.en;document.querySelector('#detail-type').textContent=c.type;document.querySelector('#detail-count').textContent=`ในเด็ค ${c.count} ใบ`;document.querySelector('#original').href=c.image || `https://www.youtube.com/watch?v=khxjKkiKLI4&t=${c.time || 1087}s`;document.querySelector('#original').textContent=c.image ? 'เปิดภาพเต็ม ↗' : 'ดูการ์ดในคลิป ↗';modal.showModal();document.body.classList.add('no-scroll')}
document.querySelectorAll('[data-zone]').forEach(b=>b.addEventListener('click',()=>{zone=b.dataset.zone;filter='all';document.querySelectorAll('[data-zone]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});document.querySelector('.filters').hidden=zone==='g';document.querySelectorAll('[data-filter]').forEach(x=>{x.classList.toggle('active',x.dataset.filter==='all');x.setAttribute('aria-pressed',String(x.dataset.filter==='all'))});render()}));
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});render()}));
search.addEventListener('input',render);document.querySelector('.close').addEventListener('click',()=>modal.close());modal.addEventListener('close',()=>document.body.classList.remove('no-scroll'));modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
document.querySelector('#export').addEventListener('click',()=>{const text=[window.team2 ? 'CLARET SWORD + DRAGFALL — ลิสต์ถอดจากคลิป (บางจุดรอยืนยัน)' : 'LUARD PREMIUM — 50 + 16',window.team2 ? 'https://www.youtube.com/watch?v=khxjKkiKLI4 — PG อีก 3 ใบยังยืนยันชื่อไม่ได้; จำนวน Claret / Vicreau อ่านจากกองซ้อน ควรตรวจซ้ำ' : 'ลิสต์ตามคลิป https://www.youtube.com/watch?v=cwNnVSLA6U0','','MAIN DECK (50)',...cards.filter(c=>c.group!=='g').map(c=>`${c.count}x ${c.en} | ${c.th} | ${c.type}`),'','G ZONE (16)',...cards.filter(c=>c.group==='g').map(c=>`${c.count}x ${c.en}`),'','ภาพ: https://thaivanguard.net/product/p-fd02/'].join('\n');const url=URL.createObjectURL(new Blob(['\uFEFF'+text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=window.team2 ? 'claret-dragfall-deck.txt' : 'luard-premium-deck.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
render();
