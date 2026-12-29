'use strict';
function drawBtn(it,sel){
 ctx.save();
 const g=ctx.createLinearGradient(0,it.y,0,it.y+it.h);
 if(it.dis){g.addColorStop(0,'rgba(60,70,90,.85)');g.addColorStop(1,'rgba(30,40,60,.85)');}
 else if(sel){g.addColorStop(0,'#ff7a52');g.addColorStop(1,'#c41f2f');}
 else{g.addColorStop(0,'rgba(214,120,48,.96)');g.addColorStop(1,'rgba(160,74,24,.96)');}
 rr(ctx,it.x,it.y,it.w,it.h,12);ctx.fillStyle=g;ctx.fill();
 ctx.lineWidth=sel?3:2;ctx.strokeStyle=sel?'#ffffff':'rgba(190,220,255,.7)';ctx.stroke();
 txt(it.label,it.x+it.w/2,it.y+it.h/2+(it.sub?-7:2),it.fs||26,it.dis?'#9aa6b8':'#ffffff','center','#3f1a0c',4);
 if(it.sub)txt(it.sub,it.x+it.w/2,it.y+it.h/2+14,13,'#ffe27a','center','#3f1a0c',3);
 ctx.restore();
}
function drawRow(it,sel){
 rr(ctx,it.x,it.y,it.w,it.h,10);
 ctx.fillStyle=sel?'rgba(220,110,50,.92)':'rgba(120,56,20,.86)';ctx.fill();
 ctx.lineWidth=sel?3:1.5;ctx.strokeStyle=sel?'#ffffff':'rgba(190,220,255,.6)';ctx.stroke();
 txt(it.label,it.x+16,it.sub?it.y+it.h*.34:it.y+it.h/2+1,19,'#ffffff','left','#3f1a0c',3);
 if(it.sub)txt(it.sub,it.x+16,it.y+it.h*.74,12,'#ffe9c8','left','#3f1a0c',3);
 if(it.bar!==undefined){
  txt('<',it.x+it.w-196,it.y+it.h/2+1,20,'#ffe27a','center','#3f1a0c',3);
  txt('>',it.x+it.w-14,it.y+it.h/2+1,20,'#ffe27a','center','#3f1a0c',3);
  for(let i=0;i<10;i++){ctx.fillStyle=i<it.bar?'#ffcf5a':'rgba(255,255,255,.2)';ctx.fillRect(it.x+it.w-178+i*15,it.y+15,11,22);}
 }else if(it.val){
  txt(it.val,it.x+it.w-16,it.y+it.h/2+1,17,'#ffe27a','right','#3f1a0c',3);
 }
}
function drawItems(a){
 const f=Math.min(focus,a.length-1);
 for(let i=0;i<a.length;i++){if(a[i].row)drawRow(a[i],i===f);else drawBtn(a[i],i===f);}
}
function dimBg(a){ctx.fillStyle='rgba(70,26,8,'+a+')';ctx.fillRect(0,0,W,H);}
function header(s){
 txt(s,W/2,insT+34,30,'#ffffff','center','#5b2410',6);
}

