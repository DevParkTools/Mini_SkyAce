'use strict';
const CL=[],ISL=[];
function initBg(){
 CL.length=0;ISL.length=0;
 for(let i=0;i<30;i++)CL.push({x:rand(-650,1100),y:rand(-250,1300),s:cloudS[i%4],k:rand(.8,1.7),v:rand(1.25,1.6),al:rand(.7,.95)});
 for(let i=0;i<3;i++)ISL.push({x:rand(-200,960),y:rand(-300,1000),s:islS[i%3],k:rand(.8,1.3)});
}
function updBg(dt){
 bgY+=bgSpd*dt;
 for(let i=0;i<CL.length;i++){
  const c=CL[i];c.y+=bgSpd*c.v*dt;
  if(c.y>1300){c.y=-250-rand(0,150);c.x=rand(-650,1100);}
 }
 for(let i=0;i<ISL.length;i++){
  const s=ISL[i];s.y+=bgSpd*dt;
  if(s.y>1300){s.y=-300-rand(0,500);s.x=rand(-200,960);}
 }
}
