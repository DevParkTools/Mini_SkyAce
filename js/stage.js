'use strict';
function buildStage(){
 EV=[];evI=0;stT=0;
 const st=stage;
 let t=2.4,pc=0;
 const push=(tt,kind,x,y,o)=>{EV.push({t:tt,kind:kind,x:x,y:y,o:o||null});};
 while(t<50){
  pc++;
  let d=null;
  if(pc===5)d='B';
  else if(pc===8&&st>=2)d='L';
  else if(pc%3===1)d='P';
  else if(pc%4===3)d='M';
  const r=Math.random();
  let gap=rand(2.2,3.4);
  if(r<.2){
   const cx=rand(130,320);
   for(let k=-2;k<=2;k++)push(t,0,cx+k*50,-30-Math.abs(k)*34,{bh:0,drop:k===0?d:null});
  }else if(r<.4){
   const x=rand(120,330);
   for(let i=0;i<5;i++)push(t+i*.45,0,x,-30,{bh:1,drop:i===4?d:null});
   gap+=1;
  }else if(r<.55){
   push(t,1,rand(60,140),-30,{drop:d});push(t+.7,1,rand(310,390),-30,null);
  }else if(r<.72){
   const dir=Math.random()<.5?1:-1;
   for(let i=0;i<4;i++)push(t+i*.5,2,dir>0?-30:W+30,rand(70,170),{dir:dir,drop:i===3?d:null});
   gap+=1;
  }else if(r<.84){
   push(t,3,rand(130,320),-60,{drop:d||'M'});gap+=1.5;
  }else if(r<.93){
   if(bio.gr){
    const gx=rand(90,360);
    push(t,Math.random()<.5?7:8,gx,-50,{drop:d||'M'});
    if(st>=2)push(t+.5,7,clamp(gx+rand(-120,120),40,W-40),-50,null);
   }else push(t,4,rand(100,350),-90,{drop:d||'M'});
   gap+=1;
  }else if(st>=3){
   for(let i=0;i<3;i++)push(t+i*.35,5,rand(60,390),-30,{drop:i===0?d:null});
  }else{
   const x=rand(120,330);
   for(let i=0;i<5;i++)push(t+i*.45,0,x,-30,{bh:1,drop:i===4?d:null});
  }
  t+=gap/Math.min(2.1,diff());
 }
 EV.sort((a,b)=>a.t-b.t);
}
function activeNonBoss(){
 let n=0;
 for(let i=0;i<MAXE;i++){const e=EN[i];if(e.a&&!e.boss)n++;}
 return n;
}
function saveRun(){
 SV.run={stage:stage,score:score,lives:P.lives,bombs:P.bombs,power:P.power,plane:P.pl,cr:credits};
 save();
}
function ending(){
 mode='ending';endT=0;phase='wave';clearAll();bombT=0;
 SV.clr=(SV.clr||0)+1;SV.maxSt=8;SV.coins+=1000;SV.run=null;save();sClear();
}
function nextStage(){
 if(VS){vsNextStage();return;}
 if(stage>=8){ending();return;}
 stage++;if(stage>SV.maxSt)SV.maxSt=stage;phase='wave';bio=BIO[STB[(stage-1)%8]];buildStage();banT=2.8;P.inv=Math.max(P.inv,2);
 saveRun();
}
function stageUpdate(dt){
 if(phase==='wave'){
  stT+=dt;
  while(evI<EV.length&&EV[evI].t<=stT){const v=EV[evI++];spawn(v.kind,v.x<0?v.x:(v.x>450?W+(v.x-450):v.x*W/450),v.y,v.o);}
  if(evI>=EV.length&&(activeNonBoss()===0||stT>EV[EV.length-1].t+14)){
   phase='warn';warnT=3.2;sWarn();
  }
 }else if(phase==='warn'){
  warnT-=dt;
  if(warnT<=0){spawnBoss();phase='boss';}
 }else if(phase==='clear'){
  clearT+=dt;
  if(clearT>5)nextStage();
 }
}
function clearAll(){
 for(let i=0;i<MAXE;i++)EN[i].a=false;
 for(let i=0;i<MAXPB;i++)PB[i].a=false;
 for(let i=0;i<MAXEB;i++)EB[i].a=false;
 for(let i=0;i<MAXPT;i++)PT[i].a=false;
 for(let i=0;i<MAXIT;i++)IT[i].a=false;
 bossRef=null;
}
