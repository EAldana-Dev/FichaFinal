// Disparos y ataques especiales del jugador según su forma.

function boomAt(x,y,r,d){parts.push({k:'ring',x,y,t:.25,r,col:'#ff8a1f'});burst(x,y,'#ff8a1f',8);shake=Math.max(shake,3);tone(90,.15,'sawtooth',.05);for(const o of ents)if(!o.dead&&!o.under&&Math.hypot(o.x-x,o.y-y)<r+o.r)hurtE(o,d,0,0,true)}
function fire(dx,dy){
 const p=player,f=p.form;let rate=p.rate;
 if(f==='mecha')rate=Math.min(rate,1.8);if(f==='cometa')rate*=2.2;if(f==='topo')rate=Math.min(rate,1.6);if(f==='dragon')rate=Math.max(rate,3.2);
 if(p.fireCd>0)return;p.fireCd=1/rate;
 const base=Math.atan2(dy,dx);p.face=dx<0?-1:dx>0?1:p.face;
 if(f==='dragon'){punch(base);return}
 if(f==='topo'){slam();return}
 let n=p.multi,spread=.2,spd=p.sspd,r=2,dmg=p.dmg,kind='n',bounce=p.bounce,pierce=p.pierce,hom=p.homing,life=.4+p.range*.6;
 if(f==='cometa'){n=Math.max(3,n);spread=.07;spd=270;kind='laser';dmg*=.8}
 if(f==='grua'){kind='claw';hom+=3;dmg*=1.4}
 if(f==='pinball'){kind='pin';r=4;bounce+=4;dmg*=1.3;spd=170;life+=.6}
 if(f==='ninja'){n=Math.max(5,n);spread=.22;kind='shur';pierce+=2}
 if(f==='dj'){p.djc=(p.djc||0)+1;kind='wave';r=5;pierce+=99;spd=140;life=.55;dmg*=1.1;n=1;if(p.djc%4===0){for(let i=0;i<12;i++){const a=i/12*TAU;bullets.push({x:p.x,y:p.y,vx:Math.cos(a)*150,vy:Math.sin(a)*150,r:5,life:.5,dmg:dmg*1.3,bounce:0,pierce:99,hom:0,kind:'wave',hit:new Set()})}shake=4;pop(p.x,p.y-18,'¡DROP!','#ff5fa2',10,'kill','#9b3dff');tone(55,.3,'sine',.12)}}
 if(f==='pizza'){kind='pizza';r=4;spd=150;dmg*=1.5;n=Math.min(n,3)}
 if(f==='mecha'){kind='rocket';r=3;spd=125;dmg*=1.6;n=2;spread=.25;life+=.3}
 if(p.bigShot&&kind==='n')r=4;
 const vol=()=>{for(let i=0;i<n;i++){const a=base+(i-(n-1)/2)*spread,cr=Math.random()<p.crit;bullets.push({x:p.x+Math.cos(a)*6,y:p.y+Math.sin(a)*6,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,r,life,dmg:cr?dmg*3:dmg,crit:cr,bounce,pierce,hom,kind,psn:p.poison,slw:p.slow,hit:new Set()})}};
 vol();if(p.echo&&Math.random()<p.echo){p.echoF=vol;p.echoT=.13}
 SFX.shot();if(Math.random()<.3)pop(p.x+Math.cos(base)*14,p.y+Math.sin(base)*14-4,pick(SHOT[p.form]||SHOT.n),'#f4f1e8',6,'shot');
}
function punch(a){const p=player;const x=p.x+Math.cos(a)*12,y=p.y+Math.sin(a)*12;parts.push({k:'arc',x:p.x,y:p.y,a,t:.15,col:'#ff8a1f'});if(Math.random()<.5)pop(x,y-6,pick(['¡ZAS!','¡HUA!','¡PUÑO!']),'#ffd23f',8,'hit');tone(140,.08,'square',.06,80);
 for(const e of ents){const d=Math.hypot(e.x-p.x,e.y-p.y);let da=Math.abs(((Math.atan2(e.y-p.y,e.x-p.x)-a)+Math.PI*3)%TAU-Math.PI);if(d<30+e.r&&da<1){hurtE(e,p.dmg*3,Math.cos(a)*160,Math.sin(a)*160)}}
 bullets=bullets.filter(b=>!(b.e&&Math.hypot(b.x-x,b.y-y)<18));}
function slam(){const p=player;shake=6;SFX.boom();parts.push({k:'ring',x:p.x,y:p.y,t:.3,r:40,col:'#ffd23f'});pop(p.x,p.y-16,'¡BONK!','#ffd23f',12,'kill','#b5651d');
 for(const e of ents){if(Math.hypot(e.x-p.x,e.y-p.y)<40+e.r){const a=Math.atan2(e.y-p.y,e.x-p.x);hurtE(e,p.dmg*4,Math.cos(a)*120,Math.sin(a)*120,true)}}
 bullets=bullets.filter(b=>!(b.e&&Math.hypot(b.x-p.x,b.y-p.y)<44));}
