// Dibujo de jugador, enemigos y jefes.

// Retrato: enemigos con sprite a escala entera; jefes se capturan a 1x y se reducen por un divisor entero
// (vecino más cercano) para que el retrato siga en la rejilla de píxeles.
const _PORT={};
function bossShot(k){if(_PORT[k])return _PORT[k];const n=96;
 const bk=document.createElement('canvas');bk.width=n;bk.height=n;bk.getContext('2d').drawImage(cv,0,0,n,n,0,0,n,n);
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.clearRect(0,0,n,n);ctx.translate(n/2,n/2);
 drawBoss({kind:k==='clone'?'glitchrey':k,x:0,y:0,mode:0,hp:1,max:1,st:0,t:0,beat:0,ph:0,ang:0},false);
 const c=document.createElement('canvas');c.width=n;c.height=n;const x=c.getContext('2d');x.drawImage(cv,0,0,n,n,0,0,n,n);
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,n,n);ctx.drawImage(bk,0,0);ctx.restore();
 const d=x.getImageData(0,0,n,n).data;let x0=n,y0=n,x1=-1,y1=-1;for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(d[(j*n+i)*4+3]>0){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j}
 const o=document.createElement('canvas');o.width=Math.max(1,x1-x0+1);o.height=Math.max(1,y1-y0+1);o.getContext('2d').drawImage(c,-x0,-y0);return _PORT[k]=o}
function portrait(k,x,y,sc,box){
 if(ESPR[k]){const c=SP[ESPR[k]].n;ctx.drawImage(c,Math.round(x-c.width*sc/2),Math.round(y-c.height*sc/2),c.width*sc,c.height*sc);return}
 const b=bossShot(k),dv=Math.max(1,Math.ceil(Math.max(b.width,b.height)/(box||30))),key=k+'/'+dv;
 let s=_PORT[key];if(!s){s=document.createElement('canvas');s.width=Math.ceil(b.width/dv);s.height=Math.ceil(b.height/dv);const q=s.getContext('2d');q.imageSmoothingEnabled=false;q.drawImage(b,0,0,s.width,s.height);_PORT[key]=s}
 ctx.drawImage(s,Math.round(x-s.width/2),Math.round(y-s.height/2))}
function drawPlayer(){const p=player;
 if(p.inv>0&&Math.floor(time*20)%2&&p.roll<=0)return;
 let s=p.form?SP[p.form]:(p.moving&&Math.floor(p.anim)%2?SP.p1:SP.p0);
 const x=p.x,y=p.y-3;
 if(p.roll>0)rotSpr(p.face<0?s.f:s.n,x,y,(.28-p.roll)/.28*TAU*p.face);
 else if(p.form==='cometa'||p.form==='bolido')rotSpr(s.n,x,y,Math.atan2(p.ay,p.ax)+Math.PI/2);
 else spr(s,x,y,p.face<0);
 if(p.shieldUp){ctx.globalAlpha=.55;ringP(x,y+1,10,1,'#3ee6e6');ctx.globalAlpha=1}
 if(p.form&&p.formT<5&&Math.floor(time*8)%2){ctx.globalAlpha=.5;spr(SP.p0,x,y,p.face<0);ctx.globalAlpha=1}
 if(p.getT>0&&p.getId){const ic=ITEM[p.getId].c,k=Math.min(1,(1.6-p.getT)/.3),sc=ic.width>12?1.5:2;const cy=Math.round(y-14-k*10+Math.sin(time*6));
  ctx.globalAlpha=.55*k;rotDraw(x,cy,20,time*2,c=>{c.fillStyle='#ffd23f';for(let i=0;i<8;i++){c.rotate(TAU/8);c.fillRect(5,-1,Math.round(14*k),2)}});ctx.globalAlpha=1;
  ctx.drawImage(ic,Math.round(x-ic.width*sc/2),Math.round(cy-ic.height*sc/2),ic.width*sc,ic.height*sc);
  if(Math.random()<.4)parts.push({k:'p',x:x+rnd(-10,10),y:cy+rnd(-10,10),vx:0,vy:-20,t:.4,col:'#fff'})}
}
let _DS=null;function dummySpr(){if(_DS)return _DS;const pal=Object.assign({},PAL,{f:'#f7d6b5',q:'#ff9ec4',u:'#fff1e0',v:'#d9a57c'});
 const H=[".ff.....","fqqf....","fqqfffff","ffffffff","ffffffff","ffwkffff","ffkkffff","fqqfuuuu",".fffuuuk","..ffuuku","...fffff","....vvvv",".fkffuuu","ffkffuuu","qfkffuuu",".vkffuuu","..vfffff","..fqqf..","..ffff.."];
 const full=h=>h.map(r=>r+[...r].reverse().join(''));
 const set=(a,y,x,c)=>{a[y]=a[y].slice(0,x)+c+a[y].slice(x+1)};
 const idle=full(H);set(idle,5,12,'w');set(idle,5,13,'k');
 set(idle,0,9,'p');set(idle,0,11,'p');set(idle,1,9,'p');set(idle,1,10,'k');set(idle,1,11,'p');set(idle,2,9,'p');set(idle,2,11,'p');
 const blink=idle.slice();for(const x of [2,3,12,13])set(blink,5,x,'f');
 const wave=idle.slice();for(const y of [12,13,14,15])for(const x of [13,14,15])set(wave,y,x,x===13?'f':'.');set(wave,9,15,'q');set(wave,10,14,'f');set(wave,10,15,'f');set(wave,11,14,'f');set(wave,11,15,'f');set(wave,11,13,'k');
 const hit=idle.slice();for(const x of [1,2,3,12,13,14])set(hit,5,x,'k');for(const x of [2,3,12,13])set(hit,6,x,x===2||x===12?'w':'k');set(hit,9,6,'u');set(hit,9,9,'k');set(hit,8,10,'k');hit.splice(13,1);hit.splice(3,1);
 _DS={idle:chr(idle,pal),blink:chr(blink,pal),wave:chr(wave,pal),hit:chr(hit,pal)};_DS.rows={idle,wave,hit};return _DS}
