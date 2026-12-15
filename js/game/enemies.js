// Enemigos: definición, aparición, IA, daño y botín.

const EDEF={
 bug:{hp:3,r:5,spd:44},mini:{hp:2,r:4,spd:58},turret:{hp:7,r:6},inv:{hp:4,r:6,spd:34},slime:{hp:7,r:6},
 claw:{hp:6,r:6,spd:30},dummy:{hp:40,r:7},joy:{hp:4,r:5,spd:115},mimic:{hp:10,r:6,spd:55},speaker:{hp:8,r:6},pixelon:{hp:5,r:5},topo:{hp:6,r:5,spd:62},ladron:{hp:6,r:5,spd:95},bombilla:{hp:2,r:4,spd:58},worm:{hp:11,r:5,spd:52},clone:{hp:2,r:10},ghost:{hp:5,r:5,spd:24},ball:{hp:5,r:5,spd:78},gold:{hp:14,r:6,spd:62},
};
function scaleHP(){return 1+(room.n-1)*.12}
function mkEnemy(type,x,y){const d=EDEF[type];const e={type,x,y,r:d.r,hp:Math.ceil(d.hp*scaleHP()),t:rnd(.5,1.8),st:0,vx:0,vy:0,flash:0,anim:Math.random()*4,spd:d.spd||0};e.max=e.hp;e.arm=room.armor||0;
 if(type==='ball'){const a=rnd(0,TAU);e.vx=Math.cos(a)*e.spd;e.vy=Math.sin(a)*e.spd}
 if(type==='inv'){e.vx=(Math.random()<.5?-1:1)*e.spd}
 if(type==='gold'){e.life=10}
 if(type==='joy'){e.st=1;e.t=.5}
 if(type==='ladron'){e.stolen=0;e.loot=[];e.life=14;e.noTouch=1}
 if(type==='worm'){e.hist=[]}
 if(type==='topo'){e.st=0;e.t=rnd(1,1.8)}
 return e}
function spawnWave(){
 const n=room.n,th=room.th;const count=Math.min(10,3+Math.floor(n*.5)+ri(0,2));
 const pool=n<4?th.en.slice(0,3):th.en;
 for(let i=0;i<count;i++){const p=freeSpot(),ty=pick(pool);if(ty==='mimic')ents.push(mkEnemy('mimic',p.x,p.y));else portals.push({x:p.x,y:p.y,t:.45+i*.08,type:ty})}
}
function eshoot(x,y,a,spd,r){bullets.push({x,y,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,r:r||3,life:6,e:true,dmg:1})}
function aim(e){return Math.atan2(player.y-e.y,player.x-e.x)}
// ---- IA de cada enemigo (añadir uno nuevo = añadir una entrada aquí, en EDEF y en el dibujo)
ENEMY_AI.bug=(e,dt,a,m)=>{{const w=Math.sin(time*4+e.anim)*.5;move(e,Math.cos(a+w)*e.spd*dt,Math.sin(a+w)*e.spd*dt);return}};
ENEMY_AI.mini=ENEMY_AI.bug;
ENEMY_AI.turret=(e,dt,a,m)=>{if(e.t<=0){e.t=1.9;e.alt=!e.alt;const k=e.alt?8:4;for(let i=0;i<k;i++)eshoot(e.x,e.y,i/k*TAU+(e.alt?0:Math.PI/4),62);SFX.eshot()}return;};
ENEMY_AI.inv=(e,dt,a,m)=>{{const h=move(e,e.vx*dt,Math.sin(time*2+e.anim)*10*dt);if(h[0])e.vx*=-1;if(e.t<=0){e.t=2.1;eshoot(e.x,e.y,a,78);SFX.eshot()}return}};
ENEMY_AI.invrow=(e,dt,a,m)=>{{e.x+=e.vx*dt;if(e.x<26||e.x>W-26){e.vx*=-1;e.y+=8;e.x=clamp(e.x,26,W-26)}if(e.y>GH*T-40)e.y=GH*T-40;if(e.t<=0){e.t=rnd(2,4);eshoot(e.x,e.y,Math.PI/2+rnd(-.3,.3),70)}return}};
ENEMY_AI.slime=(e,dt,a,m)=>{if(e.st===0){if(e.t<=0){e.st=1;e.t=.4;e.vx=Math.cos(a)*95;e.vy=Math.sin(a)*95}}else{move(e,e.vx*dt,e.vy*dt);if(e.t<=0){e.st=0;e.t=rnd(.7,1.1)}}return;};
ENEMY_AI.claw=(e,dt,a,m)=>{if(e.st===0){move(e,Math.cos(time+e.anim)*e.spd*dt,Math.sin(time*1.3+e.anim)*e.spd*dt);if(e.t<=0){e.st=1;e.t=.5}}
  else if(e.st===1){if(e.t<=0){e.st=2;e.t=.42;e.vx=Math.cos(a)*170;e.vy=Math.sin(a)*170}}
  else{const h=move(e,e.vx*dt,e.vy*dt);if(e.t<=0||h[0]||h[1]){e.st=0;e.t=rnd(1.8,2.6)}}return;};