function drawHud(){
 const t=10+insT;
 txt('점수',14,t+6,12,'#ffe0b0','left');
 txt(String(score).padStart(8,'0'),14,t+26,26,'#ffffff','left','#5b2410',4);
 const ry=(UI.py+UI.pr-oy)/sc+14;
 txt('HI '+String(SV.hi).padStart(8,'0'),W-14,ry,15,'#ffe27a','right','#5b2410',3);
 txt('잔소리 '+stage,W/2,t+8,14,'#ffffff','center','#5b2410',3);
 const ps=PL[P.pl].s;
 for(let i=0;i<P.lives;i++)ctx.drawImage(ps.c,12+i*28,H-44-insB,26,26);
 txt('말빨',14,H-58-insB,11,'#ffe0b0','left');
 for(let i=0;i<5;i++){
  ctx.fillStyle=i<P.power?'#ffb33c':'rgba(10,30,70,.55)';
  ctx.fillRect(62+i*11,H-63-insB,9,10);
 }
 txt('세뱃돈 '+SV.coins,W-14,ry+22,13,'#ffe27a','right','#5b2410',3);
 if(mc>1)txt('봉투 x'+mc,14,t+70,14,'#ffe27a','left','#5b2410',3);
 if(bossRef&&bossRef.a&&phase==='boss'){
  const w=W<600?250:300,x=W<600?80:(W-w)/2,y=t+44;
  ctx.fillStyle='rgba(0,0,0,.5)';rr(ctx,x-2,y-2,w+4,14,7);ctx.fill();
  let hpv=bossRef.hp;
  for(let i=0;i<bossRef.parts.length;i++){const q=bossRef.parts[i];if(q.alive)hpv+=q.hp;}
  const f=clamp(hpv/bossRef.tot,0,1);
  txt(bossRef.bd.nm,x+w/2,y+24,13,'#ffffff','center','#5b2410',3);
  if(f>.03){ctx.fillStyle=f>.33?'#ff5a3c':'#ffd23c';rr(ctx,x,y,w*f,10,5);ctx.fill();}
 }
}
function drawOverlays(){
 if(banT>0&&mode==='play'){
  const a=clamp(Math.min(banT,2.8-banT)*2.5,0,1);
  ctx.globalAlpha=a;
  txt('잔소리 '+stage,W/2,H*.3,64,'#ffffff','center','#a32418',8);
  txt(NM[(stage-1)%8],W/2,H*.3+50,26,'#ffe27a','center','#a32418',5);
  const dy=H*.6;
  rr(ctx,20,dy,W-40,76,12);ctx.fillStyle='rgba(90,36,12,.88)';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='rgba(190,220,255,.8)';ctx.stroke();
  ctx.drawImage(PL[P.pl].s.c,28,dy+9,58,58);
  txt(PL[P.pl].pi,98,dy+24,17,'#ffe27a','left','#3f1a0c',3);
  txt(DIAL[(stage-1)%8],98,dy+54,15,'#ffffff','left','#3f1a0c',3);
  ctx.globalAlpha=1;
 }
 if(phase==='warn'&&mode==='play'){
  const a=.5+Math.sin(warnT*10)*.5;
  ctx.fillStyle='rgba(200,0,0,'+(a*.28).toFixed(3)+')';ctx.fillRect(0,H*.36,W,150);
  txt('잔소리 경보',W/2,H*.36+52,72,'#ff3b30','center','#ffffff',4);
  txt(BD[Math.min(stage,8)-1].nm+' 다가오는 중',W/2,H*.36+112,28,'#ffffff','center','#7a0000',5);
 }
 if(phase==='clear'&&mode==='play'){
  txt('한 고비 넘김',W/2,H*.3,58,'#ffe27a','center','#a32418',8);
  txt('보너스  +'+clearBonus,W/2,H*.3+56,26,'#ffffff','center','#a32418',5);
  txt('세뱃돈  +'+(50*stage),W/2,H*.3+90,22,'#ffe27a','center','#a32418',4);
 }
 if(mode==='pause'){
  ctx.fillStyle='rgba(0,10,30,.62)';ctx.fillRect(0,0,W,H);
  txt('일시정지',W/2,H*.4-30,56,'#ffffff','center','#a32418',7);
  drawItems(pauseItems());
  txt('차지 버튼(PC: Z)을 꾹 눌렀다 떼면 차지샷',W/2,H*.4+226,14,'#fff3dc','center','#3f1a0c',3);
 }
 if(mode==='cont'){
  ctx.fillStyle='rgba(0,8,26,.6)';ctx.fillRect(0,0,W,H);
  txt('CONTINUE ?',W/2,H*.3,52,'#ffe27a','center','#a32418',7);
  txt(String(Math.max(0,Math.ceil(contT))),W/2,H*.3+120,150,'#ffffff','center','#c41f2f',10);
  txt('남은 기회  '+credits,W/2,H*.3+215,24,'#ffffff','center','#3f1a0c',4);
  if(Math.floor(titleT*3+contT*3)%2===0)txt('화면을 터치하면 계속합니다',W/2,H*.3+260,20,'#ffffff','center','#3f1a0c',4);
 }
 if(mode==='over'){
  ctx.fillStyle='rgba(0,8,26,.68)';ctx.fillRect(0,0,W,H);
  if(allClr)txt('귀가 성공',W/2,H*.32-40,62,'#ffe27a','center','#c41f2f',6);
  else txt('멘탈 붕괴',W/2,H*.32-40,62,'#ff4a3c','center','#ffffff',4);
  txt('점수  '+score,W/2,H*.32+22,30,'#ffffff','center','#3f1a0c',5);
  txt('최고 점수  '+SV.hi,W/2,H*.32+60,22,'#ffe27a','center','#3f1a0c',4);
  if(lastRank>=0)txt('랭킹 '+(lastRank+1)+'위 기록!',W/2,H*.32+100,24,'#7dff9a','center','#0a3a1a',4);
  txt('잔소리 '+stage+'  ·  '+PL[P.pl].n,W/2,H*.32+140,16,'#fff3dc','center','#3f1a0c',3);
  drawItems(overItems());
 }
}
function drawPops(){
 for(let i=0;i<12;i++){
  const p=POP[i];
  if(!p.a)continue;
  ctx.globalAlpha=Math.min(1,(1-p.t/.9)*1.5);
  txt(p.s,p.x,p.y,15,'#ffe27a','center','#5b2410',3);
 }
 ctx.globalAlpha=1;
}
function drawWorld(){
 ctx.save();
 if(shake>0)ctx.translate(rand(-shake,shake)*.45,rand(-shake,shake)*.45);
 for(let i=0;i<MAXE;i++){const e=EN[i];if(e.a&&(e.kind===4||e.kind===7||e.kind===8))drawGround(e);}
 for(let i=0;i<MAXIT;i++){const t=IT[i];if(t.a)drawItem(t);}
 for(let i=0;i<MAXE;i++){const e=EN[i];if(e.a&&e.kind!==4&&e.kind!==7&&e.kind!==8)drawEnemy(e);}
 drawPlayer();
 drawPB();
 drawEB();
 drawParticles();
 drawPops();
 ctx.restore();
 const bz=Math.max(flashA*.07,(shake-7)*.004);
 if(bz>0&&mode==='play')DPFx.blur(ctx,(ox+(bossRef?bossRef.x:P.x)*sc)*dpr,(oy+(bossRef?bossRef.y:P.y)*sc)*dpr,Math.min(.07,bz));
 if(flashA>0){ctx.fillStyle='rgba(255,255,255,'+(flashA*.7).toFixed(3)+')';ctx.fillRect(0,0,W,H);}
 drawHud();
 drawOverlays();
}
