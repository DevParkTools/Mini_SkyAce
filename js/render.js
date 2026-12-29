'use strict';
function drawFrame(){
 const x0=-ox/sc,x1=(cw-ox)/sc,y0=-oy/sc,y1=(ch-oy)/sc;
 ctx.fillStyle='rgba(3,10,28,.62)';
 let bars=false;
 if(x0<-1){ctx.fillRect(x0-2,y0-2,-x0+2,y1-y0+4);bars=true;}
 if(x1>W+1){ctx.fillRect(W,y0-2,x1-W+2,y1-y0+4);bars=true;}
 if(y0<-1){ctx.fillRect(0,y0-2,W,-y0+2);bars=true;}
 if(y1>H+1){ctx.fillRect(0,H,W,y1-H+2);bars=true;}
 if(bars){ctx.strokeStyle='rgba(140,190,255,.35)';ctx.lineWidth=1.5;ctx.strokeRect(0,0,W,H);}
}
function drawUI(){
 ctx.setTransform(dpr,0,0,dpr,0,0);
 ctx.globalAlpha=1;
 if(mode==='play'||mode==='pause'){
  const on=P.bombs>0&&P.alive&&mode==='play';
  ctx.globalAlpha=on?.92:.45;
  ctx.fillStyle=bombT>0?'rgba(255,170,60,.85)':'rgba(16,36,80,.62)';
  ctx.beginPath();ctx.arc(UI.bx,UI.by,UI.br,0,TAU);ctx.fill();
  ctx.strokeStyle='#ffffff';ctx.lineWidth=2.5;ctx.stroke();
  ctx.fillStyle='#10131c';ctx.beginPath();ctx.arc(UI.bx-2,UI.by-3,13,0,TAU);ctx.fill();
  ctx.strokeStyle='#ffcf5a';ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(UI.bx+6,UI.by-13);ctx.quadraticCurveTo(UI.bx+12,UI.by-23,UI.bx+18,UI.by-19);ctx.stroke();
  ctx.fillStyle='#ff7a2a';ctx.beginPath();ctx.arc(UI.bx+18,UI.by-19,3.2,0,TAU);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(UI.bx-7,UI.by-7,3.5,0,TAU);ctx.fill();
  txt('x'+P.bombs,UI.bx,UI.by+24,16,'#ffffff','center','#3f1a0c',3);
  ctx.globalAlpha=.92;
  ctx.fillStyle=chBtn?'rgba(255,120,60,.85)':'rgba(16,36,80,.62)';
  ctx.beginPath();ctx.arc(UI.cx,UI.cy,UI.cr,0,TAU);ctx.fill();
  ctx.strokeStyle='#ffffff';ctx.lineWidth=2.5;ctx.stroke();
  if(P.ch>0){ctx.strokeStyle=P.ch>=1?'#ffe27a':'#7fe0ff';ctx.lineWidth=5;ctx.beginPath();ctx.arc(UI.cx,UI.cy,UI.cr-5,-PI/2,-PI/2+TAU*P.ch);ctx.stroke();}
  txt('CHG',UI.cx,UI.cy+1,15,'#ffffff','center','#3f1a0c',3);
  ctx.globalAlpha=.8;
  ctx.fillStyle='rgba(16,36,80,.62)';ctx.beginPath();ctx.arc(UI.px,UI.py,UI.pr,0,TAU);ctx.fill();
  ctx.strokeStyle='#ffffff';ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle='#ffffff';
  if(mode==='pause'){ctx.beginPath();ctx.moveTo(UI.px-5,UI.py-7);ctx.lineTo(UI.px+7,UI.py);ctx.lineTo(UI.px-5,UI.py+7);ctx.closePath();ctx.fill();}
  else{ctx.fillRect(UI.px-6,UI.py-7,4,14);ctx.fillRect(UI.px+2,UI.py-7,4,14);}
 }
 ctx.globalAlpha=.8;
 ctx.fillStyle='rgba(16,36,80,.62)';ctx.beginPath();ctx.arc(UI.mx,UI.my,UI.mr,0,TAU);ctx.fill();
 ctx.strokeStyle='#ffffff';ctx.lineWidth=2;ctx.stroke();
 ctx.fillStyle='#ffffff';
 ctx.beginPath();ctx.moveTo(UI.mx-8,UI.my-3);ctx.lineTo(UI.mx-4,UI.my-3);ctx.lineTo(UI.mx+1,UI.my-7);ctx.lineTo(UI.mx+1,UI.my+7);ctx.lineTo(UI.mx-4,UI.my+3);ctx.lineTo(UI.mx-8,UI.my+3);ctx.closePath();ctx.fill();
 ctx.lineWidth=1.8;
 if(muted){ctx.beginPath();ctx.moveTo(UI.mx+4,UI.my-4);ctx.lineTo(UI.mx+11,UI.my+4);ctx.moveTo(UI.mx+11,UI.my-4);ctx.lineTo(UI.mx+4,UI.my+4);ctx.stroke();}
 else{ctx.beginPath();ctx.arc(UI.mx+1,UI.my,6,-.9,.9);ctx.stroke();ctx.beginPath();ctx.arc(UI.mx+1,UI.my,10,-.9,.9);ctx.stroke();}
 ctx.globalAlpha=1;
}
function render(){
 ctx.setTransform(dpr,0,0,dpr,0,0);
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality=smQ;
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 ctx.fillStyle='#0a3a80';ctx.fillRect(0,0,cw,ch);
 ctx.setTransform(dpr*sc,0,0,dpr*sc,dpr*ox,dpr*oy);
 drawBg();
 ctx.save();
 ctx.beginPath();ctx.rect(0,0,W,H);ctx.clip();
 if(mode==='title')drawTitle();
 else if(mode==='select')drawSelect();
 else if(mode==='options')drawOptions();
 else if(mode==='rank')drawRank();
 else if(mode==='shop')drawShop();
 else if(mode==='ending')drawEnding();
 else drawWorld();
 ctx.restore();
 drawFrame();
 drawUI();
}
