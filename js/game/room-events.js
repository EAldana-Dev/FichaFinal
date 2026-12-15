// Eventos de sala (apagón, TILT, láser...) y peligros del suelo.

function startEvent(k){
 room.evs[k]={t:0};banner={t:2.2,text:EVENTS[k].n,sub:EVENTS[k].s};fichi(k,true);SFX.event();shake=Math.max(shake,4);
 const ev=room.evs[k];
 if(k==='lluvia')ev.dur=9;
 if(k==='laser'){ev.dur=11;ev.lasers=[]}
 if(k==='corto')ev.dur=12;
 if(k==='invasion'){const cnt=Math.min(10,5+Math.floor(room.n/4));for(let i=0;i<cnt;i++){const e=mkEnemy('inv',40+i*(240/cnt),30);e.type='invrow';e.vx=26;e.hp=Math.ceil(3*scaleHP());e.max=e.hp;e.t=rnd(1,4);ents.push(e)}}
 if(k==='record'){const p=freeSpot(90);portals.push({x:p.x,y:p.y,t:.5,type:'gold'})}
 if(k==='tilt'){ev.dx=0;ev.dy=0;ev.c=0}
}
function updEvents(dt){
 for(const k in room.evs){const ev=room.evs[k];ev.t+=dt;
  if(ev.dur&&ev.t>ev.dur){delete room.evs[k];continue}
  if(k==='tilt'){ev.c-=dt;if(ev.c<=0){ev.c=3.5;const a=rnd(0,TAU);ev.dx=Math.cos(a)*26;ev.dy=Math.sin(a)*26;shake=4;tone(90,.2,'sawtooth',.06)}
   move(player,ev.dx*dt,ev.dy*dt);for(const p of pickups){p.vx+=ev.dx*dt*3;p.vy+=ev.dy*dt*3}}
  if(k==='lluvia'){ev.c=(ev.c||0)-dt;if(ev.c<=0){ev.c=.6;pickups.push({k:'res',r:Math.random()<.85?'F':pick(RK),x:rnd(24,W-24),y:18,vx:rnd(-10,10),vy:rnd(70,110),fall:1})}
   ev.b=(ev.b||0)-dt;if(ev.b<=0){ev.b=.75;const p=freeSpot(0);hazards.push({k:'drop',x:p.x,y:p.y,t:1,r:16,bomb:1})}}
  if(k==='glitch'){ev.c=(ev.c||0)-dt;if(ev.c<=0){ev.c=2.2;for(const e of ents){if(e.type!=='boss'&&Math.random()<.5){burst(e.x,e.y,'#ff5fa2',4);const p=freeSpot(45);e.x=p.x;e.y=p.y}}tone(rnd(200,900),.1,'square',.04,rnd(100,1200))}}
  if(k==='laser'){ev.c=(ev.c||0)-dt;if(ev.c<=0){ev.c=3.6;const hor=Math.random()<.5;const gap=hor?rnd(40,W-40):rnd(40,GH*T-40);hazards.push({k:'laser',hor,pos:hor?18:22,dir:1,gap,t:-1,sp:hor?42:60})}}
  if(k==='corto'){ev.c=(ev.c||0)-dt;if(ev.c<=0){ev.c=2.4;for(let i=0;i<12;i++){const tx=ri(1,GW-2),ty=ri(1,GH-2);if(room.g[ty][tx]===0)hazards.push({k:'zap',tx,ty,t:1})}}}
 }
}
function updHazards(dt){
 for(const h of hazards){
  if(h.k==='drop'){h.t-=dt;if(h.t<=0&&!h.done){h.done=true;SFX.boom();shake=Math.max(shake,5);burst(h.x,h.y,h.bomb?'#ff5fa2':'#c0c0d8',14);parts.push({k:'ring',x:h.x,y:h.y,t:.25,r:h.r,col:'#ff8a1f'});
   if(Math.hypot(player.x-h.x,player.y-h.y)<h.r)hurtP();
   if(h.bomb)for(const e of ents)if(e.type!=='boss'&&Math.hypot(e.x-h.x,e.y-h.y)<h.r)hurtE(e,6,0,0,true);
   if(!h.bomb)for(let i=0;i<10;i++)eshoot(h.x,h.y,i/10*TAU,70);if(h.bucket)hazards.push({k:'puddle',x:h.x,y:h.y,r:26,t:8})}}
  if(h.k==='puddle'){h.t-=dt;if(h.t<=0)h.done=true}
  if(h.k==='zap'){h.t-=dt;if(h.t<=0&&h.t>-.4){const px=Math.floor(player.x/T),py=Math.floor(player.y/T);if(px===h.tx&&py===h.ty)hurtP()}}
  if(h.k==='laser'){h.t+=dt;if(h.t>0){h.pos+=h.sp*dt*h.dir;const lim=h.hor?GH*T-20:W-20;if(h.pos>lim)h.done=true;
   const pp=h.hor?player.y:player.x,pq=h.hor?player.x:player.y;if(Math.abs(pp-h.pos)<4&&Math.abs(pq-h.gap)>20)hurtP()}}
 }
 hazards=hazards.filter(h=>!(h.done&&(h.k!=='drop'||h.t<-.1))&&!(h.k==='zap'&&h.t<-.4));
}
