// Salas de minijuegos: aparecen muy de vez en cuando en lugar de la sala de crafteo.
// Módulo opcional: se registra como tipo de sala 'mini' y avisa con Bus.emit('minigameWon').
//
// Para añadir un minijuego basta con añadir una entrada a MINIGAMES:
//  n, d            nombre y reglas (se muestran en la intro)
//  time, goal      segundos (0 = sin límite) y puntos para ganar
//  init(m)         prepara su estado dentro de m (room.mg)
//  update(m,dt,hit)  lógica; hit(x,y,r) dice si una bala del jugador acertó ahí (y la consume)
//  drawFloor(m)    dibujo bajo los actores
//  end?(m)         limpieza al terminar          hud?(m)  marcador propio (si no, puntos y tiempo)
// Un minijuego sin límite de tiempo termina llamando a endMini(true|false).

const MINI_TH={n:'SALA DE MINIJUEGOS',y:'',g:'premio sorpresa',fl:'#081a18',neon:['#3bdc6a','#ffd23f','#ff5fa2'],cab:'#164a3a',en:[],dr:'F'};
FL.minigame=['¡Una sala de minijuegos! Esto no sale casi nunca. Disfrútalo.','¡FERIA! Aquí no muere nadie. Bueno, tu orgullo quizá.','Minijuego sorpresa. El premio es de verdad. El peluche, no.'];
FL.mgwin=['¡GANASTE! Te mereces un peluche. No hay peluches. Toma un cofre.','¡Campeón de feria! Tu abuela estaría orgullosa.'];
FL.mglose=['Nadie gana en las ferias. Es la regla número uno.','Casi. Toma tu premio de consolación y no llores.'];
FL.fichiShot=['¡AY! ¡QUE SOY YO! ¡FICHI!','¡A FICHI NO, BESTIA!','¡Me has despeinado el canto!'];

// ---- los minijuegos
const PADS=[{x:96,y:62,c:'#ff5fa2',dm:'#3a1428',f:330},{x:224,y:62,c:'#3ee6e6',dm:'#123a3a',f:392},{x:96,y:130,c:'#ffd23f',dm:'#3a3012',f:494},{x:224,y:130,c:'#3bdc6a',dm:'#123a1c',f:587}];
function padAt(){const p=player;return PADS.findIndex(q=>Math.abs(p.x-q.x)<22&&Math.abs(p.y-q.y)<14)}
function simonFail(){const m=room.mg;m.lives--;tone(110,.4,'sawtooth',.08,60);shake=5;pop(player.x,player.y-14,'¡MAL!','#e8364f',10,'kill');if(m.lives<=0){endMini(false);return}m.sub='wait';m.subT=1.2;m.on=-1}

