'use strict';
function drawTitle(){
 const t=titleT;
 let g=ctx.createLinearGradient(0,0,0,H);
 g.addColorStop(0,'rgba(120,50,10,.35)');g.addColorStop(.45,'rgba(120,50,10,0)');g.addColorStop(1,'rgba(90,30,5,.55)');
 ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 const wide=W>=600,cx=wide?W*.3:W/2;
 for(let i=0;i<4;i++){
  const ph=(t*.12+i*.27)%1;
  const x=cx+Math.sin(i*2.1+t*.5)*170;
  const y=-60+ph*(H+120);
  const s=i%2?sprGreen:sprGray;
  ctx.save();ctx.translate(x,y);ctx.rotate(PI+Math.sin(t+i)*.12);
  ctx.drawImage(s.c,-s.w*.65,-s.h*.65,s.w*1.3,s.h*1.3);
  ctx.restore();
 }
 const py=(wide?H*.62:H*.46)+Math.sin(t*1.6)*7;
 ctx.fillStyle='rgba(0,25,70,.2)';ctx.beginPath();ctx.ellipse(cx+50,py+70,90,18,0,0,TAU);ctx.fill();
 ctx.save();ctx.translate(cx,py);ctx.rotate(Math.sin(t*1.1)*.05);
 drawPlaneAt(SV.sel,0,0,1.7,t,1);
 ctx.restore();
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
 const lw=wide?Math.min(W*.58,470):Math.min(W-10,520),lh=lw*.52;
 ctx.drawImage(logoS.c,cx-lw/2,(wide?H*.24:H*.2)-lh/2+Math.sin(t*2)*4,lw,lh);
 drawItems(titleItems());
 txt('최고 점수  '+String(SV.hi).padStart(8,'0'),14,H-30,14,'#ffe27a','left','#5b2410',3);
 txt('세뱃돈  '+SV.coins,W-14,H-30,14,'#ffe27a','right','#5b2410',3);
 if(SV.clr>0)txt('귀가 성공 x'+SV.clr,14,H-50,13,'#7dff9a','left','#0a3a1a',3);
 txt('PC: 방향키/WASD · Z 꾹 차지 · Space 핑계 · Shift 정밀 · P 정지',W/2,H-10,11,'#fff3dc','center','#5b2410',3);
}
function drawSelect(){
 const t=titleT,pl=PL[view],un=SV.un[view];
 const wide=W>=600,pcx=wide?W*.27:W/2,icx=wide?W*.72:W/2;
 dimBg(.55);
 header('누가 앉을래');
 txt('세뱃돈  '+SV.coins,W-14,insT+72,15,'#ffe27a','right','#5b2410',3);
 const py=(wide?H*.42:255)+Math.sin(t*1.8)*6;
 ctx.fillStyle='rgba(120,180,255,.16)';ctx.beginPath();ctx.ellipse(pcx,py+80,110,22,0,0,TAU);ctx.fill();
 drawPlaneAt(view,pcx,py,2.4,t,un?1:.4);
 if(un){
  ctx.globalCompositeOperation='lighter';
  const s=PBS[pl.bs],pat=pl.pat[2];
  for(let j=0;j<pat.length;j++){
   const p=pat[j];
   for(let k=0;k<2;k++){
    const yy=py-70-((t*520+k*90+j*17)%150);
    const w=14*pl.bk*.9,h=38*pl.bk*.9;
    ctx.globalAlpha=clamp(1-(py-70-yy)/150,0,1);
    ctx.drawImage(s.c,pcx+p[0]*2.4+p[1]*(py-70-yy)*1.1-w/2,yy-h/2,w,h);
   }
  }
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 }else{
  ctx.fillStyle='#e8c33a';rr(ctx,pcx-18,py-14,36,30,5);ctx.fill();
  ctx.strokeStyle='#e8c33a';ctx.lineWidth=6;ctx.beginPath();ctx.arc(pcx,py-14,12,PI,0);ctx.stroke();
  ctx.fillStyle='#3a2a00';ctx.beginPath();ctx.arc(pcx,py+1,4,0,TAU);ctx.fill();
 }
 const dy=wide?py+120:372;
 for(let i=0;i<4;i++){ctx.fillStyle=i===view?'#ffe27a':'rgba(255,255,255,.3)';ctx.beginPath();ctx.arc(pcx-33+i*22,dy,i===view?6:4,0,TAU);ctx.fill();}
 const ny=wide?H*.17:402,sy0=wide?H*.3:462;
 txt(pl.n,icx,ny,30,'#ffffff','center','#5b2410',6);
 txt(pl.pi,icx,ny+30,16,'#ffe9c8','center','#3f1a0c',3);
 const lb=['반박력','눈치','핑계','말빨'];
 for(let i=0;i<4;i++){
  const y=sy0+i*28;
  txt(lb[i],icx-155,y,16,'#ffffff','left','#3f1a0c',3);
  for(let j=0;j<5;j++){ctx.fillStyle=j<pl.st[i]?'#ffcf5a':'rgba(255,255,255,.2)';ctx.fillRect(icx-65+j*42,y-9,36,18);}
 }
 if(wide){
  const ws=pl.w.split(' · ');
  txt('말투  '+ws[0],icx,sy0+118,14,'#fff3dc','center','#3f1a0c',3);
  txt(ws[1]||'',icx,sy0+138,14,'#fff3dc','center','#3f1a0c',3);
  txt('필살기  '+pl.b,icx,sy0+164,14,'#ffe27a','center','#3f1a0c',3);
 }else{
  txt('말투  '+pl.w,icx,sy0+118,14,'#fff3dc','center','#3f1a0c',3);
  txt('필살기  '+pl.b,icx,sy0+140,14,'#ffe27a','center','#3f1a0c',3);
 }
 txt('시작 스테이지  '+SV.stSel+' / '+SV.maxSt,icx,H-156,17,'#ffffff','center','#3f1a0c',3);
 drawItems(selectItems());
}
function drawOptions(){
 dimBg(.6);
 header('설정');
 drawItems(optionItems());
 if(H>=760)txt('데이터는 이 기기 브라우저에 자동 저장됩니다',W/2,H-130,13,'#fff3dc','center','#3f1a0c',3);
}
function drawShop(){
 dimBg(.6);
 header('세뱃돈 쓰기');
 txt('세뱃돈  '+SV.coins,W/2,insT+72,20,'#ffe27a','center','#5b2410',4);
 drawItems(shopItems());
 txt('누가 앉아도 적용됩니다',W/2,H-130,13,'#fff3dc','center','#3f1a0c',3);
}
function drawRank(){
 dimBg(.6);
 header('최고 기록');
 txt('최고 점수  '+String(SV.hi).padStart(8,'0'),W/2,insT+84,22,'#ffe27a','center','#5b2410',4);
 for(let i=0;i<5;i++){
  const rx=(W-390)/2,y=H*.22+i*(H<760?62:70),r=SV.rank[i];
  rr(ctx,rx,y,390,58,10);ctx.fillStyle='rgba(14,40,100,.8)';ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle='rgba(190,220,255,.6)';ctx.stroke();
  txt(String(i+1),rx+24,y+29,28,i===0?'#ffe27a':'#ffffff','center','#3f1a0c',4);
  if(r){
   txt(String(r.s).padStart(8,'0'),rx+60,y+20,24,'#ffffff','left','#3f1a0c',4);
   txt('잔소리 '+r.st+'  ·  '+(PL[r.p]?PL[r.p].n:'')+(r.c?'  ·  귀가 성공':'')+'  ·  '+DN[r.d===undefined?1:r.d],rx+60,y+44,13,'#ffe9c8','left','#3f1a0c',3);
  }else txt('---',rx+60,y+29,22,'rgba(255,255,255,.4)','left');
 }
 drawItems(backItems());
}
function drawEnding(){
 const t=endT;
 ctx.fillStyle='rgba(4,16,50,.45)';ctx.fillRect(0,0,W,H);
 drawPlaneAt(P.pl,W/2+Math.sin(t*.8)*30,H*.8-Math.min(t,8)*36,1.9,t,1);
 const L=['귀가 성공','내년 추석에 또 봅시다','생존자  '+PL[P.pl].pi,'점수  '+score,'세뱃돈  +1000'];
 const Y=[.2,.3,.38,.46,.52],Z=[64,26,22,26,20],C=['#ffe27a','#ffffff','#fff3dc','#ffffff','#ffe27a'];
 for(let i=0;i<5;i++){
  ctx.globalAlpha=clamp((t-i*1.0-.3)*1.5,0,1);
  txt(L[i],W/2,H*Y[i],Z[i],C[i],'center','#5b2410',i===0?8:4);
 }
 ctx.globalAlpha=1;
 if(t>3&&Math.floor(t*2.5)%2===0)txt('TAP / ENTER',W/2,H*.9,22,'#ffffff','center','#3f1a0c',4);
}