function drawEnemy(e){
 const white=e.flash>0;
 if(e.type==='boss'){drawBoss(e,white);if(e.arm){const ax=Math.round(e.x+e.r),ay=Math.round(e.y-e.r-6);rect(ax-1,ay-1,5,6,'#1a1028');rect(ax,ay,3,4,'#c0c0d8')}return}
 let s;const fr=Math.floor(e.anim)%2;
 switch(e.type){case 'bug':s=fr?SP.bug1:SP.bug0;break;case 'mini':s=SP.mini;break;case 'turret':s=SP.turret;break;case 'inv':case 'invrow':s=fr?SP.inv1:SP.inv0;break;
  case 'slime':s=SP.slime;break;case 'claw':s=SP.claw;break;case 'ghost':s=SP.ghost;break;case 'ball':s=SP.ball;break;case 'gold':s=SP.gold;break;
  case 'joy':s=SP.joy;break;case 'mimic':s=e.st?SP.mimicB:SP.mimicA;break;case 'speaker':s=SP.speaker;break;case 'pixelon':s=SP.pixelon;break;case 'topo':s=SP.moleE;break;case 'ladron':s=SP.ladron;break;case 'bombilla':s=SP.bombilla;break;case 'worm':s=SP.worm;break}
 if(e.type==='dummy'){const P=dummySpr(),x=Math.round(e.x),y=Math.round(e.y),hit=(e.sq||0)>0;
  rect(x-10,y+9,21,3,'#1a1028');rect(x-9,y+8,19,4,'#ff9ec4');rect(x-11,y+10,23,1,'#1a1028');rect(x-10,y+10,21,1,'#ff9ec4');rect(x-7,y+8,4,1,'#ffd0e4');rect(x-9,y+11,19,1,'#d9709e');
  const fr=hit?P.hit:(time%3.2<.12?P.blink:(Math.floor(time*2.5)%2?P.wave:P.idle)),by=hit?0:(Math.floor(time*2)%2?-1:0),jx=hit?(Math.floor(time*30)%2?1:-1):0;
  spr(fr,x+jx,y-fr.n.height/2+10+by,false,e.flash>.08);
  if(hit){const vx=x+jx+4,vy=y-fr.n.height+12;rect(vx,vy,1,1,'#e8364f');rect(vx+2,vy,1,1,'#e8364f');rect(vx+1,vy+1,1,1,'#e8364f');rect(vx,vy+2,1,1,'#e8364f');rect(vx+2,vy+2,1,1,'#e8364f')}
  return}
 if(e.type==='clone'){ctx.globalAlpha=.65+Math.random()*.3;drawBoss({...e,kind:'glitchrey'},white);ctx.globalAlpha=1;return}
 if(e.type==='topo'&&e.st===0){ctx.fillStyle='#5a3a22';ellipseP(e.x,e.y+2,7,4);rect(e.x-3,e.y-1,2,2,'#b5651d');rect(e.x+2,e.y,2,1,'#b5651d');return}
 if(e.type==='worm'){for(let k=6;k>=1;k--){const q=e.hist[e.hist.length-1-k*7];if(q){const qx=Math.round(q.x),qy=Math.round(q.y);rect(qx-4,qy-3,9,7,'#1a1028');rect(qx-3,qy-2,7,5,k%2?'#ff8a1f':'#ffd23f');rect(qx,qy-2,1,5,'#b5651d')}}}
 let y=e.y-2;if(e.type==='slime'&&e.st===1)y-=4;if(e.type==='ghost'){ctx.globalAlpha=.75+Math.sin(time*6)*.2}
 if(e.type==='claw'&&e.st===1&&Math.floor(time*20)%2){spr(s,e.x,y,false,true)}else spr(s,e.x,y,player.x<e.x,white);
 ctx.globalAlpha=1;
 if(e.type==='gold'){txt(Math.ceil(e.life)+'',e.x,e.y-16,'#ffd23f',6,'center')}
 if(e.type==='ladron'&&e.stolen){rect(e.x+3,e.y-2,5,5,'#3bdc6a');txt(''+e.stolen,e.x+5,e.y-12,'#3bdc6a',6,'center')}
 if(e.slowT>0){rect(e.x-5,e.y+3,10,1,'#c8f0ff');rect(e.x-3,e.y-6,1,1,'#c8f0ff');rect(e.x+3,e.y-4,1,1,'#c8f0ff')}
 if(e.arm){const ax=Math.round(e.x+e.r),ay=Math.round(e.y-e.r-3);rect(ax-1,ay-1,5,6,'#1a1028');rect(ax,ay,3,4,'#c0c0d8');rect(ax+1,ay+4,1,1,'#c0c0d8')}
 if(e.hp<e.max&&e.type!=='gold'){rect(e.x-6,e.y-e.r-6,12,2,'#1a1028');rect(e.x-6,e.y-e.r-6,12*Math.max(0,e.hp/e.max),2,'#e8364f')}
}
function drawBoss(b,white){const x=Math.round(b.x),y=Math.round(b.y);const C=(c)=>white?'#ffffff':c;
 (BOSS_DRAW[b.kind]||BOSS_DRAW.pinball)(b,x,y,C)}
