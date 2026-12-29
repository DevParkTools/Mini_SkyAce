'use strict';
let AC=null,master=null,sfx=null,bgm=null,muted=false,noiseBuf=null,nextT=0,bstep=0,curName=null,curTrack=null,duck=1;
const TR={
 title:{bpm:104,base:110,roots:[0,-4,3,-2],th:[3,4,4,4],lead:[3,2,1,2,3,2,1,0],lw:'triangle',bw:'sawtooth',dr:1,arp:false},
 select:{bpm:92,base:98,roots:[0,5,3,-2],th:[4,4,4,4],lead:[1,2,3,2,1,2,3,2],lw:'sine',bw:'triangle',dr:0,arp:true},
 s0:{bpm:150,base:110,roots:[0,-4,3,-2],th:[3,4,4,4],lead:[3,2,1,2,3,2,1,0],lw:'triangle',bw:'sawtooth',dr:2,arp:false},
 s1:{bpm:156,base:123.5,roots:[0,-2,-4,-5],th:[3,3,4,4],lead:[0,2,3,2,1,3,2,1],lw:'square',bw:'sawtooth',dr:2,arp:false},
 s2:{bpm:146,base:98,roots:[0,3,5,7],th:[4,4,3,3],lead:[3,1,2,3,2,1,2,0],lw:'triangle',bw:'square',dr:2,arp:false},
 s3:{bpm:140,base:103.8,roots:[0,1,0,-2],th:[3,3,3,4],lead:[2,3,2,1,3,2,1,0],lw:'sawtooth',bw:'sawtooth',dr:2,arp:true},
 s4:{bpm:160,base:116.5,roots:[0,-2,-4,-5],th:[3,4,4,4],lead:[3,3,2,1,3,2,0,1],lw:'square',bw:'sawtooth',dr:2,arp:true},
 boss:{bpm:176,base:110,roots:[0,0,1,-1],th:[3,3,3,4],lead:[3,2,3,1,3,2,1,0],lw:'sawtooth',bw:'square',dr:2,arp:true},
 cont:{bpm:120,base:110,roots:[0,0,1,1],th:[3,3,3,3],lead:[0,0,2,0,0,0,3,0],lw:'square',bw:'triangle',dr:0,arp:false},
 over:{bpm:70,base:98,roots:[0,-2,-4,-5],th:[3,3,3,3],lead:[3,2,1,0,3,2,1,0],lw:'sine',bw:'sine',dr:0,arp:false},
 end:{bpm:100,base:130.8,roots:[0,5,3,7],th:[4,4,4,4],lead:[3,2,1,2,3,3,2,0],lw:'triangle',bw:'sine',dr:1,arp:true}
};
const BB=[110,98,103.8,116.5,123.5,92.5,130.8,87.3],BW=['sawtooth','square','sawtooth','triangle','square','sawtooth','square','sawtooth'];
for(let i=0;i<8;i++)TR['b'+i]={bpm:168+i*3,base:BB[i],roots:i%2?[0,-2,-4,-1]:[0,0,1,-1],th:[3,3,3,4],lead:i%2?[3,2,1,3,2,1,0,1]:[3,2,3,1,3,2,1,0],lw:BW[i],bw:i%3?'square':'sawtooth',dr:2,arp:true};
function applyVol(){
 if(!AC||!bgm||!sfx)return;
 bgm.gain.setTargetAtTime(SV.set.bgm/10*.26*duck,AC.currentTime,.1);
 sfx.gain.setTargetAtTime(SV.set.sfx/10*.6,AC.currentTime,.05);
}
function initAudio(){
 if(AC){if(AC.state==='suspended')AC.resume();return;}
 try{
  const C=window.AudioContext||window.webkitAudioContext;
  if(!C)return;
  AC=new C();
  master=AC.createGain();master.gain.value=muted?0:1;master.connect(AC.destination);
  sfx=AC.createGain();sfx.gain.value=SV.set.sfx/10*.6;sfx.connect(master);
  bgm=AC.createGain();bgm.gain.value=SV.set.bgm/10*.26*duck;bgm.connect(master);
  noiseBuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);
  const d=noiseBuf.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  nextT=AC.currentTime+.1;
 }catch(e){AC=null;}
}
function toggleMute(){muted=!muted;if(AC&&master)master.gain.setTargetAtTime(muted?0:1,AC.currentTime,.05);}
function setTrack(name){
 if(name===curName)return;
 curName=name;curTrack=name?TR[name]:null;bstep=0;
 if(AC)nextT=AC.currentTime+.08;
}
function tone(f,d,type,v,f2,dest,t0){
 if(!AC)return;
 const t=t0||AC.currentTime;
 const o=AC.createOscillator(),g=AC.createGain();
 o.type=type;o.frequency.setValueAtTime(f,t);
 if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
 g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(g);g.connect(dest||sfx);o.start(t);o.stop(t+d+.02);
}
function noise(d,v,fc,dest,t0,fe){
 if(!AC||!noiseBuf)return;
 const t=t0||AC.currentTime;
 const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();
 s.buffer=noiseBuf;f.type='lowpass';f.frequency.setValueAtTime(fc,t);
 if(fe)f.frequency.exponentialRampToValueAtTime(fe,t+d);
 g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 s.connect(f);f.connect(g);g.connect(dest||sfx);s.start(t);s.stop(t+d+.02);
}
let lastShot=0,lastBoom=0,lastHit=0,lastMsl=0;
function sShoot(t){
 if(!AC)return;
 const n=performance.now();if(n-lastShot<110)return;lastShot=n;
 if(t===0)tone(780,.05,'square',.03,320);
 else if(t===1)tone(1100,.04,'sawtooth',.03,650);
 else if(t===2)tone(950,.045,'square',.028,520);
 else tone(420,.09,'sawtooth',.05,140);
}
function sBoom(big){
 if(!AC)return;
 const n=performance.now();if(n-lastBoom<45&&!big)return;lastBoom=n;
 noise(big?.9:.35,big?.7:.4,big?1400:2400,sfx,0,big?80:300);
 if(big)tone(90,.5,'sawtooth',.25,30);
}
function sHit(){if(!AC)return;const n=performance.now();if(n-lastHit<70)return;lastHit=n;tone(240,.04,'square',.035,120);}
function sMissile(){if(!AC)return;const n=performance.now();if(n-lastMsl<120)return;lastMsl=n;noise(.18,.12,3000,sfx,0,600);}
function sCharge(l){if(AC)tone(260+l*700,.12,'sine',.06,300+l*760);}
function sChargeFire(l){if(!AC)return;noise(.35,.4,3000,sfx,0,300);tone(200+l*200,.4,'sawtooth',.18,900+l*500);}
function sMenu(){if(AC)tone(520,.05,'square',.07);}
function sOk(){if(AC){tone(660,.07,'square',.1);tone(990,.1,'square',.1,0,sfx,AC.currentTime+.06);}}
function sBack(){if(AC)tone(420,.08,'square',.09,300);}
function sDeny(){if(AC)tone(160,.18,'sawtooth',.12,110);}
function sBuy(){if(AC){const n=[880,1175,1568];for(let i=0;i<3;i++)tone(n[i],.1,'square',.1,0,sfx,AC.currentTime+i*.07);}}
function sTick(){if(AC)tone(880,.08,'square',.1);}
function sDie(){if(AC){tone(500,.7,'sawtooth',.2,60);noise(.8,.6,1800,sfx,0,80);}}
function sPick(k){
 if(!AC)return;
 const t=AC.currentTime;
 if(k==='P'){const n=[523,659,784,1047];for(let i=0;i<4;i++)tone(n[i],.1,'square',.1,0,sfx,t+i*.05);}
 else if(k==='B'){tone(330,.12,'square',.12);tone(247,.2,'square',.12,0,sfx,t+.1);}
 else if(k==='L'){const n=[523,659,784,1047,1319];for(let i=0;i<5;i++)tone(n[i],.14,'triangle',.14,0,sfx,t+i*.08);}
 else{tone(1320,.06,'square',.08);tone(1760,.12,'square',.08,0,sfx,t+.05);}
}
function sBomb(bt){
 if(!AC)return;
 const t=AC.currentTime;
 if(bt===0){noise(1.6,.9,1800,sfx,0,60);tone(70,1.2,'sawtooth',.3,25);}
 else if(bt===1){tone(1400,1.8,'sawtooth',.18,180);noise(1.8,.35,6000,sfx,0,300);}
 else if(bt===2){for(let i=0;i<6;i++)noise(.25,.25,2500,sfx,t+i*.08,500);tone(300,.5,'triangle',.2,900);}
 else{for(let i=0;i<8;i++){noise(.4,.6,1400,sfx,t+i*.2,100);tone(60,.5,'sawtooth',.25,30,sfx,t+i*.2);}}
}
function sWarn(){if(!AC)return;for(let i=0;i<6;i++)tone(i%2?600:820,.45,'sawtooth',.16,0,sfx,AC.currentTime+i*.5);}
function sClear(){if(!AC)return;const n=[523,659,784,1047,784,1047,1319];for(let i=0;i<n.length;i++)tone(n[i],.2,'square',.14,0,sfx,AC.currentTime+i*.13);}
function sOver(){if(!AC)return;const n=[392,370,349,330];for(let i=0;i<4;i++)tone(n[i],.5,'triangle',.2,0,sfx,AC.currentTime+i*.4);}
function bgmTick(){
 if(!AC||AC.state!=='running'||!bgm||!curTrack)return;
 const now=AC.currentTime,tk=curTrack;
 if(nextT<now-.1)nextT=now+.05;
 const spb=60/tk.bpm/2,bars=tk.roots.length;
 while(nextT<now+.2){
  const per=bars*8,half=Math.floor(bstep/per)&1,s=bstep%per,bar0=s>>3,i=s&7;
  const bar=half?(bar0+2)%bars:bar0;
  const root=tk.roots[bar],tri=[0,tk.th[bar],7,12];
  const bf=tk.base*Math.pow(2,(root+(i===2||i===6?12:0))/12);
  if(tk.dr>0||i%2===0)tone(bf,spb*.9,tk.bw,.14,0,bgm,nextT);
  const lf=tk.base*2*Math.pow(2,(root+tri[tk.lead[half?(i+3)&7:i]])/12);
  if(i%2===0||tk.arp||half)tone(lf,spb*.85,tk.lw,.12,0,bgm,nextT);
  if(i===0&&tk.dr>=1){
   tone(tk.base*Math.pow(2,root/12),spb*7.6,'triangle',.06,0,bgm,nextT);
   tone(tk.base*2*Math.pow(2,(root+tk.th[bar])/12),spb*7.6,'triangle',.04,0,bgm,nextT);
  }
  if(tk.dr>=1&&i%4===0)tone(130,.14,'sine',.5,40,bgm,nextT);
  if(tk.dr>=2&&i%4===2)noise(.12,.18,5000,bgm,nextT);
  if(tk.dr>=2&&i%2===1)noise(.03,.05,9000,bgm,nextT);
  if(tk.dr>=2&&bar0===bars-1&&i>=4)noise(.08,.2,6000,bgm,nextT);
  nextT+=spb;bstep++;
 }
}
setInterval(bgmTick,50);
function wantTrack(){
 if(mode==='play'||mode==='pause'){
  if(phase==='clear')return null;
  if(phase==='warn'||phase==='boss')return 'b'+(Math.min(stage,8)-1);
  return 's'+STB[(stage-1)%8];
 }
 if(mode==='select'||mode==='shop')return 'select';
 if(mode==='ending')return 'end';
 if(mode==='cont')return 'cont';
 if(mode==='over')return 'over';
 return 'title';
}
function syncAudio(){
 setTrack(wantTrack());
 const d=mode==='pause'?.25:1;
 if(d!==duck){duck=d;applyVol();}
}
