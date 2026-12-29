'use strict';
const probe=document.createElement('div');
probe.style.cssText='position:fixed;left:0;top:0;visibility:hidden;pointer-events:none;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom);padding-right:env(safe-area-inset-right)';
document.body.appendChild(probe);
const UI={bx:0,by:0,br:38,cx:0,cy:0,cr:32,px:0,py:0,pr:18,mx:0,my:0,mr:18};
function resize(){
 const cs=getComputedStyle(probe);
 safeT=parseFloat(cs.paddingTop)||0;safeB=parseFloat(cs.paddingBottom)||0;safeR=parseFloat(cs.paddingRight)||0;
 dpr=DPQuality.ratio;
 cw=window.innerWidth;ch=window.innerHeight;
 cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr);
 smQ=cv.width*cv.height>1100000?'low':cv.width*cv.height>600000?'medium':'high';
 cv.style.width=cw+'px';cv.style.height=ch+'px';
 const oldW=W;
 if(cw/ch>1.15){H=680;sc=Math.min(ch/H,cw/450);W=clamp(Math.floor(cw/sc),450,820);}
 else{W=450;sc=Math.min(cw/W,ch/800);H=Math.min(ch/sc,1050);}
 ox=(cw-W*sc)/2;oy=(ch-H*sc)/2;
 insT=Math.max(0,safeT-oy)/sc;
 insB=Math.max(0,safeB-oy)/sc;
 const bk=SV.set.bsz/100;
 UI.br=38*bk;UI.cr=34*bk;
 UI.bx=SV.set.left?20+UI.br:cw-20-UI.br-safeR;UI.by=ch-34-UI.br-safeB;UI.cx=UI.bx;UI.cy=UI.by-UI.br-UI.cr-16;
 UI.px=cw-30-safeR;UI.py=34+safeT;
 UI.mx=cw-74-safeR;UI.my=UI.py;
 if(W!==oldW){
  P.x=clamp(P.x,20,W-20);P.y=Math.min(P.y,H-30);
  for(let i=0;i<EN.length;i++){const e=EN[i];if(e.a)e.x=clamp(e.x,0,W);}
  if(mode==='play'&&!VS)togglePause();
 }
}
