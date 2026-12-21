'use strict'
const mediaFiles={"01":"media/01.mp4","02":"media/02.mp4","03":"media/03.mp4","04":"media/04.mp4","05":"media/05.mp4","06":"media/06.mp4","07":"media/07.mp4","b1_0":"media/b1_0.webp","b1_1":"media/b1_1.webp","b1_2":"media/b1_2.webp","b1_3":"media/b1_3.webp","b2_0":"media/b2_0.webp","b2_1":"media/b2_1.webp","b3_0":"media/b3_0.webp","b3_1":"media/b3_1.webp","b3_2":"media/b3_2.webp","b3_3":"media/b3_3.webp","b4_0":"media/b4_0.webp","b4_1":"media/b4_1.webp","b4_2":"media/b4_2.webp","b4_3":"media/b4_3.webp","b5_0":"media/b5_0.webp","b5_1":"media/b5_1.webp","b5_2":"media/b5_2.webp","b5_3":"media/b5_3.webp","b6_0":"media/b6_0.webp","b6_1":"media/b6_1.webp","b6_2":"media/b6_2.webp","b6_3":"media/b6_3.webp","b7_0":"media/b7_0.webp","b7_1":"media/b7_1.webp","b7_2":"media/b7_2.webp","b7_3":"media/b7_3.webp","r01":"media/r01.mp4","r03":"media/r03.mp4","r04":"media/r04.mp4","r05":"media/r05.mp4","r06":"media/r06.mp4","r07":"media/r07.mp4","t0_00":"media/t0_00.webp","t0_01":"media/t0_01.webp","t0_02":"media/t0_02.webp","t0_03":"media/t0_03.webp","t0_04":"media/t0_04.webp","t0_05":"media/t0_05.webp","t0_06":"media/t0_06.webp","t0_07":"media/t0_07.webp","t0_08":"media/t0_08.webp","t0_09":"media/t0_09.webp","t0_10":"media/t0_10.webp","t0_11":"media/t0_11.webp","t0_12":"media/t0_12.webp","t0_13":"media/t0_13.webp","t0_14":"media/t0_14.webp","t1_00":"media/t1_00.webp","t1_01":"media/t1_01.webp","t1_02":"media/t1_02.webp","t1_03":"media/t1_03.webp","t1_04":"media/t1_04.webp","t1_05":"media/t1_05.webp","t1_06":"media/t1_06.webp","t1_07":"media/t1_07.webp","t1_08":"media/t1_08.webp","t1_09":"media/t1_09.webp","t1_10":"media/t1_10.webp","t1_11":"media/t1_11.webp","t2_00":"media/t2_00.webp","t2_01":"media/t2_01.webp","t2_02":"media/t2_02.webp","t2_03":"media/t2_03.webp","t2_04":"media/t2_04.webp","t2_05":"media/t2_05.webp","t2_06":"media/t2_06.webp","t2_07":"media/t2_07.webp","t2_08":"media/t2_08.webp","t2_09":"media/t2_09.webp","t2_10":"media/t2_10.webp","t2_11":"media/t2_11.webp","t3_00":"media/t3_00.webp","t3_01":"media/t3_01.webp","t3_02":"media/t3_02.webp","t3_03":"media/t3_03.webp","t3_04":"media/t3_04.webp","t3_05":"media/t3_05.webp","t3_06":"media/t3_06.webp","t3_07":"media/t3_07.webp","t3_08":"media/t3_08.webp","t3_09":"media/t3_09.webp","t3_10":"media/t3_10.webp","t3_11":"media/t3_11.webp","t4_00":"media/t4_00.webp","t4_01":"media/t4_01.webp","t4_02":"media/t4_02.webp","t4_03":"media/t4_03.webp","t4_04":"media/t4_04.webp","t4_05":"media/t4_05.webp","t4_06":"media/t4_06.webp","t4_07":"media/t4_07.webp","t4_08":"media/t4_08.webp","t4_09":"media/t4_09.webp","t4_10":"media/t4_10.webp","t4_11":"media/t4_11.webp","t5_00":"media/t5_00.webp","t5_01":"media/t5_01.webp","t5_02":"media/t5_02.webp","t5_03":"media/t5_03.webp","t5_04":"media/t5_04.webp","t5_05":"media/t5_05.webp","t5_06":"media/t5_06.webp","t5_07":"media/t5_07.webp","t5_08":"media/t5_08.webp","t5_09":"media/t5_09.webp","t5_10":"media/t5_10.webp","t5_11":"media/t5_11.webp","t6_00":"media/t6_00.webp","t6_01":"media/t6_01.webp","t6_02":"media/t6_02.webp","t6_03":"media/t6_03.webp","t6_04":"media/t6_04.webp","t6_05":"media/t6_05.webp","t6_06":"media/t6_06.webp","t6_07":"media/t6_07.webp","t6_08":"media/t6_08.webp","t6_09":"media/t6_09.webp","t6_10":"media/t6_10.webp","t6_11":"media/t6_11.webp","t7_00":"media/t7_00.webp","t7_01":"media/t7_01.webp","t7_02":"media/t7_02.webp","t7_03":"media/t7_03.webp","t7_04":"media/t7_04.webp","t7_05":"media/t7_05.webp","t7_06":"media/t7_06.webp","t7_07":"media/t7_07.webp","t7_08":"media/t7_08.webp","t7_09":"media/t7_09.webp","t7_10":"media/t7_10.webp","t7_11":"media/t7_11.webp","vivo0":"media/vivo0.mp4","vivo1":"media/vivo1.mp4","vivo2":"media/vivo2.mp4","vivo3":"media/vivo3.mp4","vivo4":"media/vivo4.mp4","vivo5":"media/vivo5.mp4","vivo6":"media/vivo6.mp4","vivo7":"media/vivo7.mp4","still1":"media/still1.webp","still2":"media/still2.webp","still3":"media/still3.webp","still4":"media/still4.webp","still5":"media/still5.webp","still6":"media/still6.webp","still7":"media/still7.webp","sonido0m4a":"media/sonido0m4a.m4a","sonido0ogg":"media/sonido0ogg.ogg","sonido1m4a":"media/sonido1m4a.m4a","sonido1ogg":"media/sonido1ogg.ogg"}
const media=name=>mediaFiles[name]+(/^r?0[13456]$/.test(name)?'?v=48':'')
const $=s=>document.getElementById(s)
const scene=$('scene'),stage=$('stage'),pins=$('pins'),orbit=$('orbit'),live=$('live'),go=$('go'),back=$('back')

