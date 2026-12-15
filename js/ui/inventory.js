// Panel HTML del inventario.

function openInv(){if(state!=='play')return;invOpen=true;state='inv';$('invp').classList.add('on');renderInv();clearKeys()}
function closeInv(){invOpen=false;$('invp').classList.remove('on');if(state==='inv')state='play';cv.focus()}
function renderInv(){const p=player;
 $('ihotH').textContent=K('BOLSILLO (TECLAS 1-4)','BOLSILLO ('+padLabel('L1')+' USAR · '+padLabel('L2')+' CAMBIAR)');$('toCraft').textContent=K('Craftear (E)','Craftear ('+padLabel('SE')+')');$('icls').textContent=K('Volver (I)','Volver ('+padLabel('B')+')');
 const pas=p.items;
 $('ipas').innerHTML=pas.length?pas.map(i=>{const it=ITEM[i.id];return `<div class="card"><img src="${it.url}" alt=""><div><b>${it.n}</b> <span class="x" style="color:${i.life===1?'#e8364f':'#3bdc6a'}">${i.life===1?'¡ÚLTIMA CABINA!':'quedan '+i.life+' cabinas'}</span><small>${it.d}</small><i class="dur"><em style="width:${i.life/it.dur*100}%"></em></i></div></div>`}).join(''):'<p class="empty">Aún no has crafteado objetos pasivos. '+K('Pulsa E junto a la mesa de crafteo.','Usa '+padLabel('SE')+' junto a la mesa de crafteo.')+'</p>';
 $('ihot').innerHTML=[0,1,2,3].map(i=>{const s=hot[i];const it=s&&ITEM[s.id];return `<div class="card"><div class="slot"><span class="kn">${i+1}</span>${it?`<img src="${it.url}" alt=""><span class="q">${s.q>1?'x'+s.q:''}</span>`:''}</div><div>${it?`<b>${it.n}</b><small>${it.k==='form'?'Transformación de 25 s':it.d}</small>`:'<small>Vacío</small>'}</div></div>`}).join('');
 const ST=[['Vida',p.hp/2+' / '+p.maxhp/2,p.hp/p.maxhp],['Daño',p.dmg,p.dmg/8],['Cadencia',p.rate,p.rate/10],['Velocidad',p.spd,p.spd/140],['Alcance',p.range,p.range/2],['Balas',p.multi,p.multi/9],['Suerte',p.luck,p.luck/3],['Rebotes',p.bounce,p.bounce/8],['Perforación',p.pierce,p.pierce/5],['Rastreo',p.homing,p.homing/4],['Imán',p.magnet,p.magnet/4],['Críticos',Math.round(p.crit*100)+'%',p.crit/.6],['Eco',Math.round(p.echo*100)+'%',p.echo],['Veneno',p.poison,p.poison/3]];
 $('istat').innerHTML=ST.map(([n,v,f])=>`<div class="st"><span>${n}</span><i><em style="width:${Math.min(100,f*100)}%"></em></i><span>${typeof v==='number'?+v.toFixed(2):v}</span></div>`).join('');
 $('isyn').innerHTML=SYN.map(sy=>{const on=(p.syn||[]).includes(sy.id),kn=SAVE.syn.includes(sy.id);return `<div class="card syn${on?' on':''}"><div class="sic">${sy.req.map(q=>`<img src="${ITEM[q].url}" alt="">`).join('')}</div><div><b>${kn?sy.n:'???'}</b>${on?' <span class="x">ACTIVA</span>':''}<small>${kn?sy.d:'Combina: '+sy.req.map(q=>ITEM[q].n).join(' + ')}</small></div></div>`}).join('');
 $('ires').innerHTML=RK.map(k=>`<div class="slot" title="${RES[k].n}"><img src="${RES[k].url}" alt=""><span class="q">${res[k]}</span></div>`).join('');
}
$('toCraft').addEventListener('click',()=>{closeInv();openCraft()});
$('icls').addEventListener('click',closeInv);
