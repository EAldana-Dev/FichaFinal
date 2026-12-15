// Partida y salas: inicio de run, generación de salas, oleadas, salida y transición entre salas.
// Las salas de combate y de jefe son el comportamiento por defecto; el resto se registra en ROOM_TYPES.

// ---- tipos de sala del núcleo
ROOM_TYPES.start={theme:START_TH,label:'LOBBY',leadsToNext:true,start:startLobby,
 layout:g=>{for(const [x,y] of [[2,3],[3,3],[2,7],[3,7],[16,3],[17,3],[16,7],[17,7]])g[y][x]=2}};
ROOM_TYPES.craft={theme:CRAFT_TH,leadsToNext:true,start:startCraftRoom,
 layout:g=>{g[5][9]=g[5][10]=g[6][9]=g[6][10]=3}};

const TUTORIAL=()=>['¡Hola! Soy Fichi. Sí, una ficha que habla. Acostúmbrate.','Estamos DENTRO de las máquinas. El conserje cerró. Clásico.',K('Muévete con WASD. Dispara con las flechas o con el ratón.','Muévete con el stick izquierdo o la cruceta. Dispara con el derecho o con '+padLabel('Y')+padLabel('X')+padLabel('A')+padLabel('B')+'.'),'¿Ves a Peluchito? Parece tierno. Es un desgraciado. Pégale.',K('ESPACIO para rodar. Mientras ruedas, nada te toca.',padLabel('R1')+' para rodar. Mientras ruedas, nada te toca.'),'Recoge lo que caiga: aquí todo se craftea con basura.','Cuando quieras, la puerta de arriba. Yo voy en tu bolsillo.'];
let queuedRoom=null; // sala a la que ir en la próxima transición, si alguien la pidió
let runBag={};      // bolsas de jefes y mini-jefes de esta partida (sin repetir hasta verlos todos)

function startRun(){
 player=newPlayer();recalc();runBag={};padSel=0;stats={kills:0,crafted:0,rooms:0};hot=[];
 res={F:0,C:0,K:0,B:0,P:0,T:0,R:0,V:0};combo=0;bubbles=[];cards=[];comboT=0;grid=Array(9).fill(null);
 newRoom(0,'start');state='play';score=0;shownScore=0;lastKill=time;pops=[];fMsg=null;
}

// kind: nada = combate o jefe según n; true = sala de crafteo; texto = tipo registrado en ROOM_TYPES
function roomTypeFor(n,kind){return typeof kind==='string'?kind:kind?'craft':n%6===0?'boss':'combat'}
function buildGrid(type,n){
 const g=[];for(let y=0;y<GH;y++){g.push([]);for(let x=0;x<GW;x++)g[y].push((x===0||y===0||x===GW-1||y===GH-1)?1:0)}
 if(type==='combat'&&n>1){
  const k=ri(1,3+Math.min(3,n>>2));
  for(let i=0;i<k;i++){
   const w=ri(1,2),h=ri(1,2),x=ri(2,8-w),y=ri(2,8-h);
   for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++){g[yy][xx]=2;g[yy][GW-1-xx]=2}
  }
 }
 const RT=ROOM_TYPES[type];if(RT&&RT.layout)RT.layout(g);
 return g}
function buildPhases(n){
 const phases=[];
 const waves=n===1?2:Math.min(5,3+Math.floor(n/4));
 const pool=EVK.slice().sort(()=>Math.random()-.5);
 for(let i=0;i<waves;i++){if(i>0)phases.push({e:pool[(i-1)%pool.length]});phases.push({w:1})}
 if(n===1)phases[1]={e:'lluvia'};
 if(n>=3&&(n%6===3||(n>=4&&Math.random()<.22))){const a=bagPick('mini',MINIS);phases.push({m:n>=10&&Math.random()<.3?[a,bagPick('mini',MINIS)]:a})}
 return phases}
