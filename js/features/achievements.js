// Logros: definición, desbloqueo, avisos tipo consola y pantalla de logros.
// Módulo opcional: escucha eventos del Bus y no lo llama nadie del núcleo.

const ACH=[
 {id:'cab1',n:'PRIMERA FICHA',d:'Supera tu primera cabina.',tier:'b'},
 {id:'craft',n:'MANOS A LA OBRA',d:'Craftea tu primer objeto.',tier:'b'},
 {id:'form',n:'CAMBIO DE CARTUCHO',d:'Transfórmate con un cartucho.',tier:'b'},
 {id:'mini',n:'MINI PERO MATÓN',d:'Derrota a un mini-jefe.',tier:'b'},
 {id:'rich',n:'BOLSILLOS LLENOS',d:'Ten 30 fichas a la vez.',tier:'b'},
 {id:'feria',n:'REY DE LA FERIA',d:'Gana un minijuego (salen muy de vez en cuando).',tier:'b'},
 {id:'peluche',n:'ABUSÓN DE PELUCHES',d:'Golpea a Peluchito 100 veces.',tier:'b'},
 {id:'terco',n:'TERCO COMO FICHA',d:'Muere 10 veces. Fichi lo cuenta todo.',tier:'b'},
 {id:'syn',n:'QUÍMICA PERFECTA',d:'Activa una sinergia entre pasivos.',tier:'s'},
 {id:'combo',n:'COMBO ILEGAL',d:'Encadena un combo de x20.',tier:'s'},
 {id:'boss',n:'JEFE DE JEFES',d:'Derrota a un jefe de cabina.',tier:'s'},
 {id:'gold',n:'RÉCORD BATIDO',d:'Atrapa al Campeón Dorado antes de que huya.',tier:'s'},
 {id:'clean',n:'NI UN RASGUÑO',d:'Supera una cabina (3 o más) sin recibir daño.',tier:'s'},
 {id:'recipes',n:'RATÓN DE BIBLIOTECA',d:'Conoce 20 recetas.',tier:'s'},
 {id:'cab12',n:'A PRUEBA DE BLINDAJE',d:'Llega a la cabina 12.',tier:'g'},
 {id:'cab18',n:'VETERANO DEL BARRIO',d:'Llega a la cabina 18.',tier:'g'},
 {id:'pts',n:'MANOS DE ORO',d:'Consigue 75.000 puntos en una partida.',tier:'g'},
 {id:'bestia',n:'ZOÓLOGO DEL ARCADE',d:'Descubre 20 criaturas del bestiario.',tier:'g'},
];
const PLAT={id:'libre',n:'ERES LIBRE',d:'Derrota a la Máquina Madre y sal del arcade.',tier:'p'};
const ACHM=Object.fromEntries([...ACH,PLAT].map(a=>[a.id,a]));
const TC={b:'#d08a4a',s:'#c0c0d8',g:'#ffd23f',p:'#9ff0ff'};
SAVE.ach=SAVE.ach||[];
let achQ=[],achT=0,achSel=0;
function achHas(id){return SAVE.ach.includes(id)}
function achCount(){return ACH.filter(a=>achHas(a.id)).length}
function achAllDone(){return ACH.every(a=>achHas(a.id))}
function seenCount(){return SAVE.seen.filter(k=>BKEYS.includes(k)).length}
function unlock(id){if(achHas(id)||!ACHM[id])return;const a=ACHM[id];SAVE.ach.push(id);save();achQ.push({a});if(achQ.length===1){achT=0;achSound(a)}
 if(id!=='libre'&&achAllDone()&&!SAVE.allTold){SAVE.allTold=1;save();achQ.push({all:1});if(state==='play')fQ.push('Oye... ¿sentiste eso? Algo se encendió en el lobby. Algo dorado.')}}
function achSound(a){if(!a){[523,659,784,1046,1318,1568].forEach((f,i)=>tone(f,.2,'square',.05,0,i*.09));return}
 const p=a.tier==='p';[[784,0],[1046,.08],[1318,.16]].forEach(([f,d])=>tone(f,p?.5:.3,'triangle',.08,0,d));if(p)[1568,2093].forEach((f,i)=>tone(f,.6,'triangle',.05,0,.3+i*.12))}
