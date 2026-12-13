export const duelMode = new URLSearchParams(location.search).get('mode') === 'duel';

export function createDuel(getGame, onNewRound) {
  if (!duelMode) return { update() {} };
  document.body.classList.add('duel-mode');
  document.title = 'ดวลสามไฟท์ | Capri';
  const find = selector => document.querySelector(selector);
  find('.practice-heading h1').textContent = 'ดวลสามไฟท์';
  find('.practice-heading p').textContent = 'เลือกเด็คแล้วดวลกับบอต ฝ่ายที่ชนะสองไฟท์ก่อนชนะซีรีส์';
  find('#scenario').value = 'full';
  find('#scenario').onchange();
  find('#start').textContent = 'เริ่มซีรีส์';
  find('#new-game').textContent = 'เลือกคู่ดวลใหม่';
  const score = document.createElement('strong');
  score.className = 'duel-score';
  find('.match-toolbar').prepend(score);
  const proceed = document.createElement('button');
  proceed.type = 'button';
  proceed.className = 'primary duel-next';
  find('#outcome').after(proceed);
  const hand = find('.hand-panel');
  find('.table-layout').append(hand);
  function update() {
    const state = getGame().s;
    const wins = [...(state.duelWins || [0, 0])];
    const round = wins[0] + wins[1] + 1;
    if (state.winner !== null) wins[state.winner]++;
    score.textContent = 'ไฟท์ ' + round + '　 เรา ' + wins[0] + ' — ' + wins[1] + ' คู่ซ้อม';
    proceed.hidden = state.winner === null;
    if (proceed.hidden) return;
    const complete = wins.includes(2);
    if (complete) find('#outcome').textContent = wins[0] === 2 ? 'นายชนะซีรีส์!' : 'คู่ซ้อมชนะซีรีส์';
    proceed.textContent = complete ? 'รีแมตช์' : 'เล่นไฟท์ถัดไป';
    proceed.onclick = () => onNewRound(state, complete ? [0,0] : wins, complete ? state.first : 1-state.winner);
  }
  return {update};
}