function newRoom(n,kind){
 const type=roomTypeFor(n,kind),RT=ROOM_TYPES[type];
 const th=RT?RT.theme:n===1?THEMES[0]:pick(THEMES);
 fQ=[];
 const g=buildGrid(type,n),phases=type==='combat'?buildPhases(n):[];
 room={n,type,th,g,phases,ph:-1,evs:{},clear:false,door:false,timer:0,chest:null,boss:null,bossName:'',hint:false,tip:TIPS[tipIdx++%TIPS.length],trader:null,waveT:0,midFired:false,armor:RT?0:Math.min(3,Math.floor((n-1)/4)*.5),spdM:Math.min(1.5,1.12+n*.015)};
 room.bg=buildBG(room);
 ents=[];bullets=[];pickups=[];parts=[];floats=[];portals=[];hazards=[];bubbles=[];allies=[];slowT=0;
 {const last=player.items.filter(i=>i.life===1);if(type==='combat'&&last.length)setTimeout(()=>note('Último uso: '+[...new Set(last.map(i=>ITEM[i.id].n))].join(', ')),2600)}
 player.x=160;player.y=GH*T-30;player.inv=Math.max(player.inv,.6);
 if(player.shield)player.shieldUp=true;
 stats.rooms=n;
 Bus.emit('roomEnter',room);
 if(type==='boss')startBossRoom(n);
 else if(RT&&RT.start)RT.start();
 else startCombatRoom(n,th);
}
function startBossRoom(n){
 const b=bagPick('boss',BOSSES);save();room.bossName=BEST[b].n;
 const bo=mkBoss(b,n);ents.push(bo);
 const num=Math.floor(n/6),mods=Object.keys(BOSS_MODS).sort(()=>Math.random()-.5).slice(0,num>=4?2:num>=2?1:0);
 for(const m of mods)BOSS_MODS[m].on(bo);
 banner={t:3,text:room.bossName,sub:'JEFE DE LA CABINA #'+n+(mods.length?' · '+mods.map(m=>BOSS_MODS[m].n).join(' + '):'')};SFX.event();say(bo,BEST[b].l[0]);fichi('boss',true);
}
function startCombatRoom(n,th){
 banner={t:2.4,text:'CABINA #'+n,sub:room.armor>0?'¡ENEMIGOS BLINDADOS ('+room.armor+')! Craftea más daño':th.n+' ('+th.y+') · '+th.g};
 room.timer=.8;
}
function startLobby(){
 room.clear=true;room.door=true;
 const d=mkEnemy('dummy',236,112);d.noTouch=1;ents.push(d);
 banner={t:2.6,text:'EL ÚLTIMO NIVEL',sub:'Arcade de barrio · 00:00 · CERRADO'};
 if(SAVE.last){fQ=backLines();setTimeout(()=>{if(room.type==='start'&&!d.dead)say(d,pick(['¿OTRA VEZ TÚ?','mira quién volvió, lol','te extrañé. MENTIRA.','¿ya? qué rápido moriste']))},2600)}
 Bus.emit('lobbyEnter');
 if(!SAVE.last)fQ=TUTORIAL();
}
function startCraftRoom(){
 room.clear=true;room.door=true;SFX.form();fichi('craftroom',true);
 const a=affordable();banner={t:2.8,text:'SALA DE CRAFTEO',sub:a?'Puedes crear '+a+' objeto'+(a>1?'s':'')+' ahora. Ve a la mesa.':'No te alcanza para nada... la próxima, más combo.'};
}

// ---- oleadas
function updRoom(dt){
 const RT=ROOM_TYPES[room.type];if(RT&&RT.update){RT.update(dt);return}
 if(room.clear)return;
 if(room.type==='boss'){if(!ents.some(e=>e.type==='boss')&&!ents.length&&!portals.length)clearRoom();return}
 room.timer-=dt;if(room.timer>0)return;
 const alive=ents.filter(e=>e.type!=='gold').length+portals.length;
 room.waveT+=dt;
 const next=room.phases[room.ph+1];
 if(!next){if(!ents.length&&!portals.length)clearRoom();return}
 if(next.m){if(alive===0&&room.ph>=0){room.ph++;room.waveT=0;spawnMini(next.m)}return}
 // waves overlap: the next one arrives while the last enemies are still alive
 const lim=room.n<3?0:Math.min(3,1+Math.floor(room.n/8));
 if(room.ph<0||alive<=lim||room.waveT>9){room.ph++;room.waveT=0;if(next.e){startEvent(next.e);room.timer=.6}else spawnWave()}
}
function clearRoom(){player.getT=Math.max(player.getT,2.1);player.getId=null;wear();room.clear=true;room.door=true;for(const k in room.evs)delete room.evs[k];hazards=[];bullets=bullets.filter(b=>!b.e);SFX.door();
 banner={t:2,text:'¡CABINA SUPERADA!',sub:pick(CLEARS)};fichi('clear');spawnChest();Bus.emit('roomClear',room)}

// ---- objetos de la sala: canjeador y cofre
function updRoomProps(dt){const p=player;
 if(room.trader){const t=room.trader;if(Math.hypot(p.x-t.x,p.y-t.y)<16){t.cd=(t.cd||0)-dt;if(t.cd<=0&&res.F>=4){t.cd=.6;res.F-=4;for(let i=0;i<2;i++)drop(t.x,t.y+14,true);SFX.craft();floatT(t.x,t.y-14,'-4 FICHAS','#ffd23f')}}}
 if(room.chest&&!room.chest.open&&Math.hypot(p.x-room.chest.x,p.y-room.chest.y)<14)openChest();
}

// ---- salida y transición
// Devuelve true si este frame el jugador abandona la sala.
function updExits(){const p=player;
 if(room.type==='start'&&Bus.emit('lobbyUpdate'))return true;
 if(room.door&&p.y<12&&p.x>T*9&&p.x<T*11){exitRoom();return true}
 return false}
function exitRoom(){const RT=ROOM_TYPES[room.type];if(RT&&RT.onExit){RT.onExit();return}startTransition();SFX.door()}
function startTransition(text){state='trans';wipe=0;transDone=false;transTxt=text||pick(TRANS)}
function queueRoom(n,kind){queuedRoom=[n,kind]}
function goNextRoom(){
 if(queuedRoom){const [n,k]=queuedRoom;queuedRoom=null;newRoom(n,k);return}
 const RT=ROOM_TYPES[room.type];
 if(RT&&RT.leadsToNext){newRoom(room.n+1);return}
 const alt=Object.keys(ROOM_TYPES).find(k=>ROOM_TYPES[k].replacesCraft&&ROOM_TYPES[k].replacesCraft(room));
 newRoom(room.n,alt||true)}
function updTransition(dt){wipe+=dt*2.2;if(wipe>=1&&!transDone){transDone=true;goNextRoom()}if(wipe>=2){state='play';wipe=0}}