const MINIGAMES={
 tiro:{n:'TIRO AL CALAMAR',d:'Dispara a 20 calamares en 25 s. ¡A Fichi NO!',time:25,goal:20,
  init(m){m.tg=[];m.sp=0},
  end(m){m.tg=[]},
  update(m,dt,hit){const p=player;
   p.y=Math.max(p.y,136);
   m.sp-=dt;if(m.sp<=0&&m.tg.length<8){m.sp=rnd(.35,.6);const r=ri(0,2),dir=r%2?-1:1,v=(42+r*16)*(1+m.t/40);m.tg.push({x:dir>0?14:W-14,y:40+r*30,vx:v*dir,f:Math.random()<.16})}
   for(const t of m.tg){t.x+=t.vx*dt;if(t.x<8||t.x>W-8)t.dead=true;else if(hit(t.x,t.y,6)){t.dead=true;
    if(t.f){m.score=Math.max(0,m.score-3);pop(t.x,t.y-8,'¡AY! -3','#e8364f',8,'kill');tone(200,.25,'sawtooth',.06,80);fichi('fichiShot',true)}
    else{m.score++;pop(t.x,t.y-8,'+1','#ffd23f',8,'num');SFX.kill();burst(t.x,t.y,'#3ee6e6',6)}}}
   m.tg=m.tg.filter(t=>!t.dead)},
  drawFloor(m){for(let r=0;r<3;r++){rect(16,48+r*30,W-32,2,'#5a3a22');rect(16,50+r*30,W-32,1,'#2a1a10')}
   for(let i=0;i<14;i++)rect(20+i*21,128,10,3,i%2?'#f4f1e8':'#e8364f');
   for(const t of m.tg){rect(t.x-1,t.y+3,2,6,'#b5651d');if(t.f)ctx.drawImage(FICHI0,Math.round(t.x-7),Math.round(t.y-7));else spr(Math.floor(time*4)%2?SP.inv0:SP.inv1,t.x,t.y,t.vx<0)}}},

 topo:{n:'TOPO EXPRÉS',d:'Dispara a 16 topos antes de que se escondan. Los del casco rojo, no.',time:25,goal:16,
  init(m){m.sp=0;m.ms=[];for(let j=0;j<3;j++)for(let i=0;i<3;i++)m.ms.push({x:100+i*60,y:52+j*38,st:0,t:0,bomb:false})},
  end(m){for(const h of m.ms)h.st=0},
  update(m,dt,hit){
   m.sp-=dt;const up=m.ms.filter(h=>h.st===1).length;
   if(m.sp<=0&&up<3){m.sp=rnd(.4,.75)*(1-m.t/60);const hs=m.ms.filter(h=>h.st===0);if(hs.length){const h=pick(hs);h.st=1;h.t=rnd(.85,1.25)*(1-m.t/70);h.bomb=Math.random()<.18;tone(300,.05,'square',.03,600)}}
   for(const h of m.ms){if(h.st===1){h.t-=dt;if(hit(h.x,h.y-5,7)){h.st=2;h.t=.35;
     if(h.bomb){m.score=Math.max(0,m.score-2);SFX.boom();shake=4;burst(h.x,h.y,'#e8364f',12);pop(h.x,h.y-12,'¡BOOM! -2','#e8364f',8,'kill')}
     else{m.score++;SFX.kill();pop(h.x,h.y-12,pick(['¡BONK!','¡TOC!','+1']),'#ffd23f',8,'num');burst(h.x,h.y-4,'#b5651d',8)}}
    else if(h.t<=0)h.st=0}else if(h.st===2){h.t-=dt;if(h.t<=0)h.st=0}}},
  drawFloor(m){for(const h of m.ms){ctx.fillStyle='#1a0a05';ellipseP(h.x,h.y,10,5);rect(h.x-10,h.y+3,20,2,'#5a3a22');
   if(h.st>0){const s=SP.moleE.n,yy=Math.round(h.y-s.height-1);ctx.drawImage(s,Math.round(h.x-s.width/2),yy);
    if(h.bomb){rect(h.x-5,yy,10,3,'#e8364f');rect(h.x-1,yy-3,2,3,'#1a1028');rect(h.x,yy-5,1,2,'#ffd23f')}
    if(h.st===2)for(let i=0;i<3;i++)rect(h.x-6+i*5,yy-5+Math.round(Math.sin(time*20+i)*2),2,2,'#ffd23f')}}}},

 lluvia:{n:'LLUVIA DE PREMIOS',d:'Atrapa 25 fichas en 20 s. Las bombas te aturden.',time:20,goal:25,
  init(m){m.ob=[];m.sp=0;m.stun=0},
  end(m){m.ob=[];m.stun=0},
  update(m,dt,hit){const p=player;
   m.sp-=dt;if(m.sp<=0){m.sp=Math.max(.14,.3-m.t*.006);const r=Math.random();m.ob.push({x:rnd(24,W-24),y:14,vy:rnd(55,90)*(1+m.t/30),k:r<.2?'bomb':r<.25?'star':'coin'})}
   if(m.stun>0){m.stun-=dt;p.x=m.sx;p.y=m.sy}
   for(const o of m.ob){o.y+=o.vy*dt;if(o.y>GH*T-18){o.dead=true;if(o.k==='bomb')burst(o.x,o.y,'#ff8a1f',6);continue}
    if(o.k==='bomb'&&hit(o.x,o.y,5)){o.dead=true;burst(o.x,o.y,'#ff8a1f',10);tone(150,.1,'square',.04);continue}
    if(Math.hypot(o.x-p.x,o.y-p.y)<10){o.dead=true;
     if(o.k==='coin'){m.score++;SFX.pick();floatT(o.x,o.y-8,'+1','#ffd23f')}
     else if(o.k==='star'){m.score+=3;SFX.craft();pop(o.x,o.y-10,'+3','#3ee6e6',8,'num')}
     else if(m.stun<=0){m.score=Math.max(0,m.score-3);m.stun=1;m.sx=p.x;m.sy=p.y;SFX.boom();shake=5;burst(o.x,o.y,'#ff8a1f',16);pop(p.x,p.y-14,'¡ATURDIDO! -3','#e8364f',8,'kill')}}}
   m.ob=m.ob.filter(o=>!o.dead)},
  drawFloor(m){for(const o of m.ob){
    if(o.k==='coin')ctx.drawImage(RES.F.c,Math.round(o.x-5),Math.round(o.y-5));
    else if(o.k==='star'){ctx.fillStyle='#3ee6e6';star(o.x,o.y,5,5);rect(o.x-1,o.y-1,2,2,'#fff')}
    else{rect(o.x-3,o.y-3,7,7,'#1a1028');rect(o.x-2,o.y-2,5,5,'#9b3dff');rect(o.x,o.y-5,1,2,'#ffd23f')}}
   if(m.stun>0)for(let i=0;i<3;i++){const a=time*6+i*2.1;rect(Math.round(player.x+Math.cos(a)*7),Math.round(player.y-12+Math.sin(a)*2),2,2,'#ffd23f')}}},

 simon:{n:'SIMÓN NEÓN',d:'Mira la secuencia de colores y písala en orden. 3 rondas, 2 fallos.',time:0,goal:3,
  init(m){m.round=0;m.lives=2;m.seq=[];for(let i=0;i<5;i++)m.seq.push(ri(0,3));m.sub='wait';m.subT=.6;m.pos=0;m.on=-1;m.lit=-1;m.litT=0},
  update(m,dt){
   const L=3+m.round,seq=m.seq;
   if(m.litT>0){m.litT-=dt;if(m.litT<=0)m.lit=-1}
   if(m.sub==='wait'){m.subT-=dt;if(m.subT<=0){m.sub='show';m.si=0;m.subT=.3}}
   else if(m.sub==='show'){m.subT-=dt;if(m.subT<=0){if(m.si<L){const i=seq[m.si++];m.lit=i;m.litT=.45;tone(PADS[i].f,.4,'square',.06);m.subT=.7}else{m.sub='input';m.pos=0;m.inT=8;m.on=padAt()}}}
   else if(m.sub==='input'){m.inT-=dt;const i=padAt();
    if(i!==m.on){m.on=i;if(i>=0){if(i===seq[m.pos]){m.lit=i;m.litT=.3;tone(PADS[i].f,.25,'square',.06);m.pos++;m.inT=8;
       if(m.pos>=L){m.round++;m.score=m.round;if(m.round>=3){endMini(true);return}m.sub='wait';m.subT=1;pop(160,96,'¡BIEN!','#3bdc6a',12,'kill')}}
      else simonFail()}}
    if(m.sub==='input'&&m.inT<=0)simonFail()}},
  drawFloor(m){PADS.forEach((q,i)=>{const on=m.lit===i;rect(q.x-23,q.y-15,46,30,'#05020a');rect(q.x-22,q.y-14,44,28,on?q.c:q.dm);rect(q.x-20,q.y-12,40,2,on?'#ffffff':q.c);
   if(on){ctx.globalAlpha=.3;ctx.fillStyle=q.c;circle(q.x,q.y,30);ctx.globalAlpha=1}})},
  hud(m){txt('RONDA '+m.round+'/3 · VIDAS '+m.lives,160,28,'#f4f1e8',5,'center');
   txt(m.sub==='input'?'¡TU TURNO! PISA LOS COLORES':'¡MIRA BIEN!',160,90,m.sub==='input'?'#3bdc6a':'#ffd23f',6,'center');
   if(m.sub==='input')txt(m.pos+'/'+(3+m.round),160,100,'#f4f1e8',6,'center')}},
};

