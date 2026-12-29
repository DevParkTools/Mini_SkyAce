'use strict';
function update(dt){
 if(slowT>0){slowT-=dt;dt*=.4;}
 updBg(dt);
 syncAudio();
 if(mode==='title'||mode==='select'||mode==='options'||mode==='rank'||mode==='shop'){
  titleT+=dt;
  if(resetArm>0)resetArm-=dt;
  return;
 }
 if(mode==='cont'){
  contT-=dt;updPT(dt);
  const c=Math.ceil(contT);
  if(c!==lastCT){lastCT=c;if(c>0)sTick();}
  if(contT<=0)gameOver();
  return;
 }
 if(mode==='over'){overT+=dt;updPT(dt);if(shake>0)shake=Math.max(0,shake-dt*30);return;}
 if(mode==='ending'){endT+=dt;updPT(dt);return;}
 if(mode!=='play'||(VS&&!VS.live))return;
 if(P.inv>0)P.inv-=dt;
 if(shake>0)shake=Math.max(0,shake-dt*30);
 if(flashA>0)flashA=Math.max(0,flashA-dt*1.4);
 if(banT>0)banT-=dt;
 playerUpdate(dt);
 if(mode!=='play')return;
 stageUpdate(dt);
 updEnemies(dt);
 updPB(dt);
 updEB(dt);
 updItems(dt);
 if(bombT>0)bombUpdate(dt);
 updPT(dt);
 updPops(dt);
}
