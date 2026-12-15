// Panel HTML de la mesa de crafteo.

function synFor(id){return SYN.filter(s=>s.req.includes(id)).map(s=>`${SAVE.syn.includes(s.id)?s.n:'???'} (con ${s.req.filter(r=>r!==id).map(r=>ITEM[r].n).join(' + ')})`).join('; ')}
let craftOpen=false,invOpen=false,selRes='F';
function openCraft(){if(state!=='play')return;if(!nearTable()){note(room&&room.type==='craft'?'Acércate a la mesa':'Solo se craftea en la SALA DE CRAFTEO');return}craftOpen=true;state='craft';$('craft').classList.add('on');$('ctip').textContent=lastDev==='pad'?padHelpHTML():'Dato real: '+TIPS[ri(0,TIPS.length-1)];padFocusSel=null;renderCraft();clearKeys()}
function closeCraft(){craftOpen=false;$('craft').classList.remove('on');if(state==='craft')state='play';cv.focus()}
function eqHTML(newId){
 const L=player.items.length;const pas=player.items.map((i,j)=>`<div class="slot${i.id===newId&&j===L-1?' new':''}" title="${ITEM[i.id].n}: quedan ${i.life} cabinas"><img src="${ITEM[i.id].url}" alt=""><span class="q" style="color:${i.life===1?'#e8364f':'#3bdc6a'}">${i.life}</span></div>`).join('')||'<span class="empty">Nada todavía</span>';
 const pk=[0,1,2,3].map(i=>{const s=hot[i];return `<div class="slot${s&&s.id===newId?' new':''}"${s?` title="${ITEM[s.id].n}"`:''}><span class="kn">${i+1}</span>${s?`<img src="${ITEM[s.id].url}" alt=""><span class="q">${s.q>1?'x'+s.q:''}</span>`:''}</div>`}).join('');
 return `<b>EQUIPO</b>${pas}${(player.syn||[]).map(id=>`<span class="tag t-form">${SYN.find(x=>x.id===id).n}</span>`).join('')}<i class="sep"></i><b>BOLSILLO</b>${pk}`}
function renderCraft(newId){
 $('clr').textContent=K('Vaciar','Vaciar ('+padLabel('Y')+')');$('toInv').textContent=K('Inventario (I)','Inventario ('+padLabel('SE')+')');$('cls').textContent=K('Volver (E)','Volver ('+padLabel('B')+')');
 $('inv').innerHTML=RK.map(k=>{const a=res[k]-inGrid(k);return `<button class="slot${k===selRes?' sel':''}${a<=0?' zero':''}" data-r="${k}" title="${RES[k].n}" aria-label="${RES[k].n}: ${a}"><img src="${RES[k].url}" alt=""><span class="q">${a}</span></button>`}).join('');
 $('g3').innerHTML=grid.map((g,i)=>`<button class="slot" data-i="${i}" aria-label="Casilla ${i+1}${g?': '+RES[g].n:''}">${g?`<img src="${RES[g].url}" alt="">`:''}</button>`).join('');
 const m=matchGrid();const out=$('out');
 out.className='slot out'+(m?' ok':'');out.innerHTML=m?`<img src="${m.url}" alt="">`:'';
 $('desc').innerHTML=m?`<b>${m.n}</b> <span class="tag t-${m.k}">${KLBL[m.k]}</span><br>${m.d}${m.k==='pas'&&synFor(m.id)?'<br><b>Sinergias:</b> '+synFor(m.id):''}${known.has(m.id)?'':'<br><b>¡Receta nueva descubierta!</b>'} Pulsa el resultado para crearlo.`:
  (grid.some(Boolean)?'Esa forma no crea nada... todavía. Prueba otra combinación.':`Recurso elegido: <b>${RES[selRes].n}</b>. ${K('Clic en una casilla para colocarlo; clic otra vez para quitarlo. Toca una receta del libro para rellenarla.','Pulsa '+padLabel('A')+' en una casilla para colocarlo y otra vez para quitarlo. Elige una receta del libro para rellenarla.')}`);
 $('book').innerHTML=ITEMS.map(it=>{const kn=known.has(it.id);const cost=costOf(it);const can=Object.keys(cost).every(c=>res[c]>=cost[c]);
  const mini=kn?`<div class="mini">${padPat(it.pat).map(c=>c==='.'?'<i></i>':`<img src="${RES[c].url}" alt="">`).join('')}</div>`:'<div class="mini">'+'<i></i>'.repeat(9)+'</div>';
  const ownN=player.items.filter(i=>i.id===it.id).length;const own=ownN?` · tienes x${ownN}`:'';
  return `<div class="rec${kn?'':' unk'}" tabindex="0" role="button" data-id="${it.id}"><img class="ic" src="${it.url}" alt="" style="${kn?'':'filter:brightness(0)'}"><div class="nm">${kn?it.n:'???'}<span class="tag t-${it.k}">${KLBL[it.k]}</span><small>${kn?(can?'Tienes los recursos':'Faltan recursos')+own:'Busca manuales o experimenta'}</small></div>${mini}</div>`}).join('');
 $('eq').innerHTML=eqHTML(newId);
 const fa=res.F-inGrid('F');
 $('trade').innerHTML=`<span>Canje: 3 fichas (tienes ${fa}) por 1</span>`+RK.filter(k=>k!=='F').map(k=>`<button class="slot" data-t="${k}" title="${RES[k].n}" aria-label="Canjear 3 fichas por ${RES[k].n}"${fa<3?' disabled':''}><img src="${RES[k].url}" alt=""></button>`).join('');
}
function relRect(el){const s=$('stage').getBoundingClientRect(),r=el.getBoundingClientRect();return{x:r.left-s.left,y:r.top-s.top,w:r.width||1,h:r.height||1}}
function flyImg(src,from,to,dur,delay){if(RM)return;const im=document.createElement('img');im.src=src;im.className='fly';im.alt='';
 im.style.left=from.x+'px';im.style.top=from.y+'px';im.style.width=from.w+'px';$('stage').appendChild(im);
 const dx=to.x+to.w/2-from.x-from.w/2,dy=to.y+to.h/2-from.y-from.h/2;
 const a=im.animate([{transform:'translate(0,0) scale(1)'},{transform:`translate(${dx}px,${dy}px) scale(${to.w/from.w})`}],{duration:dur,delay:delay||0,easing:'cubic-bezier(.45,-0.35,.6,1)',fill:'both'});
 a.onfinish=()=>im.remove()}
