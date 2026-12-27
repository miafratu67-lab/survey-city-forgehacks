function buildScene(){
const T=THREE,view=document.querySelector('#world'),r=new T.WebGLRenderer({alpha:true,antialias:true,canvas:view}),s=new T.Scene(),cam=new T.PerspectiveCamera(53,1,.08,135)
s.fog=new T.FogExp2(0xffceac,.015)
const sun=new T.DirectionalLight(0xffda9a,2.25);sun.position.set(7,9,-6);s.add(sun,new T.HemisphereLight(0xfff2e0,0xa5a7dc,1.78))
function group(p,x=0,y=0,z=0){let g=new T.Group;p.add(g);g.position.set(x,y,z);return g}
let mats={},cube=new T.BoxGeometry(),ball=new T.SphereGeometry(.5,16,12),soft=new T.RoundedBoxGeometry(1,1,1,2,.21)
function m(p,color,x,y,z,w,h,d,shape=cube){
 let o=new T.Mesh(shape,mats[color]??=new T.MeshStandardMaterial({color,roughness:.76}));o.scale.set(w,h,d);o.position.set(x,y,z);p.add(o);return o}
function batch(p){
 p.updateMatrixWorld(true)
 let chunks=[]
 p.traverse(a=>{if(!a.isMesh)return
 let g=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone()
 g.applyMatrix4(a.matrixWorld);let col=new Float32Array(g.attributes.position.count*3)
 for(let j=0;j<col.length;j+=3)a.material.color.toArray(col,j)
 g.setAttribute('color',new T.BufferAttribute(col,3));chunks.push(g)})
 p.clear();p.add(new T.Mesh(T.mergeGeometries(chunks),new T.MeshStandardMaterial({vertexColors:true})))}
const ink=0x182335,steel=0x536072,cream=0xffe7bd,yellow=0xffae12,red=0xde4226,glass=0x224260
let decks=[]
for(let j=0;j<5;j++){
 let p=group(s);decks.push(p)
 m(p,0x635d64,0,-.22,0,10,.42,24)
 for(let i=-1;i<=1;i++){
 for(let k=-12;k<12;k+=1.2)m(p,0x453d46,i*3,.001,k,2.22,.035,.27)
 for(let a of [-1,1]){
 m(p,ink,3*i+a*.73,.057,0,.17,.12,24)
 m(p,0xc4ac94,3*i+a*.73,.126,0,.12,.022,24)}
 }
 for(let a of [-1,1]){
 m(p,cream,4.85*a,.1,0,.45,.35,24)
 for(let y of [.55,1.06])m(p,steel,4.9*a,y,0,.12,.11,24)
 for(let k=-12;k<12;k+=3)m(p,ink,4.9*a,.65,k,.09,1,.09)
 m(p,ink,5*a,3.9,0,.18,8,.22);m(p,steel,3.6*a,7.45,0,3,.1,.12)
 m(p,ink,3.3*a,7.35,0,.04,.04,24)
 m(p,ink,4*a,6.6,0,.1,2.55,.11).rotation.z=-a*.86
 m(p,cream,4.98*a,2,0,.22,1,.26)
 for(let x of [3.5,4.1])m(p,ink,x*a,7.75,0,.1,.48,.1)
 for(let k=-10;k<12;k+=5){
 let x=a*(8+Math.random()*4),h=2+Math.random()*10
 if(a===1&&j%3)continue
 m(p,[0xf6b589,0xe7c4ac,0x9faabd,0xe28557][Math.floor(Math.random()*4)],x,h/2-5,k,5,h+10,4.8)
 m(p,red,x,h,k,5.4,.32,5)
 m(p,cream,x,h+.5,k,1.5,1.2,1.5)
 for(let y=1;y<h-1;y+=2.5){
 for(let z of [-1.3,0,1.3]){
 m(p,glass,x-a*2.51,y,k+z,.09,1.5,.91)
 m(p,cream,x-a*2.6,y+.75,k+z,.32,.08,1)}
 m(p,cream,x-a*2.9,y-.78,k,1,.12,4.3)
 m(p,steel,x-a*3.3,y-.24,k,.05,.08,4.3)
 }
 for(let t=0;t<4;t++)m(p,0x306151,x-a*2.6,Math.random()*2,k+t*.65,1.7,2,1.7,ball)
 }}
 batch(p)}
let train=group(s)
for(let i=0;i<4;i++){
 let z=i*14
 m(train,red,0,2,z,3.4,3.85,13.93);m(train,ink,0,4,z,3.35,.28,13.88)
 m(train,cream,0,1.48,z,3.48,.22,13.9)
 for(let k=-6;k<7;k+=2){
 m(train,cream,-1.71,2.67,z+k,.06,1.5,1.78)
 m(train,glass,-1.76,2.67,z+k,.06,1.35,1.63)
 m(train,ink,-1.8,2.67,z+k,.05,1.4,.07)}
 m(train,glass,0,2.75,z+7,3.1,1.56,.08)
 for(let x of [-1,1])m(train,cream,x,1,z+7,.46,.32,.1)
}batch(train)
const rider=group(s),body=group(rider,0,1.18,0),head=group(body,0,.86,-.11)
m(rider,ink,0,.25,0,.53,.16,1.68,soft);m(rider,0x42ffff,0,.21,.1,.47,.11,1.63,soft)
for(let a of [-1,1]){
 m(rider,ink,.14*a,.77,a*.24,.28,.93,.32,soft).rotation.x=-.16*a
 m(rider,cream,.14*a,.42,a*.28,.28,.24,.53,soft)
 m(rider,red,.14*a,.48,a*.28,.29,.09,.36,soft)
 m(body,yellow,.4*a,.22,0,.29,.68,.34,soft).rotation.z=.42*a
 m(body,ink,.57*a,-.1,0,.19,.25,.23,soft)
 m(head,yellow,.297*a,0,0,.105,.26,.25,ball)}
m(body,yellow,0,.26,0,.73,.81,.55,soft)
m(body,0xf0810e,0,.57,.11,.71,.34,.61,ball)
m(head,ink,0,0,0,.61,.64,.61,ball)
for(let j=0;j<9;j++)m(head,0x261e26,Math.sin(j*4)*.2,.18+Math.cos(j)*.065,Math.cos(j*4)*.2,.28,.31,.27,ball)
m(body,ink,0,.24,.31,.54,.68,.26,soft)
m(body,steel,0,.12,.44,.46,.23,.09,soft)
m(body,cream,0,.41,.455,.18,.18,.02,ball)
m(body,red,0,.41,.47,.12,.12,.02,ball)
body.rotation.x=-.23
let shadow=m(s,ink,0,.15,0,.98,.035,2,ball);shadow.material=new T.MeshBasicMaterial({transparent:true,opacity:.55,color:0x101329})
const gates=group(s)
for(let i=-1;i<=1;i++){
 let x=i*3,col=[0x48e3ec,0xffbd38,0xff714c][i+1]
 for(let a of [-1,1]){
 m(gates,ink,x+a*1.4,1.8,0,.15,3.6,.25)
 m(gates,col,x+a*1.4,1.8,.14,.09,3.6,.04)}
 m(gates,col,x,3.6,0,2.95,.15,.26)
 let c=document.createElement('canvas');c.width=c.height=128
 let ctx=c.getContext('2d');ctx.fillStyle='#101e33';ctx.fillRect(0,0,128,128);ctx.fillStyle='#'+col.toString(16);ctx.font='bold 100px Arial';ctx.textAlign='center';ctx.fillText('ABC'[i+1],64,100)
 let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
 let o=m(gates,ink,x,3.58,.16,1,1,.1);o.material=new T.MeshBasicMaterial({map:tex})}
let last=0,dist=0,lane=0,go=0,active=false,finish,frame,small
function resize(){let w=innerWidth,h=innerHeight;small=w/h<.9;r.setPixelRatio(Math.min(devicePixelRatio,1.6));r.setSize(w,h,false);cam.aspect=w/h;cam.fov=small?66:53;cam.updateProjectionMatrix()}
resize();addEventListener('resize',resize)
function loop(t){
 if(!active)return
 let dt=Math.min(.05,(t-last)/1000);last=t
 let fly=go?Math.min(1,(t-go)/1080):0
 dist+=dt*(go?18:0)
 decks.forEach((p,i)=>p.position.z=(dist+24*i)%120-96)
 train.position.set(7.35,0,(dist*1.95+75)%210-152)
 gates.position.z=-(small?10:8)+fly*17
 let dx=lane*3-rider.position.x
 rider.position.x+=dx*(1-Math.exp(-dt*9));shadow.position.x=rider.position.x
 rider.rotation.z=-.13*dx;rider.rotation.y=-.12*dx
 rider.position.y=go?(.05*Math.sin(t*.005)+.2*Math.sin(Math.PI*fly)):0;body.rotation.z=go?.04*Math.sin(t*.003):0
 cam.position.set(rider.position.x*.48,small?3.25:3.05,small?6.5:5.6)
 cam.lookAt(cam.position.x*.58,1.52,-5)
 r.render(s,cam)
 if(fly===1){go=0;finish()}
 if(active)frame=requestAnimationFrame(loop)}
return {start(){if(!active){active=true;last=performance.now();frame=requestAnimationFrame(loop)}},move(n){lane=n},dash(cb){go=performance.now();finish=cb},stop(){active=false;go=0;cancelAnimationFrame(frame)}}}
