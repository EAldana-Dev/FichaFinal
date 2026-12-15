// Constantes de pantalla, canvas y utilidades matemáticas/DOM básicas.

const W=320,H=216,OY=24,T=16,GW=20,GH=12,S=4;
const cv=document.getElementById('cv');cv.width=W*S;cv.height=H*S;
const ctx=cv.getContext('2d');
const FONT='"Press Start 2P", monospace';
const rnd=(a,b)=>a+Math.random()*(b-a), ri=(a,b)=>Math.floor(rnd(a,b+1)), pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>v<a?a:v>b?b:v, dst=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const TAU=Math.PI*2;
const $=id=>document.getElementById(id);
const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
