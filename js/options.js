'use strict';
DPQuality.seed(['auto','high','mid','low'][SV.set.fx]);
DPQuality.onChange(resize);
const optSet=(tab,label,k,o)=>Object.assign({tab,label,type:'toggle',get:()=>o&&o.type?SV.set[k]:!!SV.set[k],set:v=>{SV.set[k]=+v;}},o);
const optPct=v=>Math.round(v)+'%';
DPSettings.setup({
 theme:{bg:'#fff0cf',text:'#3a1c10',accent:'#e8392e',accentText:'#ffffff',line:'#3a1c10',off:'#d9bf95'},
 onChange(){applyVol();applyFx();resize();if(!VS)save();},
 onOpen(){if(mode==='play'&&!VS)togglePause();},
 rows:[
  DPFx.row,
  optSet('sound','배경음','bgm',{type:'range',min:0,max:10,step:1,format:v=>v*10+'%'}),
  optSet('sound','효과음','sfx',{type:'range',min:0,max:10,step:1,format:v=>v*10+'%',done:sHit}),
  {tab:'sound',type:'toggle',label:'소리 끄기',get:()=>muted,set:toggleMute},
  optSet('screen','효과 양','fx',{type:'choice',options:[[0,'자동'],[1,'많게'],[2,'보통'],[3,'적게']]}),
  optSet('control','조작 감도','sens',{type:'range',min:1,max:10,step:1,format:v=>String(v)}),
  optSet('control','버튼 크기','bsz',{type:'range',min:80,max:140,step:5,format:optPct}),
  optSet('control','버튼 진하기','bop',{type:'range',min:30,max:100,step:5,format:optPct}),
  optSet('control','왼손 모드','left'),
  optSet('control','진동','vib'),
  optSet('game','난이도','dif',{type:'choice',options:DN.map((n,i)=>[i,n]),when:()=>!VS}),
  {tab:'game',type:'button',label:'데이터 초기화',text:'지우기',danger:true,when:()=>!VS,run(){SV=defSV();save();sBuy();applyVol();applyUp();applyFx();resize();}},
  {tab:'game',type:'button',label:'대전 그만두기',text:'나가기',danger:true,close:true,when:()=>!!VS,run:()=>mp.leave()}
 ]
});
