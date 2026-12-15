// Pantalla de GUARDADOS: 3 slots, usar / exportar / importar / borrar.
// Exportar baja un .json; importar lo lee con un <input type=file>. Todo funciona también abriendo el archivo con doble clic.

let slotSel=0,slotAct=0,slotArm=false,slotHit=null;
const SLOT_ACTS=['USAR','EXPORTAR','IMPORTAR','BORRAR'];
const SLOT_Y=i=>26+i*42,ACT_Y=158,ACT_X=j=>22+j*70;

function slotInfo(i){const d=readSlot(i);if(!d)return null;
 const nAch=typeof ACH!=='undefined'?ACH.filter(a=>d.ach.includes(a.id)).length:d.ach.length;
 return{best:d.best||0,pts:d.bestScore||0,ach:nAch,deaths:d.deaths||0,seen:d.seen.length,free:!!d.free}}
function slotSwitch(i){try{localStorage.setItem(SLOT_KEY,String(i))}catch(e){}location.reload()}
function slotExport(i){const d=readSlot(i);if(!d){note('ESE SLOT ESTÁ VACÍO');return}
 const blob=new Blob([JSON.stringify({juego:'fichafinal',version:1,slot:i+1,fecha:new Date().toISOString(),datos:d},null,1)],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='ficha-final-slot'+(i+1)+'.json';document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),2000);note('SLOT '+(i+1)+' EXPORTADO')}
function slotImport(i){const inp=document.createElement('input');inp.type='file';inp.accept='.json,application/json';
 inp.onchange=()=>{const f=inp.files&&inp.files[0];if(!f)return;if(f.size>1e6){note('ESE ARCHIVO ES DEMASIADO GRANDE');return}
  f.text().then(t=>{let j=null;try{j=JSON.parse(t)}catch(e){}
   const raw=j&&j.juego==='fichafinal'?j.datos:(j&&typeof j==='object'&&('best' in j||'ach' in j)?j:null),d=cleanSave(raw);
   if(!d){note('ESO NO ES UN GUARDADO DE FICHA FINAL');SFX.hurt();return}
   try{localStorage.setItem(SLOT_KEYS[i],JSON.stringify(d))}catch(e){note('NO SE PUDO GUARDAR');return}
   if(i===SLOT)slotSwitch(i);else note('IMPORTADO EN EL SLOT '+(i+1))})};
 inp.click()}
function slotDelete(i){if(!slotArm){slotArm=true;return}slotArm=false;
 try{localStorage.removeItem(SLOT_KEYS[i])}catch(e){}
 if(i===SLOT)slotSwitch(i);else note('SLOT '+(i+1)+' BORRADO')}
function slotDo(){const i=slotSel;tone(990,.08,'square',.05);
 if(slotAct!==3)slotArm=false;
 if(slotAct===0){if(i===SLOT)go('menu');else slotSwitch(i)}
 else if(slotAct===1)slotExport(i);
 else if(slotAct===2)slotImport(i);
 else slotDelete(i)}

function drawSlots(){
 drawBack();rect(0,0,W,H,'#05020acc');
 txt('GUARDADOS',160,8,'#ffd23f',10,'center');
 for(let i=0;i<3;i++){const y=SLOT_Y(i),on=i===slotSel,inf=slotInfo(i);
  rect(18,y,284,38,on?'#ff5fa2':'#3a2560');rect(19,y+1,282,36,on?'#2a1240':'#120822');
  txt('SLOT '+(i+1),26,y+5,on?'#ffd23f':'#f4f1e8',8);
  if(i===SLOT){rect(244,y+4,52,11,'#3bdc6a');txt('EN USO',270,y+6,'#1a1028',6,'center',true)}
  if(!inf)txt('VACÍO · PARTIDA NUEVA',26,y+20,'#6a5a8a',6);
  else{txt('Mejor: cabina '+inf.best+' · '+inf.pts+' pts'+(inf.free?' · LIBRE':''),26,y+18,inf.free?'#ffd23f':'#c8b8e8',6);
   txt('Logros '+inf.ach+'/'+(typeof ACH!=='undefined'?ACH.length:'?')+' · Muertes '+inf.deaths+' · Bestiario '+inf.seen,26,y+27,'#a898c8',6)}}
 SLOT_ACTS.forEach((a,j)=>{const on=j===slotAct,x=ACT_X(j);let l=a;
  if(j===0&&slotSel===SLOT)l='VOLVER';if(j===3&&slotArm)l='¿SEGURO?';
  const danger=j===3;rect(x,ACT_Y,66,15,on?(danger?'#e8364f':'#ff5fa2'):'#3a2560');rect(x+1,ACT_Y+1,64,13,on?(danger?'#e8364f':'#ff5fa2'):'#120822');
  txt(l,x+33,ACT_Y+4,on?'#1a1028':'#f4f1e8',6,'center',on)});
 const tip=slotArm?'ENTER OTRA VEZ PARA BORRAR EL SLOT '+(slotSel+1)+'. NO HAY VUELTA ATRÁS.':
  slotAct===0?(slotSel===SLOT?'Este es el slot que estás usando.':'Cambia a este slot. El juego se reinicia.'):
  slotAct===1?'Baja un archivo .json para llevarlo a otra compu.':slotAct===2?'Carga un .json en este slot (reemplaza lo que haya).':'Borra el slot para empezar de cero.';
 txt(tip,160,180,slotArm?'#e8364f':'#c8b8e8',5,'center');
 if(lastDev==='pad')rich('{DP} ELEGIR · {A} ACEPTAR · {B} VOLVER',160,H-14,'#3ee6e6','center');else txt('ARRIBA/ABAJO SLOT · IZQ/DER ACCIÓN · ESC VOLVER',160,H-12,'#3ee6e6',5,'center');
}
function slotsKey(k){
 if(k==='escape'||k==='backspace'){if(slotArm)slotArm=false;else go('menu');return}
 if(k==='arrowup'||k==='w'){slotSel=(slotSel+2)%3;slotArm=false;blip()}
 else if(k==='arrowdown'||k==='s'){slotSel=(slotSel+1)%3;slotArm=false;blip()}
 else if(k==='arrowleft'||k==='a'){slotAct=(slotAct+3)%4;slotArm=false;blip()}
 else if(k==='arrowright'||k==='d'){slotAct=(slotAct+1)%4;slotArm=false;blip()}
 else if(k==='enter'||k===' ')slotDo()}
function slotsHover(){const mx=mouse.x,my=mouse.y;slotHit=null;
 for(let i=0;i<3;i++){const y=SLOT_Y(i);if(mx>=18&&mx<302&&my>=y&&my<y+38)slotHit=['s',i]}
 for(let j=0;j<4;j++){const x=ACT_X(j);if(mx>=x&&mx<x+66&&my>=ACT_Y&&my<ACT_Y+15)slotHit=['a',j]}
 if(slotHit&&slotHit[0]==='a'&&slotHit[1]!==slotAct){slotAct=slotHit[1];slotArm=false;blip()}}
function slotsClick(){slotsHover();if(!slotHit)return;
 if(slotHit[0]==='s'){if(slotHit[1]!==slotSel){slotSel=slotHit[1];slotArm=false;blip()}}
 else slotDo()}
SCREENS.slots={draw:drawSlots,key:slotsKey,hover:slotsHover,click:slotsClick};
