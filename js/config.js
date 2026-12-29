'use strict';
const cv=document.getElementById('c');
const ctx=cv.getContext('2d',{alpha:false});
let W=450;
const TAU=Math.PI*2,PI=Math.PI;
let H=800,cw=0,ch=0,dpr=1,sc=1,ox=0,oy=0,safeT=0,safeB=0,safeR=0,insT=0,insB=0;
const FONT='"Black Han Sans","Noto Sans KR","Malgun Gothic","Apple SD Gothic Neo",Impact,sans-serif';
const rand=(a,b)=>a+Math.random()*(b-a);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
if(document.fonts&&document.fonts.load){document.fonts.load('40px "Black Han Sans"').catch(()=>{});}

const SKEY='dawnwings_save1';
const defSV=()=>({hi:0,coins:0,un:[true,false,false,false],sel:0,rank:[],clr:0,maxSt:1,stSel:1,up:[0,0,0,0],set:{bgm:7,sfx:8,sens:5,vib:1,dif:1,fx:0,left:0,bsz:100,bop:90},run:null});
let SV=defSV();
function loadSave(){
 try{
  const raw=localStorage.getItem(SKEY);
  const j=raw?JSON.parse(raw):null;
  if(j&&typeof j==='object'){
   if(typeof j.hi==='number')SV.hi=j.hi;
   if(typeof j.coins==='number')SV.coins=j.coins;
   if(typeof j.clr==='number')SV.clr=j.clr;
   if(typeof j.maxSt==='number')SV.maxSt=clamp(j.maxSt,1,8);
   if(typeof j.stSel==='number')SV.stSel=clamp(j.stSel,1,8);
   if(Array.isArray(j.up))for(let i=0;i<4;i++)if(typeof j.up[i]==='number')SV.up[i]=j.up[i];
   if(Array.isArray(j.un))for(let i=0;i<4;i++)SV.un[i]=!!j.un[i]||i===0;
   if(typeof j.sel==='number'&&j.sel>=0&&j.sel<4)SV.sel=j.sel;
   if(Array.isArray(j.rank))SV.rank=j.rank.filter((r)=>r&&typeof r.s==='number').slice(0,5);
   if(j.set){for(const k of ['bgm','sfx','sens','vib','dif','fx','left','bsz','bop']){if(typeof j.set[k]==='number')SV.set[k]=j.set[k];}}
   if(j.run&&typeof j.run.stage==='number')SV.run=j.run;
  }
 }catch(e){}
 if(!SV.un[SV.sel])SV.sel=0;
SV.stSel=Math.min(SV.stSel,SV.maxSt);
}
function save(){if(VS)return;try{localStorage.setItem(SKEY,JSON.stringify(SV));}catch(e){}}
loadSave();