// ---- ciclo común: intro con cuenta atrás, juego y premio
function startMini(){const k=pick(Object.keys(MINIGAMES).filter(k=>k!==SAVE.mgLast));SAVE.mgLast=k;SAVE.mgSeen=(SAVE.mgSeen||0)+1;save();
 const D=MINIGAMES[k];const m=room.mg={k,st:0,t:0,score:0,goal:D.goal,time:D.time,left:D.time,cd:4};D.init(m);
 banner=null;SFX.event();fichi('minigame',true)}
function endMini(win){const m=room.mg,D=MINIGAMES[m.k];m.st=2;m.t=0;m.win=win;if(D.end)D.end(m);
 room.clear=true;room.door=true;SFX.door();
 if(win){Bus.emit('minigameWon',m.k);SAVE.mgWins=(SAVE.mgWins||0)+1;save();spawnChest(true);pickups.push({k:'heart',x:130,y:100,vx:0,vy:0});addScore(3000);burst(160,96,'#ffd23f',30);
  banner={t:2.6,text:'¡GANASTE!',sub:'Premio gordo: cofre grande, corazón y 3000 PTS'};SFX.form()}
 else{spawnChest(false);banner={t:2.4,text:'¡CASI!',sub:'Premio de consolación. Como en las ferias de verdad.'}}
 fichi(win?'mgwin':'mglose',true)}
