'use strict';
let VS=null,vsSave='';
function vsNextStage(){
 stage=stage>=8?1:stage+1;phase='wave';bio=BIO[STB[(stage-1)%8]];buildStage();banT=2;P.inv=Math.max(P.inv,2);
}
function vsNag(n){
 const c=Math.min(8,3+n);
 for(let i=0;i<c;i++)spawn(5,W*(i+.5)/c,-30-(i%2)*40,null);
 shake=Math.max(shake,12);vib(60);sWarn();
}

let vsQuitAt=0;
function vsQuit(){
 const n=Date.now();
 if(n-vsQuitAt<2500){mp.leave();return;}
 vsQuitAt=n;
 mp.toast('한 번 더 누르면 대전을 그만둡니다');
}

const mp=DPMulti.setup({
 game:'Mini_SkyAce',version:1,title:'사촌 잔소리 떠넘기기',desc:'100초 동안 점수가 높으면 승리. 만 점마다 상대에게 잔소리가 날아갑니다.',
 rule:'score',time:100,aiScore:[18000,34000,60000],aiStep:100,attackEvery:10000,attackText:'사촌이 잔소리를 떠넘겼다!',hudTop:44,
 theme:{accent:'#e8392e',accentInk:'#ffffff',bg:'#fff0cf',ink:'#3a1c10',line:'#3a1c10'},
 onPrepare(m){
  if(!VS)vsSave=JSON.stringify(SV);
  VS=m;
  SV=JSON.parse(vsSave);SV.up=SV.up.map(()=>0);SV.set.dif=1;SV.stSel=1+Math.floor(m.rand()*Math.min(4,8));SV.maxSt=8;SV.sel=0;
  DPMulti.withSeed(m.seed,()=>startGame());
  P.power=3;
 },
 getScore:()=>score,
 onAttack:vsNag,
 onEnd(){mode='pause';},
 onExit(){SV=JSON.parse(vsSave);VS=null;applyUp();toTitle();}
});
DPRotate.button({css:'left:10px;top:10px',when:()=>mode==='title'&&!mp.busy});
