'use strict';
function aimAng(x,y){return Math.atan2(P.y-y,P.x-x);}
function clearEB(){for(let i=0;i<MAXEB;i++)EB[i].a=false;}
function pbul(x,y,ang,sp,d,m,s,k,p){
 for(let i=0;i<MAXPB;i++){
  const b=PB[i];
  if(!b.a){b.a=true;b.x=x;b.y=y;b.ang=ang;b.vx=Math.sin(ang)*sp;b.vy=-Math.cos(ang)*sp;b.d=d;b.m=m;b.sp=sp;b.tt=0;b.s=s;b.k=k;b.p=p;b.last=-1;b.c=false;b.w=0;return;}
 }
}
function fireCharge(pl){
 const l=P.ch;
 for(let i=0;i<MAXPB;i++){
  const b=PB[i];
  if(!b.a){
   b.a=true;b.x=P.x;b.y=P.y-30;b.ang=0;b.vx=0;b.vy=-760;b.d=(8+22*l)*pl.dmg*upAtk;b.m=false;b.sp=760;b.tt=0;b.s=pl.bs;b.k=2.2+l*3.2;b.p=99;b.last=-1;b.c=true;b.w=10+l*26;
   sChargeFire(l);shake=Math.max(shake,3+l*4);vib(40);
   return;
  }
 }
}
function playerFire(dt){
 const pl=PL[P.pl];
 const hold=(keys.KeyZ||keys.KeyX||chBtn)&&bombT<=0;
 if(hold){
  P.cg=true;P.ch=Math.min(1,P.ch+dt);
  P.cs-=dt;
  if(P.cs<=0){P.cs=.12;sCharge(P.ch);}
  return;
 }
 if(P.cg){
  P.cg=false;
  if(P.ch>=.3)fireCharge(pl);
  P.ch=0;P.fire=.1;
 }
 P.fire-=dt;
 if(P.fire<=0){
  P.fire=pl.rate;
  sShoot(pl.snd);
  const pat=pl.pat[P.power-1];
  const pc=P.power>=pl.pr?1:0;
  for(let i=0;i<pat.length;i++)pbul(P.x+pat[i][0],P.y-26,pat[i][1],900,pl.dmg*upAtk,false,pl.bs,pl.bk,pc);
 }
 const mc2=pl.ms[P.power-1];
 if(mc2>0){
  P.msl-=dt;
  if(P.msl<=0){
   P.msl=.5;sMissile();
   for(let k=0;k<mc2/2;k++){
    const xo=24+k*10,an=.5+k*.4;
    pbul(P.x-xo,P.y-4,-an,240,4*upAtk,true,0,1,0);pbul(P.x+xo,P.y-4,an,240,4*upAtk,true,0,1,0);
   }
  }
 }
}
