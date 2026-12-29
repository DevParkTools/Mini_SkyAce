'use strict';
function updEnemies(dt){
 const canHit=P.alive&&P.inv<=0&&!P.entering;
 for(let i=0;i<MAXE;i++){
  const e=EN[i];
  if(!e.a)continue;
  e.age+=dt;
  if(e.fl>0)e.fl-=dt;
  if(e.cdc>0)e.cdc-=dt;
  e.px=e.x;e.py=e.y;
  if(e.boss){
   bossUpdate(e,dt);
   if(e.a&&e.st!==2&&canHit&&Math.abs(P.x-e.x)<e.hw*.85+3&&Math.abs(P.y-e.y)<e.hh*.85+3)hitPlayer();
   continue;
  }
  switch(e.bh){
   case 0:e.y+=e.vy*dt;e.x+=e.vx*dt;break;
   case 1:e.y+=e.vy*dt;e.x=e.sx+Math.sin(e.age*e.f+e.ph)*e.amp;break;
   case 2:
    e.y+=e.vy*dt;e.zt-=dt;
    if(e.zt<=0){e.vx=-e.vx;e.zt=1.1;}
    e.x+=e.vx*dt;
    break;
   case 3:
    e.ang+=e.turn*dt;
    e.x+=Math.cos(e.ang)*e.sp*dt;e.y+=Math.sin(e.ang)*e.sp*dt;
    break;
   case 4:
    if(e.st===0){e.y+=e.vy*dt;if(e.y>=e.ty){e.y=e.ty;e.st=1;e.aux=0;}}
    else if(e.st===1){
     e.aux+=dt;e.x+=e.vx*dt;
     if(e.x<70){e.x=70;e.vx=Math.abs(e.vx);}
     if(e.x>W-70){e.x=W-70;e.vx=-Math.abs(e.vx);}
     if(e.aux>9)e.st=2;
    }else e.y+=130*dt;
    break;
   case 5:e.y+=e.vy*dt;e.x+=e.vx*dt;break;
   case 6:
    if(e.st===0){
     e.y+=e.vy*dt*.5;
     if(e.age>.7){e.st=1;e.ang=aimAng(e.x,e.y);e.sp=140;}
    }else{
     e.sp=Math.min(480,e.sp+520*dt);
     e.x+=Math.cos(e.ang)*e.sp*dt;e.y+=Math.sin(e.ang)*e.sp*dt;
    }
    break;
   case 8:
    e.y+=bgSpd*dt;e.x+=e.vx*dt;
    if(e.x<40){e.x=40;e.vx=Math.abs(e.vx);}
    if(e.x>W-40){e.x=W-40;e.vx=-Math.abs(e.vx);}
    break;
   default:e.y+=e.vy*dt;break;
  }
  const mx=e.x-e.px,my=e.y-e.py;
  if(e.kind<=2||e.kind===5){
   if(mx!==0||my!==0){
    const tr=Math.atan2(my,mx)+PI/2;
    let d=tr-e.rot;d=((d+PI)%TAU+TAU)%TAU-PI;
    e.rot+=d*Math.min(1,dt*9);
   }
  }
  if(e.y>H+150||e.x<-170||e.x>W+170||e.y<-300){e.a=false;continue;}
  if(e.kind!==5&&P.alive&&e.y>10&&e.y<H-120){
   e.bt-=dt;
   if(e.bt<=0){e.bt=(e.rate/diff())*rand(.85,1.2);if(e.kind!==3||e.st===1)enemyShoot(e);}
  }
  if(e.kind>=3&&e.kind!==5&&e.hp<e.mhp*.45){
   e.sm-=dt;
   if(e.sm<=0){e.sm=.08;pt(1,e.x+rand(-12,12),e.y+rand(-10,10),0,40,.6,18);if(e.hp<e.mhp*.25)pt(0,e.x+rand(-12,12),e.y+rand(-10,10),0,30,.35,18);}
  }
  if(canHit&&e.kind!==4&&e.kind<7&&Math.abs(P.x-e.x)<e.hw*.85+3&&Math.abs(P.y-e.y)<e.hh*.85+3){
   hitPlayer();
   dmg(e,6);
  }
 }
}
