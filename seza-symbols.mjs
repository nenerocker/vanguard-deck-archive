import {printAbility} from './skill-symbols.mjs';
const grid=document.querySelector('#seza-grid');
function decorate(){
  for(const p of grid.querySelectorAll('details>p:not([data-symbols])')){
    p.dataset.symbols='1';
    p.replaceChildren(printAbility(p.textContent));
  }
}
new MutationObserver(decorate).observe(grid,{childList:true});
decorate();
const zoom=document.querySelector('#seza-zoom-text');
new MutationObserver(()=>{
  if(zoom.childNodes.length===1 && zoom.firstChild.nodeType===3 && /【|\[|\([VRG]\)/.test(zoom.textContent)){
    zoom.replaceChildren(printAbility(zoom.textContent));
  }
}).observe(zoom,{childList:true});
