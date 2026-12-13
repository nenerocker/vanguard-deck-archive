export function chooseAttackTarget(game, attackerSlot, commit) {
  const own = game.p(0);
  const enemy = game.p(1);
  const attacker = attackerSlot === 'vg' ? own.vg : own.rg[attackerSlot];
  const dialog = document.createElement('dialog');
  dialog.className = 'duel-target-dialog';
  const element = (tag, text) => {
    const el = document.createElement(tag);
    el.textContent = text;
    return el;
  };
  const title = element('h2', 'เลือกยูนิตที่จะโจมตี');
  title.id = 'duel-target-title';
  dialog.setAttribute('aria-labelledby', title.id);
  const boostSlot = game.boostSlot(attackerSlot);
  const booster = own.rg[boostSlot];
  const canBoost = booster && !booster.rest &&
    !(attackerSlot === 'vg' && game.def(attacker).name === 'King of Knights, Alfred') &&
    (game.def(booster).grade <= 1 || (game.def(booster).name === 'Dragonvortex, Belligeacro' && game.def(own.vg).grade >= 3));
  const boost = document.createElement('input');
  boost.type = 'checkbox';
  boost.checked = Boolean(canBoost && document.querySelector('#boost').checked);
  const boostLabel = element('label', canBoost ? 'บูสต์ด้วย ' + game.def(booster).name : '');
  boostLabel.prepend(boost);
  boostLabel.hidden = !canBoost;
  const stats = element('p','');
  function showPower(){
    const base = game.power(0,attacker,attackerSlot);
    const support = boost.checked ? game.power(0,booster,boostSlot) : 0;
    stats.textContent = game.def(attacker).name + ' · พลังบนสนาม ' + base.toLocaleString() + (support ? ' + บูสต์ ' + support.toLocaleString() : '');
  }
  boost.onchange = showPower;
  showPower();
  dialog.append(title,stats,boostLabel);
  const field = element('div','');
  field.className = 'duel-target-grid';
  const confirm = element('button','เลือกเป้าบนสนามก่อน');
  confirm.className = 'duel-confirm';
  confirm.disabled = true;
  let target;
  for(const slot of [4,3,2,1,'vg',0]){
    const unit = slot === 'vg' ? enemy.vg : enemy.rg[slot];
    const b = element('button','');
    b.type = 'button';
    if(unit){
      const name = game.def(unit).name;
      const art = document.createElement('img');
      art.src = game.def(unit).image;
      art.alt = name;
      b.append(art,element('strong',slot==='vg'?'V':'R'),element('span',game.power(1,unit,slot).toLocaleString()));
      b.setAttribute('aria-pressed','false');
      b.onclick = () => {
        for(const other of field.querySelectorAll('[aria-pressed]'))other.setAttribute('aria-pressed','false');
        b.setAttribute('aria-pressed','true');
        target = String(slot);
        confirm.disabled = false;
        confirm.textContent = 'โจมตี ' + name;
      };
    }else{b.disabled=true;b.textContent='R';}
    field.append(b);
  }
  const cancel = element('button','กลับไปเลือกผู้โจมตี');
  cancel.onclick = () => dialog.close();
  confirm.onclick = () => {dialog.close();commit(target,boost.checked);};
  dialog.append(field,confirm,cancel);
  document.body.append(dialog);
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  dialog.showModal();
}
