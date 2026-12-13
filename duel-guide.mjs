export function guideFight(game, selected) {
  const get = selector => document.querySelector(selector);
  const state = game.s;
  const player = game.p(0);
  const active = state.turn === 0 && state.winner === null && !state.pending && !state.post;
  const main = active && state.phase === 'main';
  const battle = active && state.phase === 'battle';
  const ride = active && state.phase === 'ride';
  for (const id of ['attack-target','boost','trigger-target']) {
    get('#'+id).closest('label').hidden = !battle;
  }
  get('.command-panel > small').hidden = !battle;
  get('#skill-actions').closest('details').hidden = !main;
  get('#call-label').hidden = !main;
  const hand = get('.hand-panel');
  if (hand.previousElementSibling !== get('#action-hint')) get('#action-hint').after(hand);
  const controls = [...get('#phase-actions').children];
  const chosen = player.hand.find(c => selected.has(c.uid));
  const pick = selected.size === 1 && chosen ? game.def(chosen) : null;
  const grade = game.def(player.vg).grade;
  if (ride) {
    const next = player.ride.find(c => game.def(c).grade === grade + 1);
    const free = player.freeRideTurn === player.turns;
    get('#action-title').textContent = 'ไรด์แวนการ์ด';
    get('#action-hint').textContent = player.rode ? 'ไรด์แล้ว กดเข้าเมนเฟสเพื่อคอลเรียร์การ์ด' : next ?
      (free ? 'ไรด์ฟรีจากไรด์เด็คได้' : 'แตะการ์ดในมือ 1 ใบที่จะทิ้ง') + ' เพื่อไรด์ ' + game.def(next).name :
      'เลือกยูนิตจากมือเพื่อไรด์ หรือเข้าเมนเฟส';
    controls[0].hidden = !next || player.rode;
    controls[0].disabled = !free && !pick;
    if(next) controls[0].textContent = (free?'ไรด์ฟรี → ':'ทิ้งใบที่เลือก → ไรด์ ') + game.def(next).name;
    controls[1].hidden = player.rode;
    controls[1].disabled = !pick || pick.order || pick.grade < grade || pick.grade > grade+1;
    controls.at(-1).textContent = 'เข้าเมนเฟส →';
  }
  if (main && !player.skill.pendingFlamme) {
    get('#action-title').textContent = 'จัดสนาม';
    const canCall = pick && !pick.order && pick.grade <= grade;
    get('#action-hint').textContent = canCall ? 'แตะ “คอลที่นี่” บนช่อง R ที่ต้องการ หรือเลือกช่องแล้วกดคอลด้านล่าง' : 'เลือกยูนิตจากมือเพื่อคอล หรือเข้าแบทเทิลเฟสเมื่อพร้อม';
    controls[0].disabled = !canCall;
    if(player.id==='kai')controls[1].hidden = pick?.name !== 'Scarlet Flamme';
    for(const [index,box] of [...get('#my-field').children].entries()){
      box.querySelector('.field-call')?.remove();
      const slot=[0,null,1,2,3,4][index];
      if(slot===null || !canCall)continue;
      const b=document.createElement('button');
      b.type='button';b.className='field-call';b.textContent=player.rg[slot]?'คอลทับ':'คอลที่นี่';
      b.onclick=()=>{get('#call-slot').value=String(slot);controls[0].click();};
      box.append(b);
    }
  }
    if(battle){
    get('#action-title').textContent='เลือกยูนิตโจมตี';
    get('#attack-target').closest('label').hidden=true;
    get('#boost').closest('label').hidden=true;
    if(state.turnNo>1)get('#action-hint').textContent='กดโจมตีบนยูนิตแถวหน้าของเรา แล้วแตะการ์ดคู่ซ้อมที่จะตี';
    else for(const b of document.querySelectorAll('#my-field .attack-button'))b.hidden=true;
  }
  document.body.dataset.duelPhase = state.pending ? 'guard' : state.phase;
}

