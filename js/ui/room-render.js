// Dibujo de la sala: fondo, puertas, objetos del suelo, balas y efectos.

function startFX(){txt('EL ÚLTIMO NIVEL',160,20,Math.random()<.05?'#5a2a36':'#ff5fa2',10,'center');txt('ARCADE DE BARRIO · DESDE 1979',160,33,'#3ee6e6',5,'center');
 rect(232,44,46,14,'#1a1028');rect(233,45,44,12,'#e8364f');txt('CERRADO',255,48,'#f4f1e8',5,'center');
 rect(146,86,28,5,'#ffd23f');rect(148,91,24,10,'#3a2560');rect(146,101,28,3,'#ffd23f');txt('FICHI',160,93,'#ffd23f',5,'center');
 drawFichiWorld(160,66);txt('PELUCHITO',236,128,'#ff9ec4',5,'center')}
function buildCraftBG(rm){
 const c=document.createElement('canvas');c.width=W;c.height=GH*T;const x=c.getContext('2d');
 const R=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b,w,h)};
 for(let ty=1;ty<GH-1;ty++)for(let tx=1;tx<GW-1;tx++){R(tx*T,ty*T,T,T,(tx+ty)%2?'#1c0a16':'#130610');if((tx+ty)%2===0){R(tx*T+7,ty*T+6,2,4,'#3a1a20');R(tx*T+6,ty*T+7,4,2,'#3a1a20')}}
 // red carpet
 R(144,0,32,GH*T,'#6a0f20');R(146,0,28,GH*T,'#8a1428');R(144,0,1,GH*T,'#ffd23f');R(175,0,1,GH*T,'#ffd23f');
 for(let y=4;y<GH*T;y+=8){R(158,y,4,1,'#b5263c');R(159,y-1,2,3,'#b5263c')}
 // dais
 R(116,62,88,64,'#ffd23f');R(117,63,86,62,'#3a1426');R(120,66,80,56,'#2a0e1c');R(120,66,80,1,'#5a2a36');
 // walls
 for(let tx=0;tx<GW;tx++){const X=tx*T;
  if(tx!==9&&tx!==10){R(X,0,T,T,'#0a0412');R(X+1,0,T-2,T-1,'#3a1030');R(X+2,1,T-4,3,'#ffd23f');R(X+3,5,T-6,6,'#05020a');R(X+5,7,6,2,pick(['#ff5fa2','#3ee6e6','#ffd23f']));R(X+2,12,T-4,2,'#1a1028')}
  R(X,(GH-1)*T,T,T,'#0a0412');R(X+1,(GH-1)*T+1,T-2,T-2,'#3a1030');R(X,(GH-1)*T+1,T,1,'#ffd23f')}
 for(let ty=1;ty<GH-1;ty++)for(const tx of [0,GW-1]){const X=tx*T,Y=ty*T;R(X,Y,T,T,'#0a0412');R(X+1,Y+1,T-2,T-2,'#3a1030');R(tx?X+1:X+T-2,Y,1,T,'#ffd23f');
  if(ty%2===0){R(X+5,Y+3,6,4,'#ffd23f');R(X+4,Y+3,1,2,'#ffd23f');R(X+11,Y+3,1,2,'#ffd23f');R(X+7,Y+7,2,3,'#ffd23f');R(X+5,Y+10,6,2,'#b5651d');R(X+6,Y+4,1,1,'#fff')}}
 // hi-score board
 x.font='6px '+FONT;x.textBaseline='top';x.textAlign='left';
 R(24,22,60,40,'#0a0412');R(26,24,56,36,'#05020a');x.fillStyle='#ffd23f';x.fillText('HI-SCORE',30,27);
 [['AAA','99990'],['NIC','87650'],['TOP','70120']].forEach(([a,b],i)=>{x.fillStyle=['#3ee6e6','#ff5fa2','#f4f1e8'][i];x.fillText(a+' '+b,30,37+i*8)});
 // prize counter
 R(236,22,60,40,'#0a0412');R(238,24,56,36,'#2a0e1c');x.fillStyle='#ff5fa2';x.fillText('PREMIOS',244,27);
 for(let i=0;i<5;i++){R(242+i*10,38,8,8,['#ffd23f','#3ee6e6','#ff5fa2','#3bdc6a','#9b3dff'][i]);R(242+i*10,48,8,2,'#b5651d')}R(240,52,52,6,'#3a1030');
 // stanchions + velvet ropes (open at the front)
 const posts=[[112,58],[208,58],[112,130],[208,130]];
 x.strokeStyle='#b5263c';x.lineWidth=2;
 const rope=(a,b)=>{x.beginPath();x.moveTo(a[0],a[1]-6);x.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2,b[0],b[1]-6);x.stroke()};
 rope(posts[0],posts[1]);rope(posts[0],posts[2]);rope(posts[1],posts[3]);
 for(const [px,py] of posts){R(px-1,py-8,3,9,'#ffd23f');R(px-2,py-10,5,3,'#ffd23f');R(px-3,py,7,2,'#b5651d')}
 // the table
 const a=144,b=80;
 R(a-2,b+26,4,8,'#3a2010');R(a+30,b+26,4,8,'#3a2010');
 R(a-4,b-2,40,30,'#1a0a06');R(a-3,b-1,38,28,'#5a3a22');R(a-3,b-1,38,2,'#ffd23f');R(a-3,b+25,38,2,'#b5651d');
 R(a+2,b+2,28,20,'#0a0412');
 R(a-1,b+4,2,10,'#c0c0d8');R(a-2,b+3,4,2,'#c0c0d8');R(a+32,b+6,2,8,'#e8364f');R(a+32,b+14,2,3,'#c0c0d8');
 return c}
