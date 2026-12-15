// HUD de la partida, carteles y notas.

let noteT=0,noteS='';function note(s){noteS=s;noteT=2.2}
function drawHUD(){
 rect(0,0,W,OY,'#120822');rect(0,OY-1,W,1,'#3a2560');
 const p=player;
 for(let i=0;i<p.maxhp/2;i++){const x=4+i*10,y=4;ctx.drawImage(SP.heartE,x,y);const v=p.hp-i*2;if(v>=2)ctx.drawImage(SP.heart,x,y);else if(v===1)ctx.drawImage(SP.heart,0,0,4,6,x,y,4,6)}
 if(p.shieldUp)ctx.drawImage(SP.shield,4+(p.maxhp/2)*10,4);
 txt('PTS '+String(Math.floor(shownScore)).padStart(7,'0'),68,3,scoreFlash>0?'#ffd23f':'#f4f1e8',6);
 txt((ROOM_TYPES[room.type]||{}).label||'CAB #'+String(room.n).padStart(2,'0'),4,14,'#ffd23f',6);
 {const its=p.items;let x=58;for(let i=0;i<its.length;i++){if(x>172){txt('+'+(its.length-i),x,14,'#f4f1e8',6);break}const it=its[i];if(!(it.life===1&&Math.floor(time*4)%2))ctx.drawImage(ITEM[it.id].c,x,11);for(let j=0;j<it.life;j++)rect(x+1+j*3,22,2,1,it.life===1?'#e8364f':'#3bdc6a');x+=11}
  if(p.syn.length)txt('+'+p.syn.length+' SIN',x+2,14,'#ff5fa2',6)}
 if(p.form){const f=FORMS[p.form];txt(f.n,20,OY+4,f.col,6);rect(20,OY+12,80,3,'#1a1028');rect(20,OY+12,80*p.formT/25,3,f.col)}
 // hotbar
 for(let i=0;i<4;i++){const x=W-4-(4-i)*20,y=3;rect(x,y,18,18,'#05020a');rect(x+1,y+1,16,16,'#21123a');const s=hot[i];
  if(s){const ic=ITEM[s.id].c;const k=Math.max(1,Math.floor(Math.min(14/ic.width,14/ic.height)));ctx.drawImage(ic,Math.round(x+9-ic.width*k/2),Math.round(y+9-ic.height*k/2),ic.width*k,ic.height*k);if(s.q>1)txt(''+s.q,x+12,y+11,'#fff',6)}
  if(lastDev==='pad'){if(s&&i===padSel){rect(x-1,y-1,20,1,'#ffd23f');rect(x-1,y+18,20,1,'#ffd23f');rect(x-1,y-1,1,20,'#ffd23f');rect(x+18,y-1,1,20,'#ffd23f')}}else txt(''+(i+1),x+1,y+1,'#6a5a8a',6)}
 if(lastDev==='pad'&&hot.length)drawBtn('L1',W-4-(4-padSel)*20+2,OY-9);
 txt('F '+res.F,W-92,14,'#ffd23f',6,'right');
 if(lastDev==='pad')rich('{SE} '+(nearTable()?'CRAFT':'INV'),W-92,2,'#3ee6e6','right');else txt(room.type==='craft'?'E CRAFT  I INV':'I INVENTARIO',W-92,4,'#3ee6e6',6,'right');
 if(combo>=2){const cx=W-8,cy=OY+4;txt('COMBO x'+combo+(combo>=5?'  PTS x'+(1+Math.floor(combo/5)*.5):''),cx,cy,combo>=10?'#ffd23f':'#ff5fa2',combo>=10?8:6,'right');rect(cx-60,cy+(combo>=10?10:8),60,2,'#1a1028');rect(cx-60*comboT/comboMax,cy+(combo>=10?10:8),60*comboT/comboMax,2,'#ff5fa2')}
 // boss bar
 const b=ents.find(e=>e.type==='boss'&&!e.sleep);
 if(b){rect(40,H-12,240,8,'#05020a');rect(41,H-11,238*Math.max(0,b.hp/b.max),6,'#e8364f');txt(room.bossName,160,H-21,'#f4f1e8',6,'center')}
}
function drawBanner(){const a=Math.min(1,banner.t*2);ctx.globalAlpha=a;rect(0,64,W,40,'#05020acc');rect(0,64,W,1,'#ff5fa2');rect(0,103,W,1,'#ff5fa2');
 const big=banner.text.length>18?10:14;txt(banner.text,160,70+(14-big)/2,'#ffd23f',big,'center');txt(banner.sub,160,90,'#f4f1e8',6,'center');ctx.globalAlpha=1}
function drawNote(){if(noteT>0){ctx.setTransform(S,0,0,S,0,0);const w=noteS.length*6+12;rect(160-w/2,H-34,w,14,'#05020aee');txt(noteS,160,H-30,'#ffd23f',6,'center')}}
