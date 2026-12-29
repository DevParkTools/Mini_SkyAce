'use strict';
function pt(tp,x,y,vx,vy,l,sz){
 if(fxQ<1&&(tp===0||tp===1||tp===4)&&Math.random()>fxQ)return;
 for(let i=0;i<MAXPT;i++){
  const p=PT[i];
  if(!p.a){p.a=true;p.tp=tp;p.x=x;p.y=y;p.vx=vx;p.vy=vy;p.l=l;p.m=l;p.sz=sz;p.r=rand(0,TAU);p.vr=rand(-6,6);return;}
 }
}
function boom(x,y,size){
 const n=3+size*4;
 pt(6,x,y,0,bgSpd*.3,.55+size*.12,70+size*55);
 pt(5,x,y,0,0,.25,40+size*30);
 pt(3,x,y,60+size*40,0,.45,10);
 for(let i=0;i<n;i++){const a=rand(0,TAU),s=rand(20,90+size*50);pt(0,x+rand(-6,6),y+rand(-6,6),Math.cos(a)*s,Math.sin(a)*s+bgSpd*.3,rand(.35,.8),rand(14,26+size*14));}
 for(let i=0;i<4+size*3;i++){const a=rand(0,TAU),s=rand(60,220+size*60);pt(2,x,y,Math.cos(a)*s,Math.sin(a)*s,rand(.25,.55),1);}
 for(let i=0;i<3+size*2;i++){const a=rand(0,TAU),s=rand(30,110);pt(1,x,y,Math.cos(a)*s,Math.sin(a)*s,rand(.7,1.4),rand(20,34+size*10));}
 for(let i=0;i<2+size*2;i++){const a=rand(0,TAU),s=rand(60,170);pt(4,x,y,Math.cos(a)*s,Math.sin(a)*s-60,rand(.6,1.1),rand(2,4));}
}
function updPT(dt){
 for(let i=0;i<MAXPT;i++){
  const p=PT[i];if(!p.a)continue;
  p.l-=dt;
  if(p.l<=0){p.a=false;continue;}
  p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;
  if(p.tp===0||p.tp===1){const d=Math.max(0,1-dt*1.6);p.vx*=d;p.vy*=d;}
  if(p.tp===4)p.vy+=180*dt;
 }
}

function updPops(dt){for(let i=0;i<12;i++){const p=POP[i];if(!p.a)continue;p.t+=dt;p.y-=30*dt;if(p.t>.9)p.a=false;}}
function pop(s,x,y){for(let i=0;i<12;i++){const p=POP[i];if(!p.a){p.a=true;p.s=s;p.x=x;p.y=y;p.t=0;return;}}}
function ebul(x,y,ang,sp,big){
 for(let i=0;i<MAXEB;i++){
  const b=EB[i];
  if(!b.a){b.a=true;b.x=x;b.y=y;b.vx=Math.cos(ang)*sp;b.vy=Math.sin(ang)*sp;b.big=big||0;b.r=big?7:4.2;return b;}
 }
 return null;
}
