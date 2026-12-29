'use strict';
const NM=['현관문이 열렸다','화투판 옆자리','꽉 막힌 귀성길','전 부치는 부엌','새벽 두 시 술상','설거지 당번','엄친아 등장','세배 돈 정산'];
const STB=[0,1,2,3,4,0,2,4];
const DIAL=['큰고모가 벌써 와 계신다.','할아버지가 옛날얘기를 꺼내셨다.','작은아빠 소주 세 병째다.','외할머니가 밥을 또 푸신다.','쌍둥이가 내 방에 들어갔다.','설거지가 산처럼 쌓였다.','엄마 친구 아들이 왔다고?','전원이 나만 쳐다본다.'];
const DN=['쉬움','보통','어려움'],FXN=['자동','높음','중간','낮음'];
const UPG=[{n:'말대꾸',d:'모든 반박의 위력 +8% / Lv',max:5,base:300},{n:'눈치 속도',d:'이동 속도 +4% / Lv',max:5,base:200},{n:'시작 핑계',d:'시작할 때 핑계 +1 / Lv',max:3,base:500},{n:'시작 멘탈',d:'시작할 때 멘탈 +1 / Lv',max:2,base:800}];

const MAXE=64,MAXPB=320,MAXEB=700,MAXPT=260,MAXIT=24;
function pool(n,f){const a=new Array(n);for(let i=0;i<n;i++)a[i]=f();return a;}
const EN=pool(MAXE,()=>({a:false,kind:0,x:0,y:0,px:0,py:0,sx:0,vx:0,vy:0,hp:0,mhp:0,hw:0,hh:0,bt:0,age:0,ph:0,f:0,amp:0,bh:0,drop:null,sc:0,fl:0,rot:PI,zt:0,ang:0,turn:0,sp:0,st:0,boss:false,car:false,spr:null,aux:0,aux2:0,rate:3,sm:0,dir:1,ty:0,bn:0,ba:0,t1:0,t2:0,t3:0,t4:0,t5:0,pp:0,cdc:0,tm:[0,0,0,0],parts:null,pa:0,bd:null,tot:0}));
const PB=pool(MAXPB,()=>({a:false,x:0,y:0,vx:0,vy:0,d:1,m:false,ang:0,sp:0,tt:0,s:0,k:1,p:0,last:-1,c:false,w:0}));
const EB=pool(MAXEB,()=>({a:false,x:0,y:0,vx:0,vy:0,r:4.2,big:0}));
const PT=pool(MAXPT,()=>({a:false,tp:0,x:0,y:0,vx:0,vy:0,l:0,m:1,sz:1,r:0,vr:0}));
const IT=pool(MAXIT,()=>({a:false,k:'P',x:0,y:0,vx:0,vy:0,t:0}));
const POP=pool(12,()=>({a:false,x:0,y:0,s:'',t:0}));
const EMPTY=[];

let mode='title',phase='wave',stage=1,score=0,nextLife=30000,credits=3,bio=BIO[0],view=0,focus=0,lastRank=-1,resetArm=0;
let titleT=0,overT=0,contT=0,lastCT=0,stT=0,warnT=0,clearT=0,banT=0,shake=0,flashA=0,bombT=0,bombTick=0,clearBonus=0,carpetY=0;
let EV=[],evI=0,bossRef=null,bgY=0;
let mc=0,endT=0,allClr=false,chBtn=false,chPtr=null,upAtk=1,upSpd=1,dprCap=2,fxQ=1,fxLv=0,slowT=0,clN=30,smQ='low';
const bgSpd=90;
const P={x:W/2,y:700,px:W/2,pl:0,alive:true,final:false,entering:false,inv:0,fire:0,msl:0,rt:0,power:2,lives:3,bombs:3,tilt:0,hr:4.5,ch:0,cg:false,cs:0};
const DM=[1,1.3,1.65],DB=[.98,1.14,1.3],DH=[.95,1.15,1.45];
const diff=()=>(1+Math.min(1.5,(stage-1)*.18))*DM[SV.set.dif];
const bs=()=>(1+Math.min(.6,(stage-1)*.07))*DB[SV.set.dif];
function vib(ms){if(SV.set.vib&&typeof navigator!=='undefined'&&navigator.vibrate){try{navigator.vibrate(ms);}catch(e){}}}
