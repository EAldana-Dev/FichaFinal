// Mini-jefes y jefes nuevos: IA. Se registran en BOSS_AI; el dibujo está en js/ui/bosses-extra-draw.js.
// Cada uno elige su siguiente ataque al azar (sin repetir el anterior) para que no haya dos peleas iguales.

// ---- MINI: EL CAMBIAFICHAS · monedas que rebotan; a media vida llama al sobrino ladrón
BOSS_AI.cambio=(b,dt,a,rage)=>{
 if(!b.goal||dst(b,b.goal)<8)b.goal=freeSpot(40);
 const ga=Math.atan2(b.goal.y-b.y,b.goal.x-b.x),h=move(b,Math.cos(ga)*34*dt,Math.sin(ga)*34*dt);if(h[0]||h[1])b.goal=null;
 if(b.t<=0){b.t=rnd(1.4,1.9);const n=b.hp<b.max*.5?7:5;
  for(let i=0;i<n;i++){const an=a+(i-(n-1)/2)*.3;bullets.push({x:b.x,y:b.y,vx:Math.cos(an)*95,vy:Math.sin(an)*95,r:3,life:4.5,e:true,dmg:1,bounce:2,kind:'coin'})}
  tone(1320,.05,'square',.04,1760)}
 if(!b.split&&b.hp<b.max*.5){b.split=1;say(b,'¡A ROBAR, NENE!');const p=freeSpot(40);portals.push({x:p.x,y:p.y,t:.5,type:'ladron'})}
};

// ---- MINI: LA KARAOKERA · verso (barrido láser), estribillo (anillos con hueco), falsete (ráfaga ondulante)
BOSS_AI.karaoke=(b,dt,a,rage)=>{
 b.x+=(160+Math.sin(time*.6)*70-b.x)*dt;b.y+=(58-b.y)*dt;
 if(b.t<=0){b.mode=nextMode(b,['verso','estribillo','falsete']);b.t=2.8;b.c=.3;b.k=0;say(b);
  if(b.mode==='verso')hazards.push({k:'laser',hor:Math.random()<.6,pos:20,dir:1,gap:rnd(60,W-60),t:-.8,sp:60})}
 b.c-=dt;
 if(b.mode==='verso'&&b.c<=0){b.c=.9;eshoot(b.x,b.y,a,80)}
 if(b.mode==='estribillo'&&b.c<=0){b.c=.8;const gap=rnd(0,TAU);
  for(let i=0;i<20;i++){const an=i/20*TAU;if(Math.abs(((an-gap)+Math.PI*3)%TAU-Math.PI)<.5)continue;eshoot(b.x,b.y,an,60)}
  asMusic(()=>tone(pick([392,440,523,587]),.25,'triangle',.08))}
 if(b.mode==='falsete'&&b.c<=0){b.c=.16;b.k++;eshoot(b.x,b.y,a+Math.sin(b.k*.8)*.55,115,2);tone(600+(b.k%8)*60,.05,'triangle',.03)}
};

// ---- MINI: LA EXPENDEDORA · latas-bomba, chorro de refresco, oferta 2x1 (bombillas)
BOSS_AI.expende=(b,dt,a,rage)=>{
 if(b.st===0){move(b,Math.cos(a)*20*dt,Math.sin(a)*20*dt);if(b.t<=0){b.st=1;b.t=.55;b.mode=nextMode(b,['latas','spray','oferta'])}}
 else{b.flash=Math.floor(time*20)%2?.04:0;if(b.t<=0){b.st=0;b.t=rnd(1.1,1.7);
  if(b.mode==='latas'){say(b,'¡REFRESCO GRATIS!');for(let i=0;i<3;i++)hazards.push({k:'drop',x:clamp(player.x+rnd(-45,45),24,W-24),y:clamp(player.y+rnd(-30,30),24,GH*T-24),t:.9+i*.25,r:16,bomb:1})}
  if(b.mode==='spray'){for(let i=0;i<10;i++)eshoot(b.x,b.y,a+rnd(-.45,.45),rnd(85,150),2);noise(.25,.08)}
  if(b.mode==='oferta'){say(b,'¡OFERTA 2x1!');if(ents.filter(e=>e.type==='bombilla').length<3)for(let i=0;i<2;i++){const p=freeSpot(50);portals.push({x:p.x,y:p.y,t:.5,type:'bombilla'})}
   else for(let i=0;i<12;i++)eshoot(b.x,b.y,i/12*TAU,70)}}}
};