// Torretas aliadas.
function updAllies(dt){const p=player;
 for(const a of allies){a.t-=dt;a.cd-=dt;if(a.cd<=0){let best=null,bd=150;for(const e of ents){if(e.under||e.type==='dummy')continue;const d=Math.hypot(e.x-a.x,e.y-a.y);if(d<bd){bd=d;best=e}}if(best){a.cd=.35;const an=Math.atan2(best.y-a.y,best.x-a.x);bullets.push({x:a.x,y:a.y,vx:Math.cos(an)*180,vy:Math.sin(an)*180,r:2,life:.9,dmg:p.dmg,bounce:0,pierce:0,hom:0,kind:'n',hit:new Set()});tone(1000,.03,'square',.015)}}}allies=allies.filter(a=>a.t>0);
}
// Apuntar y disparar con flechas, ratón o mando (stick derecho / botones de acción).
function updAim(){const p=player;
 let sx=(keys.arrowright?1:0)-(keys.arrowleft?1:0),sy=(keys.arrowdown?1:0)-(keys.arrowup?1:0);
 if(!sx&&!sy&&(pad.ax||pad.ay)){const l=Math.hypot(pad.ax,pad.ay);sx=pad.ax/l;sy=pad.ay/l}
 if(sx||sy){fire(sx,sy);const l=Math.hypot(sx,sy);p.ax=sx/l;p.ay=sy/l;mouse.act=false}
 else if(mouse.down){const dx=mouse.x-p.x,dy=mouse.y-OY-p.y;const l=Math.hypot(dx,dy)||1;fire(dx/l,dy/l);p.ax=dx/l;p.ay=dy/l}
}
// Movimiento de balas, rebotes e impactos.
function updBullets(dt){const p=player;
 const tm=(room.evs.turbo?1.35:1)*room.spdM*(slowT>0?.4:1);
 for(const b of bullets){
  const m=b.e?(freezeT>0?0:tm):1;
  if(b.hom&&!b.e&&ents.length){let best=null,bd=1e9;for(const e of ents){const d=Math.hypot(e.x-b.x,e.y-b.y);if(d<bd){bd=d;best=e}}if(best&&bd<120){const sp=Math.hypot(b.vx,b.vy);const ta=Math.atan2(best.y-b.y,best.x-b.x);let ca=Math.atan2(b.vy,b.vx);let da=((ta-ca)+Math.PI*3)%TAU-Math.PI;ca+=clamp(da,-1,1)*Math.min(1,b.hom*3*dt);b.vx=Math.cos(ca)*sp;b.vy=Math.sin(ca)*sp}}
  if(b.kind==='rocket'){b.vx*=1+dt*1.5;b.vy*=1+dt*1.5}
  if(b.boom!==undefined){b.boom-=dt*m;if(b.boom<=0&&!b.back){b.back=1;b.vx*=-1;b.vy*=-1}}
  b.x+=b.vx*dt*m;
  const tx=Math.floor(b.x/T),ty=Math.floor(b.y/T);
  if(solid(tx,ty)&&!(b.e&&false)){if(b.bounce>0){b.bounce--;b.x-=b.vx*dt*m;b.vx*=-1}else b.dead=true}
  b.y+=b.vy*dt*m;
  if(!b.dead&&solid(Math.floor(b.x/T),Math.floor(b.y/T))){if(b.bounce>0){b.bounce--;b.y-=b.vy*dt*m;b.vy*=-1}else b.dead=true}
  b.life-=dt*m;if(b.life<=0)b.dead=true;
  if(b.dead){burst(b.x,b.y,b.e?'#ff5fa2':'#ffd23f',3);if(b.kind==='rocket'&&!b.e)boomAt(b.x,b.y,22,b.dmg);continue}
  if(b.e){if(Math.hypot(b.x-p.x,b.y-p.y)<b.r+p.r-1){if(p.roll>0&&p.grazeF){b.dead=true;if(Math.random()<.35){res.F++;floatT(p.x,p.y-12,'+1 Ficha','#ffd23f')}}else if(p.roll<=0&&p.inv<=0){b.dead=true;hurtP()}}}
  else for(const e of ents){if(e.dead||e.under||b.hit.has(e))continue;if(Math.hypot(e.x-b.x,e.y-b.y)<e.r+b.r){b.hit.add(e);const sp=Math.hypot(b.vx,b.vy)||1;hurtE(e,b.dmg,b.vx/sp*(b.kind==='wave'?160:50),b.vy/sp*(b.kind==='wave'?160:50));if(b.psn){e.psn=2;e.psnD=player.dmg*.6*b.psn}if(b.slw)e.slowT=1.5;if(b.crit&&p.critF&&Math.random()<.25)pickups.push({k:'res',r:'F',x:e.x,y:e.y,vx:rnd(-30,30),vy:rnd(-30,30)});
   if(b.kind==='pizza'){for(let i=0;i<4;i++){const a=i/4*TAU+.785;bullets.push({x:b.x,y:b.y,vx:Math.cos(a)*150,vy:Math.sin(a)*150,r:2,life:.35,dmg:b.dmg*.6,bounce:0,pierce:0,hom:0,kind:'slice',hit:new Set([e])})}pop(b.x,b.y-6,'¡SPLAT!','#ffd23f',6,'hit')}
   if(b.kind==='rocket')boomAt(b.x,b.y,22,b.dmg);
   if(b.crit)floatT(e.x,e.y-12,'¡CRÍTICO!','#ff5fa2');if(p.explode){parts.push({k:'ring',x:b.x,y:b.y,t:.2,r:16,col:'#ff8a1f'});for(const o of ents)if(o!==e&&!o.dead&&Math.hypot(o.x-b.x,o.y-b.y)<16+o.r)hurtE(o,b.dmg*.5,0,0,true)}if(b.pierce>0)b.pierce--;else{b.dead=true;break}}}
 }
 bullets=bullets.filter(b=>!b.dead);
}
