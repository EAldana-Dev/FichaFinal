// Máquina dorada del lobby y sala final contra la Máquina Madre.
// Módulo opcional: depende de los logros (la máquina se abre con todos) y se registra como tipo de sala 'final'.
// Al salir por la puerta emite Bus.emit('escaped'), que arranca el final.

const FMX=78,FMY=92;
function drawFinalMachine(){const ok=achAllDone(),x=FMX,y=FMY;
 if(ok){ctx.globalAlpha=.22+Math.sin(time*3)*.08;ctx.fillStyle='#ffd23f';circle(x,y,24);ctx.globalAlpha=1}
 rect(x-11,y-16,22,32,'#0a0412');rect(x-10,y-15,20,30,ok?'#9a6a10':'#34344a');rect(x-9,y-14,18,4,ok?(Math.floor(time*4)%2?'#ffd23f':'#ff8a1f'):'#4a4a5a');
 rect(x-8,y-8,16,11,'#05020a');
 if(ok){ctx.fillStyle='#ffd23f';circle(x,y-3,3+Math.sin(time*5)*.6);rect(x-1,y-4,1,1,'#1a1028');rect(x+1,y-4,1,1,'#1a1028');for(let i=0;i<3;i++)rect(x-7+ri(0,13),y-7+ri(0,9),1,1,'#fff6d8')}
 else for(let i=0;i<6;i++)rect(x-7+ri(0,13),y-7+ri(0,9),1,1,'#4a4a5a');
 rect(x-9,y+4,18,4,'#1a1028');rect(x-6,y+5,2,2,'#e8364f');rect(x-1,y+5,2,2,ok?'#ffd23f':'#5a5a6a');rect(x+4,y+5,2,2,'#3ee6e6');rect(x-2,y+10,4,2,ok?'#ffd23f':'#5a5a6a');
 if(!ok){lineP(x-11,y-13,x+11,y+13,1,'#8a8aa8');lineP(x+11,y-13,x-11,y+13,1,'#8a8aa8');
  rect(x-3,y-2,7,6,'#1a1028');rect(x-2,y-1,5,4,'#c0c0d8');rect(x-2,y-5,1,3,'#c0c0d8');rect(x+2,y-5,1,3,'#c0c0d8');rect(x-1,y-6,3,1,'#c0c0d8');rect(x,y,1,2,'#1a1028');
  txt(achCount()+'/'+ACH.length,x,y+19,'#8a8aa8',5,'center')}
 else{txt('SALA FINAL',x,y+19,'#ffd23f',5,'center');const by=y-24+Math.round(Math.sin(time*5)*2);rect(x-3,by,7,2,'#ffd23f');rect(x-2,by+2,5,1,'#ffd23f');rect(x-1,by+3,3,1,'#ffd23f');rect(x,by+4,1,1,'#ffd23f');
  if(Math.random()<.3)parts.push({k:'p',x:x+rnd(-12,12),y:y+rnd(-16,14),vx:0,vy:-14,t:.5,col:'#ffd23f'})}}
function lobbyMachine(){const p=player;if(Math.hypot(p.x-FMX,p.y-(FMY+14))>13)return false;
 if(achAllDone()){queueRoom(12,'final');startTransition('LA FICHA FINAL...');SFX.form();return true}
 if(!room.fmT||time-room.fmT>3){room.fmT=time;note('Bloqueada: faltan '+(ACH.length-achCount())+' logros (menú > LOGROS)')}return false}
