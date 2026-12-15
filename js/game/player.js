// Jugador: estadísticas, desgaste de objetos, daño, muerte y uso del bolsillo.

function recalc(){const p=player;Object.assign(p,BASE);for(const it of p.items)ITEM[it.id].fx(p);
 const ids=new Set(p.items.map(i=>i.id));const act=SYN.filter(s=>s.req.every(r=>ids.has(r)));for(const s of act)s.fx(p);
 for(const fx of p.buffs||[])fx(p); // mejoras temporales que no son objetos (p. ej. el poder de Fichi)
 const prev=p.syn||[],now=act.map(s=>s.id);p.syn=now;
 const gained=now.filter(i=>!prev.includes(i)),lost=prev.filter(i=>!now.includes(i));
 for(const g of gained)if(!SAVE.syn.includes(g)){SAVE.syn.push(g);save()}
 if(gained.length)Bus.emit('synergy',gained);
 p.hp=Math.max(1,Math.min(p.hp,p.maxhp));if(!p.shield)p.shieldUp=false;
 return{gained,lost}}
function wear(){const p=player;if(!p.items.length)return;const gone=[];
 for(const it of p.items){it.life--;if(it.life<=0)gone.push(ITEM[it.id].n)}
 p.items=p.items.filter(i=>i.life>0);const r=recalc();
 if(gone.length)p.getQ.push('gone:'+[...new Set(gone)].join(', '));
 for(const l of r.lost)p.getQ.push('lost:'+l)}
function newPlayer(){return{x:160,y:160,r:4,hp:6,maxhp:6,inv:0,roll:0,rollCd:0,rdx:0,rdy:-1,fireCd:0,face:1,anim:0,moving:false,
 dmg:2,rate:3,sspd:150,range:.75,multi:1,bounce:0,pierce:0,homing:0,spd:80,luck:1,magnet:0,shield:0,shieldUp:false,form:null,formT:0,ax:0,ay:-1,trail:0,items:[],syn:[],getQ:[],getT:0,getId:null,srT:0}}
function hurtP(dmg){
 if(player.inv>0||player.roll>0||state!=='play')return;
 if(player.form==='mecha'&&Math.random()<.5){player.inv=.6;pop(player.x,player.y-14,'¡CLANG!','#c0c0d8',8,'kill','#4a4a6a');tone(1500,.1,'square',.05);return}
 if(player.shieldUp){player.shieldUp=false;player.inv=1;floatT(player.x,player.y-12,'¡ESCUDO!','#3ee6e6');SFX.hit();burst(player.x,player.y,'#3ee6e6',14);return}
 player.hp-=dmg||1;room.hit=1;if(player.thorns)for(let i=0;i<player.thornN;i++){const a=i/player.thornN*TAU;bullets.push({x:player.x,y:player.y,vx:Math.cos(a)*170,vy:Math.sin(a)*170,r:2,life:.5,dmg:player.dmg*1.5,bounce:0,pierce:1,hom:0,kind:'shur',hit:new Set()})}player.inv=1.1;if(combo>=5)floatT(player.x,player.y-20,'COMBO PERDIDO','#8a8aa8');combo=0;shake=6;SFX.hurt();burst(player.x,player.y,'#e8364f',12);pop(player.x,player.y-14,pick(['¡AUCH!','¡AY!','¡MI CARA!','¡OUCH!']),'#f4f1e8',10,'kill','#e8364f');fichi(player.hp<=2?'lowhp':'hurt',player.hp<=2);
 if(player.hp<=0)die();
}
function die(){let kn=null,kd=1e9;for(const e of ents){if(e.dead||e.under||e.type==='dummy')continue;const d=Math.hypot(e.x-player.x,e.y-player.y);if(d<kd){kd=d;kn=e}}const kb=kn&&BEST[kn.type==='boss'?kn.kind:kn.type];
 const RT=ROOM_TYPES[room.type],fin=!!(RT&&RT.noRecord);SAVE.deaths=(SAVE.deaths||0)+1;SAVE.last={n:room.n,score,roomType:room.type,killer:kb?kb.n:null,boss:room.type==='boss'||fin,rec:!fin&&room.n>(SAVE.best||0),form:player.form||null,crafted:stats.crafted||0};
 state='dead';msel=0;if(!fin)SAVE.best=Math.max(SAVE.best||0,room.n);SAVE.bestScore=Math.max(SAVE.bestScore||0,score);deathLine=pick(FL.death);fMsg=null;save();titleT=0;Bus.emit('playerDied')}