let gotTO;
function showGot(m,isNew,syn){const g=$('got');const sy=(syn||[]).map(i=>SYN.find(x=>x.id===i).n);
 g.innerHTML=`<div class="rays"></div><img src="${m.url}" alt=""><div class="gt">¡CREADO!</div><div class="gn">${m.n.toUpperCase()}</div><div class="gs">${m.st}${isNew?' · RECETA NUEVA':''}</div>${sy.length?`<div class="gt" style="color:#ff5fa2;font-size:1.8cqw">¡SINERGIA! ${sy.join(' + ').toUpperCase()}</div>`:''}`;
 g.classList.remove('show');void g.offsetWidth;g.classList.add('show');clearTimeout(gotTO);gotTO=setTimeout(()=>g.classList.remove('show'),1900)}
$('inv').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;selRes=b.dataset.r;renderCraft()});
$('g3').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i;
 if(grid[i]){grid[i]=null}else if(res[selRes]-inGrid(selRes)>0){grid[i]=selRes;tone(660,.04,'square',.03)}renderCraft()});
$('g3').addEventListener('contextmenu',e=>{e.preventDefault();const b=e.target.closest('[data-i]');if(!b)return;grid[+b.dataset.i]=null;renderCraft()});
$('trade').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b||res.F-inGrid('F')<3)return;const k=b.dataset.t;res.F-=3;res[k]++;tone(1046,.08,'square',.05);const fr=relRect(b);renderCraft();const t=$('inv').querySelector(`[data-r="${k}"]`);if(t)flyImg(RES[k].url,fr,relRect(t),380)});
$('clr').addEventListener('click',()=>{grid=Array(9).fill(null);renderCraft()});
$('cls').addEventListener('click',closeCraft);
$('toInv').addEventListener('click',()=>{closeCraft();openInv()});
function bookPick(e){const r=e.target.closest('[data-id]');if(!r)return;const it=ITEM[r.dataset.id];if(!known.has(it.id))return;
 const cost=costOf(it);
 if(!Object.keys(cost).every(c=>res[c]>=cost[c])){$('desc').innerHTML=`<b>${it.n}</b>: te faltan recursos. ${it.d}`;return}
 grid=padPat(it.pat).map(c=>c==='.'?null:c);renderCraft()}
$('book').addEventListener('click',bookPick);
$('book').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();bookPick(e)}});
$('out').addEventListener('click',()=>{const m=matchGrid();if(!m)return;
 if(m.k!=='pas'&&!hot.find(h=>h.id===m.id)&&hot.length>=4){$('desc').innerHTML='<b>Tu bolsillo está lleno</b> (4 tipos). Usa algo del bolsillo primero.';return}
 // ingredients get sucked into the result slot
 const outR=relRect($('out'));
 $('g3').querySelectorAll('img').forEach(im=>flyImg(im.src,relRect(im),outR,300));
 const used=grid.slice();for(const g of grid)if(g)res[g]--;
 const isNew=learn(m.id);stats.crafted++;Bus.emit('crafted',m);SFX.craft();
 let syn=[];if(m.k==='pas'){player.items.push({id:m.id,life:m.dur});const rr=recalc();if(m.on)m.on(player);player.hp=Math.min(player.hp,player.maxhp);syn=rr.gained}
 else{const s=hot.find(h=>h.id===m.id);if(s)s.q++;else hot.push({id:m.id,q:1})}
 player.getQ.push(m.id);for(const g of syn)player.getQ.push('syn:'+g);
 grid=used;if(!RK.every(k=>res[k]>=inGrid(k)))grid=Array(9).fill(null);
 renderCraft(m.id);
 const out=$('out');out.classList.add('boom');setTimeout(()=>out.classList.remove('boom'),520);
 const tgt=$('eq').querySelector('.new');if(tgt)flyImg(m.url,outR,relRect(tgt),520,280);
 $('desc').innerHTML=`<b>¡${m.n} creado!</b> ${m.d}${m.k==='pas'?' Ya está activo.':' '+K('Está en tu bolsillo: úsalo con su tecla (1-4).','Está en tu bolsillo: '+padLabel('L1')+' para usarlo, '+padLabel('L2')+' para cambiar.')}`;
 showGot(m,isNew,syn);
});
