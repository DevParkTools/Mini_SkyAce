'use strict';
function go(m){mode=m;focus=0;if(m==='select')view=SV.sel;resetArm=0;}
function toTitle(){clearAll();bio=BIO[0];phase='wave';bombT=0;flashA=0;go('title');}
function startGame(run){
 initAudio();
 applyUp();
 mode='play';
 if(run){
  stage=run.stage;score=run.score||0;P.lives=run.lives;P.bombs=run.bombs;P.power=clamp(run.power,1,5);credits=typeof run.cr==='number'?run.cr:3;
  P.pl=(typeof run.plane==='number'&&SV.un[run.plane])?run.plane:SV.sel;
 }else{
  stage=clamp(SV.stSel,1,SV.maxSt);score=0;P.lives=[3,3,2][SV.set.dif]+SV.up[3];P.bombs=3+SV.up[2];P.power=Math.min(5,2+((stage-1)>>1));credits=3;P.pl=SV.sel;
 }
 nextLife=30000;while(nextLife<=score)nextLife+=120000;
 P.alive=true;P.final=false;P.inv=3;P.fire=0;P.msl=0;P.tilt=0;P.rt=0;P.ch=0;P.cg=false;mc=0;chBtn=false;
 P.x=W/2;P.y=H+60;P.entering=true;
 clearAll();bombT=0;flashA=0;shake=0;
 bio=BIO[STB[(stage-1)%8]];phase='wave';buildStage();banT=2.8;focus=0;
}
function resumeRun(){if(SV.run){sOk();startGame(SV.run);}}
function continueGame(){
 if(mode!=='cont')return;
 credits--;score=0;P.lives=[3,3,2][SV.set.dif]+SV.up[3];P.bombs=3+SV.up[2];P.power=Math.max(2,P.power);P.final=false;P.alive=true;P.entering=true;P.x=W/2;P.y=H+60;P.inv=3.2;P.rt=0;
 mode='play';sOk();
}
function gameOver(clr){
 allClr=!!clr;mode='over';overT=0;focus=0;
 if(score>SV.hi)SV.hi=score;
 lastRank=-1;
 if(score>0){
  const r={s:score,st:stage,p:P.pl,c:allClr,d:SV.set.dif};
  SV.rank.push(r);SV.rank.sort((a,b)=>b.s-a.s);
  lastRank=SV.rank.indexOf(r);
  if(SV.rank.length>5)SV.rank.length=5;
  if(lastRank>=5)lastRank=-1;
 }
 SV.run=null;save();sOver();
}
function togglePause(){
 if(VS){vsQuit();return;}
 if(mode==='play'){mode='pause';focus=0;save();}
 else if(mode==='pause')mode='play';
}
function toggleFs(){
 try{
  const d=document,el=d.documentElement;
  if(!d.fullscreenElement&&!d.webkitFullscreenElement){
   const f=el.requestFullscreen||el.webkitRequestFullscreen;
   if(f)f.call(el);
  }else{
   const x=d.exitFullscreen||d.webkitExitFullscreen;
   if(x)x.call(d);
  }
 }catch(e){}
}
function applyUp(){upAtk=1+.08*SV.up[0];upSpd=1+.04*SV.up[1];}
function applyFx(){
 const f=SV.set.fx,lv=f===0?fxLv:[0,0,1,3][f];
 fxQ=[1,.7,.45,.3][lv];
 const cap=[2,1.7,1.4,1.1][lv];
 clN=[18,10,5,0][lv];
 if(cap!==dprCap){dprCap=cap;resize();}
}
function buyUp(i){
 const u=UPG[i],lv=SV.up[i];
 if(lv>=u.max){sDeny();return;}
 const cost=u.base*(lv+1);
 if(SV.coins>=cost){SV.coins-=cost;SV.up[i]=lv+1;applyUp();save();sBuy();}
 else sDeny();
}
function stageMove(d){const n=clamp(SV.stSel+d,1,SV.maxSt);if(n!==SV.stSel){SV.stSel=n;sMenu();save();}}
function viewMove(d){view=(view+d+4)%4;sMenu();}
function buy(i){
 const pl=PL[i];
 if(SV.un[i])return;
 if(SV.coins>=pl.price){SV.coins-=pl.price;SV.un[i]=true;save();sBuy();}
 else sDeny();
}