function achProg(id){const P={recipes:[known.size,20],bestia:[seenCount(),20],peluche:[SAVE.pelu||0,100],terco:[SAVE.deaths||0,10],cab12:[SAVE.best||0,12],cab18:[SAVE.best||0,18],pts:[SAVE.bestScore||0,75000],combo:[SAVE.bestCombo||0,20]};const q=P[id];return q?Math.min(q[0],q[1])+' / '+q[1]:''}
function drawTrophy(x,y,col,lk){const d='#0a0412',c=lk?'#3a2d50':col;
 rect(x+1,y-1,10,7,d);rect(x-1,y,14,4,d);rect(x+3,y+5,6,6,d);rect(x+2,y+9,8,3,d);
 rect(x+2,y,8,5,c);rect(x,y+1,2,2,c);rect(x+10,y+1,2,2,c);rect(x+4,y+5,4,1,c);rect(x+5,y+6,2,3,c);rect(x+3,y+9,6,2,c);
 if(lk)rect(x+5,y+1,2,3,'#1a1028');else rect(x+3,y+1,1,3,'#ffffffaa')}
function achFrame(dt){if(!achQ.length)return;achT+=dt;const q=achQ[0],D=q.all?5:3.8;
 if(achT>D){achQ.shift();achT=0;if(achQ.length)achSound(achQ[0].a||null);return}
 const k=achT<.3?achT/.3:achT>D-.3?(D-achT)/.3:1,e=1-Math.pow(1-Math.max(0,k),3);
 ctx.setTransform(S,0,0,S,0,0);
 const a=q.a,col=q.all?'#ffd23f':TC[a.tier],w=176,h=28,x=Math.round(-w-4+(w+8)*e),y=(state==='play'||state==='trans')?OY+20:state==='ending'?H-32:4;
 rect(x,y,w,h,'#05020af2');rect(x,y,w,1,col);rect(x,y+h-1,w,1,col);rect(x+w-1,y,1,h,col);
 rect(x+3,y+3,22,22,'#21123a');drawTrophy(x+8,y+8,col,false);
 if(Math.floor(achT*6)%2&&achT<1.2){rect(x+4,y+4,1,1,'#fff');rect(x+23,y+22,1,1,'#fff')}
 txt(q.all?'¡TODOS LOS LOGROS!':a.tier==='p'?'¡PLATINO DESBLOQUEADO!':'¡LOGRO DESBLOQUEADO!',x+30,y+5,col,5);
 txt(q.all?'SALA FINAL: VE AL LOBBY':a.n,x+30,y+15,'#f4f1e8',6)}
function achKey(k){
 if(['enter',' ','escape','backspace'].includes(k)){go('menu');return}
 const c=achSel<9?0:1,r=achSel%9;
 if(k==='arrowup'||k==='w')achSel=c*9+(r+8)%9;else if(k==='arrowdown'||k==='s')achSel=c*9+(r+1)%9;
 else if(['arrowleft','arrowright','a','d'].includes(k))achSel=(1-c)*9+r;else return;blip()}
