'use strict';
function enemyShoot(e){
 const s=bs();
 const a=aimAng(e.x,e.y+10);
 switch(e.kind){
  case 0:ebul(e.x,e.y+14,a,185*s);if(diff()>1.5){ebul(e.x,e.y+14,a+.22,170*s);ebul(e.x,e.y+14,a-.22,170*s);}break;
  case 1:for(let i=-1;i<=1;i++)ebul(e.x,e.y+14,a+i*.28,175*s);break;
  case 2:ebul(e.x,e.y,a,200*s);if(diff()>1.4){ebul(e.x,e.y,a+.18,200*s);ebul(e.x,e.y,a-.18,200*s);}break;
  case 3:for(let i=-2;i<=2;i++)ebul(e.x,e.y+30,a+i*.26,165*s);break;
  case 4:ebul(e.x,e.y-29,aimAng(e.x,e.y-29),190*s);ebul(e.x,e.y+36,aimAng(e.x,e.y+36),190*s);break;
  case 7:ebul(e.x,e.y,a,175*s);ebul(e.x,e.y,a+.3,175*s);ebul(e.x,e.y,a-.3,175*s);break;
  case 8:ebul(e.x,e.y,a,200*s);ebul(e.x,e.y,a+.15,200*s);break;
  default:break;
 }
}
function bossFire(e,k,a,b,c){
 const s=bs(),x=e.x,y=e.y+e.hh*.7;
 switch(k){
  case 0:{const a0=aimAng(x,y);for(let i=0;i<a;i++)ebul(x,y,a0+(i-(a-1)/2)*c,b*s);break;}
  case 1:{const o=rand(0,TAU);for(let i=0;i<a;i++)ebul(x,e.y,o+i*TAU/a,b*s,c);break;}
  case 2:e.ba+=c;for(let i=0;i<a;i++)ebul(x,e.y,e.ba+i*TAU/a,b*s);break;
  case 3:{const a0=aimAng(x,y);for(let i=0;i<a;i++)ebul(x,y,a0,(b+i*28)*s);break;}
  case 4:for(let i=0;i<a;i++)ebul(rand(14,W-14),-8,PI/2,(b+rand(-20,20))*s);break;
  case 5:{const n=Math.ceil(W/34),gp=1+Math.floor(Math.random()*(n-3));for(let i=0;i<n;i++){if(i===gp||i===gp+1)continue;ebul(i*34+17,y,PI/2,b*s);}break;}
  case 6:
   if(activeNonBoss()<5){
    const sx=Math.random()<.5?60:W-60;
    if(a===0)spawn(0,sx,-30,{bh:c});
    else if(a===8)spawn(8,rand(80,W-80),-40,null);
    else spawn(a,sx,-30,null);
   }
   break;
  default:ebul(x,y,PI/2+Math.sin(e.aux2*c)*.9,b*s);
 }
}
function partFire(e,p,k){
 const s=bs(),x=e.x+p.ox,y=e.y+p.oy,a0=aimAng(x,y);
 if(k===0)ebul(x,y,a0,200*s);
 else if(k===1){for(let i=-1;i<=1;i++)ebul(x,y,a0+i*.24,180*s);}
 else if(k===2){ebul(x-6,y,a0,210*s);ebul(x+6,y,a0,210*s);}
 else{for(let i=0;i<8;i++)ebul(x,y,i*TAU/8+e.aux2,130*s);}
}
function bossUpdate(e,dt){
 if(e.st===2){
  e.aux+=dt;e.bt-=dt;
  if(e.bt<=0){e.bt=.09;boom(e.x+rand(-e.hw*.9,e.hw*.9),e.y+rand(-e.hh*.9,e.hh*.9),Math.random()<.3?2:1);sBoom(false);shake=Math.max(shake,8);}
  if(e.aux>2.4)finishBoss(e);
  return;
 }
 const bd=e.bd;
 for(let i=0;i<e.parts.length;i++){const p=e.parts[i];if(p.fl>0)p.fl-=dt;}
 if(e.st===0){
  e.y+=100*dt;
  if(e.y>=bd.ty){e.y=bd.ty;e.st=1;e.aux2=0;}
  return;
 }
 e.aux2+=dt;
 const t=e.aux2;
 const ph=e.pa>0?0:(e.hp>e.mhp*.45?1:2);
 if(ph!==e.pp){
  if(e.pp>=0){e.fl=.5;boom(e.x,e.y,2);shake=10;sBoom(true);clearEB();}
  e.pp=ph;
  for(let k=0;k<4;k++)e.tm[k]=.8+k*.3;
  if(ph>0&&bd.esc){spawn(1,70,-30,null);spawn(1,W-70,-30,null);}
 }
 const amp=Math.max(12,W/2-e.hw-12);
 let tx=W/2,ty=bd.ty;
 switch(bd.mv){
  case 0:tx=W/2+Math.sin(t*.55)*amp;ty=bd.ty+Math.sin(t*.9)*10;break;
  case 1:tx=W/2+Math.sin(t*1.0)*amp;ty=bd.ty+Math.sin(t*1.7)*16;break;
  case 2:{
   const c=t%7;
   if(c>5){ty=bd.ty+200*Math.sin((c-5)/2*PI);tx=e.x+(P.x-e.x)*.4;}
   else tx=W/2+Math.sin(t*.7)*amp;
   break;
  }
  case 3:tx=W/2+Math.sin(t*.3)*30;ty=bd.ty+Math.sin(t*.8)*6;break;
  default:tx=W/2+Math.cos(t*.6)*amp;ty=bd.ty+Math.sin(t*1.2)*30;
 }
 e.x+=(tx-e.x)*Math.min(1,dt*2.2);
 e.y+=(ty-e.y)*Math.min(1,dt*(bd.mv===2?6:3));
 e.x=clamp(e.x,e.hw*.6,W-e.hw*.6);
 const at=bd.at[ph],dm=Math.min(2.1,diff());
 for(let k=0;k<at.length;k++){
  e.tm[k]-=dt;
  if(e.tm[k]<=0){const a=at[k];e.tm[k]=a[1]/dm;bossFire(e,a[0],a[2],a[3],a[4]);}
 }
 for(let i=0;i<e.parts.length;i++){
  const p=e.parts[i];
  if(!p.alive)continue;
  p.t-=dt;
  if(p.t<=0){p.t=bd.pr*rand(.9,1.2)/dm;partFire(e,p,bd.pk);}
 }
 if(ph>=1){
  e.sm-=dt;
  if(e.sm<=0){e.sm=.07;pt(1,e.x+rand(-e.hw*.8,e.hw*.8),e.y+rand(-e.hh*.4,e.hh*.5),0,50,.7,rand(20,34));if(ph===2)pt(0,e.x+rand(-e.hw*.8,e.hw*.8),e.y+rand(-e.hh*.4,e.hh*.5),0,40,.4,rand(20,34));}
 }
}
