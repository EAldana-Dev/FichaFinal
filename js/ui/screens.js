// Pantallas fuera de la partida: menú, cómo jugar, archivo, bestiario, intro, pausa, game over.

function drawBack(){
 for(let i=0;i<12;i++){const X=i*32+((time*6)%32)-32;rect(X,150,30,60,'#1a0f2e');rect(X+2,152,26,4,['#ff5fa2','#3ee6e6','#ffd23f'][i%3]);rect(X+4,160,22,18,'#05020a');
  if(Math.random()<.4)rect(X+6+ri(0,16),162+ri(0,14),2,2,pick(['#ff5fa2','#3ee6e6','#ffd23f','#3bdc6a']));rect(X+4,184,22,6,'#120822')}
 for(let i=0;i<40;i++)rect((i*37+time*3)%W,(i*53)%140,1,1,pick(['#ff5fa255','#3ee6e655','#ffd23f55']));
}
function drawMenuScreen(){
 drawBack();
 const fl=Math.random()<.05?'#e8364f':'#ffd23f';
 txt('FICHA',160,14,'#e8364f',24,'center');txt('FICHA',158,12,fl,24,'center');
 txt('FINAL',160,44,'#e8364f',24,'center');txt('FINAL',158,42,'#3ee6e6',24,'center');
 txt(SAVE.free?'ERES LIBRE · PERO SIEMPRE PUEDES VOLVER':'UN ROGUELITE DENTRO DEL ARCADE',160,71,SAVE.free?'#ffd23f':'#f4f1e8',6,'center');
 rect(48,MENU_Y.menu-6,224,menuItems().length*mgap()+6,'#05020add');
 drawMenuList();
 const px=(time*34)%380-30;spr(Math.floor(time*8)%2?SP.p1:SP.p0,px,200,false);
 txt('MEJOR: CAB '+(SAVE.best||0)+' · '+(SAVE.bestScore||0),W-6,H-10,'#a898c8',6,'right');
 if(lastDev==='pad')rich('{DP} ELEGIR · {A} ACEPTAR',6,H-12,'#6a5a8a');else txt('FLECHAS/ENTER O RATÓN',6,H-10,'#6a5a8a',6);
}
function keycap(l,x,y){const w=l.length*6+7;rect(x,y,w,11,'#6a5a8a');rect(x,y,w,9,'#f4f1e8');txt(l,x+4,y+2,'#1a1028',6,'left',true);return x+w+3}
function drawHowto(){
 drawBack();rect(0,0,W,H,'#05020acc');
 txt('CÓMO JUGAR',160,10,'#ffd23f',12,'center');
 if(lastDev==='pad'){['{LS} o {DP}  Moverte','{RS} o {Y}{X}{A}{B}  Disparar (dos a la vez: diagonal)','{R1} o {R2}  Rodar (invulnerable)','{L1}  Usar objeto · {L2}  Cambiar objeto','{SE}  Inventario / mesa de crafteo','{ST}  Pausa · Opciones: volumen y vibración'].forEach((l,i)=>rich(l,20,30+i*15,'#f4f1e8'))}else{
 const rows=[[['W','A','S','D'],'Moverte'],[['FLECHAS'],'o',['CLIC'],'Disparar'],[['ESPACIO'],'Rodar (invulnerable)'],[['E'],'Craftear (en la sala)',['I'],'Inventario'],[['1','2','3','4'],'Usar objetos y cartuchos'],[['P'],'Pausa',['F'],'Pant. completa',['M'],'Música']];
 rows.forEach((r,i)=>{let x=20;const y=32+i*15;for(const part of r){if(Array.isArray(part)){for(const k of part)x=keycap(k,x,y)}else{txt(part,x+2,y+2,'#f4f1e8',6);x+=part.length*6+10}}})}
 const lines=['Empiezas sin nada y la vida NO se regenera.','Los PASIVOS se gastan: duran de 2 a 3 cabinas.','Junta pasivos compatibles para lograr SINERGIAS.','Encadena bajas: más COMBO = más recursos.','Solo se craftea en la SALA DE CRAFTEO.','Los enemigos se BLINDAN: sin crafteo, no pasas.','Consigue TODOS los LOGROS para abrir la SALA FINAL.'];
 lines.forEach((l,i)=>txt(l,20,128+i*10,i%2?'#a898c8':'#c8b8e8',6));
 if(Math.floor(time*2)%2)backHint(160,H-12);
}
function drawArchive(){
 drawBack();rect(0,0,W,H,'#05020acc');
 txt('ARCHIVO DEL ARCADE',160,8,'#ffd23f',10,'center');
 let y=26;LORE.forEach((t,i)=>{const ls=wrapTxt(t,50);ls.forEach((l,j)=>{txt((j===0&&i>0?'* ':'  ')+l,10,y,i===0?'#3ee6e6':(j===0?'#f4f1e8':'#c8b8e8'),6);y+=9});y+=2});
 if(Math.floor(time*2)%2)backHint(160,H-10);
}
let bpage=0;
function drawBestiary(){
 drawBack();rect(0,0,W,H,'#05020add');
 const NP=Math.ceil(BKEYS.length/6);txt('BESTIARIO',160,6,'#ffd23f',10,'center');
 BKEYS.slice(bpage*6,bpage*6+6).forEach((k,i)=>{const y=24+i*29,seen=SAVE.seen.includes(k),B=BEST[k];
  rect(10,y,300,27,i%2?'#120822':'#1a0f2e');rect(12,y+1,26,25,'#05020a');
  if(seen)portrait(k,25,y+14,2,24);else txt('?',25,y+9,'#6a5a8a',8,'center');
  txt(seen?B.n:'???',44,y+3,seen?(MINIS.includes(k)?'#ff5fa2':ESPR[k]?'#ffd23f':'#e8364f'):'#6a5a8a',6);
  wrapTxt(seen?B.d+(B.l?' "'+B.l[0]+'"':''):'Aún no lo has visto.',43).slice(0,2).forEach((l,j)=>txt(l,44,y+11+j*8,'#c8b8e8',6))});
 if(lastDev==='pad')rich('{DP} PÁGINA '+(bpage+1)+'/'+NP+' · {B} VOLVER',160,H-12,'#3ee6e6','center');else txt('< > PÁGINA '+(bpage+1)+'/'+NP+'   ENTER: VOLVER',160,H-10,'#3ee6e6',6,'center');
 txt(SAVE.seen.length+'/'+BKEYS.length+' VISTOS',W-8,8,'#a898c8',6,'right');
}
function drawIntro(){
 rect(0,0,W,H,'#05020a');
 const n=Math.min(INTRO.length,Math.floor(introT/1.4)+1);
 for(let i=0;i<n;i++){let s=INTRO[i];if(i===n-1&&introT<INTRO.length*1.4){const c=Math.floor((introT-i*1.4)*28);s=s.slice(0,c)}txt(s,20,24+i*18,i===INTRO.length-1?'#ffd23f':'#f4f1e8',8)}
 if(Math.floor(time*2)%2)txt(introT>INTRO.length*1.4?'ENTER: EMPEZAR':'ENTER: SALTAR',W-12,H-16,'#3ee6e6',6,'right');
}
function drawPause(){
 rect(0,0,W,H,'#05020add');
 txt('PAUSA',160,34,'#ffd23f',16,'center');
 drawMenuList();
 wrapTxt(room.tip,50).forEach((l,i)=>txt(l,160,154+i*10,'#a898c8',6,'center'));
}
function drawCredits(){
 drawBack();rect(0,0,W,H,'#05020acc');
 txt('CRÉDITOS',160,12,'#ffd23f',12,'center');
 txt('CREADO POR',160,44,'#a898c8',6,'center');
 const fl=Math.floor(time*3)%2;txt('SALCHICHARITO',161,59,'#e8364f',12,'center');txt('SALCHICHARITO',159,57,fl?'#ffd23f':'#ff5fa2',12,'center');
 const sp=Math.floor(time*6)%2?FICHI1:FICHI0;ctx.drawImage(sp,128-sp.width,96-sp.height+Math.round(Math.sin(time*4)),sp.width*2,sp.height*2);
 txt('FICHI:',140,84,'#ff5fa2',6);txt('Yo también salgo,',140,94,'#f4f1e8',6);txt('pero gratis.',140,103,'#f4f1e8',6);
 [['IDEA, DISEÑO Y PIXELES','SALCHICHARITO'],['JEFE DE TODO','SALCHICHARITO'],['PROBADOR DE MUERTES','TÚ'],['FUENTE','PRESS START 2P']].forEach(([a,b],i)=>{const y=124+i*14;txt(a,154,y,'#a898c8',6,'right');txt(b,166,y,'#f4f1e8',6)});
 if(Math.floor(time*2)%2)backHint(160,H-12);
}
function drawDead(){
 rect(0,0,W,H,'#05020ae0');
 txt('GAME OVER',160,30,'#e8364f',16,'center');
 txt(String(score).padStart(7,'0')+' PTS',160,52,'#ffd23f',10,'center');
 txt(((ROOM_TYPES[room.type]||{}).deadLabel||'Cabina #'+room.n)+' · '+stats.kills+' bajas · '+stats.crafted+' crafteos',160,68,'#f4f1e8',6,'center');
 const ids=[...new Set(player.items.map(i=>i.id))];let x=160-ids.length*6;for(const id of ids){ctx.drawImage(ITEM[id].c,x,80);x+=12}
 txt('MEJOR: CABINA '+SAVE.best+' · '+(SAVE.bestScore||0)+' PTS',160,100,score>=(SAVE.bestScore||0)&&score>0?'#ffd23f':'#a898c8',6,'center');
 if(titleT>1)drawMenuList();
 ctx.drawImage(FICHI0,20,162,28,28);txt('FICHI:',56,164,'#ff5fa2',6);wrapTxt(deathLine,40).slice(0,3).forEach((l,i)=>txt(l,56,174+i*9,'#f4f1e8',6));
}

// ---- registro de pantallas completas
function backKey(k){if(['enter',' ','escape','backspace'].includes(k))go('menu')}
function bestiaryKey(k){const NP=Math.ceil(BKEYS.length/6);if(k==='arrowright'||k==='d')bpage=(bpage+1)%NP;else if(k==='arrowleft'||k==='a')bpage=(bpage+NP-1)%NP;else backKey(k)}
function introKey(k){if(k==='enter'||k===' '){if(introT<INTRO.length*1.4)introT=INTRO.length*1.4+.01;else startRun()}else if(k==='escape')go('menu')}
SCREENS.menu={draw:drawMenuScreen,key:menuKey};
SCREENS.howto={draw:drawHowto,key:backKey};
SCREENS.archive={draw:drawArchive,key:backKey};
SCREENS.credits={draw:drawCredits,key:backKey};
SCREENS.bestiary={draw:drawBestiary,key:bestiaryKey};
SCREENS.intro={draw:drawIntro,key:introKey,update:dt=>{introT+=dt}};