ENEMY_AI.ghost=(e,dt,a,m)=>{move(e,Math.cos(a)*e.spd*dt,Math.sin(a)*e.spd*dt,true);if(e.t<=0){e.t=3;for(let i=-1;i<=1;i++)eshoot(e.x,e.y,a+i*.3,60)}return;};
ENEMY_AI.ball=(e,dt,a,m)=>{{const h=move(e,e.vx*dt,e.vy*dt);if(h[0])e.vx*=-1;if(h[1])e.vy*=-1;return}};
ENEMY_AI.gold=(e,dt,a,m)=>{{move(e,-Math.cos(a)*e.spd*dt+Math.cos(time*3)*20*dt,-Math.sin(a)*e.spd*dt+Math.sin(time*2.4)*20*dt);e.life-=dt/m;if(e.life<=0){e.dead=true;floatT(e.x,e.y-10,'¡SE ESCAPÓ!','#ffd23f');burst(e.x,e.y,'#ffd23f',12)}return}};
ENEMY_AI.joy=(e,dt,a,m)=>{if(e.st===0){const h=move(e,e.vx*dt,e.vy*dt);if(e.t<=0||h[0]||h[1]){e.st=1;e.t=.45;const da=Math.atan2(e.vy,e.vx);eshoot(e.x,e.y,da-.12,95);eshoot(e.x,e.y,da+.12,95)}}
  else if(e.t<=0){e.st=0;e.t=.35;const d=Math.round((a+rnd(-1.2,1.2))/(Math.PI/4))*(Math.PI/4);e.vx=Math.cos(d)*e.spd;e.vy=Math.sin(d)*e.spd}return;};
ENEMY_AI.mimic=(e,dt,a,m)=>{e.wake=(e.wake||0)+dt;if(e.st===0){if(dst(e,player)<46||e.wake>7||e.hp<e.max){e.st=1;say(e,'PRESIONA START');shake=3;tone(150,.2,'square',.06,600)}}
  else{move(e,Math.cos(a)*e.spd*dt,Math.sin(a)*e.spd*dt);if(e.t<=0){e.t=1.6;for(let i=-1;i<=1;i++)eshoot(e.x,e.y,a+i*.25,82)}}return;};