function craftFX(){
 ctx.globalAlpha=.42;rect(0,0,W,GH*T,'#000');ctx.globalAlpha=1;
 const srcs=[[20,4,'#ffd23f'],[300,4,'#ff5fa2'],[16,172,'#3ee6e6'],[304,172,'#ffd23f']];
 ctx.save();ctx.globalCompositeOperation='lighter';
 srcs.forEach(([sx,sy,col],i)=>{const tx=160+Math.sin(time*.8+i*1.7)*10,ty=96+Math.cos(time*.6+i)*4;
  const a=Math.atan2(ty-sy,tx-sx),d=Math.hypot(tx-sx,ty-sy)+16,s=.17;
  const g=ctx.createLinearGradient(sx,sy,tx,ty);g.addColorStop(0,col+'88');g.addColorStop(1,col+'18');ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx+Math.cos(a-s)*d,sy+Math.sin(a-s)*d);ctx.lineTo(sx+Math.cos(a+s)*d,sy+Math.sin(a+s)*d);ctx.closePath();ctx.fill()});
 const g=ctx.createRadialGradient(160,96,4,160,96,48);g.addColorStop(0,'#fff6c070');g.addColorStop(1,'#fff6c000');ctx.fillStyle=g;ctx.fillRect(108,46,104,100);
 ctx.restore();
 for(const [sx,sy] of srcs){rect(sx-4,sy-3,8,6,'#1a1028');rect(sx-3,sy-2,6,4,'#c0c0d8');rect(sx-1,sy-1,2,2,'#fff')}
 for(let i=0;i<9;i++){const on=(Math.sin(time*4+i*.9)+1)/2;ctx.globalAlpha=.4+on*.6;rect(148+(i%3)*8,83+Math.floor(i/3)*6,7,5,i%2?'#3ee6e6':'#ff5fa2');ctx.globalAlpha=1}
 for(let i=0;i<26;i++){const px=(i*53+time*(6+i%5))%W,py=(i*37+Math.sin(time+i)*10+200)%(GH*T);if(Math.abs(px-160)<95)rect(px,py,1,1,'#fff6c0')}
 if(Math.random()<.15)parts.push({k:'p',x:rnd(146,174),y:rnd(82,100),vx:0,vy:-14,t:.5,col:pick(['#ffd23f','#3ee6e6','#ff5fa2'])});
}
function craftTop(){
 txt('MESA DE CRAFTEO',160,40,Math.random()<.04?'#5a2a36':'#ff5fa2',8,'center');
 if(nearTable()){const y=62+Math.sin(time*6)*2,w=72;rect(160-w/2,y,w,12,'#05020add');rect(160-w/2,y,w,1,'#ffd23f');if(lastDev==='pad')rich('{SE} CRAFTEAR',160,y+1,'#ffd23f','center');else txt('E: CRAFTEAR',160,y+3,'#ffd23f',6,'center')}
}
function buildBG(rm){
 if(rm.type==='craft')return buildCraftBG(rm);
 const c=document.createElement('canvas');c.width=W;c.height=GH*T;const x=c.getContext('2d');
 const th=rm.th;x.fillStyle=th.fl;x.fillRect(0,0,c.width,c.height);
 // arcade carpet
 x.globalAlpha=.34;
 for(let i=0;i<260;i++){const px=ri(16,W-24),py=ri(16,GH*T-24);x.fillStyle=pick(th.neon);const s=Math.random();
  if(s<.25){x.fillRect(px,py,1,1);x.fillRect(px+1,py+1,1,1);x.fillRect(px+2,py,1,1);x.fillRect(px+3,py+1,1,1)}
  else if(s<.5){x.fillRect(px,py,3,1);x.fillRect(px+1,py-1,1,3)}
  else if(s<.7){x.fillRect(px,py,1,1);x.fillRect(px+1,py+1,2,1);x.fillRect(px+3,py+2,1,1)}
  else if(s<.85){x.fillRect(px,py,2,2)}
  else{x.fillRect(px,py,4,1);x.fillRect(px,py+3,4,1);x.fillRect(px,py,1,4);x.fillRect(px+3,py,1,4)}}
 x.globalAlpha=1;
 for(let ty=0;ty<GH;ty++)for(let tx=0;tx<GW;tx++){const v=rm.g[ty][tx],X=tx*T,Y=ty*T;
  if(v===1){
   if(ty===0){drawCab(x,X,Y,th,true)}
   else{x.fillStyle='#120822';x.fillRect(X,Y,T,T);x.fillStyle=th.cab;x.fillRect(X+1,Y+1,T-2,T-2);x.fillStyle='#0a0412';x.fillRect(X+3,Y+3,T-6,T-6);x.fillStyle=th.neon[0];x.globalAlpha=.5;
    if(tx===0)x.fillRect(X+T-2,Y,1,T);if(tx===GW-1)x.fillRect(X+1,Y,1,T);if(ty===GH-1)x.fillRect(X,Y+1,T,1);x.globalAlpha=1}
  } else if(v===2) drawCab(x,X,Y,th,false);
 }
 if(rm.hint){x.globalAlpha=.55;x.fillStyle='#f4f1e8';x.font='6px '+FONT;x.textAlign='center';x.fillText('WASD MOVER · FLECHAS/CLIC DISPARAR',160,110);x.fillText('ESPACIO RODAR · E CRAFTEAR',160,122);x.globalAlpha=1}
 if(rm.type==='taller'){x.globalAlpha=.5;x.fillStyle='#ffd23f';x.font='6px '+FONT;x.textAlign='center';const t=rm.tip;const words=t.split(' ');let l1='',l2='';for(const w of words){if((l1+w).length<38&&!l2)l1+=w+' ';else l2+=w+' '}x.fillText(l1.trim(),160,136);x.fillText(l2.trim(),160,146);x.globalAlpha=1}
 return c;
}
function drawCab(x,X,Y,th,wall){
 x.fillStyle='#0a0412';x.fillRect(X,Y,T,T);x.fillStyle=th.cab;x.fillRect(X+1,Y,T-2,T-1);
 x.fillStyle=pick(th.neon);x.fillRect(X+2,Y+1,T-4,2);
 x.fillStyle='#05020a';x.fillRect(X+3,Y+4,T-6,6);
 x.fillStyle=pick(th.neon);for(let i=0;i<4;i++)x.fillRect(X+4+ri(0,7),Y+5+ri(0,4),1,1);
 x.fillStyle='#1a1028';x.fillRect(X+2,Y+11,T-4,3);x.fillStyle='#e8364f';x.fillRect(X+4,Y+12,1,1);x.fillStyle='#ffd23f';x.fillRect(X+9,Y+12,1,1);x.fillStyle='#3ee6e6';x.fillRect(X+11,Y+12,1,1);
 if(!wall){x.fillStyle='#00000066';x.fillRect(X,Y+T-1,T,1)}
}
function drawRoom(){
 const th=room.th;
 ctx.drawImage(room.bg,0,0);
 if(room.type==='craft'){craftFX();drawFichiWorld(124,90)}
 if(room.type==='start'){startFX();Bus.emit('lobbyDraw')}
 // screen flicker on top cabinets
 if(Math.random()<.3){const tx=ri(1,GW-2);if(!(tx===9||tx===10)){rect(tx*T+3,4,T-6,6,pick(th.neon));ctx.globalAlpha=.6;rect(tx*T+4,5,ri(2,8),1,'#fff');ctx.globalAlpha=1}}
 // doors
 for(const tx of [9,10]){const X=tx*T;
  if(room.door){rect(X,0,T,T,'#000');ctx.globalAlpha=.4+Math.sin(time*6)*.3;rect(X,T-3,T,3,'#ffd23f');ctx.globalAlpha=1}
  else{rect(X,0,T,T,'#3a3a5a');for(let i=1;i<T;i+=3)rect(X,i,T,1,'#22223a')}
 }
 if(room.door){txt('SALIDA',160,2,'#ffd23f',6,'center')}
 // hazards under
 for(const h of hazards){
  if(h.k==='zap'){if(h.t>0){if(Math.floor(time*10)%2)ctx.strokeStyle='#ffd23f',ctx.lineWidth=1,ctx.strokeRect(h.tx*T+1.5,h.ty*T+1.5,T-3,T-3)}else{rect(h.tx*T,h.ty*T,T,T,'#3ee6e6aa');for(let i=0;i<4;i++)rect(h.tx*T+ri(0,15),h.ty*T+ri(0,15),2,1,'#fff')}}
  if(h.k==='drop'&&h.t>0){const r=h.r*(1-h.t*.4);ctx.fillStyle=h.bomb?'#ff5fa255':'#e8364f55';ellipseP(h.x,h.y,r,r*.6);
   if(h.bomb){const fy=h.y-h.t*120;rect(h.x-2,fy-2,5,5,'#1a1028');rect(h.x-1,fy-1,3,3,'#9b3dff');rect(h.x,fy-4,1,2,'#ffd23f')}
   else if(h.bucket){const fy=h.y-h.t*120;rect(h.x-4,fy-4,9,8,'#1a1028');rect(h.x-3,fy-3,7,6,'#2f7bff');rect(h.x-3,fy-3,7,1,'#c0c0d8')}
   else{rect(h.x-1,h.y-h.t*100-8,3,h.t*100,'#c0c0d8');rect(h.x-5,h.y-8,11,3,'#c0c0d8')}}
  if(h.k==='puddle'){ctx.globalAlpha=Math.min(.55,h.t*.3);ctx.fillStyle='#2f7bff';ellipseP(h.x,h.y,h.r,h.r*.6);rect(h.x-8,h.y-4,6,1,'#c8f0ff');ctx.globalAlpha=1}
  if(h.k==='fire'){ctx.globalAlpha=h.t;rect(h.x-2,h.y-2,4,4,Math.random()<.5?'#ff8a1f':'#ffd23f');ctx.globalAlpha=1}
 }
 // chest & trader
 if(room.chest){const c=room.chest;const y=c.y+(c.open?0:Math.sin(time*4)*1);rect(c.x-8,y-5,16,11,'#1a1028');rect(c.x-7,y-4,14,9,c.big?'#9b3dff':'#b5651d');rect(c.x-7,y-1,14,2,'#ffd23f');rect(c.x-1,y-2,2,4,'#f4f1e8');if(c.open)rect(c.x-7,y-4,14,3,'#1a1028')}
 if(room.trader){const t=room.trader;rect(t.x-9,t.y-14,18,26,'#1a1028');rect(t.x-8,t.y-13,16,24,'#e8364f');rect(t.x-6,t.y-11,12,9,'#05020a');txt('4F',t.x,t.y-10,'#ffd23f',6,'center');rect(t.x-6,t.y+1,12,2,'#ffd23f');rect(t.x-2,t.y+5,4,4,'#05020a');txt('CANJE',t.x,t.y+14,'#f4f1e8',6,'center')}
 for(const a of allies){if(a.t<3&&Math.floor(time*8)%2)continue;const x=Math.round(a.x),y=Math.round(a.y);rect(x-5,y-1,10,7,'#1a1028');rect(x-4,y,8,5,'#2f7bff');rect(x-3,y-5,6,5,'#1a1028');rect(x-2,y-4,4,3,'#3ee6e6');rect(x-1,y-3,2,1,'#fff')}
 // portals
 for(const o of portals){const r=Math.round(6+Math.sin(time*20)*2),ox=Math.round(o.x),oy=Math.round(o.y);rect(ox-r,oy-r,r*2,1,'#9b3dff');rect(ox-r,oy+r-1,r*2,1,'#9b3dff');rect(ox-r,oy-r,1,r*2,'#9b3dff');rect(ox+r-1,oy-r,1,r*2,'#9b3dff');rect(o.x-1,o.y-1,2,2,'#ff5fa2')}
 // pickups
 for(const k of pickups){const bob=Math.sin(time*5+k.x)*1;
  if(k.k==='res')ctx.drawImage(RES[k.r].c,Math.round(k.x-5),Math.round(k.y-5+bob));
  else if(k.k==='heart')ctx.drawImage(SP.heart,Math.round(k.x-4),Math.round(k.y-3+bob));
  else{rect(k.x-5,k.y-6+bob,10,12,'#1a1028');rect(k.x-4,k.y-5+bob,8,10,'#f4f1e8');rect(k.x-3,k.y-3+bob,6,1,'#2f7bff');rect(k.x-3,k.y-1+bob,6,1,'#2f7bff');rect(k.x-3,k.y+1+bob,4,1,'#2f7bff')}}
 {const RT=ROOM_TYPES[room.type];if(RT&&RT.drawFloor)RT.drawFloor()}
 // sorted actors
 const list=[...ents,player].sort((a,b)=>a.y-b.y);
 for(const e of list){
  ctx.globalAlpha=.35;ctx.fillStyle='#000';ellipseP(e.x,e.y+(e.r||4)+1,(e.r||4)+1,2);ctx.globalAlpha=1;
  if(e===player)drawPlayer();else drawEnemy(e);
 }
 // bullets
 for(const b of bullets){const x=Math.round(b.x),y=Math.round(b.y);
  if(b.e&&b.kind==='wrench'){rotDraw(x,y,6,time*14,c=>{c.fillStyle='#1a1028';c.fillRect(-4,-1,8,3);c.fillStyle='#c0c0d8';c.fillRect(-3,-.5,6,2);c.fillRect(-5,-2,2,5)})}
  else if(b.e&&EBULLET_DRAW[b.kind])EBULLET_DRAW[b.kind](b,x,y);
  else if(b.e){rect(x-2,y-2,5,5,'#1a1028');rect(x-1,y-1,3,3,'#ff3d6e');rect(x,y,1,1,'#fff')}
  else if(b.kind==='laser'){lineP(x,y,x-b.vx*.025,y-b.vy*.025,2,'#3ee6e6');rect(x,y,1,1,'#fff')}
  else if(b.kind==='pin'){rect(x-4,y-3,8,6,'#1a1028');rect(x-3,y-4,6,8,'#1a1028');rect(x-3,y-3,6,6,'#c0c0d8');rect(x-2,y-2,2,2,'#fff')}
  else if(b.kind==='claw'){rect(x-2,y-2,4,4,'#c0c0d8');rect(x-3,y+1,1,2,'#c0c0d8');rect(x+2,y+1,1,2,'#c0c0d8');rect(x-1,y-1,2,2,'#e8364f')}
  else if(b.kind==='shur'){const r=(time*20)%2<1;rect(x-1,y-3,2,6,'#c0c0d8');rect(x-3,y-1,6,2,'#c0c0d8');if(r)rect(x,y,1,1,'#9b3dff')}
  else if(b.kind==='wave'){const a=Math.atan2(b.vy,b.vx);arcP(x-Math.cos(a)*4,y-Math.sin(a)*4,6,a-1,a+1,2,Math.floor(time*20)%2?'#ff5fa2':'#3ee6e6')}
  else if(b.kind==='pizza'){ctx.fillStyle='#1a1028';circle(x,y,5);ctx.fillStyle='#ffd23f';circle(x,y,4);ctx.fillStyle='#ff8a1f';circle(x,y,3);rect(x-2,y-1,1,1,'#e8364f');rect(x+1,y+1,1,1,'#e8364f');rect(x,y-2,1,1,'#e8364f')}
  else if(b.kind==='slice'){rect(x-2,y-1,4,3,'#1a1028');rect(x-1,y-1,3,2,'#ffd23f');rect(x,y,1,1,'#e8364f')}
  else if(b.kind==='rocket'){const fl=Math.random()<.5?'#ffd23f':'#ff8a1f';rotDraw(x,y,6,Math.atan2(b.vy,b.vx),c=>{c.fillStyle='#1a1028';c.fillRect(-4,-2,8,4);c.fillStyle='#c0c0d8';c.fillRect(-3,-1,6,2);c.fillStyle='#e8364f';c.fillRect(2,-1,2,2);c.fillStyle=fl;c.fillRect(-5,-1,2,2)})}
  else{const q=b.r>2?2:0,c=b.crit?'#ff5fa2':'#ffd23f';rect(x-2-q,y-2-q,5+q*2,5+q*2,'#1a1028');rect(x-1-q,y-1-q,3+q*2,3+q*2,c);rect(x,y,1,1,'#fff')}}
 // hazards over
 for(const h of hazards){if(h.k==='laser'){if(h.t<0){ctx.globalAlpha=.4+Math.sin(time*30)*.3;if(h.hor)rect(16,h.pos,W-32,1,'#e8364f');else rect(h.pos,16,1,GH*T-32,'#e8364f');ctx.globalAlpha=1}
  else{const col=Math.floor(time*20)%2?'#ff5fa2':'#fff';if(h.hor){rect(16,h.pos-2,h.gap-20-16,4,col);rect(h.gap+20,h.pos-2,W-16-h.gap-20,4,col);rect(16,h.pos-1,h.gap-36,2,'#fff');}else{rect(h.pos-2,16,4,h.gap-20-16,col);rect(h.pos-2,h.gap+20,4,GH*T-16-h.gap-20,col)}}}}
 // particles
 for(const q of parts){
  if(q.k==='p'){ctx.globalAlpha=Math.min(1,q.t*3);rect(Math.round(q.x),Math.round(q.y),2,2,q.col);ctx.globalAlpha=1}
  if(q.k==='heart'){ctx.globalAlpha=Math.min(1,q.t*2);const x=Math.round(q.x),y=Math.round(q.y),c='#ff5fa2';rect(x-2,y,2,1,c);rect(x+1,y,2,1,c);rect(x-2,y+1,5,1,c);rect(x-1,y+2,3,1,c);rect(x,y+3,1,1,c);rect(x-2,y,1,1,'#ffd0e4');ctx.globalAlpha=1}
  if(q.k==='ring'){ctx.globalAlpha=Math.min(1,q.t*3);ringP(q.x,q.y,q.r*(1-q.t),2,q.col);ctx.globalAlpha=1}
  if(q.k==='arc'){ctx.globalAlpha=Math.min(1,q.t*6);arcP(q.x,q.y,22,q.a-.9,q.a+.9,4,q.col,1,'#fff');ctx.globalAlpha=1}
 }
 for(const f of floats){ctx.globalAlpha=Math.min(1,f.t*2);txt(f.s,Math.round(f.x),Math.round(f.y),f.col,5,'center');ctx.globalAlpha=1}
 drawPops();
 if(room.type==='craft')craftTop();
 {const RT=ROOM_TYPES[room.type];if(RT&&RT.drawTop)RT.drawTop()}
 for(const b of bubbles){const w=b.s.length*5+5,bx=Math.round(clamp(b.x-w/2,2,W-w-2)),by=Math.round(Math.max(2,b.y-(b.e.r||6)-18));ctx.globalAlpha=Math.min(1,b.t*3);rect(bx-1,by-1,w+2,11,'#1a1028');rect(bx,by,w,9,'#f4f1e8');rect(Math.round(clamp(b.x,bx+2,bx+w-3))-1,by+9,3,2,'#f4f1e8');txt(b.s,bx+3,by+2,'#1a1028',5,'left',true);ctx.globalAlpha=1}
 if(cards.length){const c=cards[0],B=BEST[c.k],a=Math.min(1,c.t*2,(4-c.t)*4);ctx.globalAlpha=a;const y0=GH*T-46;rect(4,y0,160,42,'#05020aee');rect(4,y0,160,1,'#ff5fa2');rect(4,y0+41,160,1,'#ff5fa2');
  rect(8,y0+5,32,32,'#21123a');portrait(c.k,24,y0+21,2,30);txt(MINIS.includes(c.k)?'NUEVO MINI-JEFE':ESPR[c.k]===undefined?'NUEVO JEFE':'NUEVO ENEMIGO',46,y0+4,'#ff5fa2',6);txt(B.n,46,y0+13,'#ffd23f',6);
  wrapTxt(B.d,19).slice(0,2).forEach((l,i)=>txt(l,46,y0+23+i*8,'#c8b8e8',6));ctx.globalAlpha=1}
 // event overlays
 if(room.evs.apagon)drawDark();
 if(room.evs.glitch&&Math.random()<.25){const y=ri(0,GH*T-8),h=ri(2,8);ctx.drawImage(cv,0,(y+OY)*S,W*S,h*S,ri(-8,8),y,W,h);ctx.globalAlpha=.15;rect(0,0,W,GH*T,pick(['#ff5fa2','#3ee6e6','#3bdc6a']));ctx.globalAlpha=1}
 if(freezeT>0){ctx.globalAlpha=.18;rect(0,0,W,GH*T,'#2f7bff');ctx.globalAlpha=1;txt('II',W-28,GH*T-24,'#f4f1e8',8)}
}
const mask=document.createElement('canvas');mask.width=W;mask.height=GH*T;const mx=mask.getContext('2d');
function drawDark(){mx.globalCompositeOperation='source-over';mx.clearRect(0,0,W,GH*T);mx.fillStyle='rgba(4,2,10,.95)';mx.fillRect(0,0,W,GH*T);mx.globalCompositeOperation='destination-out';
 const L=(x,y,r)=>{const g=mx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.6,'rgba(0,0,0,.8)');g.addColorStop(1,'rgba(0,0,0,0)');mx.fillStyle=g;mx.beginPath();mx.arc(x,y,r,0,TAU);mx.fill()};
 L(player.x,player.y,52+Math.sin(time*9)*2);for(const b of bullets)L(b.x,b.y,b.e?20:30+Math.sin(time*14+b.x)*2);for(let tx=1;tx<GW-1;tx+=3)L(tx*T+8,8,10);
 ctx.drawImage(mask,0,0);
 // resplandor de color de las balas sobre la oscuridad
 ctx.save();ctx.globalCompositeOperation='lighter';for(const b of bullets){const r=b.e?9:12,c=b.e?'rgba(255,61,110,':'rgba(255,220,120,';ctx.fillStyle=c+'.14)';circle(b.x,b.y,r);ctx.fillStyle=c+'.2)';circle(b.x,b.y,r*.6);ctx.fillStyle=c+'.25)';circle(b.x,b.y,r*.3)}ctx.restore();for(const e of ents){rect(Math.round(e.x)-2,Math.round(e.y)-2,1,1,'#e8364f');rect(Math.round(e.x)+1,Math.round(e.y)-2,1,1,'#e8364f')}}