// ---- MINI: EL FOTOMATÓN · se coloca, cuenta 3-2-1, FLASH + anillos; cada foto deja una torreta
BOSS_AI.fotomaton=(b,dt,a,rage)=>{
 if(b.st===0){if(!b.goal)b.goal=freeSpot(60);const ga=Math.atan2(b.goal.y-b.y,b.goal.x-b.x);if(dst(b,b.goal)>4)move(b,Math.cos(ga)*55*dt,Math.sin(ga)*55*dt);
  if(b.t<=0){b.st=1;b.t=1.2;say(b,pick(['¡SONRÍE!','¡PATATA!','¡QUIETO AHÍ!']))}}
 else if(b.st===1){b.cnt=Math.ceil(b.t/.4);if(b.t<=0){b.st=2;b.t=.9;b.k=0;b.c=0;if(!RM)flashT=Math.max(flashT,.16);tone(1800,.15,'square',.05,400);
  if(ents.filter(e=>e.type==='turret').length<2){const p=freeSpot(50);portals.push({x:p.x,y:p.y,t:.5,type:'turret'})}}}
 else{b.c-=dt;if(b.c<=0&&b.k<3){b.c=.25;for(let i=0;i<14;i++)eshoot(b.x,b.y,i/14*TAU+b.k*.11,72);b.k++}
  if(b.t<=0){b.st=0;b.t=rnd(1.4,2.1);b.goal=null}}
};

// ---- JEFE: EL CAMPEÓN CALLEJERO · embestida, bolas de fuego, salto aplastante, combo de puños
BOSS_AI.campeon=(b,dt,a,rage)=>{
 if(b.st===0){move(b,Math.cos(a)*30*dt,Math.sin(a)*30*dt);
  if(b.t<=0){b.mode=nextMode(b,['dash','bola','salto','combo']);b.st=1;b.t=.45;b.aim=a;
   say(b,{dash:'¡AHÍ VOY!',bola:'¡BOLA DE FUEGO!',salto:'¡DE ARRIBA!',combo:'¡COMBO!'}[b.mode])}}
 else if(b.st===1){b.flash=Math.floor(time*20)%2?.04:0;if(b.t<=0){b.st=2;
  if(b.mode==='dash'){b.t=.55;b.vx=Math.cos(b.aim)*230;b.vy=Math.sin(b.aim)*230}
  if(b.mode==='bola'){b.t=.4;for(let i=-1;i<=1;i++)bullets.push({x:b.x,y:b.y,vx:Math.cos(a+i*.35)*72,vy:Math.sin(a+i*.35)*72,r:6,life:5,e:true,dmg:1,kind:'fire'});tone(160,.3,'sawtooth',.07,80)}
  if(b.mode==='salto'){b.t=.85;b.sx=b.x;b.sy=b.y;b.jx=player.x;b.jy=player.y;b.air=1;b.under=1;hazards.push({k:'drop',x:b.jx,y:b.jy,t:.85,r:24})}
  if(b.mode==='combo'){b.t=1.3;b.c=0}}}
 else{
  if(b.mode==='dash'){const h=move(b,b.vx*dt,b.vy*dt);b.c=(b.c||0)-dt;if(b.c<=0){b.c=.06;eshoot(b.x,b.y,Math.atan2(b.vy,b.vx)+Math.PI+rnd(-.4,.4),40)}
   if(h[0]||h[1]){shake=6;SFX.boom();for(let i=0;i<10;i++)eshoot(b.x,b.y,i/10*TAU,70);b.t=0}}
  if(b.mode==='combo'){b.c-=dt;if(b.c<=0){b.c=.3;const aa=a+rnd(-.2,.2);for(let i=-2;i<=2;i++)eshoot(b.x,b.y,aa+i*.12,110);move(b,Math.cos(a)*10,Math.sin(a)*10);tone(140,.06,'square',.05)}}
  if(b.t<=0){if(b.air){b.x=b.jx;b.y=b.jy;b.air=0;b.under=0}b.st=0;b.t=rnd(.8,1.4);b.vx=b.vy=0}}
};