ENEMY_AI.speaker=(e,dt,a,m)=>{if(e.t<=0){e.t=2.3;const gap=rnd(0,TAU);for(let i=0;i<18;i++){const ang=i/18*TAU;const df=Math.abs(((ang-gap)+Math.PI*3)%TAU-Math.PI);if(df>.55)eshoot(e.x,e.y,ang,52)}parts.push({k:'ring',x:e.x,y:e.y,t:.25,r:20,col:'#c0c0d8'});tone(70,.18,'sine',.1)}return;};
ENEMY_AI.pixelon=(e,dt,a,m)=>{e.c=(e.c||0)-dt;if(e.c<=0){e.c=.16;const aa=a+rnd(-.9,.9);move(e,Math.cos(aa)*6,Math.sin(aa)*6)}return;};
ENEMY_AI.topo=(e,dt,a,m)=>{e.under=e.st!==2;
  if(e.st===0){move(e,Math.cos(a)*e.spd*dt,Math.sin(a)*e.spd*dt,true);if(Math.random()<.3)parts.push({k:'p',x:e.x+rnd(-4,4),y:e.y+3,vx:rnd(-10,10),vy:-10,t:.3,col:'#b5651d'});if(e.t<=0||dst(e,player)<26){e.st=1;e.t=.3}}
  else if(e.st===1){if(e.t<=0){e.st=2;e.t=1.2;for(let i=-1;i<=1;i++)eshoot(e.x,e.y,a+i*.3,75);if(Math.random()<.4)say(e)}}
  else if(e.st===2){if(e.t<=0){e.st=3;e.t=.3}}
  else if(e.t<=0){e.st=0;e.t=rnd(1.2,1.8)}return;};
ENEMY_AI.ladron=(e,dt,a,m)=>{{e.life-=dt/m;let tg=null,bd=1e9;for(const k of pickups){if(k.k!=='res')continue;const d=Math.hypot(k.x-e.x,k.y-e.y);if(d<bd){bd=d;tg=k}}
  if(tg&&e.stolen<5){const ta=Math.atan2(tg.y-e.y,tg.x-e.x);move(e,Math.cos(ta)*e.spd*dt,Math.sin(ta)*e.spd*dt);if(bd<8){tg.dead=true;e.stolen++;e.loot.push(tg.r);if(e.stolen===1)fichi('thief');if(Math.random()<.6)say(e)}}
  else move(e,-Math.cos(a)*e.spd*.7*dt+Math.cos(time*2+e.anim)*30*dt,-Math.sin(a)*e.spd*.7*dt+Math.sin(time*2.3+e.anim)*30*dt);
  if(e.life<=0){e.dead=true;burst(e.x,e.y,'#3bdc6a',12);floatT(e.x,e.y-12,e.stolen?'¡SE LLEVÓ '+e.stolen+'!':'¡ADIÓS, LENTO!','#e8364f')}return}};
ENEMY_AI.bombilla=(e,dt,a,m)=>{if(e.st===0){const w=Math.sin(time*5+e.anim)*1.2;move(e,Math.cos(a+w)*e.spd*dt,Math.sin(a+w)*e.spd*dt);if(dst(e,player)<24){e.st=1;e.t=.55;say(e,'¡ZZZT!')}}
  else{e.flash=Math.floor(time*20)%2?.05:0;if(e.t<=0){e.dead=true;SFX.boom();shake=4;burst(e.x,e.y,'#ffd23f',16);parts.push({k:'ring',x:e.x,y:e.y,t:.25,r:22,col:'#ffd23f'});if(dst(e,player)<22)hurtP()}}return;};
ENEMY_AI.worm=(e,dt,a,m)=>{{const w=Math.sin(time*3+e.anim)*.8;move(e,Math.cos(a+w)*e.spd*dt,Math.sin(a+w)*e.spd*dt);e.hist.push({x:e.x,y:e.y});if(e.hist.length>48)e.hist.shift();
  for(let k=1;k<=6;k++){const q=e.hist[e.hist.length-1-k*7];if(q&&Math.hypot(q.x-player.x,q.y-player.y)<8)hurtP()}return}};
ENEMY_AI.clone=(e,dt,a,m)=>{move(e,Math.cos(time*2+e.anim)*40*dt,Math.sin(time*1.6+e.anim)*40*dt);if(e.t<=0){e.t=2.2;eshoot(e.x,e.y,a,80)}return;};
ENEMY_AI.boss=(e,dt,a)=>updBoss(e,dt,a);

