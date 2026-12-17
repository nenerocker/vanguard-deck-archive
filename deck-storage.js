window.deckStorage = function(cards, storage, key='capri.ss22.v1'){
  function validate(deck){
    if(!deck || typeof deck.name!=='string'||!deck.name.trim()||deck.name.length>90||
      !Array.isArray(deck.main)||!Array.isArray(deck.ride)||deck.main.length>100||deck.ride.length>10||
      ![...deck.main,...deck.ride].every(id=>typeof id==='string'&&Object.hasOwn(cards,id)))
      throw Error('ข้อมูลเด็คไม่ถูกต้อง หรือมีรหัสการ์ดนอกชุดนี้')
    return {name:deck.name.trim(),main:deck.main.slice(),ride:deck.ride.slice()}
  }
  function read(){
    const list=JSON.parse(storage.getItem(key)??'[]')
    if(!Array.isArray(list))throw Error('อ่านคลังเด็คไม่ได้')
    return list.map(validate)
  }
  function save(deck,replace=false){
    const clean=validate(deck),list=read(),i=list.findIndex(d=>d.name===clean.name)
    if(i>=0&&!replace)return false
    list[i<0?list.length:i]=clean
    storage.setItem(key,JSON.stringify(list))
    return true
  }
  function remove(name){storage.setItem(key,JSON.stringify(read().filter(d=>d.name!==name)))}
  function template(d,name){
    const zone=z=>d.cards.filter(c=>c.zone===z).flatMap(c=>Array(c.count||1).fill(c.id))
    return validate({name,main:zone('main'),ride:zone('ride')})
  }
  return {read,save,remove,template,validate}
}
