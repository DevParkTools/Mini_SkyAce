'use strict';
function homing(b,dt){
 let best=null,bd=1e9;
 for(let j=0;j<MAXE;j++){
  const e=EN[j];
  if(!e.a||e.y<-10||(e.boss&&e.st===2))continue;
  const dx=e.x-b.x,dy=e.y-b.y,d=dx*dx+dy*dy;
  if(d<bd){bd=d;best=e;}
 }
 let h=Math.atan2(b.vy,b.vx);
 if(best){
  let t=Math.atan2(best.y-b.y,best.x-b.x)-h;
  t=((t+PI)%TAU+TAU)%TAU-PI;
  h+=clamp(t,-7*dt,7*dt);
 }
 b.sp=Math.min(640,b.sp+700*dt);
 b.vx=Math.cos(h)*b.sp;b.vy=Math.sin(h)*b.sp;
 b.tt-=dt;
 if(b.tt<=0){b.tt=.035;pt(1,b.x,b.y+6,rand(-10,10),30,.4,10);}
}
function updPB(dt){
 for(let i=0;i<MAXPB;i++){
  const b=PB[i];
  if(!b.a)continue;
  if(b.m)homing(b,dt);
  b.x+=b.vx*dt;b.y+=b.vy*dt;
  if(b.y<-120||b.y>H+40||b.x<-40||b.x>W+40){b.a=false;continue;}
  if(b.c){
   for(let q=0;q<MAXEB;q++){
    const eb=EB[q];
    if(eb.a&&Math.abs(eb.x-b.x)<b.w+6&&Math.abs(eb.y-b.y)<70){eb.a=false;pt(2,eb.x,eb.y,rand(-60,60),rand(-60,60),.2,1);}
   }
   if(Math.random()<.5)pt(0,b.x+rand(-b.w*.5,b.w*.5),b.y+40,0,60,.25,rand(16,30));
  }
  const bw=b.c?b.w:(b.m?3:2+b.k*1.5);
  for(let j=0;j<MAXE;j++){
   const e=EN[j];
   if(!e.a||(e.boss&&e.st===2)||j===b.last)continue;
   if(e.y+e.hh<0)continue;
   if(b.c&&e.cdc>0)continue;
   let r=0;
   if(e.boss)r=bossHit(b,e,bw);
   else if(Math.abs(b.x-e.x)<e.hw+bw&&Math.abs(b.y-e.y)<e.hh+(b.c?30:4))r=1;
   if(r===0)continue;
   if(b.c)e.cdc=.09;
   else if(b.m){b.a=false;boom(b.x,b.y,0);sBoom(false);}
   else{
    if(b.p>0){b.p--;b.last=j;}else b.a=false;
    pt(2,b.x,b.y,rand(-60,60),rand(-120,-40),.2,1);
   }
   if(r===1&&!e.boss){e.hp-=b.d;e.fl=.07;if(e.hp<=0)kill(e);}
   sHit();
   if(!b.a)break;
  }
 }
}
function updEB(dt){
 const can=P.alive&&P.inv<=0&&!P.entering;
 for(let i=0;i<MAXEB;i++){
  const b=EB[i];
  if(!b.a)continue;
  b.x+=b.vx*dt;b.y+=b.vy*dt;
  if(b.x<-30||b.x>W+30||b.y<-30||b.y>H+30){b.a=false;continue;}
  if(can&&P.alive){
   const dx=b.x-P.x,dy=b.y-P.y,r=b.r+P.hr;
   if(dx*dx+dy*dy<r*r){b.a=false;hitPlayer();}
  }
 }
}
function pickup(t){
 sPick(t.k);
 if(t.k==='P'){if(P.power<5)P.power++;else addScore(2000);}
 else if(t.k==='B'){if(P.bombs<6)P.bombs++;else addScore(2000);}
 else if(t.k==='L'){if(P.lives<6)P.lives++;else addScore(5000);}
 else{mc++;const v=Math.min(3000,100+mc*100);addScore(v);SV.coins+=10;pop(String(v),t.x,t.y-14);}
 pt(5,t.x,t.y,0,0,.25,50);
}
function updItems(dt){
 for(let i=0;i<MAXIT;i++){
  const t=IT[i];
  if(!t.a)continue;
  t.t+=dt;
  t.vy+=140*dt;if(t.vy>80)t.vy=80;
  if(P.alive&&!P.entering){
   const dx=P.x-t.x,dy=P.y-t.y,d2=dx*dx+dy*dy;
   if(d2<14400){const d=Math.sqrt(d2)+.01;t.x+=dx/d*320*dt;t.y+=dy/d*320*dt;}
  }
  t.x+=t.vx*dt;t.y+=t.vy*dt;
  if(t.x<20){t.x=20;t.vx=Math.abs(t.vx);}
  if(t.x>W-20){t.x=W-20;t.vx=-Math.abs(t.vx);}
  if(t.y>H+30){if(t.k==='M')mc=0;t.a=false;continue;}
  if(P.alive&&Math.abs(P.x-t.x)<30&&Math.abs(P.y-t.y)<30){pickup(t);t.a=false;}
 }
}