const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),rad=Math.PI/180,wrap=a=>((a%360)+540)%360-180
const views=[[448,314.5,-281,-17,0,-195,44],[356.5,101.5,-466,132.5,9.5,-298.5,37],[412,331,-190,-14,0,-186,44.5],[176,99,-320,-14.5,0,-244.5,37],[-48,90.5,-545,-48,3.5,-360.5,44],[-51,84,-218.5,-111.5,5,-131,42],[56.5684575,79.6421144,-182.1346347,5.074797,12.9850406,-5.9700812,40.9850406],[31.9839005,159.6110554,-529.521299,-7.8803247,6.0448782,-175.0437381,40.4925203]]
const labels=['Costanera San José','Costanera y silos','Vista general','Acceso','Feria y artesanos','Escenario B','Escenario principal','Desde el Paraná']
const anchors=[null,[.395,.836],[.437,.303],[.408,.596],[.219,.48],[.554,.364],[.731,.465],[.766,.775]]
const order=[6,5,4,3,1,7,2],dirs=['','rltb','rltb','lrtb','lrtb','rltb','rltb','lrtb']
const frames=v=>v===0?180:144
const keys=['yaw','zoom','x','y']
const zero=()=>({yaw:0,zoom:1,x:0,y:0})
let view=0,selected=0,phase='map',cur=zero(),goal=zero(),origin=zero(),w,h,bw,bh,unit,armed=false
let lastStamp=0,raf=0,dirty=true,anim=null,shot=null,hovered=0,run=0,holdUntil=0,viaKey=false
const cache=new Map(),captured=new Map()
const marks=labels.map((name,i)=>{
 if(!i)return null
 const m=document.createElement('button')
 m.className='mark';m.type='button';m.setAttribute('aria-label',name);m.setAttribute('aria-keyshortcuts',i)
 m.dataset.view=i;m.style.setProperty('--delay',(-i*.67)+'s')
 m.innerHTML='<span class="ground"></span><span class="float"><svg aria-hidden="true" class="plectrum" viewBox="0 0 64 67"><use href="#pick"/><g class="glyph" transform="translate(17 13) scale(1.25)"><use href="#i'+i+'"/></g></svg></span><span class="caption">'+name+'</span>'
 m.addEventListener('click',e=>{if(!e.detail)fly(i,true)})
 pins.append(m)
 return m
})
// Proyección de la cámara de Unity. La rotación modifica la posición de cámara, nunca la del predio.
const cameras=views.map(([x,y,z,a,b,c,fov])=>{
 const D=Math.hypot(x-a,y-b,z-c)
 return {S:(y-b)/D,C:Math.hypot(x-a,z-c)/D,F:.5/Math.tan(rad*fov/2),D}
})
const sites=anchors.map(uv=>{
 if(!uv)return null
 const {S,C,F,D}=cameras[0]
 const u=(uv[0]-.5)*16/9/F,v=(.5-uv[1])/F
 return [u*S*D/(S-C*v),v*D/(S-C*v)]
})
function xy(i){
 const [X,Z]=sites[i],{S,C,D,F}=cameras[0],a=rad*cur.yaw,c=Math.cos(a),s=Math.sin(a),d=Z*c-X*s
 const f=bh*cur.zoom*F/(D+d*C)
 return [w/2+cur.x+f*(X*c+Z*s),h/2+cur.y-f*d*S]
}
// Proyección del terreno entre las vistas de la órbita.
function project(delta){
 if(Math.abs(delta)<.0001)return 'none'
 const {S,C,F}=cameras[view],c=Math.cos(delta*rad),s=Math.sin(delta*rad),f=bh*F
 function p(x,y){
  const u=(x-bw*.5)/f,v=(bh*.5-y)/f,depth=v*c-u*S*s,k=(S-C*v+C*depth)/S
  return [bw*.5*k+f*(u*c+v*s/S),bh*.5*k-f*depth,k]
 }
 const t=p(0,0),[a,b,d]=p(bw,0).map((v,j)=>(v-t[j])/bw),[e,g,i]=p(0,bh).map((v,j)=>(v-t[j])/bh)
 return 'matrix3d('+[a,b,0,d,e,g,0,i,0,0,1,0,t[0],t[1],0,t[2]].join(',')+')'
}
let spots=[],textSizes=[]
function dimensions(){
 w=scene.clientWidth;h=scene.clientHeight
 bw=Math.min(Math.max(w,h*16/9),w*(h>w*1.2?1.52:w<600?1.32:1.344),h*2.05)
 bh=bw*9/16
 stage.style.width=bw+'px';stage.style.height=bh+'px'
 stage.style.maskImage=bh<h-2?'linear-gradient(transparent,black 12%,black 90%,transparent)':bw<w-2?'linear-gradient(to right,transparent,black 10%,black 90%,transparent)':'none'
 if(!view&&phase==='map'){
  unit=parseFloat(getComputedStyle(marks[1]).width)
  textSizes=marks.map(m=>{if(!m)return null;m.hidden=false;m.dataset.align='r';return [m.lastChild.offsetWidth,m.lastChild.offsetHeight]})
 }
 dirty=true;wake()
}
function layout(){
 const rects=[],active=[],u=unit
 for(const i of order){
  const [x,anchorY]=xy(i),m=marks[i]
  let y=anchorY
  if(w<740&&[1,2,3,5].includes(i)){
   const [ax,ay]=xy(({1:3,3:1,2:5,5:2})[i])
   if(y<ay){
    const extend=Math.max(0,Math.min(1,(u*1.45-Math.abs(ax-x))/(u*.55)))*Math.max(0,(i===1||i===3?1.92:1.32)*u-(ay-y))
    y-=extend
   }
  }
  m.style.setProperty('--extend',(anchorY-y).toFixed(2)+'px')
  spots[i]=[x,y]
  const off=x<u*.52||x>w-u*.52||y<u*1.48+4||y>h-u*.32
  m.hidden=off
  if(off)continue
  m.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)'
  rects.push([x-u*.54,y-u*1.52,x+u*.54,y+.15*u]);active.push(i)
 }
 const wide=w>900
 if(w>h)rects.push([.32*w,h-65,.68*w,h])
 rects.push([0,0,Math.max(126,w*.17),Math.max(66,h*.15)],[w-(wide?160:105),0,w,h*.052+47],[0,h-(wide?85:64),w*.27,h],[w-154,h-(wide?85:64),w,h])
 const overlap=([l,t,r,b])=>l<7||r>w-7||t<4||b>h-4||rects.some(([x,y,z,k])=>l<z+4&&r>x-4&&t<k+2&&b>y-2)
 for(const i of active){
  const [x,y]=spots[i],[tw,th]=textSizes[i],r=x+u/2+9,l=x-u/2-9,Y=y-.98*u,T=y-1.46*u-6
  const center=clamp(x,tw/2+8,w-tw/2-8)
  marks[i].style.setProperty('--shift',(center-x).toFixed(2)+'px')
  const opt={r:[r,Y-th/2,r+tw,Y+th/2],l:[l-tw,Y-th/2,l,Y+th/2],t:[center-tw/2,T-th,center+tw/2,T],b:[center-tw/2,y+12,center+tw/2,y+12+th]}
  const dir=[...(w<600||h>545?'tlrb':dirs[i])].find(k=>!overlap(opt[k]))
  if(dir)rects.push(opt[dir])
  if(marks[i].dataset.align!==(dir||'n'))marks[i].dataset.align=dir||'n'
 }
}
function hover(i){
 if(hovered===i)return
 if(hovered)marks[hovered].classList.remove('active')
 hovered=i
 if(i)marks[i].classList.add('active')
 scene.style.cursor=i?'pointer':''
}
function find(x,y,target){
 if(phase!=='map')return 0
 const m=target?.closest('.mark')
 if(m)return +m.dataset.view
 let best=1,chosen=0
 for(const i of order){
  if(marks[i].hidden||!spots[i])continue
  const [X,Y]=spots[i],a=Math.min(w*.063,Math.max(unit*.78,bw*.053)),b=Math.max(unit*.73,Math.min(h*.078,bh*.062))
  const val=((x-X)/a)**2+((y-Y+unit*.17)/b)**2
  if(val<best){best=val;chosen=i}
 }
 return chosen
}
// Los 1.188 ángulos proceden de Unity. Solo se decodifica el entorno más cercano.
const poolLimit = matchMedia('(pointer:coarse)').matches?9:13
const outstanding=new Set(),retryAfter=new Map()
const pose=(v,n)=>(n%frames(v)+frames(v))%frames(v)
const pathFor=(v,j)=>!j?(v?media('still'+v)+'?v=48':$('poster').src):
 'angulo/'+v+'/'+(j%2?'p':'')+Math.floor(j/2)+'.webp?v=48'