function achHover(){const r=Math.floor((mouse.y-33)/15);if(r<0||r>8)return;const i=(mouse.x>=160?9:0)+r;if(i!==achSel){achSel=i;blip()}}
function drawAch(){
 drawBack();rect(0,0,W,H,'#05020ae6');
 txt('LOGROS',160,5,'#ffd23f',10,'center');
 const n=achCount(),N=ACH.length;
 txt(SAVE.free?'PLATINO: ERES LIBRE. GRACIAS POR JUGAR':achAllDone()?'¡LA SALA FINAL TE ESPERA EN EL LOBBY!':'CONSIGUE TODOS PARA ABRIR LA SALA FINAL',160,18,SAVE.free?TC.p:achAllDone()?'#ffd23f':'#a898c8',5,'center');
 rect(60,26,180,3,'#1a1028');rect(60,26,180*n/N,3,'#ffd23f');txt(n+'/'+N,246,25,'#f4f1e8',5);drawTrophy(44,23,TC.p,!SAVE.free);
 ACH.forEach((a,i)=>{const c=i<9?0:1,r=i%9,x=c?162:8,y=33+r*15,on=achHas(a.id),sel=i===achSel;
  rect(x,y,150,14,sel?'#3a2560':r%2?'#120822':'#1a0f2e');if(sel){rect(x,y,1,14,'#ff5fa2');rect(x+149,y,1,14,'#ff5fa2')}
  drawTrophy(x+4,y+2,TC[a.tier],!on);txt(a.n,x+20,y+5,on?'#f4f1e8':'#6a5a8a',5)});
 const a=ACH[achSel],on=achHas(a.id);rect(8,170,304,28,'#05020a');rect(8,170,304,1,TC[a.tier]);
 txt(a.n,14,174,on?TC[a.tier]:'#a898c8',6);
 txt(a.d,14,184,'#c8b8e8',5);
 const pr=achProg(a.id);txt(on?'DESBLOQUEADO':pr?'PROGRESO: '+pr:'BLOQUEADO',306,174,on?'#3bdc6a':'#6a5a8a',5,'right');
 txt({b:'BRONCE',s:'PLATA',g:'ORO'}[a.tier],306,190,TC[a.tier],5,'right');
 if(Math.floor(time*2)%2){if(lastDev==='pad')rich('{DP} ELEGIR · {B} VOLVER',160,H-11,'#3ee6e6','center');else txt('FLECHAS: ELEGIR · ENTER O CLIC: VOLVER',160,H-9,'#3ee6e6',5,'center')}
}
function achRetro(){if(known.size>=20)unlock('recipes');if(seenCount()>=20)unlock('bestia');if((SAVE.deaths||0)>=10)unlock('terco');if((SAVE.best||0)>=12)unlock('cab12');if((SAVE.best||0)>=18)unlock('cab18');if((SAVE.bestScore||0)>=75000)unlock('pts');if((SAVE.pelu||0)>=100)unlock('peluche')}

// ---- conexión con el juego: el núcleo solo emite eventos y aquí se decide qué desbloquean
Bus.on('score',s=>{if(s>=75000)unlock('pts')});
Bus.on('creatureSeen',()=>{if(seenCount()>=20)unlock('bestia')});
Bus.on('recipeLearned',n=>{if(n>=20)unlock('recipes')});
Bus.on('synergy',()=>unlock('syn'));
Bus.on('crafted',()=>unlock('craft'));
Bus.on('transform',()=>unlock('form'));
Bus.on('roomEnter',r=>{if(r.type==='combat'||r.type==='boss'){if(r.n>=12)unlock('cab12');if(r.n>=18)unlock('cab18')}});
Bus.on('roomClear',r=>{unlock('cab1');if(r.n>=3&&!r.hit)unlock('clean')});
Bus.on('kill',e=>{if(e.type==='boss')unlock(e.mini?'mini':'boss');if(e.type==='gold')unlock('gold')});
Bus.on('combo',c=>{if(c>(SAVE.bestCombo||0))SAVE.bestCombo=c;if(c>=20)unlock('combo')});
Bus.on('dummyHit',()=>{SAVE.pelu=(SAVE.pelu||0)+1;if(SAVE.pelu%5===0)save();if(SAVE.pelu>=100)unlock('peluche')});
Bus.on('playerDied',()=>{if(SAVE.deaths>=10)unlock('terco')});
Bus.on('tick',()=>{if(res.F>=30)unlock('rich')});
Bus.on('minigameWon',()=>unlock('feria'));
Bus.on('freed',()=>unlock('libre'));
Bus.on('overlay',achFrame);
Bus.on('boot',achRetro);
SCREENS.achievements={draw:drawAch,key:achKey,hover:achHover};
MENU_EXTRAS.push(()=>['LOGROS ('+achCount()+'/'+ACH.length+')',()=>{go('achievements');achSel=0}]);
