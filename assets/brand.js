/* Common navigation and local, no-upload demonstrations. */
;(()=>{
'use strict'
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
const mast=$('.mast'),mobile=$('.mobile'),assist=$('.assist')
function nav(open){
 mast.classList.toggle('open',open)
 mobile.setAttribute('aria-expanded',String(open))
 mobile.setAttribute('aria-label',open?'收起导航':'打开导航')
 if(!open)assist.open=false
}
mobile.onclick=()=>nav(!mast.classList.contains('open'))
const small=matchMedia('(max-width:880px)')
small.addEventListener('change',()=>nav(false))
function clearHot(except){
 for(const b of all('.spot button'))if(b!==except){
  b.nextElementSibling.hidden=true
  b.setAttribute('aria-expanded','false')
 }
}
for(const button of all('.spot button')){
 button.onclick=()=>{
  clearHot(button)
  const content=button.nextElementSibling
  content.hidden=!content.hidden
  button.setAttribute('aria-expanded',String(!content.hidden))
 }
}
document.addEventListener('click',e=>{
 if(!e.target.closest('.spot'))clearHot()
 if(!assist.contains(e.target))assist.open=false
 if(!mast.contains(e.target)||e.target.closest('.mast a'))nav(false)
})
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||document.querySelector('dialog[open]'))return
 const pin=$('.spot [aria-expanded=true]')
 if(pin){clearHot();pin.focus()}
 else if(assist.open){assist.open=false;assist.querySelector('summary').focus()}
 else if(mast.classList.contains('open')){nav(false);mobile.focus()}
})
document.addEventListener('focusin',e=>{
 if(!mast.contains(e.target))nav(false)
 if(!assist.contains(e.target))assist.open=false
 if(!e.target.closest('.spot'))clearHot()
})
const rail=$('.rail')
if(rail){
 const ends=all('[data-step]')
 const update=()=>{
  ends[0].disabled=rail.scrollLeft<2
  ends[1].disabled=rail.scrollWidth-rail.offsetWidth-rail.scrollLeft<2
 }
 ends.forEach(b=>b.onclick=()=>rail.scrollBy({left:(rail.children[1].offsetLeft-rail.children[0].offsetLeft)*Number(b.dataset.step),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'}))
 rail.addEventListener('scroll',update,{passive:true});new ResizeObserver(update).observe(rail);update()
}
const swap=img=>img.addEventListener('load',()=>{img.classList.remove('is-new');void img.offsetWidth;img.classList.add('is-new')})
if($('#workspace')){
 const img=$('#workspace');swap(img)
 all('[data-story]').forEach(b=>b.onclick=()=>{
  all('[data-story]').forEach(t=>t.setAttribute('aria-pressed',String(b===t)))
  img.src='zhenjing/'+b.dataset.story+'.webp'
  img.alt=b.dataset.story==='lobby'?'山海酒店一层大堂实机截图':'臻境五层平面与清单视图'
 })
}
if($('#scene'))swap($('#scene'))
const calc=$('#calc')
if(calc){
 const a=$('#amount'),b=$('#rate'),out=$('#total'),eq=$('#equation')
 const render=()=>{
  const valid=a.validity.valid&&b.validity.valid&&[a,b].every(i=>/^\d{1,7}(\.\d{1,2})?$/.test(i.value))
  out.classList.toggle('invalid',!valid)
  if(!valid){out.value='请填写有效数值';eq.textContent='范围为 0 至 9,999,999，保留两位小数。';return}
  const cents=i=>BigInt(Math.round(i.valueAsNumber*100))
  const sum=(cents(a)*cents(b)+50n)/100n
  out.value=(sum/100n).toLocaleString('zh-CN')+'.'+String(sum%100n).padStart(2,'0')
  eq.textContent=a.valueAsNumber.toFixed(2)+' × '+b.valueAsNumber.toFixed(2)
 }
 calc.addEventListener('input',render)
 calc.addEventListener('reset',()=>setTimeout(render,0))
 calc.onsubmit=e=>e.preventDefault();render()
}
function match(input,selector,output,group){
 const elements=all(selector)
 const filter=()=>{
  const query=input.value.toLowerCase().trim().split(/\s+/)
  let count=0
  for(const d of elements){
   d.hidden=!query.every(q=>d.textContent.toLowerCase().includes(q));if(!d.hidden)count++
  }
  if(group)for(const head of all(group)){
   let sibling=head.nextElementSibling,show=false
   while(sibling&&sibling.tagName!=='H2'){
    if(sibling.tagName==='DETAILS'&&!sibling.hidden)show=true
    sibling=sibling.nextElementSibling
   }
   head.hidden=input.value.trim()!==''&&!show
  }
  output.textContent=count===0?'没有匹配的记录，请换个关键词。':input.value.trim()||!group?'共 '+count+' 条记录':''
 }
 input.oninput=filter;filter()
 return ()=>{input.value='';filter();input.focus()}
}
if($('#findDocs'))$('#resetDocs').onclick=match($('#findDocs'),'#records details',$('#matches'))
if($('#faq-search'))match($('#faq-search'),'.help>details',$('#faq-result'),'.help>h2')
document.addEventListener('DOMContentLoaded',()=>{
 const plans=all('#plans label')
 if(!plans.length)return
 const sync=()=>plans.forEach(el=>el.setAttribute('aria-checked',String(el.classList.contains('on'))))
 for(const [i,el]of plans.entries()){
  el.addEventListener('keydown',e=>{
   if([' ','Enter'].includes(e.key)){e.preventDefault();el.click()}
   if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
    e.preventDefault();const direction=['ArrowLeft','ArrowUp'].includes(e.key)?-1:1
    const next=plans[(i+direction+plans.length)%plans.length];next.click();next.focus()
   }
  })
  new MutationObserver(sync).observe(el,{attributes:true,attributeFilter:['class']})
 }
 const plan=new URLSearchParams(location.search).get('plan')
 if(plan)plans.find(b=>b.dataset.plan===plan)?.click()
 sync()
})
})()