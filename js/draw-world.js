'use strict';
function txt(s,x,y,size,fill,align,stroke,lw){
 ctx.font=size+'px '+FONT;ctx.textAlign=align||'left';ctx.textBaseline='middle';
 if(stroke){ctx.lineWidth=lw||4;ctx.strokeStyle=stroke;ctx.lineJoin='round';ctx.strokeText(s,x,y);}
 ctx.fillStyle=fill;ctx.fillText(s,x,y);
}
function shadow(x,y,rx,ry){
 ctx.fillStyle='rgba(0,25,70,.18)';
 ctx.beginPath();ctx.ellipse(x+26,y+38,rx,ry,0,0,TAU);ctx.fill();
}
function drawBg(){
 const x0=-ox/sc,x1=(cw-ox)/sc,y0=-oy/sc,y1=(ch-oy)/sc;
 const o=getTile(bio.t);
 const sy=((bgY%T)+T)%T;
 for(let y=Math.floor((y0-sy)/T)*T+sy;y<y1;y+=T){
  for(let x=Math.floor(x0/T)*T;x<x1;x+=T)ctx.drawImage(o.c,x,y,T+.6,T+.6);
 }
 if(bio.isl){
  for(let i=0;i<ISL.length;i++){
   const s=ISL[i],w=s.s.w*s.k,h=s.s.h*s.k;
   if(s.x+w/2<x0||s.x-w/2>x1||s.y+h/2<y0||s.y-h/2>y1)continue;
   ctx.drawImage(s.s.c,s.x-w/2,s.y-h/2,w,h);
  }
 }
 const fxOn=DPFx.ok;
 for(let i=0;i<CL.length&&i<clN;i++){
  const c=CL[i],w=c.s.w*c.k,h=c.s.h*c.k;
  if(c.x+w/2<x0||c.x-w/2>x1||c.y+h/2<y0||c.y-h/2>y1)continue;
  ctx.globalAlpha=.55*c.al*(bio.gr?.75:1);
  ctx.drawImage(fxOn?DPFx.cloud(i&3,'#ffffff','#c9b49a'):c.s.c,c.x-w/2,c.y-h/2,w,h);
 }
 ctx.globalAlpha=1;
 if(bio.ov>0){ctx.fillStyle='rgba(10,10,40,'+bio.ov+')';ctx.fillRect(x0,y0,x1-x0,y1-y0);}
}
function drawGround(e){
 ctx.save();ctx.translate(e.x,e.y);
 if(e.kind===4){
  ctx.fillStyle='rgba(255,255,255,.28)';
  ctx.beginPath();ctx.moveTo(-18,50);ctx.lineTo(18,50);ctx.lineTo(10,125);ctx.lineTo(-10,125);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.ellipse(0,-58,22,9,0,0,TAU);ctx.fill();
  ctx.drawImage(sprShip.c,-28,-65,56,130);
  if(e.fl>0){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.6;ctx.drawImage(sprShip.c,-28,-65,56,130);}
 }else if(e.kind===7){
  ctx.drawImage(sprGun.c,-26,-26,52,52);
  if(e.fl>0){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.6;ctx.drawImage(sprGun.c,-26,-26,52,52);}
 }else{
  ctx.drawImage(sprTank.c,-20,-28,40,56);
  if(e.fl>0){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.6;ctx.drawImage(sprTank.c,-20,-28,40,56);}
 }
 ctx.restore();
 if(e.kind===4){
  const ys=[e.y-29,e.y+36];
  for(let i=0;i<2;i++){
   const a=Math.atan2(P.y-ys[i],P.x-e.x)+PI/2;
   ctx.save();ctx.translate(e.x,ys[i]);ctx.rotate(a);ctx.drawImage(sprTur.c,-11,-24,22,34);ctx.restore();
  }
 }else{
  const a=Math.atan2(P.y-e.y,P.x-e.x)+PI/2;
  ctx.save();ctx.translate(e.x,e.y);ctx.rotate(a);ctx.drawImage(sprTur.c,-11,-24,22,34);ctx.restore();
 }
}
function drawEnemy(e){
 const s=e.spr;
 if(e.kind===3)shadow(e.x,e.y,44,16);
 if(e.boss)shadow(e.x,e.y,e.hw+8,30);
 ctx.save();ctx.translate(e.x,e.y);
 ctx.rotate((e.kind===3||e.boss)?PI:e.rot);
 ctx.drawImage(s.c,-s.w/2,-s.h/2,s.w,s.h);
 if(e.fl>0){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.6;ctx.drawImage(s.c,-s.w/2,-s.h/2,s.w,s.h);}
 ctx.restore();
 if(e.boss&&e.parts){
  for(let i=0;i<e.parts.length;i++){
   const p=e.parts[i];
   if(!p.alive)continue;
   const x=e.x+p.ox,y=e.y+p.oy,rd=Math.max(p.hw,p.hh);
   ctx.drawImage(sprBase.c,x-rd,y-rd,rd*2,rd*2);
   const a=Math.atan2(P.y-y,P.x-x)+PI/2;
   ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.drawImage(sprTur.c,-11,-24,22,34);ctx.restore();
   if(p.fl>0){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.6;ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(x,y,rd,0,TAU);ctx.fill();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';}
  }
 }
 if(e.car){
  ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.35+Math.sin(e.age*8)*.2;
  ctx.drawImage(glow.c,e.x-24,e.y-24,48,48);
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 }
}
function drawItem(t){
 const s=t.k==='P'?itP:(t.k==='B'?itB:(t.k==='L'?itL:itM));
 const k=.8+Math.sin(t.t*6)*.06;
 ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.45;
 ctx.drawImage(glow.c,t.x-26,t.y-26,52,52);
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 ctx.drawImage(s.c,t.x-s.w*k/2,t.y-s.h*k/2,s.w*k,s.h*k);
}
function drawPlaneAt(i,x,y,k,t,a){
 const pl=PL[i],s=pl.s,f=k/1.25;
 ctx.globalAlpha=a;
 ctx.globalCompositeOperation='lighter';
 for(let j=0;j<pl.ex.length;j++){
  const e=pl.ex[j],fl=(26+Math.sin(t*40+e[0])*5)*f;
  ctx.drawImage(glow.c,x+(e[0]-8)*f,y+e[1]*f,16*f,fl);
 }
 ctx.globalCompositeOperation='source-over';
 ctx.drawImage(s.c,x-s.w*k/2,y-s.h*k/2,s.w*k,s.h*k);
 ctx.fillStyle='rgba(255,255,255,.3)';
 for(let j=0;j<pl.pp.length;j++){
  const p=pl.pp[j];
  ctx.beginPath();ctx.ellipse(x+p[0]*f,y+p[1]*f,0,0,0,0,TAU);ctx.fill();
 }
 ctx.globalAlpha=1;
}
const wingL=new DPFx.Ribbon(16),wingR=new DPFx.Ribbon(16);
function drawWings(){
 const a=clamp(Math.abs(P.tilt)*1.4+(P.cg?.4:0)-.1,0,1),x=34*(1-Math.abs(P.tilt)*.14);
 for(let i=0;i<16;i++){wingL.y[i]+=5;wingR.y[i]+=5;}
 wingL.push(P.x-x,P.y+8,a);wingR.push(P.x+x,P.y+8,a);
 wingL.draw(ctx,5,'#ffffff',.7);wingR.draw(ctx,5,'#ffffff',.7);
}
function drawPlayer(){
 if(!P.alive){wingL.clear();wingR.clear();return;}
 if(mode==='play'&&DPFx.ok)drawWings();
 const pl=PL[P.pl];
 const blink=P.inv>0&&Math.floor(P.inv*14)%2===0&&bombT<=0;
 ctx.fillStyle='rgba(0,25,70,.18)';
 ctx.beginPath();ctx.ellipse(P.x+28,P.y+40,40,10,0,0,TAU);ctx.fill();
 if(blink)ctx.globalAlpha=.4;
 ctx.globalCompositeOperation='lighter';
 for(let j=0;j<pl.ex.length;j++){
  const e=pl.ex[j];
  ctx.drawImage(glow.c,P.x+e[0]-8,P.y+e[1],16,26+Math.random()*10);
 }
 ctx.globalCompositeOperation='source-over';
 ctx.save();
 ctx.translate(P.x,P.y);
 ctx.scale(1-Math.abs(P.tilt)*.14,1);
 const k=1.25,s=pl.s;
 ctx.drawImage(s.c,-s.w*k/2,-s.h*k/2,s.w*k,s.h*k);
 ctx.fillStyle='rgba(255,255,255,.3)';
 for(let j=0;j<pl.pp.length;j++){const p=pl.pp[j];ctx.beginPath();ctx.ellipse(p[0],p[1],p[2],3.2,0,0,TAU);ctx.fill();}
 ctx.restore();
 ctx.globalAlpha=1;
 ctx.fillStyle='#ff4a4a';ctx.beginPath();ctx.arc(P.x,P.y,2.6,0,TAU);ctx.fill();
 ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=1;ctx.stroke();
 if(P.cg&&P.ch>0){
  ctx.strokeStyle=P.ch>=1?'#ffe27a':'rgba(120,220,255,.9)';ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(P.x,P.y,34,-PI/2,-PI/2+TAU*P.ch);ctx.stroke();
  const gs=30+P.ch*50;
  ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.3+P.ch*.5;
  ctx.drawImage(glow.c,P.x-gs/2,P.y-36-gs/2,gs,gs);
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 }
 if(bombT>0){
  const bt=pl.bt;
  ctx.globalCompositeOperation='lighter';
  if(bt===1){
   const g=ctx.createLinearGradient(P.x-60,0,P.x+60,0);
   g.addColorStop(0,'rgba(80,200,255,0)');g.addColorStop(.3,'rgba(120,220,255,.6)');g.addColorStop(.5,'rgba(255,255,255,.95)');g.addColorStop(.7,'rgba(120,220,255,.6)');g.addColorStop(1,'rgba(80,200,255,0)');
   ctx.fillStyle=g;ctx.fillRect(P.x-60,0,120,Math.max(0,P.y-20));
  }else if(bt===3){
   ctx.fillStyle='rgba(255,170,60,.5)';ctx.fillRect(0,carpetY-20,W,40);
  }else{
   ctx.globalAlpha=.5;ctx.drawImage(glow.c,P.x-70,P.y-70,140,140);ctx.globalAlpha=1;
  }
  ctx.globalCompositeOperation='source-over';
 }
}
function drawPB(){
 ctx.globalCompositeOperation='lighter';
 for(let i=0;i<MAXPB;i++){
  const b=PB[i];
  if(!b.a||b.m)continue;
  const s=PBS[b.s],w=14*b.k,h=38*b.k;
  if(b.ang===0)ctx.drawImage(s.c,b.x-w/2,b.y-h/2,w,h);
  else{ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.ang);ctx.drawImage(s.c,-w/2,-h/2,w,h);ctx.restore();}
 }
 ctx.globalCompositeOperation='source-over';
 for(let i=0;i<MAXPB;i++){
  const b=PB[i];
  if(!b.a||!b.m)continue;
  ctx.save();ctx.translate(b.x,b.y);ctx.rotate(Math.atan2(b.vy,b.vx)+PI/2);
  ctx.drawImage(sprMsl.c,-5,-11,10,22);
  ctx.restore();
 }
}
function drawEB(){
 for(let i=0;i<MAXEB;i++){
  const b=EB[i];
  if(!b.a)continue;
  const sz=b.big?42:29;
  ctx.drawImage(EBS[i%5].c,b.x-sz/2,b.y-sz/2,sz,sz);
 }
}
function drawParticles(){
 for(let i=0;i<MAXPT;i++){
  const p=PT[i];
  if(!p.a||(p.tp!==1&&p.tp!==4))continue;
  const r=p.l/p.m;
  if(p.tp===1){
   const sz=p.sz*(1+(1-r)*1.2);
   ctx.globalAlpha=.55*r;ctx.drawImage(smokeS.c,p.x-sz/2,p.y-sz/2,sz,sz);
  }else{
   ctx.globalAlpha=Math.min(1,r*2);
   ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.drawImage(sprShard.c,-p.sz,-p.sz,p.sz*2,p.sz*2);ctx.restore();
  }
 }
 ctx.globalAlpha=1;
 const cell=exploS.c.width/8;
 for(let i=0;i<MAXPT;i++){
  const p=PT[i];
  if(!p.a||p.tp!==6)continue;
  const f=Math.min(15,(1-p.l/p.m)*16|0);
  ctx.drawImage(exploS.c,(f%8)*cell,(f>>3)*cell,cell,cell,p.x-p.sz/2,p.y-p.sz/2,p.sz,p.sz);
 }
 ctx.globalCompositeOperation='lighter';
 for(let i=0;i<MAXPT;i++){
  const p=PT[i];
  if(!p.a||p.tp===1||p.tp===4||p.tp===6)continue;
  const r=p.l/p.m;
  if(p.tp===0){
   const sz=p.sz*(.6+(1-r)*.6);
   ctx.globalAlpha=r;ctx.drawImage(glow.c,p.x-sz/2,p.y-sz/2,sz,sz);
  }else if(p.tp===2){
   ctx.globalAlpha=r;ctx.strokeStyle='rgb(255,220,120)';ctx.lineWidth=2;
   ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*.04,p.y-p.vy*.04);ctx.stroke();
  }else if(p.tp===3){
   ctx.globalAlpha=r;ctx.strokeStyle='rgb(255,230,160)';ctx.lineWidth=2+4*r;
   ctx.beginPath();ctx.arc(p.x,p.y,(1-r)*p.m*p.vx+6,0,TAU);ctx.stroke();
  }else{
   const sz=p.sz*(1+(1-r));
   ctx.globalAlpha=r;ctx.drawImage(glow.c,p.x-sz/2,p.y-sz/2,sz,sz);
  }
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}
