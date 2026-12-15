// Jefes y mini-jefes: creación e IA.

function spawnMini(k){
 if(Array.isArray(k)){// dúo: dos mini-jefes a la vez, con algo menos de vida cada uno
  k.forEach((kk,i)=>{const b=mkBoss(kk,room.n,true);b.x=i?220:100;b.hp=b.max=Math.round(b.max*.7);ents.push(b);burst(b.x,b.y,'#ff5fa2',18);if(!i)say(b,BEST[kk].l[0])});
  room.bossName=BEST[k[0]].n+' + '+BEST[k[1]].n;banner={t:2.6,text:'¡DÚO DE MINI-JEFES!',sub:BEST[k[0]].n+' y '+BEST[k[1]].n};SFX.event();shake=6;fichi('mini',true);return}
 const b=mkBoss(k,room.n,true);ents.push(b);room.bossName=BEST[k].n;banner={t:2.4,text:BEST[k].n,sub:'¡MINI-JEFE!'};SFX.event();shake=5;burst(b.x,b.y,'#ff5fa2',24);say(b,BEST[k].l[0]);fichi('mini',true)}
// Modificadores de jefe: a partir del 2.º jefe de la partida sale uno al azar (dos desde el 4.º).
const BOSS_MODS={
 furioso:{n:'FURIOSO',on:b=>{b.fur=1.25}},
 blindado:{n:'BLINDADO',on:b=>{b.arm=(b.arm||0)+1}},
 escolta:{n:'CON ESCOLTA',on:b=>{b.escort=7}},
 caotico:{n:'CAÓTICO',on:b=>{b.chaos=3.5}},
 gordo:{n:'XL',on:b=>{b.hp=b.max=Math.round(b.max*1.35)}}};
// elige sin repetir hasta agotar la lista (y sin repetir el último de la partida anterior)
function bagPick(name,list){runBag[name]=(runBag[name]||[]).filter(k=>list.includes(k));let bag=runBag[name];
 if(!bag.length){bag=runBag[name]=list.slice().sort(()=>Math.random()-.5);const last=(SAVE.bagLast||{})[name];if(bag.length>1&&bag[0]===last)bag.push(bag.shift())}
 const k=bag.shift();SAVE.bagLast=Object.assign({},SAVE.bagLast,{[name]:k});return k}
function nextMode(b,list){const o=list.filter(m=>m!==b.mode);return pick(o.length?o:list)}
function mkBoss(kind,n,mini){const lv=Math.max(1,Math.floor(n/6));const b={type:'boss',kind,mini:!!mini,x:160,y:mini?56:70,r:mini?11:13,hp:mini?Math.round(55*scaleHP()):Math.round(150*(1+(lv-1)*.6)),t:mini?1.4:2,st:0,mode:0,vx:0,vy:0,flash:0,anim:0,ang:0,trig:mini?[]:[.66,.33]};b.max=b.hp;b.arm=room.armor||0;
 if(kind==='pinball'){b.vx=95;b.vy=70;b.r=12}
 return b}
function updBoss(b,dt,a){
 // phase triggers -> events mid-fight
 if(b.trig.length&&b.hp/b.max<b.trig[0]){b.trig.shift();startEvent(b.kind==='conserje'?(b.trig.length?'apagon':'tilt'):pick(['apagon','tilt','laser','corto','glitch','turbo','lluvia']));say(b)}
 if(b.chaos){b.chaos-=dt;if(b.chaos<=0){b.chaos=0;startEvent(pick(['apagon','tilt','turbo','corto','lluvia','laser','glitch']))}}
 if(b.escort){b.escT=(b.escT===undefined?4:b.escT)-dt;if(b.escT<=0){b.escT=b.escort;if(ents.length<9)for(let i=0;i<2;i++){const p=freeSpot(60);portals.push({x:p.x,y:p.y,t:.6,type:pick(room.th.en.length?room.th.en:['bug'])})}}}
 const rage=(b.hp/b.max<.5?1.3:1)*(b.fur||1);b.t-=dt*rage;
 (BOSS_AI[b.kind]||BOSS_AI.pinball)(b,dt,a,rage);
}

