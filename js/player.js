'use strict';
const keys={};
function playerUpdate(dt){
 if(!P.alive){
  if(P.rt>0){
   P.rt-=dt;
   if(P.rt<=0){
    if(P.final){
     if(credits>0){mode='cont';contT=9.99;lastCT=10;focus=0;}
     else gameOver();
    }else{P.alive=true;P.entering=true;P.x=W/2;P.y=H+60;P.inv=3.2;}
   }
  }
  return;
 }
 P.px=P.x;
 if(P.entering){
  P.y-=260*dt;
  if(P.y<=H-170){P.y=H-170;P.entering=false;}
 }else{
  let dx=0,dy=0;
  if(keys.ArrowLeft||keys.KeyA)dx-=1;
  if(keys.ArrowRight||keys.KeyD)dx+=1;
  if(keys.ArrowUp||keys.KeyW)dy-=1;
  if(keys.ArrowDown||keys.KeyS)dy+=1;
  if(dx||dy){
   const sp=PL[P.pl].sp*((keys.ShiftLeft||keys.ShiftRight)?.5:1)*(P.cg?.7:1)*upSpd;
   const l=(dx&&dy)?.7071:1;
   P.x+=dx*sp*l*dt;P.y+=dy*sp*l*dt;
  }
  P.x=clamp(P.x,26,W-26);P.y=clamp(P.y,70+insT,H-40);
 }
 const vx=(P.x-P.px)/dt;
 P.tilt+=(clamp(vx/320,-1,1)-P.tilt)*Math.min(1,dt*10);
 playerFire(dt);
}