function updMini(dt){const m=room.mg;if(!m)return;m.t+=dt;
 if(m.st===0){const c=Math.ceil(4-m.t);if(c!==m.cd&&c<=3&&c>=1){m.cd=c;tone(440,.1,'square',.05)}if(m.t>=4){m.st=1;m.t=0;tone(880,.25,'square',.06);pop(160,90,'¡YA!','#ffd23f',14,'kill','#ff5fa2')}return}
 if(m.st!==1)return;
 if(m.time){m.left-=dt;if(m.left<=0){m.left=0;endMini(m.score>=m.goal);return}}
 const pb=bullets.filter(b=>!b.e&&!b.dead);
 const hit=(x,y,r)=>{for(const b of pb){if(!b.dead&&Math.hypot(b.x-x,b.y-y)<r+b.r){if(b.pierce>0)b.pierce--;else b.dead=true;return true}}return false};
 MINIGAMES[m.k].update(m,dt,hit)}
function drawMiniFloor(){const m=room.mg;if(m)MINIGAMES[m.k].drawFloor(m)}
function drawMiniTop(){const m=room.mg;if(!m)return;const D=MINIGAMES[m.k];
 if(m.st===0){rect(46,44,228,78,'#05020aee');rect(46,44,228,1,'#3bdc6a');rect(46,121,228,1,'#3bdc6a');
  txt('¡SALA DE MINIJUEGOS!',160,49,'#3bdc6a',6,'center');txt(D.n,160,60,'#ffd23f',10,'center');
  wrapTxt(D.d,36).slice(0,2).forEach((l,i)=>txt(l,160,77+i*9,'#f4f1e8',6,'center'));
  const c=Math.ceil(4-m.t);txt(c<=3?''+c:'PREMIO: COFRE GRANDE',160,c<=3?98:102,c<=3?'#ff5fa2':'#a898c8',c<=3?14:6,'center');return}
 if(m.st!==1)return;
 rect(94,18,132,17,'#05020acc');txt(D.n,160,20,'#ffd23f',5,'center');
 if(D.hud)D.hud(m);
 else{txt(m.score+'/'+m.goal,124,28,m.score>=m.goal?'#3bdc6a':'#f4f1e8',5);rect(160,29,60,3,'#1a1028');rect(160,29,60*m.left/m.time,3,m.left<5?'#e8364f':'#3bdc6a');
  if(m.left<5&&Math.floor(time*4)%2)txt(Math.ceil(m.left)+'',160,40,'#e8364f',8,'center')}
}

// ---- registro como tipo de sala
ROOM_TYPES.mini={theme:MINI_TH,label:'FERIA',leadsToNext:true,start:startMini,update:updMini,drawFloor:drawMiniFloor,drawTop:drawMiniTop,
 replacesCraft:r=>r.type==='combat'&&r.n>=2&&Math.random()<(SAVE.mgSeen?.1:.16)};