// ---- IA de cada jefe y mini-jefe
BOSS_AI.tecnico=(b,dt,a,rage)=>{
  const d=dst(b,player);if(d>70)move(b,Math.cos(a)*42*dt,Math.sin(a)*42*dt);else move(b,Math.cos(a+1.57)*35*dt,Math.sin(a+1.57)*35*dt);
  if(b.t<=0){b.t=2.2;for(let i=-1;i<=1;i++)bullets.push({x:b.x,y:b.y,vx:Math.cos(a+i*.35)*110,vy:Math.sin(a+i*.35)*110,r:3,life:2.2,e:true,dmg:1,kind:'wrench',boom:.75});tone(300,.1,'square',.04)}
  b.ht=(b.ht===undefined?6:b.ht)-dt;if(b.ht<=0){b.ht=7;let any=false;for(const o of ents)if(o!==b&&o.hp<o.max){o.hp=Math.min(o.max,o.hp+o.max*.4);any=true;burst(o.x,o.y,'#3bdc6a',6)}
   if(any)say(b,'¡ARREGLADO!');else for(let i=0;i<2;i++){const p=freeSpot(50);portals.push({x:p.x,y:p.y,t:.5,type:'bug'})}}
};
BOSS_AI.mama=(b,dt,a,rage)=>{
  if(b.st===0){if(b.t<=0){b.st=1;b.t=.55;b.vx=Math.cos(a)*120;b.vy=Math.sin(a)*120}}
  else{move(b,b.vx*dt,b.vy*dt);if(b.t<=0){b.st=0;b.t=.95;shake=5;SFX.boom();for(let i=0;i<12;i++)eshoot(b.x,b.y,i/12*TAU+time,68);parts.push({k:'ring',x:b.x,y:b.y,t:.3,r:26,col:'#ffd23f'})}}
  if(!b.split&&b.hp<b.max*.5){b.split=1;say(b,'¡MIS NIÑOS NO!');for(let i=0;i<3;i++)ents.push(mkEnemy('slime',b.x+rnd(-12,12),b.y+rnd(-12,12)))}
};
BOSS_AI.peluche=(b,dt,a,rage)=>{
  if(b.st===0){if(b.t<=0){b.st=1;b.t=.5;b.n=3}}
  else if(b.st===1){b.flash=Math.floor(time*20)%2?.05:0;if(b.t<=0){b.st=2;b.t=.5;b.vx=Math.cos(a)*200;b.vy=Math.sin(a)*200}}
  else{const h=move(b,b.vx*dt,b.vy*dt);b.c=(b.c||0)-dt;if(b.c<=0){b.c=.07;eshoot(b.x,b.y,rnd(0,TAU),18)}
   if(b.t<=0||h[0]||h[1]){if(h[0]||h[1])shake=4;b.n--;if(b.n>0){b.st=1;b.t=.35}else{b.st=0;b.t=1.4;for(let i=-2;i<=2;i++)eshoot(b.x,b.y,a+i*.2,85);if(Math.random()<.5)say(b)}}}
};
BOSS_AI.disco=(b,dt,a,rage)=>{
  b.x+=(160+Math.sin(time*.5)*80-b.x)*dt;b.y+=(56-b.y)*dt*2;
  b.ang+=dt*1.8;b.c=(b.c||0)-dt;if(b.c<=0){b.c=.22;eshoot(b.x,b.y,b.ang,60);eshoot(b.x,b.y,b.ang+Math.PI,60)}
  if(b.t<=0){b.t=1.7;b.beat=(b.beat||0)+1;const ph=b.beat%3;for(let ty=1;ty<GH-1;ty++)for(let tx=1;tx<GW-1;tx++){if(room.g[ty][tx]===0&&(tx+ty*2+ph)%3===0&&Math.random()<.7)hazards.push({k:'zap',tx,ty,t:.9})}tone(220*(1+b.beat%4*.25),.15,'square',.06)}
};
BOSS_AI.glitchrey=(b,dt,a,rage)=>{
  if(b.t<=0){b.t=2.4;burst(b.x,b.y,'#9b3dff',12);const p=freeSpot(70);b.x=p.x;b.y=p.y;for(let i=0;i<14;i++)eshoot(b.x,b.y,rnd(0,TAU),rnd(45,95));tone(rnd(200,800),.15,'square',.05,rnd(100,1500))}
  b.ct=(b.ct===undefined?3:b.ct)-dt;if(b.ct<=0){b.ct=6;const n=ents.filter(o=>o.type==='clone').length;for(let i=n;i<3;i++){const p=freeSpot(60);ents.push(mkEnemy('clone',p.x,p.y))}say(b,'¿CUÁL SOY?')}
  if((b.c=(b.c||0)-dt)<=0){b.c=1;eshoot(b.x,b.y,a,90)}
};
BOSS_AI.conserje=(b,dt,a,rage)=>{
  move(b,Math.cos(a)*22*dt,Math.sin(a)*14*dt);
  if(b.t<=0){b.mode=(b.mode+1)%3;b.t=3;
   if(b.mode===0){hazards.push({k:'laser',hor:true,pos:18,dir:1,gap:rnd(50,W-50),t:-.8,sp:70});say(b,'¡A FREGAR!')}
   if(b.mode===1){hazards.push({k:'drop',x:player.x,y:player.y,t:.9,r:20,bucket:1});say(b,'¿QUIÉN DEJÓ ESTO?')}
   if(b.mode===2)b.kc=3}
  if(b.kc>0&&(b.c=(b.c||0)-dt)<=0){b.c=.35;b.kc--;for(let i=-3;i<=3;i++)eshoot(b.x,b.y,a+i*.16,90);tone(1200,.05,'square',.03)}
};
BOSS_AI.operador=(b,dt,a,rage)=>{
  move(b,Math.cos(time*.7)*30*dt,Math.sin(time*1.1)*16*dt);
  if(b.mode===0){b.ang+=dt*2.6;if((b.cd=(b.cd||0)-dt)<=0){b.cd=.09;eshoot(b.x,b.y,b.ang,70);eshoot(b.x,b.y,b.ang+Math.PI,70)}}
  if(b.mode===2&&(b.cd=(b.cd||0)-dt)<=0){b.cd=.6;for(let i=-2;i<=2;i++)eshoot(b.x,b.y,a+i*.18,95);SFX.eshot()}
  if(b.t<=0){b.mode=(b.mode+1)%3;b.t=3.2;if(b.mode===1){for(let i=0;i<3;i++){const p=freeSpot(50);portals.push({x:p.x,y:p.y,t:.6,type:'bug'})}}}
};
BOSS_AI.grua=(b,dt,a,rage)=>{
  b.x+=(player.x-b.x)*dt*.9;b.y+=(52-b.y)*dt*2;
  if((b.cd=(b.cd||0)-dt)<=0){b.cd=1.2;for(let i=-1;i<=1;i++)eshoot(b.x,b.y+8,a+i*.22,85)}
  if(b.t<=0){b.t=2.6;hazards.push({k:'drop',x:player.x,y:player.y,t:.85,r:22})}
};
BOSS_AI.pinball=(b,dt,a,rage)=>{
  const h=move(b,b.vx*dt*rage,b.vy*dt*rage);
  if(h[0]){b.vx*=-1;shake=Math.max(shake,3);for(let i=0;i<3;i++)eshoot(b.x,b.y,a+rnd(-.5,.5),70)}
  if(h[1]){b.vy*=-1;shake=Math.max(shake,3)}
  if(b.t<=0){b.t=2.2;for(let i=0;i<12;i++)eshoot(b.x,b.y,i/12*TAU+b.ang,75);b.ang+=.26;SFX.eshot()}
};
