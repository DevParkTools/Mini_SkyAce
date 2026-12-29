'use strict';
applyUp();
if((navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=3)fxLv=1;
applyFx();
resize();
initBg();
let last=0,facc=0,fcnt=0;
function frame(ts){
 requestAnimationFrame(frame);
 if(ts-last<14.5)return;
 const raw=(ts-last)/1000||.016;
 const dt=Math.min(.033,raw);
 last=ts;
 if(mode==='play'&&SV.set.fx===0&&fxLv<3){
  facc+=Math.min(raw,.1);fcnt++;
  if(fcnt>=60){if(facc/fcnt>.022){fxLv++;applyFx();}facc=0;fcnt=0;}
 }
 update(dt);
 render();
}
requestAnimationFrame(frame);
