'use strict';
function inCircle(x,y,cx,cy,r){const dx=x-cx,dy=y-cy;return dx*dx+dy*dy<=r*r;}
let ptrId=null,lpx=0,lpy=0,swX=0;
function isMenu(){return mode==='shop'||mode==='title'||mode==='select'||mode==='options'||mode==='rank'||mode==='pause'||mode==='over';}
cv.addEventListener('pointerdown',(e)=>{
 e.preventDefault();
 initAudio();
 const x=e.clientX,y=e.clientY;
 if(inCircle(x,y,UI.mx,UI.my,UI.mr+6)){toggleMute();return;}
 if((mode==='play'||mode==='pause')&&inCircle(x,y,UI.px,UI.py,UI.pr+8)){if(mode==='pause')sOk();togglePause();return;}
 const lx=(x-ox)/sc,ly=(y-oy)/sc;
 if(mode==='cont'){continueGame();return;}
 if(mode==='ending'){if(endT>3)gameOver(true);return;}
 if(isMenu()){
  const i=hitItem(lx,ly);
  if(i>=0){press(i,lx);return;}
  if(mode==='select'&&ptrId===null){ptrId=e.pointerId;swX=x;}
  return;
 }
 if(mode!=='play')return;
 if(inCircle(x,y,UI.bx,UI.by,UI.br+10)){bomb();return;}
 if(chPtr===null&&inCircle(x,y,UI.cx,UI.cy,UI.cr+10)){chBtn=true;chPtr=e.pointerId;try{cv.setPointerCapture(e.pointerId);}catch(err){}return;}
 if(ptrId===null){
  ptrId=e.pointerId;lpx=x;lpy=y;
  try{cv.setPointerCapture(e.pointerId);}catch(err){}
 }
},{passive:false});
cv.addEventListener('pointermove',(e)=>{
 if(ptrId===null&&isMenu()&&e.pointerType==='mouse'){
  const i=hitItem((e.clientX-ox)/sc,(e.clientY-oy)/sc);
  if(i>=0&&i!==focus)focus=i;
  return;
 }
 if(e.pointerId!==ptrId)return;
 if(mode==='play'&&P.alive&&!P.entering){
  const m=PL[P.pl].sens*SV.set.sens/5*(P.cg?.7:1)*upSpd;
  P.x+=(e.clientX-lpx)/sc*m;
  P.y+=(e.clientY-lpy)/sc*m;
 }
 lpx=e.clientX;lpy=e.clientY;
});
const endPtr=(e)=>{
 if(e.pointerId===chPtr){chBtn=false;chPtr=null;return;}
 if(e.pointerId!==ptrId)return;
 if(mode==='select'){const d=e.clientX-swX;if(Math.abs(d)>40)viewMove(d<0?1:-1);}
 ptrId=null;
};
cv.addEventListener('pointerup',endPtr);
cv.addEventListener('pointercancel',(e)=>{if(e.pointerId===chPtr){chBtn=false;chPtr=null;}if(e.pointerId===ptrId)ptrId=null;});
cv.addEventListener('contextmenu',(e)=>e.preventDefault());
document.addEventListener('gesturestart',(e)=>e.preventDefault());
function navKey(k){
 if(mode==='select'){
  if(k==='ArrowLeft'||k==='KeyA')viewMove(-1);
  else if(k==='ArrowRight'||k==='KeyD')viewMove(1);
  else if(k==='ArrowUp')stageMove(1);
  else if(k==='ArrowDown')stageMove(-1);
  else if(k==='Enter'||k==='Space')press(3);
  else if(k==='Escape')press(0);
  return;
 }
 const a=items();
 const n=a.length;
 if(!n)return;
 if(focus>=n)focus=n-1;
 if(k==='ArrowUp'||k==='KeyW'){focus=(focus+n-1)%n;sMenu();}
 else if(k==='ArrowDown'||k==='KeyS'){focus=(focus+1)%n;sMenu();}
 else if((k==='ArrowLeft'||k==='ArrowRight')&&a[focus]&&a[focus].adj)a[focus].adj(k==='ArrowLeft'?-1:1);
 else if(k==='Enter'||k==='Space'){
  const it=a[focus];
  if(it&&it.adj)it.adj(1);else press(focus);
 }
 else if(k==='Escape'){
  if(mode==='options'||mode==='rank'||mode==='shop'){sBack();go('title');}
  else if(mode==='pause')togglePause();
 }
}
window.addEventListener('keydown',(e)=>{
 const k=e.code;
 if(k==='ArrowUp'||k==='ArrowDown'||k==='ArrowLeft'||k==='ArrowRight'||k==='Space')e.preventDefault();
 initAudio();
 keys[k]=true;
 if(e.repeat)return;
 if(k==='KeyM'){toggleMute();return;}
 if(k==='KeyF'){toggleFs();return;}
 if(mode==='play'){
  if(k==='Space'||k==='KeyB')bomb();
  else if(k==='KeyP'||k==='Escape')togglePause();
  return;
 }
 if(mode==='ending'){if(endT>3&&(k==='Enter'||k==='Space'))gameOver(true);return;}
 if(mode==='cont'){if(k==='Enter'||k==='Space'||k==='KeyZ')continueGame();return;}
 if(mode==='pause'&&k==='KeyP'){togglePause();return;}
 navKey(k);
});
window.addEventListener('keyup',(e)=>{keys[e.code]=false;});
window.addEventListener('blur',()=>{if(mode==='play'&&!VS)togglePause();ptrId=null;chBtn=false;chPtr=null;save();});
window.addEventListener('beforeunload',save);
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(mode==='play'&&!VS)togglePause();save();}});
window.addEventListener('resize',resize);
window.addEventListener('orientationchange',()=>{setTimeout(resize,200);});