const conserve=!!navigator.connection?.saveData
let sweep=0,heading=0,velocity=0,displayYaw=0,displayTime=0,sweepTime=0,coastTimer=0
let lastAnchor=-1,moveSign=0,latency=70
function request(v,n,urgency='high'){
 const j=pose(v,n),k=v+'-'+j
 if(cache.has(k)){
  const hit=cache.get(k)
  if(urgency==='high'){
   cache.delete(k);cache.set(k,hit)
   if(!hit.ready)hit.img.fetchPriority='high'
  }
  return hit
 }
 if((retryAfter.get(k)||0)>performance.now()||urgency!=='high'&&outstanding.size>=5)return null
 const img=new Image(),e={img,v,j,angle:j*360/frames(v),ready:false}
 img.decoding='async';img.draggable=false;img.alt='';img.fetchPriority=urgency
 cache.set(k,e);outstanding.add(k)
 const launch=performance.now()
 img.onload=async()=>{
  try{await img.decode()}catch{}
  outstanding.delete(k)
  if(!img.naturalWidth||cache.get(k)!==e)return
  e.ready=true
  latency=latency*.7+Math.min(1100,performance.now()-launch)*.3
  trimPool()
  dirty=true;wake()
 }
 img.onerror=()=>{
  outstanding.delete(k);cache.delete(k)
  retryAfter.set(k,performance.now()+3000)
  dirty=true;wake();setTimeout(()=>{if(v===view){dirty=true;wake()}},3100)
 }
 img.src=pathFor(v,j)
 return e
}
function trimPool(){
 if(cache.size<=poolLimit)return
 // Conservamos el cuadro visible y las imágenes útiles en el sentido del giro.
 const weight=e=>{
  if(e===shot||!e.ready)return -1000
  if(e.v!==view)return selected===e.v&&e.j===0?-100:500
  if(e.j===0&&Math.abs(wrap(cur.yaw))<14)return -100
  const d=wrap(e.angle-displayYaw)
  return Math.abs(d)+(d*moveSign<0?4:0)
 }
 const order=Array.from(cache.entries()).sort((a,b)=>weight(b[1])-weight(a[1]))
 for(const [k,e] of order){
  if(cache.size<=poolLimit||weight(e)<0)break
  cache.delete(k)
 }
}
function warm(v){
 request(v,0)
 if(v!==view||conserve)return
 for(const j of [1,-1,5,-5])request(v,j,'low')
}
function planYaw(now,step){
 const diff=wrap(cur.yaw-sweep),dt=clamp(now-sweepTime,6,70)
 sweep=cur.yaw;sweepTime=now
 velocity=.63*velocity+.37*Math.abs(diff)*1000/dt
 const gap=wrap(cur.yaw-displayYaw),drag=wrap(goal.yaw-displayYaw)
 const sign=Math.sign(Math.abs(gap)>.03?gap:diff)
 const moving=sign&&(Math.abs(gap)>.28||Math.abs(diff)>.05)
 const target=Math.round(cur.yaw/step)
 moveSign=moving?sign:0
 if(moving){
  clearTimeout(coastTimer);lastAnchor=-1
  const slow=latency>195||conserve
  const rapid=Math.max(Math.abs(gap),Math.abs(drag))>6||velocity>55
  const stride=rapid?(slow?(view?5:6):(view?3:4)):velocity>25?2:1
  const top=slow?2:3
  if(!captured.size&&Math.abs(drag)<=stride*step*1.05){
   request(view,Math.round(goal.yaw/step))
   return
  }
  const first=Math.floor(sign*displayYaw/step/stride+.12)+1
  for(let i=0;i<top;i++){
   if(outstanding.size>=top)break
   const next=sign*(first+i)*stride
   if(Math.abs(wrap(next*step-displayYaw))>Math.max(Math.abs(gap),Math.abs(drag))+(captured.size||anim?stride*step*1.48:1.2))break
   request(view,next,i?'auto':'high')
  }
  if(Math.abs(gap)<=step*1.25&&Math.abs(diff)<.18&&Math.abs(drag)<step*.75)request(view,target)
 }else{
  request(view,target)
  if(!conserve&&lastAnchor!==target){
   lastAnchor=target
   clearTimeout(coastTimer)
   const v=view
   coastTimer=setTimeout(()=>{
    if(v!==view||moveSign||phase==='fly'||phase==='return')return
    for(const q of [1,-1,5,-5])request(v,target+q,'low')
   },260)
  }
 }
}
function nearest(yaw){
 let best=shot?.v===view?shot:null
 let dist=best?Math.abs(wrap(yaw-best.angle)):Infinity
 for(const e of cache.values()){
  if(e.v!==view||!e.ready)continue
  const d=Math.abs(wrap(yaw-e.angle))
  if(d+.001<dist){dist=d;best=e}
 }
 return best
}
function drawAngle(){
 const now=performance.now(),step=360/frames(view),elapsed=clamp(now-displayTime,1,34)
 displayTime=now
 planYaw(now,step)
 const gap=wrap(cur.yaw-displayYaw)
 const budget=Math.min(3.2,elapsed*(captured.size ? .145 : .164))
 const dir=Math.sign(gap),limit=view?6.4:6.1
 let best=nearest(displayYaw)
 if(!best)return
 // Sólo avanzar hacia el destino. Si la red demora, la cámara frena hasta que llega la toma siguiente.
 let reach=dir*wrap(best.angle-displayYaw)
 for(const e of cache.values()){
  if(e.v!==view||!e.ready)continue
  const d=dir*wrap(e.angle-displayYaw)
  if(d>reach&&d<=2*limit+.5)reach=d
 }
 if(Math.abs(gap)>.001){
  const room=Math.max(0,reach+limit)
  displayYaw+=dir*Math.min(Math.abs(gap),budget,room,Math.max(.06,room*elapsed/61))
  if(room<1.4&&outstanding.size===0){
   request(view,Math.round((displayYaw+dir*Math.min(limit,Math.abs(gap)))/step))
  }
 }
 best=nearest(displayYaw)
 if(best!==shot){if(orbit.firstChild!==best.img)orbit.replaceChildren(best.img);shot=best}
 const residual=wrap(displayYaw-shot.angle)
 shot.img.style.transform=project(clamp(residual,-9,9))
 if(Math.abs(wrap(cur.yaw-displayYaw))>.002&&Math.abs(displayYaw-heading)>.0001){dirty=true;wake()}
 heading=displayYaw
}

