// Pantalla de OPCIONES (desde el menú principal o desde la pausa) y pausa automática.
// Las opciones son globales: se guardan en OPTS (js/core/audio.js), no en el slot.

let optSel=0,optFrom='menu';
const OPT_Y=44,OPT_GAP=17,BAR_X=196,BAR_W=10*8;
function optRows(){return[
 {l:'MÚSICA',v:()=>musicOn?'SÍ':'NO',tog:()=>{musicOn=!musicOn}},
 {l:'VOLUMEN MÚSICA',bar:'mv'},
 {l:'VOLUMEN EFECTOS',bar:'sv'},
 {l:'PANTALLA COMPLETA',v:()=>isFS()?'SÍ':'NO',tog:toggleFS},
 {l:'VIBRACIÓN DEL MANDO',v:()=>OPTS.vib?'SÍ':'NO',tog:()=>{OPTS.vib=!OPTS.vib;if(OPTS.vib)rumble(.2,.6,.3)}},
 {l:'PAUSA AL CAMBIAR DE VENTANA',v:()=>OPTS.autoP?'SÍ':'NO',tog:()=>{OPTS.autoP=!OPTS.autoP}},
 {l:'VOLVER',back:true}]}
function openOptions(from){optFrom=from;state='options';optSel=0;titleT=0}
function optBack(){saveOpts();if(optFrom==='pause'){state='pause';msel=0}else go('menu')}
function optBump(r,d){if(!r.bar)return;const v=clamp(OPTS[r.bar]+d,0,10);if(v===OPTS[r.bar])return;OPTS[r.bar]=v;saveOpts();
 if(r.bar==='sv')tone(660,.06,'square',.05);else asMusic(()=>tone(392,.12,'triangle',.08))}
function optDo(r){if(r.back){optBack();return}if(r.tog){r.tog();saveOpts();blip()}else if(r.bar)optBump(r,OPTS[r.bar]>=10?-10:1)}

function drawOptions(){
 if(optFrom==='pause'&&room){ctx.save();ctx.translate(0,OY);drawRoom();ctx.restore();drawHUD();rect(0,0,W,H,'#05020ae6')}
 else{drawBack();rect(0,0,W,H,'#05020acc')}
 txt('OPCIONES',160,14,'#ffd23f',12,'center');
 optRows().forEach((r,i)=>{const y=OPT_Y+i*OPT_GAP,on=i===optSel;
  if(on)rect(20,y-4,280,15,'#2a1240'),rect(20,y-4,2,15,'#ff5fa2');
  if(r.back){txt(r.l,160,y,on?'#ffd23f':'#f4f1e8',8,'center');return}
  txt(r.l,30,y+1,on?'#ffd23f':'#f4f1e8',6);
  if(r.bar){for(let j=0;j<10;j++){const x=BAR_X+j*8,lit=j<OPTS[r.bar];rect(x,y,7,7,'#05020a');rect(x+1,y+1,5,5,lit?(on?'#ff5fa2':'#c8b8e8'):'#2a1a3a')}
   txt(OPTS[r.bar]*10+'%',290,y+1,'#a898c8',6,'right')}
  else{const v=r.v();txt(v,290,y+1,v==='SÍ'?'#3bdc6a':'#e8364f',6,'right')}});
 const pad=padLive();
 txt(pad?'Mando conectado: '+padName():'Sin mando. Conecta uno y pulsa cualquier botón.',160,H-30,pad?'#3bdc6a':'#6a5a8a',5,'center');
 if(lastDev==='pad')rich('{DP} ELEGIR · {A} CAMBIAR · {B} VOLVER',160,H-14,'#3ee6e6','center');
 else txt('FLECHAS: ELEGIR Y AJUSTAR · ENTER · ESC VOLVER',160,H-12,'#3ee6e6',5,'center');
}
function optKey(k){const R=optRows(),r=R[optSel];
 if(k==='escape'||k==='backspace'||k==='p'){optBack();return}
 if(k==='arrowup'||k==='w'){optSel=(optSel+R.length-1)%R.length;blip()}
 else if(k==='arrowdown'||k==='s'){optSel=(optSel+1)%R.length;blip()}
 else if(k==='arrowleft'||k==='a'){if(r.bar)optBump(r,-1);else if(r.tog)optDo(r)}
 else if(k==='arrowright'||k==='d'){if(r.bar)optBump(r,1);else if(r.tog)optDo(r)}
 else if(k==='enter'||k===' ')optDo(r)}
function optHit(){const i=Math.floor((mouse.y-OPT_Y+4)/OPT_GAP);return i>=0&&i<optRows().length&&mouse.x>20&&mouse.x<300?i:-1}
function optHover(){const i=optHit();if(i>=0&&i!==optSel){optSel=i;blip()}}
function optClick(){const i=optHit();if(i<0)return;optSel=i;const r=optRows()[i];
 if(r.bar&&mouse.x>=BAR_X-4){const v=clamp(Math.round((mouse.x-BAR_X+4)/8),0,10);OPTS[r.bar]=v;optBump(r,0);saveOpts();if(r.bar==='sv')tone(660,.06,'square',.05)}
 else optDo(r)}
SCREENS.options={draw:drawOptions,key:optKey,hover:optHover,click:optClick};

// ---- pausa automática: al cambiar de pestaña o de ventana la partida no sigue sola
function autoPause(){clearKeys();if(OPTS.autoP&&state==='play'){state='pause';msel=0}}
addEventListener('blur',autoPause);
document.addEventListener('visibilitychange',()=>{if(document.hidden)autoPause()});