function useSlot(i){const s=hot[i];if(!s||state!=='play')return;const it=ITEM[s.id];
 if(it.k==='form'){transform(s.id)}
 else if(s.id==='bomba'){SFX.boom();shake=8;parts.push({k:'ring',x:player.x,y:player.y,t:.4,r:60,col:'#ff5fa2'});for(const e of ents)if(Math.hypot(e.x-player.x,e.y-player.y)<60+e.r)hurtE(e,12,0,0,true);bullets=bullets.filter(b=>!b.e);burst(player.x,player.y,'#ff5fa2',30)}
 else if(s.id==='torreta'){allies.push({x:player.x,y:player.y-10,t:12,cd:0});pop(player.x,player.y-16,'¡TORRETA!','#3ee6e6',8,'kill','#2f7bff')}
 else if(s.id==='nuke'){flashT=.35;shake=12;SFX.boom();bullets=bullets.filter(b=>!b.e);for(const e of ents)if(e.type!=='dummy')hurtE(e,15,0,0,true);pop(160,90,'¡¡BOTÓN ROJO!!','#ffd23f',14,'kill','#e8364f')}
 else if(s.id==='curita'){player.hp=Math.min(player.maxhp,player.hp+1);floatT(player.x,player.y-12,'+½ VIDA','#e8364f');SFX.pick()}
 else if(s.id==='reloj'){slowT=6;pop(player.x,player.y-16,'TIC TAC','#ffd23f',8,'kill','#9b3dff');SFX.event()}
 else if(s.id==='aspira'){for(const k of pickups){k.fall=0;const a=Math.atan2(player.y-k.y,player.x-k.x);k.vx=Math.cos(a)*420;k.vy=Math.sin(a)*420}pop(player.x,player.y-16,'¡SHHHLUP!','#c0c0d8',8,'kill','#4a4a6a')}
 else if(s.id==='refresco'){player.hp=Math.min(player.maxhp,player.hp+2);floatT(player.x,player.y-12,'+1 ♥','#e8364f');SFX.pick()}
 else if(s.id==='pausa'){freezeT=5;floatT(player.x,player.y-12,'PAUSA','#2f7bff');SFX.event()}
 s.q--;if(s.q<=0)hot.splice(i,1);
}
function transform(id){Bus.emit('transform',id);const f=FORMS[id];player.form=id;player.formT=25;player.inv=Math.max(player.inv,1);SFX.form();shake=5;burst(player.x,player.y,f.col,30);banner={t:2,text:f.n,sub:'¡Transformación! · '+f.from}}
function addHot(id,q){const s=hot.find(h=>h.id===id);if(s)s.q+=q;else if(hot.length<4)hot.push({id,q})}
// Temporizadores del jugador: invulnerabilidad, recarga, combo y escudo.
function updPlayerTimers(dt){const p=player;
 p.inv=Math.max(0,p.inv-dt);p.fireCd-=dt;p.rollCd-=dt;if(freezeT>0)freezeT-=dt;
 if(comboT>0){comboT-=dt;if(comboT<=0)combo=0}
 if(p.shield&&!p.shieldUp&&p.shieldRegen){p.srT+=dt;if(p.srT>=p.shieldRegen){p.srT=0;p.shieldUp=true;floatT(p.x,p.y-12,'ESCUDO LISTO','#3ee6e6')}}
}
// Anuncios de objetos creados, sinergias y objetos gastados (uno a la vez).
function updItemNews(dt){const p=player;
 if(p.getT>0)p.getT-=dt;
 else if(p.getQ.length&&typeof p.getQ[0]==='string'&&p.getQ[0].includes(':')){const q=p.getQ.shift(),k=q.slice(0,q.indexOf(':')),v=q.slice(q.indexOf(':')+1);p.getT=1.7;p.getId=null;
  if(k==='syn'){fichi('syn',true);const sy=SYN.find(x=>x.id===v);banner={t:2.1,text:'¡SINERGIA!',sub:sy.n+': '+sy.d};SFX.form();burst(p.x,p.y-10,'#ff5fa2',26);parts.push({k:'ring',x:p.x,y:p.y,t:.45,r:40,col:'#ff5fa2'})}
  else if(k==='gone'){fichi('gone',true);banner={t:2,text:'SE GASTÓ',sub:v+'. Craftea de nuevo.'};tone(420,.35,'sawtooth',.06,90);burst(p.x,p.y-10,'#8a8aa8',16)}
  else if(k==='lost'){const sy=SYN.find(x=>x.id===v);banner={t:2,text:'SINERGIA PERDIDA',sub:sy.n};tone(300,.3,'sawtooth',.05,80)}}
 else if(p.getQ.length){const id=p.getQ.shift(),it=ITEM[id];fichi('craft');p.getId=id;p.getT=1.6;p.inv=Math.max(p.inv,1.7);SFX.form();burst(p.x,p.y-18,'#ffd23f',22);parts.push({k:'ring',x:p.x,y:p.y-16,t:.4,r:34,col:'#ffd23f'});const hi=hot.findIndex(h=>h.id===id);banner={t:1.9,text:it.n.toUpperCase(),sub:it.st+(hi>=0?K(' · TECLA '+(hi+1),' · BOLSILLO: '+padLabel('L1')+' USAR, '+padLabel('L2')+' CAMBIAR'):'')}}
}
// Movimiento, rodar, forma activa, estela y eco.
function updPlayerMove(dt){const p=player;
 if(p.form){p.formT-=dt;if(p.formT<=0){burst(p.x,p.y,'#fff',16);floatT(p.x,p.y-12,'FIN DE PARTIDA... DEL CARTUCHO','#c0c0d8');p.form=null}}
 let mx=(keys.d?1:0)-(keys.a?1:0),my=(keys.s?1:0)-(keys.w?1:0);if(!mx&&!my&&(pad.mx||pad.my)){mx=pad.mx;my=pad.my}
 const ml=Math.hypot(mx,my),mag=Math.min(1,ml);if(ml){mx=mx/ml*mag;my=my/ml*mag;p.rdx=mx/mag;p.rdy=my/mag}
 p.moving=!!ml;
 if((keys[' ']||keys.shift||pad.roll)&&p.rollCd<=0&&p.roll<=0){p.roll=.28;p.rollCd=(p.form==='ninja'?.3:.65)*(p.rollBoost?.7:1);SFX.roll();if(Math.random()<.5)pop(p.x,p.y-12,pick(['FIUUU','ZUUM','WOOSH']),'#c0c0d8',6,'shot');if(!ml){p.rdx=p.ax;p.rdy=p.ay}if(p.rollNova)for(let i=0;i<8;i++){const a=i/8*TAU;bullets.push({x:p.x,y:p.y,vx:Math.cos(a)*140,vy:Math.sin(a)*140,r:2,life:.45,dmg:p.dmg,bounce:0,pierce:0,hom:0,kind:'n',hit:new Set()})}}
 let spd=p.spd*(p.form==='bolido'?1.7:p.form==='cometa'?1.25:p.form==='mecha'?.85:1);if(hazards.some(h=>h.k==='puddle'&&Math.hypot(p.x-h.x,(p.y-h.y)*1.6)<h.r))spd*=.55;
 if(p.roll>0){p.roll-=dt;{const rk=2.3+p.rollBoost*.7;move(p,p.rdx*spd*rk*dt,p.rdy*spd*rk*dt)}if(p.rollHit)for(const e of ents){if(e.under||e.dead)continue;e.rhT=(e.rhT||0)-dt;if(e.rhT<=0&&Math.hypot(e.x-p.x,e.y-p.y)<e.r+7){e.rhT=.3;hurtE(e,p.dmg*2,p.rdx*120,p.rdy*120)}}if(Math.random()<.6)parts.push({k:'p',x:p.x,y:p.y+3,vx:0,vy:0,t:.2,col:'#c0c0d8'})}
 else move(p,mx*spd*dt,my*spd*dt);
 if(ml){p.anim+=dt*8;if(mx)p.face=mx>0?1:-1}
 if(p.form==='bolido'){p.trail-=dt;if(p.trail<=0&&ml){p.trail=.06;hazards.push({k:'fire',x:p.x,y:p.y,t:.8})}}
 if(p.echoT>0){p.echoT-=dt;if(p.echoT<=0&&p.echoF){p.echoF();p.echoF=null;if(Math.random()<.4)pop(p.x,p.y-12,'ECO','#3bdc6a',5,'shot')}}
}