const FINAL_TH={n:'LA FICHA FINAL',y:1979,g:'la primera máquina',fl:'#07040e',neon:['#ffd23f','#f4f1e8','#ff8a1f'],cab:'#3a2a10',en:[],dr:'F'};
BEST.madre={n:'LA MÁQUINA MADRE',d:'La primera máquina del local. Lleva desde 1979 encendida. Quiere que juegues para siempre.',l:['¿UNA PARTIDA MÁS?','NADIE SALE DEL ARCADE','INSERT COIN','¿CONTINUE? ¿CONTINUE?','TE QUEDAS CONMIGO']};
// El poder de Fichi: mejora temporal que solo dura en esta sala.
const FICHI_POWER=p=>{p.dmg+=3;p.rate*=1.6;p.multi+=2;p.homing+=1;p.maxhp+=4;p.crit+=.15};
const FIN_A=['Aquí empezó todo. La primera máquina del local.','EL ÚLTIMO NIVEL no es el arcade. Es ELLA. La Máquina Madre.','Nos da fichas para que nunca dejemos de jugar. Nunca.','Escúchame: no puedes ganarle solo. Así que no vas a ir solo.'];
const FIN_B=['...Se acabó. Escucha. Ni un solo pitido.','Lo hiciste. Lo hicimos. Bueno, tú. Yo animaba.','Mira arriba: esa puerta da a la calle. A la de verdad.','Yo me quedo. Soy una ficha: mi sitio es aquí.','Vete ya, antes de que me ponga sentimental. ...Gracias.'];
function startFinal(){const R=room;R.fin=0;R.finT=0;R.step=0;fMsg=null;
 const b=mkBoss('madre',12);b.x=160;b.y=50;b.r=18;b.hp=b.max=1500;b.trig=[];b.sleep=true;b.under=true;b.noTouch=1;b.ph=0;ents.push(b);room.bossName=BEST.madre.n;
 banner={t:3.2,text:'LA FICHA FINAL',sub:'La primera máquina del local. Encendida desde 1979.'};SFX.event()}