function bounds(c){
 c.zoom=clamp(c.zoom,1,3.2)
 let m=Math.max(0,(bw*c.zoom-w)/2),n=Math.max(0,(bh*c.zoom-h)/2)
 c.x=clamp(c.x,-m,m);c.y=clamp(c.y,-n,n)
}
function render(){
 bounds(cur)
 const enabled=phase!=='fly'&&phase!=='return'
 if(enabled)drawAngle()
 const yaw=wrap(enabled?displayYaw:cur.yaw)
 scene.classList.toggle('turning',enabled&&Math.abs(yaw)>.05)
 const crop=enabled?1+.067*Math.min(1,Math.abs(yaw)/21):1
 const z=cur.zoom*crop
 stage.style.transform='translate3d('+(cur.x-bw*z/2)+'px,'+(cur.y-bh*z/2)+'px,0) scale('+z+')'
 $('dial').style.transform='rotate('+(-yaw)+'deg)'
 scene.classList.toggle('exploring',phase==='map'&&(Math.abs(yaw)>3||z>1.06))
 if(phase==='map'){const tmp=cur.zoom,y0=cur.yaw;cur.zoom=z;cur.yaw=displayYaw;layout();cur.zoom=tmp;cur.yaw=y0}
 if(enabled&&live.dataset.view===String(view)){
  const show=Math.abs(yaw)<.05
  if(!show&&(!live.paused||live.classList.contains('visible'))){
   live.classList.remove('visible');live.pause()
   if(latency>195&&live.readyState>0&&live.buffered.length&&live.duration-live.buffered.end(live.buffered.length-1)>.6){
    live.removeAttribute('src');live.load()
   }
  }
  if(show&&!live.hasAttribute('src')){landscape(view);return}
  if(show&&live.paused&&!live.error&&!document.hidden){live.play().catch(()=>{})}
 }
}
function wake(){if(!raf)raf=requestAnimationFrame(tick)}
function tick(time){
 raf=0
 const dt=clamp(time-lastStamp,1,60)
 lastStamp=time
 let done=null,working=false
 if(anim){
  const t=clamp((time-anim.start)/anim.duration,0,1),s=t*t*(3-2*t)
  for(const k of keys)cur[k]=anim.from[k]+(anim.to[k]-anim.from[k])*s
  dirty=true;working=true
  if(t===1){
   if(anim.then&&Math.abs(wrap(cur.yaw-displayYaw))>.4&&time-anim.start<anim.duration+1200)working=true
   else{done=anim.then;anim=null}
  }
 }else{
  const speed=1-Math.exp(-dt/(captured.size?43:97))
  for(const k of keys){
   const delta=goal[k]-cur[k]
   if(!delta)continue
   dirty=true
   if(Math.abs(delta)<(k==='zoom'?.0005:.02))cur[k]=goal[k]
   else{cur[k]+=delta*speed;working=true}
  }
 }
 if(dirty){dirty=false;render()}
 if(done)done()
 if(phase==='fly'||phase==='return'||phase==='hold'&&armed){
  updateFlight(time);working=true
 }
 if(working)wake()
}
function move(c,then){
 if(then)request(view,Math.round(c.yaw*frames(view)/360))
 const to={...c,yaw:cur.yaw+wrap(c.yaw-cur.yaw)}
 const dist=Math.abs(cur.yaw-to.yaw),different=dist>.01||Math.abs(cur.zoom-to.zoom)>.001||Math.hypot(cur.x-to.x,cur.y-to.y)>.5
 goal=to;anim=null
 if(!different){cur={...to};render();then?.();return}
 anim={start:performance.now(),from:{...cur},to,duration:Math.min(1700,450+dist*7),then}
 wake()
}
const announce=s=>$('notice').textContent=s
const modes={map:'Encarnación, Paraguay',align:'Preparando vuelo',fly:'Acercamiento',hold:'Vista aérea',return:'Alejamiento',restore:'Vista general'}
function status(p){
 phase=p
 const away=p!=='map',moving=away&&p!=='hold'
 scene.classList.toggle('away',away);scene.classList.toggle('flying',moving)
 pins.inert=away
 $('zone').textContent=labels[away?selected:0]
 $('eyebrow').textContent=modes[p]
 $('tip').textContent=away?(p==='return'||p==='restore'?'Volviendo al mapa':p==='hold'&&armed?'Regreso automático':'Tocá para volver'):'Tocá una púa para volar'
 $('return').disabled=p==='return'||p==='restore'
 $('progress').style.transform='scaleX('+(p==='hold'&&armed||p==='return'?1:0)+')'
 dirty=true;wake()
}
function show(video){
 for(const v of [live,go,back]){
  v.classList.toggle('visible',video===v)
  if(v!==video)v.pause()
 }
}
// Los recorridos se reproducen por pedido del usuario. El ajuste de movimiento de Windows
// sigue controlando los adornos, sin eliminar la trayectoria de la cámara.
const mp4OK=!!go.canPlayType('video/mp4; codecs="avc1.64002a"')||!!go.canPlayType('video/mp4')
const formats=mp4OK?['mp4']:[]
// Los tramos cortos se conservan en memoria para poder volver desde cualquier punto,
// incluso si el servidor entrega un archivo completo en vez de un rango de bytes.
const cineCache=new Map()
function source(name){
 if(cineCache.has(name)){
  const file=cineCache.get(name)
  cineCache.delete(name);cineCache.set(name,file)
  return file
 }
 const file=fetch(media(name)).then(r=>{
  if(!r.ok)throw new Error(r.status)
  return r.blob()
 }).then(clip=>URL.createObjectURL(clip)).catch(()=>{cineCache.delete(name);return media(name)})
 cineCache.set(name,file)
 if(cineCache.size>4){
  const key=cineCache.keys().next().value
  const expired=cineCache.get(key)
  cineCache.delete(key)
  expired.then(url=>{if(url.startsWith('blob:'))setTimeout(()=>URL.revokeObjectURL(url),24000)})
 }
 return file
}
function landscape(v){
 const token=run
 let index=0
 live.dataset.view=String(v)
 live.loop=true
 function load(){
  if(token!==run||v!==view)return
  const fmt=formats[index++]
  if(!fmt){show(null);return}
  let tried=false
  const fail=()=>{
   if(tried||token!==run)return
   tried=true;live.onerror=null;load()
  }
  live.onplaying=()=>{
   if(token===run&&v===view&&Math.abs(wrap(cur.yaw))<.2&&(phase==='map'||phase==='hold'))show(live)
  }
  live.onerror=fail
  live.src=media('vivo'+v)
  if(Math.abs(wrap(cur.yaw))<.05)live.play().catch(e=>{if(e.name!=='AbortError')fail()})
 }
 load()
}
function orbitStart(v){
 view=v;goal=zero();cur=zero();anim=null
 const e=request(v,0)
 if(e?.ready){shot=e;orbit.replaceChildren(e.img);e.img.style.transform='none'}
 sweep=heading=displayYaw=displayTime=sweepTime=velocity=moveSign=0;lastAnchor=-1;dirty=true;warm(v)
}
// El plano fijo coincide con el primer cuadro. Una disolvencia oculta el empalme de los fuegos.
live.addEventListener('timeupdate',()=>{
 if(!live.paused&&live.duration>0)live.style.opacity=live.duration-live.currentTime<.43?'0':''
})
live.addEventListener('loadstart',()=>{live.style.opacity=''})
const arrival=()=>({...zero(),zoom:(h>w*1.2?[1,1.27,1.21,1.27,1.20,1.28,1.28,1.2]:[1,1.07,1.22,1.10,1.08,1.09,1.08,1.06])[selected]})
const ease=t=>.5-.5*Math.cos(Math.PI*clamp(t,0,1))
const secondsOut=()=>selected===2?3:5.5
const secondsIn=()=>selected===2?3:3.5
let toHome=false,leg=null
const stripCanvas=document.createElement('canvas')
stripCanvas.id='film';stripCanvas.width=960;stripCanvas.height=540
stripCanvas.setAttribute('aria-hidden','true')
const film=stripCanvas.getContext('2d',{alpha:false})
stage.appendChild(stripCanvas)
function finishLeg(){
 scene.classList.remove('waiting')
 leg=null
 go.pause();back.pause()
 stripCanvas.classList.remove('visible')
}
function home(){
 ++run;warm(0);const focus=viaKey?marks[selected]:null
 armed=false;finishLeg()
 orbitStart(0)
 const finish=()=>{
  selected=0;viaKey=false
  status('map');dimensions();render()
  landscape(0);announce('Mapa general')
  if(focus&&!focus.hidden)focus.focus({preventScroll:true})
 }
 show(null)
 if(Math.abs(wrap(origin.yaw))>.1||origin.zoom>1.01||Math.hypot(origin.x,origin.y)>1){
  status('restore')
  move(origin,finish)
 }else finish()
}
function visit(){
 if(phase!=='fly')return
 ++run;finishLeg();warm(selected)
 orbitStart(selected)
 cur=arrival();goal={...cur}
 armed=true;holdUntil=performance.now()+5600
 status('hold');render();landscape(view)
 const token=run
 setTimeout(()=>{if(token===run&&phase==='hold'&&go.classList.contains('visible'))show(null)},410)
 announce(labels[view]+'. Arrastrá para girar o tocá para volver.')
}
function fly(i,keyboard=false){
 if(phase!=='map'||i<1||i>7)return
 const token=++run
 selected=i;viaKey=keyboard;origin={...cur};hover(0);toHome=false
 status('align');announce('Vuelo a '+labels[i])
 request(i,0)
 move(zero(),()=>{if(run===token)beginLeg(false,0)})
}
function beginLeg(inbound,start){
 const token=++run
 const name=(inbound&&selected!==2?'r0':'0')+selected
 const el=inbound?back:go
 const s=leg={token,el,inbound,name,p:start,base:inbound&&selected===2?3:0,duration:inbound?secondsIn():secondsOut(),index:0,stamp:performance.now(),mode:'load',tries:0}
 armed=false;toHome=inbound
 status(inbound?'return':'fly')
 if(inbound){announce('Volviendo al mapa');request(0,0)}
 if(inbound&&start<.005){home();return}
 function attempt(){
  if(s!==leg||run!==token)return
  const serial=++s.tries
  const active=()=>leg===s&&token===run&&serial===s.tries
  const fmt=formats[s.index++]
  el.onerror=null;el.onplaying=null;el.onended=null;el.onloadedmetadata=null
  el.pause()
  s.stamp=performance.now()
  if(!fmt){
   s.mode='frames';s.sheets=[];s.last=0;scene.classList.remove('waiting')
   warm(inbound?0:selected);wake()
   return
  }
  s.mode='load'
  const seek=s.base+(inbound?1-s.p:s.p)*s.duration
  el.onerror=()=>{if(active())attempt()}
  el.onplaying=()=>{
   if(!active())return
   s.mode=fmt;s.stamp=performance.now()
   scene.classList.remove('waiting')
   if(!inbound&&selected!==2&&!conserve&&latency<180&&(!navigator.connection||navigator.connection.downlink>=8)){
    setTimeout(()=>{if(active())source('r0'+selected)},2250)
   }
   stripCanvas.classList.remove('visible');show(el);warm(inbound?0:selected);wake()
  }
  el.onended=()=>{if(active())(inbound?home:visit)()}
  el.onloadedmetadata=()=>{
   if(!active())return
   if(seek>.001)el.currentTime=Math.min(el.duration-.02,seek)
   el.play().catch(err=>{
    if(!active())return
    if(err.name!=='NotAllowedError'){attempt();return}
    s.mode='seek';s.stamp=performance.now()
    scene.classList.remove('waiting');show(el);wake()
   })
  }
  setTimeout(()=>{if(active()&&s.mode==='load')scene.classList.add('waiting')},450)
  const stream=url=>{
   if(!active())return
   s.stamp=performance.now()
   el.preload='auto';el.src=url;el.load()
  }
  if(!inbound||selected===2||!cineCache.has(name))stream(media(name))
  else source(name).then(stream)
 }
 s.retry=attempt
 attempt()
}
// Si el reproductor está deshabilitado, el visor puede mostrar la misma ruta con las
// capturas reales del vuelo. Solo se cargan las hojas que pertenecen al sector elegido.
function stripFrame(s,t){
 const max=selected===2?22:44
 function imageAt(n){
  const id=Math.floor(n/12)
  if(!s.sheets[id]){
   const im=new Image()
   im.src=media('b'+selected+'_'+id)
   s.sheets[id]=im
  }
  return s.sheets[id]
 }
 function draw(n,alpha){
  const im=imageAt(n)
  if(!im.naturalWidth)return false
  film.globalAlpha=alpha
  film.drawImage(im,n%4*320,Math.floor(n%12/4)*180,320,180,0,0,960,540)
  return true
 }
 const dt=clamp(t-(s.last||t),0,65)
 s.last=t
 const p=clamp(s.p+(s.inbound?-1:1)*dt/(s.duration*1000),0,1)
 const f=p*max,n=Math.floor(f)
 const im=imageAt(n)
 imageAt(clamp(n+(s.inbound?-12:12),0,max))
 if(!im.complete)return
 if(draw(n,1)){
  if(n<max)draw(n+1,f-n)
  if(!stripCanvas.classList.contains('visible')){show(null);stripCanvas.classList.add('visible')}
 }
 s.p=p
}
function returnHome(){
 if(phase==='map'){move(zero());return}
 if(phase==='return'||phase==='restore'||toHome)return
 if(phase==='align'){
  ++run;anim=null;selected=0;status('map');move(origin);landscape(0);return
 }
 if(phase==='fly'){
  go.pause()
  beginLeg(true,leg.p)
  return
 }
 armed=false;toHome=true
 status('align');$('eyebrow').textContent='Vista aérea';$('tip').textContent='Volviendo al mapa'
 move(arrival(),()=>beginLeg(true,1))
}
function updateFlight(t){
 let portion=0
 const s=leg
 if(s){
  if(s.mode==='seek'){
   if(!s.el.seeking&&s.el.readyState>=2){
    const step=clamp(t-s.stamp,0,85)/(1000*s.duration)
    s.p=clamp(s.p+(s.inbound?-step:step),0,1)
    s.stamp=t
    s.el.currentTime=Math.min(s.el.duration-.01,s.base+(s.inbound?1-s.p:s.p)*s.duration)
   }else if(t-s.stamp>12000){s.retry();return}
  }else if(s.mode==='frames')stripFrame(s,t)
  else{
   if(s.mode!=='load'&&!s.el.seeking&&s.el.readyState>=2){
    const q=clamp((s.el.currentTime-s.base)/s.duration,0,1)
    const current=s.inbound?1-q:q
    if(Math.abs(s.p-current)>.00001){s.p=current;s.stamp=t}
   }
   if(t-s.stamp>(s.mode==="load"?22000:15000)&&!document.hidden){s.retry();return}
  }
  portion=s.p
  // El mismo encuadre en la llegada y la partida permite invertir el vuelo a mitad del trayecto.
  goal.zoom=cur.zoom=1+(arrival().zoom-1)*ease(portion)
  render()
  if(s.inbound&&portion<=.0005){home();return}
  if(!s.inbound&&portion>=.9995){visit();return}
 }else if(phase==='hold'&&armed){
  portion=(holdUntil-t)/5600
  if(portion<=0){returnHome();return}
 }
 $('progress').style.transform='scaleX('+clamp(portion,0,1)+')'
}
function control(){
 if(phase!=='map'&&phase!=='hold')return false
 anim=null
 if(armed){armed=false;status('hold');announce('Regreso automático en pausa. Tocá para volver al mapa.')}
 return true
}
function zoomBy(f,x=w/2,y=h/2){
 if(!control())return
 const z=clamp(goal.zoom*f,1,3.2),ratio=z/goal.zoom
 goal.x=goal.x*ratio+(x-w/2)*(1-ratio)
 goal.y=goal.y*ratio+(y-h/2)*(1-ratio)
 goal.zoom=z;bounds(goal);wake()
}
function reset(){if(control())move(zero())}
$('minus').onclick=()=>zoomBy(.8)
$('plus').onclick=()=>zoomBy(1.25)
$('reset').onclick=reset
$('return').onclick=returnHome
$('expand').onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await scene.requestFullscreen()}catch{announce('Podés usar la tecla F11 para ver el mapa a pantalla completa.')}
}
if(!document.fullscreenEnabled)$('expand').hidden=true
document.onfullscreenchange=()=>{
 $('expand').querySelector('path').setAttribute('d',document.fullscreenElement?'M9 3v6H3m12-6v6h6m-6 12v-6h6M9 21v-6H3':'M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6')
 $('expand').setAttribute('aria-label',document.fullscreenElement?'Salir de pantalla completa':'Pantalla completa')
 dimensions()
}
let finger=null,moved=false,pinch=0
function gap(){
 const [a,b]=[...captured.values()]
 return Math.hypot(a.x-b.x,a.y-b.y)
}
scene.oncontextmenu=e=>e.preventDefault()
scene.onpointerdown=e=>{
 if(e.target.closest('.tools,#return')||e.button===1||captured.size>=2)return
 captured.set(e.pointerId,{x:e.clientX,y:e.clientY})
 scene.setPointerCapture(e.pointerId)
 if(captured.size===1){
  moved=false;finger={gain:(conserve||latency>215)?.60:latency>120?.83:1,x:e.clientX,y:e.clientY,hit:find(e.clientX,e.clientY,e.target),time:performance.now(),pan:e.button===2||e.shiftKey,phase}
 }else{pinch=gap();moved=true}
}
scene.onpointermove=e=>{
 if(!captured.has(e.pointerId)){
  if(phase==='map'&&!captured.size&&e.pointerType!=='touch')hover(e.target.closest('.tools')?0:find(e.clientX,e.clientY,e.target))
  return
 }
 const p=captured.get(e.pointerId),dx=e.clientX-p.x,dy=e.clientY-p.y
 if(!moved&&Math.hypot(e.clientX-finger.x,e.clientY-finger.y)<5)return
 moved=true;hover(0);p.x=e.clientX;p.y=e.clientY
 if(!control())return
 scene.classList.add('drag')
 const elapsed=performance.now()-finger.time
 finger.time=performance.now()
 if(captured.size===2){
  const [a,b]=[...captured.values()],d=gap()
  if(pinch>1)zoomBy(d/pinch,(a.x+b.x)/2,(a.y+b.y)/2)
  pinch=d;goal.x+=dx/2;goal.y+=dy/2
 }else{
  if(finger.pan)goal.x+=dx
  else goal.yaw-=dx*finger.gain*clamp(175/w,.09,.30)/Math.sqrt(goal.zoom)
  goal.y+=dy
 }
 bounds(goal);wake()
}
function lift(e,cancel){
 if(!captured.has(e.pointerId))return
 captured.delete(e.pointerId)
 if(captured.size)return
 scene.classList.remove('drag')
 if(!moved&&!cancel&&finger.phase===phase){
  if(phase==='map'){if(finger.hit)fly(finger.hit)}
  else returnHome()
 }
 finger=null
}
scene.onpointerup=e=>lift(e,false)
scene.onpointercancel=e=>lift(e,true)
scene.onlostpointercapture=e=>lift(e,true)
scene.onpointerleave=()=>hover(0)
scene.addEventListener('wheel',e=>{
 e.preventDefault()
 const d=clamp(e.deltaY*(e.deltaMode===1?17:1),-190,190)
 if(Math.abs(e.deltaX)>Math.abs(d)){if(control()){goal.yaw-=e.deltaX*.15;wake()}}
 else zoomBy(Math.exp(-d*(e.ctrlKey?.005:.00165)),e.clientX,e.clientY)
},{passive:false})
const sounds=[$('a'),$('b')]
const ext=sounds[0].canPlayType('audio/mp4; codecs="mp4a.40.2"')?'m4a':'ogg'
sounds.forEach((a,i)=>{a.preload='none';a.src=media('sonido'+i+ext)})
let audible=false
function mute(){
 audible=false
 for(const a of sounds){a.muted=true;a.volume=0;a.pause()}
 $('music').setAttribute('aria-pressed','false');$('music').setAttribute('aria-label','Activar música')
}
function toggleAudio(){
 if(audible){mute();announce('Sonido desactivado');return}
 audible=true;announce('Sonido activado')
 $('music').setAttribute('aria-pressed','true');$('music').setAttribute('aria-label','Silenciar música')
 for(const a of sounds){a.muted=true;a.volume=0;a.play().catch(e=>{if(e.name!=='AbortError')mute()})}
}
$('music').onclick=toggleAudio
setInterval(()=>{
 if(!audible||document.hidden)return
 let p=phase==='hold'||phase==='align'&&toHome?1:0
 if(leg)p=leg.p
 const source=selected===5&&p>.47?1:0
 const other=sounds[1-source],current=sounds[source]
 const prev=other.volume
 other.volume=Math.max(0,prev-.047)
 if(!other.muted&&other.volume>0&&other.volume<prev)return
 other.muted=true;current.muted=false
 const level=.15+([0,.03,.08,.18,.08,.35,.4,.02][selected]||0)*p
 current.volume+=clamp(level-current.volume,-.025,.018)
},50)
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){for(const a of sounds){a.muted=true;a.volume=0}}
 else{dirty=true;wake()}
})
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.defaultPrevented)return
 const key=e.key.toLowerCase()
 if(['arrowleft','arrowright','arrowup','arrowdown','=','+','-','0'].includes(key)){
  e.preventDefault()
  if(!control())return
  if(key==='0'){reset();return}
  if(key.startsWith('arrow')&&['arrowleft','arrowright'].includes(key)){goal.yaw+=key==='arrowleft'?-10:10;wake()}
  else zoomBy(['arrowup','+','='].includes(key)?1.15:1/1.15)
  return
 }
 if(e.repeat)return
 if(key==='m')toggleAudio()
 else if(key==='f')$('expand').click()
 else if(key==='escape'||phase!=='map'&&(key===' '||key==='enter')&&!e.target.closest('button')){e.preventDefault();returnHome()}
 else if(phase==='map'&&/^[1-7]$/.test(key))fly(Number(key),true)
})
window.addEventListener('resize',()=>{
 dimensions()
 if(phase==='hold'&&armed){cur=arrival();goal={...cur}}
 bounds(goal)
})
document.fonts.ready.then(dimensions)
dimensions();render();warm(0);landscape(0)