function updEnemy(e,dt){
 const m=(room.evs.turbo?1.35:1)*room.spdM*(slowT>0?.4:1);dt*=m;if(e.slowT>0){e.slowT-=dt;dt*=.6}if(e.psn>0){e.psn-=dt;hurtE(e,e.psnD*dt,0,0,true);if(Math.random()<.1)parts.push({k:'p',x:e.x+rnd(-4,4),y:e.y-4,vx:0,vy:-15,t:.4,col:'#3bdc6a'})}e.anim+=dt*6;if(e.flash>0)e.flash-=dt;
 // knockback
 if(e.kx||e.ky){move(e,e.kx*dt,e.ky*dt,e.type==='ghost');e.kx*=.85;e.ky*=.85;if(Math.abs(e.kx)<2)e.kx=0;if(Math.abs(e.ky)<2)e.ky=0}
 if(!e.met){e.met=1;meet(e.type==='boss'?e.kind:e.type)}
 e.sayT=(e.sayT===undefined?rnd(2,8):e.sayT)-dt;if(e.sayT<=0){e.sayT=rnd(6,12);if(bubbles.length<2&&Math.random()<.6&&!(e.type==='topo'&&e.st!==2))say(e)}
 const a=aim(e);e.t-=dt;
 {const ai=ENEMY_AI[e.type];if(ai)ai(e,dt,a,m)}
 // contact
 if(!e.dead&&e.type!=='gold'&&!e.noTouch&&!e.under&&dst(e,player)<e.r+player.r+1){
  if(player.form==='bolido'){hurtE(e,10*dt*(player.dmg),Math.cos(a)*-60,Math.sin(a)*-60,true)}
  else hurtP();
 }
}
function hurtE(e,d,kx,ky,quiet){
 if(e.dead)return;
 if(e.slowT>0&&player.frostDmg)d*=1.4;
 if(e.arm){const raw=d;d=d<1?d*(1-Math.min(.6,e.arm*.2)):Math.max(d*.2,d-e.arm);if(d<raw*.6&&!quiet){burst(e.x,e.y,'#8a8aa8',3);if(Math.random()<.25)floatT(e.x,e.y-12,'¡TINK!','#c0c0d8')}}
 e.hp-=d;e.flash=.08;if(e.type==='mimic'&&!e.st)e.st=1;if(e.type!=='boss'&&e.type!=='turret'&&e.type!=='invrow'){e.kx=(kx||0);e.ky=(ky||0)}
 if(e.type==='dummy'){e.hp=e.max;e.sq=.3;Bus.emit('dummyHit');if(!quiet){tone(rnd(1100,1400),.08,'sine',.05,rnd(1700,2100));pop(e.x+rnd(-6,6),e.y-14,pick(['¡JA!','¡PFFF!','¿ESO?','¡MEH!','¡BUUU!']),'#ff9ec4',8,'hit');for(let i=0;i<2;i++)parts.push({k:'p',x:e.x+rnd(-6,6),y:e.y-8,vx:rnd(-30,30),vy:rnd(-40,-10),t:rnd(.3,.5),col:'#fff1e0'});e.hc=(e.hc||0)+1;if(!bubbles.some(b=>b.e===e)&&Math.random()<.35)say(e,pick(DUMMY_HIT))}return}
 if(!quiet){SFX.hit();addScore(10);if(Math.random()<.35)pop(e.x+rnd(-5,5),e.y-8,pick(HIT),'#f4f1e8',8,'hit')}
 if(e.hp<=0)killE(e);
}
function killE(e){
 e.dead=true;stats.kills++;SFX.kill();onKill(e);burst(e.x,e.y,e.type==='gold'?'#ffd23f':'#f4f1e8',10);burst(e.x,e.y,pick(room.th.neon),6);
 if(Bus.emit('kill',e))return;
 if(e.type==='boss'&&e.mini){shake=6;for(let i=0;i<4;i++)drop(e.x+rnd(-12,12),e.y,true);pickups.push({k:'manual',x:e.x,y:e.y,vx:0,vy:0});floatT(e.x,e.y-14,'¡MINI-JEFE DERROTADO!','#ffd23f');return}
 if(e.type==='boss'){for(const o of ents)if(o.type==='clone')o.dead=true;shake=10;for(let i=0;i<8;i++)drop(e.x+rnd(-20,20),e.y+rnd(-10,10));pickups.push({k:'manual',x:e.x,y:e.y,vx:0,vy:0});pickups.push({k:'heart',x:e.x+12,y:e.y,vx:0,vy:0});room.boss=null;return}
 if(e.type==='pixelon')for(let i=0;i<6;i++)eshoot(e.x,e.y,i/6*TAU,60);
 if(e.loot)for(const q of e.loot)pickups.push({k:'res',r:q,x:e.x,y:e.y,vx:rnd(-40,40),vy:rnd(-40,40)});
 if(e.type==='worm')for(const q of e.hist.filter((_,i)=>i%7===0))burst(q.x,q.y,'#ff8a1f',4);
 if(e.type==='clone'){burst(e.x,e.y,'#9b3dff',10);return}
 if(e.type==='slime'){for(let i=0;i<2;i++){const m=mkEnemy('mini',e.x+rnd(-4,4),e.y+rnd(-4,4));ents.push(m)}}
 if(e.type==='gold'){for(let i=0;i<4;i++)drop(e.x,e.y,true);pickups.push({k:'manual',x:e.x,y:e.y,vx:0,vy:0});floatT(e.x,e.y-10,'¡RÉCORD BATIDO!','#ffd23f');return}
 if(player.vamp){player.vk=(player.vk||0)+1;if(player.vk>=player.vampN){player.vk=0;if(player.hp<player.maxhp){player.hp++;pop(player.x,player.y-18,'+½ VIDA','#e8364f',8,'num')}}}
 combo++;Bus.emit('combo',combo);comboT=comboMax=2.4*(1+player.comboBonus);if(player.comboBonus&&combo%10===0)drop(e.x,e.y,true);if(combo%5===0){pop(player.x,player.y-28,comboTxt(combo),'#ffd23f',10,'kill','#ff5fa2');tone(880+combo*20,.12,'square',.05);if(combo%15===0)fichi('combo',true)}
 let ch=.2*player.luck*(room.evs.turbo?1.6:1)*(e.type==='mini'?.5:1)*(1+Math.min(combo,12)*.1);
 if(player.form==='grua')ch+=.6;
 while(ch>0){if(Math.random()<ch)drop(e.x,e.y);ch-=1}
}
// Portales que se convierten en enemigos, IA de cada enemigo y estela de fuego del Bólido.
function updEnemies(dt){const p=player;
 for(const o of portals){o.t-=dt;if(o.t<=0){o.done=true;ents.push(mkEnemy(o.type,o.x,o.y));burst(o.x,o.y,'#9b3dff',8)}}
 portals=portals.filter(o=>!o.done);
 if(freezeT<=0)for(const e of ents)updEnemy(e,dt);
 else for(const e of ents)if(e.flash>0)e.flash-=dt;
 ents=ents.filter(e=>!e.dead);
 for(const h of hazards)if(h.k==='fire'){h.t-=dt;if(h.t<=0)h.done=true;for(const e of ents)if(Math.hypot(e.x-h.x,e.y-h.y)<e.r+4)hurtE(e,p.dmg*1.5*dt,0,0,true)}
}
// Gestos de enemigos que no atacan (Peluchito).
function updEnemyIdle(dt){
 for(const e of ents){if(e.sq>0)e.sq-=dt;if(e.type==='dummy'){e.tt=(e.tt||5)-dt;if(e.tt<=0){e.tt=rnd(7,11);if(!bubbles.some(b=>b.e===e))say(e)}}}
}