function updFinal(dt){const R=room;R.finT+=dt;const b=ents.find(e=>e.kind==='madre');
 if(R.fin===0){
  if(R.step===0&&R.finT>1.4){R.step=1;fQ=FIN_A.slice()}
  else if(R.step===1&&!fQ.length&&!fMsg){R.step=2;R.st2=0;player.buffs=[FICHI_POWER];recalc();player.hp=player.maxhp;addHot('bomba',2);addHot('refresco',2);
   flashT=.35;shake=6;SFX.form();burst(player.x,player.y,'#ffd23f',40);parts.push({k:'ring',x:player.x,y:player.y,t:.5,r:50,col:'#ffd23f'});
   banner={t:2.8,text:'¡PODER DE FICHI!',sub:'+DAÑO +BALAS +CADENCIA +VIDA · Bombas y refrescos en 1-4'};fQ=['Toma. Todo mi brillo. Mis 8 bits. ¡ÚSALOS!']}
  else if(R.step===2){R.st2+=dt;if(R.st2>3.5&&!fQ.length&&!fMsg&&b){R.fin=1;b.sleep=false;b.under=false;b.noTouch=0;shake=10;SFX.boom();flashT=.2;burst(b.x,b.y,'#ffd23f',30);
   banner={t:2.8,text:'LA MÁQUINA MADRE',sub:'JEFE FINAL · ¿UNA PARTIDA MÁS?'};say(b,'¿UNA PARTIDA MÁS?')}}}
 else if(R.fin===2){if(!R.door&&((R.finT>4&&!fQ.length&&!fMsg)||R.finT>32)){R.door=true;R.clear=true;SFX.door();banner={t:3,text:'LA SALIDA',sub:'Arriba. Esta vez, de verdad.'}}}
}
function updMadre(b,dt,a){if(b.sleep)return;
 b.x=160+Math.sin(time*.5)*70;b.y=50+Math.sin(time*1.3)*4;
 const f=b.hp/b.max,ph=f>.66?0:f>.33?1:2;
 if(ph!==b.ph){b.ph=ph;bullets=bullets.filter(q=>!q.e);shake=10;flashT=.3;SFX.boom();burst(b.x,b.y,'#ffd23f',30);
  if(ph===1){room.evs.laser={t:0,c:2};banner={t:2.4,text:'¿CONTINUE?',sub:'La Máquina Madre enciende sus láseres'};say(b,'¡NADIE SALE DEL ARCADE!')}
  else{delete room.evs.laser;hazards=hazards.filter(h=>h.k!=='laser');room.evs.corto={t:0,c:2};banner={t:2.4,text:'GAME OVER... ¿O NO?',sub:'El suelo da calambres. La máquina, también'};say(b,'¡INSERT COIN! ¡INSERT COIN!')}}
 b.ang+=dt*(ph===2?(Math.floor(time/3)%2?2.8:-2.8):2.2);
 if((b.cd=(b.cd||0)-dt)<=0){
  if(ph===0){b.cd=.13;eshoot(b.x,b.y+6,b.ang,62);eshoot(b.x,b.y+6,b.ang+Math.PI,62)}
  else if(ph===1){b.cd=.55;for(let i=-1;i<=1;i++)eshoot(b.x,b.y+6,a+i*.22,88)}
  else{b.cd=.12;for(let i=0;i<3;i++)eshoot(b.x,b.y+6,b.ang+i*TAU/3,70)}}
 b.t2=(b.t2===undefined?3:b.t2)-dt;
 if(b.t2<=0){
  if(ph===0){b.t2=3.4;for(let i=-2;i<=2;i++)eshoot(b.x,b.y+6,a+i*.18,92);SFX.eshot()}
  else if(ph===1){b.t2=2.4;const gap=a+rnd(-1,1);for(let i=0;i<20;i++){const an=i/20*TAU,df=Math.abs(((an-gap)+Math.PI*3)%TAU-Math.PI);if(df>.5)eshoot(b.x,b.y,an,52)}parts.push({k:'ring',x:b.x,y:b.y,t:.25,r:24,col:'#ffd23f'});tone(70,.18,'sine',.1)}
  else{b.t2=4;for(let i=0;i<16;i++)eshoot(b.x,b.y,i/16*TAU+time,80);tone(90,.2,'sawtooth',.06)}}
 b.t3=(b.t3===undefined?5:b.t3)-dt;
 if(b.t3<=0&&ents.length<8){b.t3=ph===1?9:7;const pool=ph===0?['bug','bombilla','joy']:ph===1?['ghost','pixelon']:['bombilla','bug'];for(let i=0;i<(ph===0?3:2);i++){const p=freeSpot(60);portals.push({x:p.x,y:p.y,t:.6+i*.1,type:pick(pool)})}say(b,pick(BEST.madre.l))}
 if(f<.1&&!b.last){b.last=1;say(b,'NO... UNA... PARTIDA... MÁS...')}
}
function drawMadre(b,C){const x=Math.round(b.x),y=Math.round(b.y),sl=b.sleep,ph=b.ph||0,px=player?player.x:x,py=player?player.y:y+40;
 const sw=Math.round(Math.sin(time*3)*3);rect(x-30,y-8+sw,8,18,C('#0a0412'));rect(x-29,y-7+sw,6,16,C('#2a1a08'));rect(x+22,y-8-sw,8,18,C('#0a0412'));rect(x+23,y-7-sw,6,16,C('#2a1a08'));
 rect(x-22,y-27,44,52,C('#0a0412'));rect(x-21,y-26,42,50,C('#5a3a10'));rect(x-19,y-24,2,46,C('#7a5218'));
 rect(x-21,y-26,42,9,C(sl?'#4a3a1a':'#ffd23f'));
 if(!sl)for(let i=0;i<8;i++)rect(x-18+i*5,y-23,2,2,C((i+Math.floor(time*6))%2?'#ff5fa2':'#fff6d8'));
 rect(x-17,y-15,34,21,C('#05020a'));
 if(sl){rect(x-15,y+1,3,2,Math.floor(time*2)%2?'#3bdc6a':'#05020a')}
 else{const ec=ph===2?'#e8364f':ph===1?'#ff5fa2':'#3ee6e6',dx=clamp(Math.round((px-x)/40),-2,2),dy=clamp(Math.round((py-y)/60),-1,2);
  rect(x-12,y-11,8,7,C(ec));rect(x+4,y-11,8,7,C(ec));rect(x-9+dx,y-9+dy,2,2,C('#05020a'));rect(x+7+dx,y-9+dy,2,2,C('#05020a'));
  rect(x-8,y,16,2,C(ec));if(Math.floor(time*8)%2)for(let i=0;i<4;i++)rect(x-7+i*4,y+2,2,1,C(ec));
  for(let yy=y-15;yy<y+6;yy+=3){ctx.globalAlpha*=.25;rect(x-17,yy,34,1,'#000');ctx.globalAlpha/=.25}}
 rect(x-21,y+8,42,9,C('#2a1a08'));rect(x-13,y+5,2,7,C('#c0c0d8'));rect(x-14,y+3,4,3,C('#e8364f'));rect(x+2,y+11,3,3,C('#3ee6e6'));rect(x+7,y+11,3,3,C('#ffd23f'));rect(x+12,y+11,3,3,C('#ff5fa2'));
 rect(x-5,y+18,10,6,C('#1a1028'));rect(x-1,y+19,2,4,C('#ffd23f'))}
