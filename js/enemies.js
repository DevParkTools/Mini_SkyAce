'use strict';
function spawn(kind,x,y,o){
 const oo=o||{};
 let e=null;
 for(let i=0;i<MAXE;i++){if(!EN[i].a){e=EN[i];break;}}
 if(!e)return null;
 e.a=true;e.kind=kind;e.x=x;e.y=y;e.px=x;e.py=y;e.sx=x;e.vx=0;e.vy=0;e.age=0;e.fl=0;e.rot=PI;e.st=0;e.aux=0;e.aux2=0;e.bn=0;e.zt=1;e.ph=rand(0,TAU);e.sm=0;e.boss=false;e.cdc=0;e.parts=null;e.pa=0;e.bd=null;
 e.drop=oo.drop||null;e.car=!!oo.drop;e.bh=0;e.rate=3;e.sp=0;e.hp=1;e.sc=0;
 const st=stage;
 switch(kind){
  case 0:e.hw=15;e.hh=15;e.hp=2+(st>3?1:0)+(e.car?1:0);e.sc=100;e.vy=125+st*8;e.bh=oo.bh||0;e.f=2.2;e.amp=70;e.rate=3.4;e.spr=e.car?sprRed:sprGreen;break;
  case 1:e.hw=17;e.hh=17;e.hp=4+(st>2?1:0)+(e.car?1:0);e.sc=200;e.vy=105+st*6;e.vx=(x<W/2?1:-1)*115;e.bh=2;e.rate=2.6;e.spr=e.car?sprRed:sprGray;break;
  case 2:e.hw=15;e.hh=15;e.hp=2+(e.car?1:0);e.sc=150;e.bh=3;e.sp=210+st*6;e.rate=2.4;e.spr=e.car?sprRed:sprGreen;e.dir=oo.dir||1;e.ang=e.dir>0?.3:PI-.3;e.turn=e.dir;break;
  case 3:e.hw=44;e.hh=34;e.hp=14+st*3;e.sc=800;e.bh=4;e.vy=90;e.vx=(Math.random()<.5?1:-1)*55;e.ty=120+rand(0,50);e.rate=1.8;e.spr=sprBomber;break;
  case 4:e.hw=24;e.hh=58;e.hp=18+st*3;e.sc=1000;e.bh=5;e.vy=58;e.vx=rand(-14,14);e.rate=1.7;e.spr=sprShip;break;
  case 5:e.hw=14;e.hh=14;e.hp=2;e.sc=150;e.bh=6;e.vy=140;e.spr=sprDark;e.ang=PI/2;break;
  case 7:e.hw=22;e.hh=22;e.hp=8+st*2;e.sc=300;e.bh=8;e.rate=2.2;e.spr=sprGun;break;
  case 8:e.hw=22;e.hh=28;e.hp=10+st*2;e.sc=500;e.bh=8;e.vx=(Math.random()<.5?1:-1)*30;e.rate=2.0;e.spr=sprTank;break;
  default:break;
 }
 e.hp=Math.max(1,Math.round(e.hp*DH[SV.set.dif]));
 e.mhp=e.hp;e.bt=rand(.5,1.4);
 return e;
}
function spawnBoss(){
 const n=Math.min(stage,8)-1,bd=BD[n],bm=DH[SV.set.dif]*PL[P.pl].bm,ph2=Math.round(bd.ph*bm);
 const e=spawn(6,W/2,-bd.hh-40,null);
 if(!e)return;
 e.boss=true;e.bd=bd;e.hw=bd.hw;e.hh=bd.hh;e.mhp=e.hp=Math.round(bd.hp*bm);e.sc=10000*(n+1);e.bh=7;e.spr=BSP[n];e.st=0;e.ba=0;e.pp=-1;e.aux2=0;e.drop=null;
 e.parts=[];e.pa=bd.parts.length;e.tot=e.hp;
 for(let i=0;i<bd.parts.length;i++){
  const q=bd.parts[i];
  e.parts.push({ox:q[0],oy:q[1],hw:q[2],hh:q[3],hp:ph2,mhp:ph2,alive:true,fl:0,t:rand(.6,1.6)});
  e.tot+=ph2;
 }
 for(let k=0;k<4;k++)e.tm[k]=1;
 bossRef=e;banT=0;
}
function item(k,x,y){
 for(let i=0;i<MAXIT;i++){
  const t=IT[i];
  if(!t.a){t.a=true;t.k=k;t.x=x;t.y=y;t.vx=rand(-60,60);t.vy=-120;t.t=0;return;}
 }
}
function addScore(n){
 score+=n;
 if(score>=nextLife){if(P.lives<6)P.lives++;nextLife+=120000;sPick('L');}
 if(score>SV.hi)SV.hi=score;
}
function hitPart(e,p,d){
 p.hp-=d;p.fl=.07;
 if(p.hp<=0){
  p.alive=false;e.pa--;
  boom(e.x+p.ox,e.y+p.oy,2);sBoom(false);addScore(1500);shake=Math.max(shake,8);
  if(e.pa===0){clearEB();flashA=.5;}
 }
}
function bossHit(b,e,bw){
 for(let i=0;i<e.parts.length;i++){
  const p=e.parts[i];
  if(!p.alive)continue;
  if(Math.abs(b.x-(e.x+p.ox))<p.hw+bw&&Math.abs(b.y-(e.y+p.oy))<p.hh+4){hitPart(e,p,b.d);return 1;}
 }
 if(Math.abs(b.x-e.x)<e.hw+bw&&Math.abs(b.y-e.y)<e.hh+4){
  if(e.pa>0)return 0;
  e.hp-=b.d;e.fl=.07;
  if(e.hp<=0)kill(e);
  return 1;
 }
 return 0;
}
function dmg(e,d){
 if(!e.a||(e.boss&&e.st===2))return;
 if(e.boss&&e.pa>0){
  for(let i=0;i<e.parts.length;i++){const p=e.parts[i];if(p.alive)hitPart(e,p,d*.8);}
  return;
 }
 e.hp-=d;e.fl=.07;
 if(e.hp<=0)kill(e);
}
function kill(e){
 if(e.boss){
  e.st=2;e.aux=0;e.bt=0;e.hp=0;clearEB();P.inv=Math.max(P.inv,8);sBoom(true);shake=14;
  return;
 }
 e.a=false;
 const sz=(e.kind===3||e.kind===4)?2:(e.hw>14?1:0);
 boom(e.x,e.y,sz);sBoom(sz>=2);
 addScore(e.sc);
 if(e.drop)item(e.drop,e.x,e.y);else if(Math.random()<.14)item('M',e.x,e.y);
 if(sz>=2)shake=Math.max(shake,6);
}
function finishBoss(e){
 e.a=false;bossRef=null;
 boom(e.x,e.y,3);boom(e.x-50,e.y+10,2);boom(e.x+50,e.y+10,2);
 sBoom(true);shake=20;flashA=1;vib(200);
 addScore(e.sc);
 for(let i=0;i<6;i++)item('M',e.x+rand(-60,60),e.y+rand(-30,30));
 item('B',e.x,e.y);item('P',e.x+30,e.y);
 clearBonus=P.bombs*1000+stage*5000;
 addScore(clearBonus);
 SV.coins+=50*stage;
 phase='clear';clearT=0;sClear();save();slowT=1.4;
}
function hitPlayer(){
 if(!P.alive||P.inv>0||P.entering)return;
 P.alive=false;
 boom(P.x,P.y,2);sBoom(true);sDie();shake=14;vib(150);
 P.power=Math.max(1,P.power-1);P.bombs=Math.max(P.bombs,2);P.ch=0;P.cg=false;
 clearEB();bombT=0;
 if(VS)P.lives=4;
 if(P.lives>0){P.lives--;P.rt=1.3;P.final=false;}
 else{P.final=true;P.rt=1.8;}
}
function bomb(){
 if(mode!=='play'||!P.alive||P.entering||P.bombs<=0||bombT>0)return;
 const bt=PL[P.pl].bt;
 P.ch=0;P.cg=false;P.bombs--;bombT=[1.8,2.2,1.5,2.0][bt];bombTick=0;P.inv=Math.max(P.inv,bombT+.6);shake=10;flashA=.9;carpetY=P.y;
 sBomb(bt);clearEB();vib(120);
 if(bt===0){pt(3,P.x,P.y,1000,0,.8,10);pt(3,P.x,P.y,800,0,1.0,10);pt(5,P.x,P.y,0,0,.5,320);}
 else if(bt===2){for(let i=0;i<16;i++)pbul(P.x+rand(-30,30),P.y-10,rand(-1.3,1.3),rand(200,320),10,true,0,1,0);}
}
function bombUpdate(dt){
 bombT-=dt;bombTick-=dt;
 clearEB();
 const bt=PL[P.pl].bt;
 if(bt===0){
  if(bombTick<=0){bombTick=.12;for(let j=0;j<MAXE;j++){const e=EN[j];if(e.a&&e.y>-20)dmg(e,e.boss?5:9);}shake=Math.max(shake,5);}
  pt(0,rand(0,W),rand(0,H*.75),0,40,.5,rand(80,150));
  pt(0,rand(0,W),rand(0,H*.75),0,40,.5,rand(80,150));
 }else if(bt===1){
  if(bombTick<=0){
   bombTick=.06;
   for(let j=0;j<MAXE;j++){const e=EN[j];if(e.a&&e.y<P.y+20&&e.y>-30&&Math.abs(e.x-P.x)<70+e.hw)dmg(e,e.boss?3:6);}
  }
  pt(0,P.x+rand(-60,60),rand(0,Math.max(10,P.y)),0,-200,.35,rand(30,60));
  shake=Math.max(shake,4);
 }else if(bt===2){
  pt(0,P.x+rand(-40,40),P.y-20,rand(-80,80),-100,.4,rand(20,40));
 }else{
  carpetY-=700*dt;
  if(bombTick<=0){
   bombTick=.1;
   for(let j=0;j<MAXE;j++){const e=EN[j];if(e.a&&e.y>-30&&Math.abs(e.y-carpetY)<e.hh+55)dmg(e,e.boss?6:12);}
  }
  for(let i=0;i<3;i++)pt(0,rand(20,W-20),carpetY+rand(-20,20),0,30,.5,rand(60,110));
  shake=Math.max(shake,6);
 }
}
