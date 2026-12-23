const scenes={
 lobby:['酒店一层大堂与楼层导航','从一层大堂出发，沿走道乘客梯前往五楼样板间。'],
 campus:['庄园主路第一人称视角','沿园区道路步行，查看建筑退距、树荫与路侧空间。'],
 night:['山海酒店夜间入口','切换到夜景，查看入口雨棚、玻璃幕墙与廊下照明。'],
 measure:['五楼房间平面与工程清单','选中房间或墙段，核对墙面净量、洞口扣减和对应的清单编码。']
}
const get=id=>document.getElementById(id)
const image=get('scene'),dialog=document.querySelector('dialog')
document.querySelectorAll('[data-key]').forEach(b=>b.addEventListener('click',()=>{
 const key=b.dataset.key
 for(const btn of document.querySelectorAll('[data-key]'))btn.setAttribute('aria-pressed',String(btn===b))
 image.src='zhenjing/'+key+'.webp';image.alt=scenes[key][0];get('desc').textContent=scenes[key][1]
}))
function show(){get('detail').src=image.src;get('detail').alt=image.alt;dialog.showModal()}
get('large').onclick=get('zoom').onclick=show
get('close').onclick=()=>dialog.close()
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
