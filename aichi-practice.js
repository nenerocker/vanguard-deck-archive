const scenes = [...document.querySelectorAll('.scene')];
const jump = document.querySelector('#jump');
const previous = document.querySelector('#prev');
const next = document.querySelector('#next');
let current = 0;
function show(index) {
  current = Math.max(0, Math.min(index, scenes.length - 1));
  scenes.forEach((scene, i) => { scene.hidden = i !== current; });
  jump.value = String(current);
  previous.disabled = current === 0;
  next.disabled = current === scenes.length - 1;
  document.querySelector('#count').textContent = 'ขั้น ' + (current + 1) + ' จาก ' + scenes.length;
}
previous.addEventListener('click', () => show(current - 1));
next.addEventListener('click', () => show(current + 1));
jump.addEventListener('change', () => show(Number(jump.value)));
show(0);
