(()=>{'use strict';
const main=document.querySelector('main');if(!main)return;
const links=[['index.html','Luard'],['claret.html','Claret'],['chronojet.html','Chronojet'],['victor.html','Victor'],['blaster.html','Aichi'],['seza.html','Seza · ใหม่'],['kai.html','Kai Icon · ใหม่'],['phantom-blaster.html','Phantom Blaster Overlord'],['dz-ss22.html','26 Vanguards · ใหม่'],['practice.html?mode=duel','ดวลสามไฟท์'],['practice.html','ซ้อมไฟท์ 🎮'],['combos.html','ห้องฝึกคอมโบ']];
const nav=document.createElement('nav');nav.className='archive-links';nav.setAttribute('aria-label','เด็คและห้องฝึกทั้งหมด');
const current=location.pathname.split('/').pop().replace(/\.html$/,'')||'index';
for(const [href,label] of links){const a=document.createElement('a');a.href=href;a.textContent=label;if(href.replace('.html','')===current)a.setAttribute('aria-current','page');nav.append(a)}main.prepend(nav);
const hosts=[...document.querySelectorAll('[data-combo-page]')];if(!hosts.length)return;
fetch('combo-lessons.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(data=>hosts.forEach(host=>{
 const lessons=host.dataset.comboPage==='all'?data:data.filter(x=>x.page===host.dataset.comboPage||(host.dataset.comboPage==='blaster.html'&&x.page==='blaster-gordon.html'));if(!lessons.length)return;
 host.classList.add('combo-lab');host.innerHTML='<div class="eyebrow">LEARN THE COMBO / ทีละขั้น</div><h2>ลองเล่นตามคอมโบ</h2><label class="lab-selector">เลือกบทเรียน<select aria-label="เลือกบทเรียนคอมโบ"></select></label><div class="lab-pre"></div><div class="lab-dots" aria-label="เลือกขั้นตอน"></div><div class="lab-stage" aria-live="polite" aria-atomic="true"></div><div class="lab-buttons"><button type="button" class="lab-prev">← ย้อนกลับ</button><button type="button" class="lab-restart">เริ่มใหม่</button><button type="button" class="lab-next">ขั้นถัดไป →</button></div><details open><summary>จุดที่ต้องระวัง</summary><ul class="lab-pitfalls"></ul></details><div class="lab-sources"></div>';
 const select=host.querySelector('select'),stage=host.querySelector('.lab-stage'),dots=host.querySelector('.lab-dots');let index=0,lesson=lessons[0];
 lessons.forEach((l,i)=>{const o=document.createElement('option');o.value=i;o.textContent=l.title;select.append(o)});
 const ul=(items)=>{const u=document.createElement('ul');items.forEach(t=>{const li=document.createElement('li');li.textContent=t;u.append(li)});return u};
 function render(){const s=lesson.steps[index];stage.replaceChildren();const img=document.createElement('img');img.src=s.image||lesson.steps.find(x=>x.image)?.image;img.alt=s.title;stage.append(img);const copy=document.createElement('div');const count=document.createElement('div');count.className='lab-step-number';count.textContent=`ขั้น ${index+1} / ${lesson.steps.length}`;const h=document.createElement('h3');h.textContent=s.title;const p=document.createElement('p');p.textContent=s.text;copy.append(count,h,p);stage.append(copy);host.querySelector('.lab-prev').disabled=index===0;host.querySelector('.lab-next').disabled=index===lesson.steps.length-1;dots.replaceChildren();lesson.steps.forEach((step,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`ขั้น ${i+1}: ${step.title}`);if(index===i)b.setAttribute('aria-current','step');b.onclick=()=>{index=i;render()};dots.append(b)});}
 function load(){index=0;lesson=lessons[Number(select.value)];const pre=host.querySelector('.lab-pre');pre.replaceChildren();const b=document.createElement('b');b.textContent='ก่อนเริ่ม ต้องมีอะไรบ้าง';pre.append(b,ul(lesson.prerequisites));host.querySelector('.lab-pitfalls').replaceChildren(...ul(lesson.pitfalls).children);const sources=host.querySelector('.lab-sources');sources.replaceChildren();for(const s of lesson.sources){const a=document.createElement('a');a.href=s.url;a.target='_blank';a.rel='noopener';a.textContent=s.label+' ↗';sources.append(a)}const a=document.createElement('a');a.href=lesson.page;a.textContent='เปิดลิสต์เด็ค →';sources.append(a);render()}
 select.onchange=load;host.querySelector('.lab-prev').onclick=()=>{index=Math.max(0,index-1);render()};host.querySelector('.lab-next').onclick=()=>{index=Math.min(lesson.steps.length-1,index+1);render()};host.querySelector('.lab-restart').onclick=()=>{index=0;render()};load();
})).catch(()=>hosts.forEach(h=>{h.className='lab-load-error';h.textContent='โหลดบทเรียนไม่สำเร็จ กรุณารีเฟรชหน้านี้อีกครั้ง'}));
})();