// ---- JEFE: LA NAVE NODRIZA · lluvia, rayo, escuadrón, barrido, abducción
BOSS_AI.nodriza=(b,dt,a,rage)=>{
 if(!b.ini){b.ini=1;b.r=16;b.y=44}
 b.x+=(160+Math.sin(time*.45)*95-b.x)*dt*2;b.y+=(44-b.y)*dt*2;
 if(b.t<=0){b.mode=nextMode(b,['lluvia','rayo','escuadron','barrido','abduccion']);b.t=3.3;b.c=0;say(b);
  if(b.mode==='rayo')hazards.push({k:'laser',hor:false,pos:22,dir:1,gap:rnd(50,GH*T-50),t:-.8,sp:75});
  if(b.mode==='escuadron'&&ents.filter(e=>e.type==='inv').length<6)for(let i=0;i<4;i++)portals.push({x:70+i*60,y:84,t:.5+i*.12,type:'inv'})}
 b.c-=dt;
 if(b.mode==='lluvia'&&b.c<=0){b.c=.12;eshoot(b.x+rnd(-20,20),b.y+8,Math.PI/2+rnd(-.15,.15),rnd(80,110))}
 if((b.mode==='barrido'||b.mode==='rayo'||b.mode==='escuadron')&&b.c<=0){b.c=b.mode==='barrido'?.5:1.3;for(let i=-2;i<=2;i++)eshoot(b.x,b.y+8,a+i*.15,100)}
 if(b.mode==='abduccion'){if(Math.abs(player.x-b.x)<14)move(player,0,-26*dt);else move(player,Math.sign(b.x-player.x)*20*dt,0);
  if(b.c<=0){b.c=.85;for(let i=0;i<10;i++)eshoot(b.x,b.y+8,i/10*TAU+time,65)}}
};

// ---- JEFE: LA RULETA DE PREMIOS · gira y ejecuta lo que salga (a veces te regala algo)
const RUL=[{k:'espiral',n:'¡ESPIRAL!',c:'#9b3dff'},{k:'bombas',n:'¡BOMBAS!',c:'#ff5fa2'},{k:'esbirros',n:'¡ESBIRROS!',c:'#3bdc6a'},{k:'anillos',n:'¡ANILLOS!',c:'#3ee6e6'},
 {k:'rayo',n:'¡RAYO!',c:'#ffd23f'},{k:'premio',n:'¡PREMIO!',c:'#f4f1e8'},{k:'turbo',n:'¡TURBO!',c:'#ff8a1f'}];
BOSS_AI.ruleta=(b,dt,a,rage)=>{
 if(!b.ini){b.ini=1;b.r=14;b.st=0;b.t=1.6;b.ang=0}
 if(b.mode!=='turbo'||b.st!==1){b.x+=(160+Math.sin(time*.5)*50-b.x)*dt;b.y+=(70+Math.cos(time*.7)*10-b.y)*dt}
 if(b.st===0){b.ang+=dt*(4+b.t*10);
  if(b.t<=0){let i;do{i=ri(0,RUL.length-1)}while(RUL[i].k===b.mode||(RUL[i].k==='premio'&&Math.random()<.5));
   const R=RUL[i];b.mode=R.k;b.st=1;b.t=3;b.c=0;b.k=0;b.ang=-Math.PI/2-(i+.5)*TAU/RUL.length;
   pop(b.x,b.y-28,R.n,R.c,10,'kill','#1a1028');tone(880,.08,'square',.05);tone(1320,.12,'square',.05,0,.08);
   if(R.k==='bombas')for(let j=0;j<5;j++)hazards.push({k:'drop',x:clamp(player.x+rnd(-50,50),24,W-24),y:clamp(player.y+rnd(-40,40),24,GH*T-24),t:.8+j*.2,r:16,bomb:1});
   if(R.k==='esbirros')for(let j=0;j<3;j++){const p=freeSpot(60);portals.push({x:p.x,y:p.y,t:.5,type:pick(room.th.en.length?room.th.en:['bug'])})}
   if(R.k==='rayo')hazards.push({k:'laser',hor:Math.random()<.5,pos:20,dir:1,gap:rnd(60,GH*T-40),t:-.8,sp:70});
   if(R.k==='premio'){say(b,'¡ENHORABUENA! ...ugh');if(player.hp<player.maxhp)pickups.push({k:'heart',x:b.x,y:b.y+20,vx:rnd(-30,30),vy:40});else for(let j=0;j<3;j++)drop(b.x,b.y+16,true)}}}
 else{b.c-=dt;b.ang+=dt*.6;
  if(b.mode==='espiral'&&b.c<=0){b.c=.08;b.k+=.32;eshoot(b.x,b.y,b.k,72);eshoot(b.x,b.y,b.k+Math.PI,72)}
  if(b.mode==='anillos'&&b.c<=0){b.c=.7;for(let j=0;j<14;j++)eshoot(b.x,b.y,j/14*TAU+b.k,68);b.k+=.2}
  if(b.mode==='turbo'){move(b,Math.cos(a)*75*dt,Math.sin(a)*75*dt);if(b.c<=0){b.c=.12;eshoot(b.x,b.y,rnd(0,TAU),60)}}
  if((b.mode==='premio'||b.mode==='bombas'||b.mode==='esbirros'||b.mode==='rayo')&&b.c<=0){b.c=.9;for(let j=-1;j<=1;j++)eshoot(b.x,b.y,a+j*.25,85)}
  if(b.t<=0){b.st=0;b.t=1.5}}
};
