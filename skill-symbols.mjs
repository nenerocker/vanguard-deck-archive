const costs = {CB:'Counter Blast', SB:'Soul Blast', CC:'Counter Charge', SC:'Soul Charge', EB:'Energy Blast', EC:'Energy Charge'};
const circles = {V:'Vanguard Circle',R:'Rear-guard Circle',G:'Guardian Circle'};
const pattern = /【(?:นักโทษ|บาป|เอซยูนิต|ยูนีคสกิล|เรกาลิสพีซ|ผู้พิทักษ์)】|\[(?:เทิร์นละครั้ง|คอสต์)\]|\b(?:Counter|Soul|Energy)[ -]?(?:Blast|Charge)\b|\b(?:CB|SB|CC|SC|EB|EC)(?=\d|\b)|\((?:VC?|RC?|GC?)(?:\/(?:VC?|RC?|GC?))*\)|(?<=ช่อง\s*)[VRG]\b|\b(?:VC|RC|GC|VG|RG)\b|\[(?:ACT|AUTO|CONT)\]/gi;
const ns = 'http://www.w3.org/2000/svg';
function piece(tag,attrs,text){
  const part=document.createElementNS(ns,tag);
  for(const [key,value] of Object.entries(attrs))part.setAttribute(key,value);
  if(text)part.textContent=text;
  return part;
}
function badge(token){
  const key=token.toUpperCase();
  const cost=costs[key]?key:Object.keys(costs).find(k=>costs[k].replace(/ /g,'').toUpperCase()===key.replace(/[ -]/g,''));
  const circle=/^(V|R|G)(?:C|G)?$/.test(key);
  const wide=cost?85:circle?24:47;
  const svg=piece('svg',{viewBox:'0 0 '+wide+' 24',class:'skill-symbol',width:(wide/24)+'em',height:'1em',role:'img','aria-label':cost?costs[cost]:circle?circles[key[0]]:key});
  const color=cost?({C:'#183467',S:'#a41b12',E:'#52458a'}[cost[0]]):circle?({V:'#982b29',R:'#375d26',G:'#625186'}[key[0]]):({'[ACT]':'#284c86','[AUTO]':'#276749','[CONT]':'#933825'}[key]);
  const accent=cost?({C:'#078ab3',S:'#e48a00',E:'#8865b1'}[cost[0]]):color;
  if(cost){
    const blast=cost[1]==='B';
    svg.append(piece('path',{d:'M14 2 H75 L83 12 L75 22 H14 Z',fill:blast?color:'white',stroke:accent,'stroke-width':2}));
    svg.append(cost[0]==='C'?piece('path',{d:'M13 1 L23 6 V18 L13 23 L3 18 V6 Z',fill:'white',stroke:color,'stroke-width':2.5}):piece('circle',{cx:13,cy:12,r:10.5,fill:'white',stroke:color,'stroke-width':2.5}));
    svg.append(piece('text',{x:13,y:18,'text-anchor':'middle',fill:accent,'font-size':18,'font-weight':'bold'},cost[0]),piece('text',{x:51,y:16.5,'text-anchor':'middle',fill:blast?'white':color,'font-size':12,'font-weight':'bold'},blast?'BLAST':'CHARGE'));
  }else{
    svg.append(circle?piece('circle',{cx:12,cy:12,r:10.5,stroke:color,fill:'white','stroke-width':2}):piece('rect',{x:1,y:2,width:45,height:20,rx:4,fill:color}));
    svg.append(piece('text',{x:wide/2,y:circle?18:16.5,'text-anchor':'middle',fill:circle?color:'white','font-size':circle?18:12,'font-weight':'bold'},circle?key[0]:key.slice(1,-1)));
  }
  return svg;
}
export function printAbility(text){
  const result=document.createDocumentFragment();let pos=0;
  for(const match of text.matchAll(pattern)){
    result.append(text.slice(pos,match.index));let symbol=match[0];pos=match.index+symbol.length;
    if(symbol==='【นักโทษ】'||symbol==='【บาป】'){
      const img=document.createElement('img');
      img.src='cards/seza/'+(symbol==='【นักโทษ】'?'prisoner':'sin')+'-mark.png';
      img.alt=symbol;img.title=symbol;img.className='printed-keyword';result.append(img);
      if(text.slice(pos).startsWith(' —'))result.append(' ความสามารถบาป');
    }else if(symbol.startsWith('【')||['[เทิร์นละครั้ง]','[คอสต์]'].includes(symbol)){
      const tag=document.createElement('strong');tag.className='printed-tag';tag.textContent=symbol.slice(1,-1);result.append(tag);
    }else if(symbol.startsWith('(')){symbol.slice(1,-1).split('/').forEach((part,i)=>{if(i)result.append('/');result.append(badge(part));});}
    else{const group=document.createElement('span');group.className='skill-token';group.append(badge(symbol));const value=text.slice(pos).match(/^\s*(\d+)/);if(value&&/blast|charge|^[cse][bc]$/i.test(symbol)){group.append(value[1]);pos+=value[0].length;}result.append(group);}
  }
  result.append(text.slice(pos));return result;
}