// ---- dibujo de cada jefe y mini-jefe
BOSS_DRAW.tecnico=(b,x,y,C)=>{
rect(x-8,y-15,16,4,C('#ffd23f'));rect(x-9,y-12,18,2,C('#ffd23f'));rect(x-7,y-10,14,9,C('#f2b28a'));rect(x-5,y-8,2,2,C('#1a1028'));rect(x+3,y-8,2,2,C('#1a1028'));rect(x-6,y-4,12,2,C('#5a3a22'));
  rect(x-9,y-1,18,13,C('#2f7bff'));rect(x-6,y-1,2,6,C('#1f4aa0'));rect(x+4,y-1,2,6,C('#1f4aa0'));rect(x-3,y+3,6,4,C('#1f4aa0'));rect(x-8,y+12,6,3,C('#1a1028'));rect(x+2,y+12,6,3,C('#1a1028'));
  const wa=Math.round(Math.sin(time*6)*3);rect(x+10,y-4+wa,3,10,C('#c0c0d8'));rect(x+9,y-7+wa,5,3,C('#c0c0d8'));rect(x+10,y-6+wa,3,1,C('#1a1028'));rect(x-12,y,3,6,C('#f2b28a'));return
};
BOSS_DRAW.mama=(b,x,y,C)=>{
const yy=y-(b.st===1?5:0);ctx.fillStyle=C('#1a1028');circle(x,yy,15);ctx.fillStyle=C('#ff8a1f');circle(x,yy,14);ctx.fillStyle=C('#ffd23f');circle(x,yy,12);
  rect(x-6,yy-4,3,4,C('#1a1028'));rect(x+3,yy-4,3,4,C('#1a1028'));rect(x-5,yy-4,1,1,C('#fff'));rect(x+4,yy-4,1,1,C('#fff'));rect(x-4,yy+4,8,2,C('#e8364f'));rect(x-10,yy,3,2,C('#ff5fa2'));rect(x+7,yy,3,2,C('#ff5fa2'));
  rect(x-8,yy-17,6,5,C('#ff5fa2'));rect(x+2,yy-17,6,5,C('#ff5fa2'));rect(x-2,yy-16,4,3,C('#e8364f'));return
};
BOSS_DRAW.peluche=(b,x,y,C)=>{
ctx.fillStyle=C('#1a1028');circle(x-8,y-11,5);circle(x+8,y-11,5);circle(x,y-3,10);circle(x,y+9,9);ctx.fillStyle=C('#b5651d');circle(x-8,y-11,4);circle(x+8,y-11,4);circle(x,y-3,9);circle(x,y+9,8);ctx.fillStyle=C('#f2b28a');circle(x,y+10,5);circle(x,y,4);
  const k=C('#1a1028');rect(x-6,y-8,1,1,k);rect(x-4,y-8,1,1,k);rect(x-5,y-7,1,1,k);rect(x-6,y-6,1,1,k);rect(x-4,y-6,1,1,k);rect(x+3,y-8,3,3,k);rect(x+4,y-7,1,1,C('#e8364f'));rect(x-1,y-1,2,2,k);rect(x-1,y+6,3,1,k);rect(x,y+7,1,5,k);rect(x+6,y+3,1,4,C('#f4f1e8'));return
};
BOSS_DRAW.disco=(b,x,y,C)=>{
rect(x-15,y-12,30,26,C('#1a1028'));rect(x-14,y-11,28,24,C('#3a2560'));const bt=b.beat||0;[[x-4,y-10],[x+5,y-1],[x-4,y+8],[x-13,y-1]].forEach(([ax,ay],i)=>rect(ax,ay,8,8,C(i===bt%4?['#ff5fa2','#3ee6e6','#ffd23f','#3bdc6a'][i]:'#21123a')));
  rect(x-3,y-1,6,6,C('#05020a'));rect(x-6,y-21,12,9,C('#c0c0d8'));rect(x-4,y-19,8,3,C('#05020a'));rect(x-3,y-18,2,1,C('#3ee6e6'));rect(x+1,y-18,2,1,C('#3ee6e6'));rect(x-1,y-24,2,3,C('#c0c0d8'));rect(x-2,y-25,4,2,C('#e8364f'));return
};
BOSS_DRAW.glitchrey=(b,x,y,C)=>{
const ox=Math.random()<.3?ri(-3,3):0;const K=(dx,col)=>{rect(x-12+dx,y-8,24,18,col);rect(x-10+dx,y-14,4,6,col);rect(x-2+dx,y-16,4,8,col);rect(x+6+dx,y-14,4,6,col)};
  ctx.save();ctx.globalAlpha*=.6;K(-2+ox,C('#e8364f'));K(2-ox,C('#3ee6e6'));ctx.restore();K(0,C('#9b3dff'));rect(x-10,y-14,4,2,C('#ffd23f'));rect(x-2,y-16,4,2,C('#ffd23f'));rect(x+6,y-14,4,2,C('#ffd23f'));
  rect(x-7,y-4,4,4,C('#fff'));rect(x+3,y-4,4,4,C('#fff'));rect(x-6,y-3,2,2,C('#1a1028'));rect(x+4,y-3,2,2,C('#1a1028'));rect(x-6,y+4,12,2,C('#3bdc6a'));
  for(let i=0;i<3;i++)rect(x-12+ri(0,20),y-10+ri(0,18),ri(2,6),1,C(pick(['#fff','#3bdc6a','#ff5fa2'])));return
};
BOSS_DRAW.conserje=(b,x,y,C)=>{
rect(x-6,y-21,12,4,C('#4a4a6a'));rect(x-7,y-18,14,2,C('#4a4a6a'));rect(x-5,y-16,10,8,C('#f2b28a'));rect(x-3,y-14,2,2,C('#1a1028'));rect(x+1,y-14,2,2,C('#1a1028'));rect(x-4,y-10,8,1,C('#8a8aa8'));
  rect(x-8,y-8,16,17,C('#8a8aa8'));rect(x-8,y-8,16,2,C('#4a4a6a'));rect(x+2,y-5,4,3,C('#ffd23f'));rect(x-7,y+9,6,8,C('#4a4a6a'));rect(x+1,y+9,6,8,C('#4a4a6a'));rect(x-8,y+16,7,2,C('#1a1028'));rect(x+1,y+16,7,2,C('#1a1028'));
  const sw=Math.round(Math.sin(time*4)*2);rect(x-12+sw,y-14,2,28,C('#b5651d'));rect(x-16+sw,y+12,10,5,C('#c0c0d8'));for(let i=0;i<5;i++)rect(x-16+sw+i*2,y+17,1,2,C('#c0c0d8'));
  rect(x+8,y+2,3,3,C('#ffd23f'));rect(x+10,y+4,2,4,C('#ffd23f'));return
};
BOSS_DRAW.operador=(b,x,y,C)=>{
  rect(x-15,y-18,30,34,C('#0a0412'));rect(x-14,y-17,28,32,C('#4a2a6a'));rect(x-12,y-16,24,4,C('#ff5fa2'));
  rect(x-11,y-10,22,13,C('#05020a'));
  const blink=Math.floor(time*2)%5===0;rect(x-8,y-7,5,blink?1:4,C('#e8364f'));rect(x+3,y-7,5,blink?1:4,C('#e8364f'));rect(x-6,y-1,12,2,C(b.mode===0?'#ffd23f':'#e8364f'));
  rect(x-12,y+5,24,6,C('#1a1028'));rect(x-8,y+7,2,2,C('#e8364f'));rect(x-3,y+7,2,2,C('#ffd23f'));rect(x+2,y+7,2,2,C('#3ee6e6'));rect(x+6,y+5,2,4,C('#c0c0d8'));
  rect(x-18,y-4+Math.sin(time*4)*3,4,10,C('#4a2a6a'));rect(x+14,y-4-Math.sin(time*4)*3,4,10,C('#4a2a6a'));
};
BOSS_DRAW.grua=(b,x,y,C)=>{
  rect(x-1,0-OY+OY,2,y-10,C('#8a8aa8'));
  rect(x-14,y-12,28,10,C('#0a0412'));rect(x-13,y-11,26,8,C('#c0c0d8'));rect(x-9,y-9,5,4,C('#e8364f'));rect(x+4,y-9,5,4,C('#e8364f'));
  const o=Math.sin(time*3)*3;rect(x-14-o,y-3,3,14,C('#c0c0d8'));rect(x+11+o,y-3,3,14,C('#c0c0d8'));rect(x-12-o,y+10,4,3,C('#c0c0d8'));rect(x+8+o,y+10,4,3,C('#c0c0d8'));
  rect(x-4,y-2,8,6,C('#ffd23f'));rect(x-2,y,4,2,C('#1a1028'));
};
BOSS_DRAW.pinball=(b,x,y,C)=>{
  ctx.fillStyle=C('#0a0412');circle(x,y,13);ctx.fillStyle=C('#c0c0d8');circle(x,y,12);
  rect(x-7,y-8,4,3,C('#f4f1e8'));rect(x-6,y-3,4,3,C('#1a1028'));rect(x+2,y-3,4,3,C('#1a1028'));rect(x-5,y+4,10,2,C('#e8364f'));
  rect(x-7,y-15,14,3,C('#ffd23f'));rect(x-7,y-18,2,3,C('#ffd23f'));rect(x-1,y-19,2,4,C('#ffd23f'));rect(x+5,y-18,2,3,C('#ffd23f'));
};