function finalWin(b){for(const o of ents)o.dead=true;bullets=[];hazards=[];portals=[];room.evs={};shake=14;flashT=.6;SFX.boom();
 for(let i=0;i<6;i++)setTimeout(()=>{if(!room||room.type!=='final')return;burst(rnd(60,260),rnd(30,100),pick(['#ffd23f','#ff5fa2','#3ee6e6','#fff6d8']),26);SFX.boom();shake=6},250+i*320);
 room.fin=2;room.finT=0;room.won=true;player.inv=99;combo=0;
 banner={t:3.5,text:'¡LA MÁQUINA MADRE CAE!',sub:'Las luces del arcade empiezan a apagarse...'};fQ=FIN_B.slice()}
function drawFinalFX(){const R=room;
 if(R.fin===0){ctx.globalAlpha=.55;rect(0,0,W,GH*T,'#000');ctx.globalAlpha=1;const g=ctx.createRadialGradient(160,50,0,160,50,64);g.addColorStop(0,'rgba(255,210,63,.2)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,GH*T)}
 if(R.fin===2){const k=Math.min(1,R.finT/8),g=ctx.createRadialGradient(160,0,0,160,0,40+k*170);g.addColorStop(0,'rgba(255,240,200,'+(.55*k)+')');g.addColorStop(1,'rgba(255,200,120,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,GH*T);
  ctx.globalAlpha=.6*k;for(let i=0;i<16;i++)rect(Math.round((i*53+time*8)%W),Math.round((i*29+time*(5+i%3))%(GH*T)),1,1,'#fff6d8');ctx.globalAlpha=1}}

// ---- conexión con el juego
Bus.on('lobbyEnter',()=>{
 if(SAVE.free)fQ.push('Ya escapaste una vez. ¿Volviste por gusto? Qué raro eres. Me encanta.');
 else if(achAllDone()){if(!SAVE.finSeen){fQ=['...¿Lo sientes? El suelo vibra.','Esa máquina dorada de ahí antes estaba encadenada.','Lo conseguiste TODO. Cada logro. Cada tontería.','Es la FICHA FINAL. La salida de verdad. Cuando quieras.'];SAVE.finSeen=1;save()}else fQ.push('La máquina dorada sigue esperando. Y yo también.')}
});
Bus.on('lobbyUpdate',lobbyMachine);
Bus.on('lobbyDraw',drawFinalMachine);
Bus.on('kill',e=>{if(e.kind==='madre'){finalWin(e);return true}});
BOSS_AI.madre=updMadre;
BOSS_DRAW.madre=(b,x,y,C)=>drawMadre(b,C);
ROOM_TYPES.final={theme:FINAL_TH,label:'FINAL',deadLabel:'Sala final',noRecord:true,
 start:startFinal,update:updFinal,drawFloor:drawFinalFX,onExit:()=>Bus.emit('escaped'),
 deathLines:()=>[pick(['La Máquina Madre te ganó. Normal: lleva practicando desde 1979.','Casi. CASI. La salida estaba ahí mismo.','Ella no se cansa. Tú sí. Pero tú aprendes.']),'La máquina dorada sigue esperando. Y yo también.']};
