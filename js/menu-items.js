'use strict';
function titleItems(){
 const a=[];
 const wide=W>=600;
 let y=wide?H*.2:H*.56;
 const add=(label,sub,act)=>{a.push({x:(wide?W*.72:W/2)-120,y:y,w:240,h:46,label:label,sub:sub,fs:sub?22:26,act:act});y+=54;};
 add('큰집 가기','',()=>{sOk();go('select');});
 add('사촌 대결','친구 · 무작위 · AI',()=>{sOk();mp.open();});
 if(SV.run)add('이어하기','잔소리 '+SV.run.stage,()=>resumeRun());
 add('세뱃돈 쓰기','세뱃돈 '+SV.coins,()=>{sOk();go('shop');});
 add('최고 기록','',()=>{sOk();go('rank');});
 add('설정','',()=>{sOk();go('options');});
 return a;
}
function selectItems(){
 const pl=PL[view],un=SV.un[view],lock=SV.maxSt<2,wide=W>=600,pcx=W*.27,icx=wide?W*.72:W/2;
 return [
  {x:10,y:insT+10,w:84,h:38,label:'< 뒤로',fs:17,act:()=>{sBack();go('title');}},
  {x:wide?pcx-200:12,y:wide?H*.42-30:226,w:46,h:60,label:'<',fs:28,act:()=>viewMove(-1)},
  {x:wide?pcx+154:W-58,y:wide?H*.42-30:226,w:46,h:60,label:'>',fs:28,act:()=>viewMove(1)},
  {x:icx-130,y:H-124,w:260,h:54,label:un?'큰집 입장':'해금  '+pl.price+' 세뱃돈',sub:un?'':(SV.coins>=pl.price?'':'세뱃돈 부족'),dis:!un&&SV.coins<pl.price,act:()=>{if(un){SV.sel=view;save();sOk();startGame();}else buy(view);}},
  {x:icx-130,y:H-176,w:44,h:40,label:'-',fs:24,dis:lock,act:()=>stageMove(-1)},
  {x:icx+86,y:H-176,w:44,h:40,label:'+',fs:24,dis:lock,act:()=>stageMove(1)}
 ];
}
function optionItems(){
 const s=SV.set,a=[];
 const row=(y,label,extra)=>{const o={x:(W-400)/2,y:y,w:400,h:52,label:label,row:true};for(const k in extra)o[k]=extra[k];a.push(o);};
 const y0=H*.15;
 row(y0,'BGM 볼륨',{bar:s.bgm,adj:(d)=>{s.bgm=clamp(s.bgm+d,0,10);applyVol();sMenu();save();}});
 row(y0+60,'효과음 볼륨',{bar:s.sfx,adj:(d)=>{s.sfx=clamp(s.sfx+d,0,10);applyVol();sMenu();sHit();save();}});
 row(y0+120,'조작 감도',{bar:s.sens,adj:(d)=>{s.sens=clamp(s.sens+d,1,10);sMenu();save();}});
 row(y0+180,'진동',{val:s.vib?'켜짐':'꺼짐',adj:()=>{s.vib=s.vib?0:1;sMenu();vib(40);save();}});
 row(y0+240,'난이도',{val:DN[s.dif],adj:(d)=>{s.dif=(s.dif+d+3)%3;sMenu();save();}});
 row(y0+300,'그래픽 품질',{val:FXN[s.fx],adj:(d)=>{s.fx=(s.fx+d+4)%4;applyFx();sMenu();save();}});
 if(DPRotate.can)row(y0+360,'화면 회전',{val:DPRotate.on?'켜짐':'꺼짐',adj:()=>{sMenu();DPRotate.toggle();}});
 row(y0+(DPRotate.can?420:360),'데이터 초기화',{val:resetArm>0?'한 번 더 누르면 초기화':'',act:()=>{
  if(resetArm>0){SV=defSV();save();resetArm=0;sBuy();applyVol();applyUp();applyFx();}
  else{resetArm=3;sDeny();}
 }});
 a.push({x:W/2-100,y:H-110,w:200,h:50,label:'뒤로',act:()=>{sBack();go('title');}});
 return a;
}
function shopItems(){
 const a=[];
 for(let i=0;i<4;i++){
  const u=UPG[i],lv=SV.up[i];
  a.push({x:(W-400)/2,y:H*.2+i*76,w:400,h:64,row:true,label:u.n+'  Lv.'+lv+' / '+u.max,sub:u.d,val:lv>=u.max?'MAX':(u.base*(lv+1))+' 세뱃돈',act:()=>buyUp(i)});
 }
 a.push({x:W/2-100,y:H-110,w:200,h:50,label:'뒤로',act:()=>{sBack();go('title');}});
 return a;
}
function backItems(){return [{x:W/2-100,y:H-110,w:200,h:50,label:'뒤로',act:()=>{sBack();go('title');}}];}
function pauseItems(){
 if(VS)return EMPTY;
 return [
  {x:W/2-110,y:H*.4+20,w:220,h:54,label:'계속하기',act:()=>{sOk();togglePause();}},
  {x:W/2-110,y:H*.4+86,w:220,h:54,label:'타이틀로',act:()=>{sBack();save();toTitle();}}
 ];
}
function overItems(){
 if(overT<.8)return EMPTY;
 return [
  {x:W/2-110,y:H*.32+200,w:220,h:54,label:'다시 도전',act:()=>{sOk();go('select');}},
  {x:W/2-110,y:H*.32+266,w:220,h:54,label:'타이틀',act:()=>{sBack();toTitle();}}
 ];
}
function items(){
 switch(mode){
  case 'title':return titleItems();
  case 'select':return selectItems();
  case 'options':return optionItems();
  case 'rank':return backItems();
  case 'shop':return shopItems();
  case 'pause':return pauseItems();
  case 'over':return overItems();
  default:return EMPTY;
 }
}
function hitItem(lx,ly){
 const a=items();
 for(let i=0;i<a.length;i++){const it=a[i];if(lx>=it.x&&lx<=it.x+it.w&&ly>=it.y&&ly<=it.y+it.h)return i;}
 return -1;
}
function press(i,lx){
 const a=items();const it=a[i];
 if(!it)return;
 focus=i;
 if(it.dis){sDeny();return;}
 if(it.adj){it.adj(lx!==undefined&&lx<it.x+it.w/2?-1:1);return;}
 if(it.act)it.act();
}
