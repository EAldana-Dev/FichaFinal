// Mando (Gamepad API, mapeo "standard"): Xbox, PlayStation, Nintendo y genéricos.
//  Mover: stick izquierdo o cruceta · Disparar: stick derecho o botones de acción
//  (arriba = Y/△, abajo = A/✕, izquierda = X/□, derecha = B/○; dos a la vez = diagonal)
//  R1/R2: rodar · L1: usar objeto del bolsillo · L2: cambiar de objeto
//  SELECT o panel táctil (DualSense/DS4): inventario (o mesa de crafteo si estás junto a ella) · START: pausa
//  En Mac el botón Create suele hacer capturas de pantalla, por eso en PlayStation se indica el panel táctil.
// En menús: cruceta/stick para elegir, ✕/A aceptar, ○/B volver. En la mesa y el inventario se navega igual.
// También dibuja los iconos de botones en pixel-art: rich('{A} ACEPTAR', x, y) y padLabel('A') para el HTML.

let lastDev='kb',padIdx=-1,padSel=0,prevB=[],padRep={dir:null,t:0},padFocusSel=null;
const pad={mx:0,my:0,ax:0,ay:0,roll:false};
const PB={A:0,B:1,X:2,Y:3,L1:4,R1:5,L2:6,R2:7,SE:8,ST:9,L3:10,R3:11,UP:12,DN:13,LF:14,RT:15,PAD:17};
let padWarned=false;

function getPad(){const ps=navigator.getGamepads?navigator.getGamepads():[];
 if(padIdx>=0&&ps[padIdx]&&ps[padIdx].connected)return ps[padIdx];
 for(const g of ps)if(g&&g.connected){padIdx=g.index;return g}return null}
function padLive(){return !!getPad()}
function padStyle(){const g=getPad(),id=g?g.id:'';return /054c|playstation|dualsense|dualshock|wireless controller/i.test(id)?'ps':/057e|nintendo|pro controller|joy-con/i.test(id)?'nin':'xb'}
function padName(){return{ps:'PLAYSTATION',nin:'NINTENDO',xb:'XBOX / GENÉRICO'}[padStyle()]}

// ---- etiquetas de botones. A/B/X/Y aquí son POSICIONES: A abajo, B derecha, X izquierda, Y arriba.
const PADL={
 xb:{A:'A',B:'B',X:'X',Y:'Y',L1:'LB',R1:'RB',L2:'LT',R2:'RT',SE:'VIEW',ST:'MENU'},
 ps:{A:'✕',B:'○',X:'□',Y:'△',L1:'L1',R1:'R1',L2:'L2',R2:'R2',SE:'PANEL',ST:'OPTIONS'},
 nin:{A:'B',B:'A',X:'Y',Y:'X',L1:'L',R1:'R',L2:'ZL',R2:'ZR',SE:'−',ST:'+'}};
function padLabel(t){return(PADL[padStyle()]||PADL.xb)[t]||t}
// para textos: K('texto con teclado','texto con mando')
function K(kb,pd){return lastDev==='pad'?pd:kb}

// ---- iconos pixel-art de botones (9 px de alto)
const GLY={
 A:['.###.','#...#','#####','#...#','#...#'],B:['####.','#...#','####.','#...#','####.'],X:['#...#','.#.#.','..#..','.#.#.','#...#'],Y:['#...#','.#.#.','..#..','..#..','..#..'],
 cross:['#...#','.#.#.','..#..','.#.#.','#...#'],circ:['.###.','#...#','#...#','#...#','.###.'],sq:['#####','#...#','#...#','#...#','#####'],tri:['..#..','.#.#.','.#.#.','#...#','#####'],
 L:['#....','#....','#....','#....','#####'],R:['####.','#...#','####.','#..#.','#...#']};
function glyph(rows,x,y,c){for(let j=0;j<5;j++)for(let i=0;i<5;i++)if(rows[j][i]==='#')rect(x+i,y+j,1,1,c)}
function roundBtn(x,y,bg){rect(x+2,y,5,9,'#05020a');rect(x+1,y+1,7,7,'#05020a');rect(x,y+2,9,5,'#05020a');rect(x+2,y+1,5,7,bg);rect(x+1,y+2,7,5,bg)}
function drawBtn(t,x,y){const st=padStyle();
 if('ABXY'.includes(t)&&t.length===1){
  if(st==='ps'){const m={A:['cross','#8ab4ff'],B:['circ','#ff5f6e'],X:['sq','#ff8ad8'],Y:['tri','#3bdc6a']}[t];roundBtn(x,y,'#2a2a3a');glyph(GLY[m[0]],x+2,y+2,m[1])}
  else if(st==='nin'){roundBtn(x,y,'#4a4a5a');glyph(GLY[padLabel(t)],x+2,y+2,'#f4f1e8')}
  else{const c={A:'#3bdc6a',B:'#e8364f',X:'#2f7bff',Y:'#ffd23f'}[t];roundBtn(x,y,c);glyph(GLY[t],x+2,y+2,'#1a1028')}
  return 9}
 if(t==='DP'){rect(x+3,y,3,9,'#05020a');rect(x,y+3,9,3,'#05020a');rect(x+4,y+1,1,7,'#c0c0d8');rect(x+1,y+4,7,1,'#c0c0d8');return 9}
 if(t==='LS'||t==='RS'){roundBtn(x,y,'#3a3a4a');glyph(GLY[t[0]],x+2,y+2,'#c0c0d8');return 9}
 const l=padLabel(t),w=l.length*5+4;rect(x,y,w,9,'#05020a');rect(x+1,y+1,w-2,7,'#4a4a6a');txt(l,x+2,y+2,'#f4f1e8',5,'left',true);return w}
// texto con iconos: '{A} ACEPTAR · {B} VOLVER' (texto de 6 px, iconos de 9 px)
function richW(s){let w=0;for(const p of s.split(/(\{[A-Z0-9]+\})/))if(!p)continue;else if(p[0]==='{'){const t=p.slice(1,-1);w+='ABXY'.includes(t)&&t.length===1||t==='DP'||t==='LS'||t==='RS'?9:padLabel(t).length*5+4}else w+=p.length*6;return w}
function rich(s,x,y,col,align){const w=richW(s);let cx=align==='center'?Math.round(x-w/2):align==='right'?x-w:x;
 for(const p of s.split(/(\{[A-Z0-9]+\})/)){if(!p)continue;if(p[0]==='{')cx+=drawBtn(p.slice(1,-1),cx,y);else{txt(p,cx,y+2,col,6);cx+=p.length*6}}}
// pie de pantalla "volver" según el dispositivo
function backHint(x,y,col){if(lastDev==='pad')rich('{B} VOLVER',x,y-2,col||'#3ee6e6','center');else txt('ENTER O CLIC: VOLVER',x,y,col||'#3ee6e6',6,'center')}

// ---- vibración
function rumble(dur,strong,weak){if(!OPTS.vib)return;const g=getPad(),v=g&&g.vibrationActuator;if(!v||!v.playEffect)return;
 try{const r=v.playEffect('dual-rumble',{duration:dur*1000,strongMagnitude:strong,weakMagnitude:weak});if(r&&r.catch)r.catch(()=>{})}catch(e){}}
for(const [k,d,s,w] of [['hurt',.25,.9,.5],['boom',.3,.7,.4],['form',.18,.2,.5],['door',.12,0,.25]]){const f=SFX[k];SFX[k]=(...a)=>{f(...a);rumble(d,s,w)}}

// ---- navegación de los paneles HTML (mesa de crafteo e inventario) con el mando
function ovEl(){return craftOpen?$('craft'):invOpen?$('invp'):null}
function ovItems(){const o=ovEl();if(!o)return[];return[...o.querySelectorAll('button:not([disabled]),.rec:not(.unk)')].filter(e=>e.offsetParent!==null)}
function selOf(el){if(el.id)return'#'+el.id;for(const k of ['r','i','t','id'])if(el.dataset[k]!==undefined)return`[data-${k}="${el.dataset[k]}"]`;return null}
function padFocus(){const o=ovEl();if(!o)return null;let el=padFocusSel&&o.querySelector(padFocusSel);
 if(!el||el.disabled){const it=ovItems();el=(craftOpen&&o.querySelector('[data-r="'+selRes+'"]'))||o.querySelector('#icls')||it[0];padFocusSel=el&&selOf(el)}return el}
function padMark(){document.querySelectorAll('.padf').forEach(e=>e.classList.remove('padf'));if(lastDev!=='pad')return;const el=padFocus();if(el){el.classList.add('padf');el.scrollIntoView({block:'nearest',inline:'nearest'})}}
function padNav(dir){const cur=padFocus();if(!cur)return;const a=cur.getBoundingClientRect(),ax=a.left+a.width/2,ay=a.top+a.height/2;
 const [dx,dy]={arrowup:[0,-1],arrowdown:[0,1],arrowleft:[-1,0],arrowright:[1,0]}[dir];let best=null,bs=1e9;
 for(const el of ovItems()){if(el===cur)continue;const r=el.getBoundingClientRect(),ex=r.left+r.width/2-ax,ey=r.top+r.height/2-ay;
  const along=ex*dx+ey*dy,side=Math.abs(ex*dy-ey*dx);if(along<=2)continue;const s=along+side*2.5;if(s<bs){bs=s;best=el}}
 if(best){padFocusSel=selOf(best);blip()}}
function padPress(){const el=padFocus();if(!el)return;const s=selOf(el);el.click();padFocusSel=s}
function padHelpHTML(){return craftOpen?`MANDO: ${padLabel('A')} elegir / colocar · ${padLabel('Y')} vaciar · ${padLabel('B')} volver · ${padLabel('SE')} inventario · stick derecho: desplazar`:''}

// ---- lectura del mando, una vez por frame (antes de update)
function pollPad(dt){const g=getPad();
 if(!g){pad.mx=pad.my=pad.ax=pad.ay=0;pad.roll=false;prevB=[];return}
 if(g.mapping!=='standard'&&!padWarned){padWarned=true;note('ESTE NAVEGADOR NO RECONOCE BIEN EL MANDO: USA CHROME')}
 const now=g.buttons.map(b=>!!(b&&(b.pressed||b.value>.5))),prev=prevB,dn0=i=>now[i]&&!prev[i],dn=i=>dn0(i)||(i===PB.SE&&dn0(PB.PAD));prevB=now;
 const dz=(x,y,d)=>{const m=Math.hypot(x,y);if(m<d)return[0,0];const k=Math.min(1,(m-d)/(1-d))/m;return[x*k,y*k]};
 const [lx,ly]=dz(g.axes[0]||0,g.axes[1]||0,.22),[rx,ry]=dz(g.axes[2]||0,g.axes[3]||0,.35);
 const dpx=(now[PB.RT]?1:0)-(now[PB.LF]?1:0),dpy=(now[PB.DN]?1:0)-(now[PB.UP]?1:0);
 if(now.some(Boolean)||lx||ly||rx||ry){if(lastDev!=='pad'){lastDev='pad';mouse.act=false}audio();if(AC&&AC.state==='suspended')AC.resume()}
 // dirección para menús, con repetición al mantener
 const mx=dpx||(Math.abs(lx)>.5?Math.sign(lx):0),my=dpy||(Math.abs(ly)>.5?Math.sign(ly):0);
 const dir=my<0?'arrowup':my>0?'arrowdown':mx<0?'arrowleft':mx>0?'arrowright':null;let fireDir=null;
 if(dir!==padRep.dir){padRep.dir=dir;padRep.t=.32;fireDir=dir}else if(dir){padRep.t-=dt;if(padRep.t<=0){padRep.t=.1;fireDir=dir}}
 pad.mx=pad.my=pad.ax=pad.ay=0;pad.roll=false;
 // paneles HTML abiertos
 if(craftOpen||invOpen){
  if(fireDir)padNav(fireDir);
  if(dn(PB.A))padPress();
  if(dn(PB.B)||dn(PB.ST)){craftOpen?closeCraft():closeInv();return}
  if(dn(PB.SE)){if(craftOpen){closeCraft();openInv()}else{closeInv();openCraft()}}
  if(craftOpen&&dn(PB.Y))$('clr').click();
  if(ry){const el=padFocus(),box=el&&el.closest('.box')||ovEl().querySelector('.box');if(box)box.scrollTop+=ry*dt*500}
  padMark();return}
 if(state==='play'){
  pad.mx=dpx||dpy?dpx:lx;pad.my=dpx||dpy?dpy:ly;
  const fx=(now[PB.B]?1:0)-(now[PB.X]?1:0),fy=(now[PB.A]?1:0)-(now[PB.Y]?1:0);
  if(fx||fy){pad.ax=fx;pad.ay=fy}else{pad.ax=rx;pad.ay=ry}
  pad.roll=now[PB.R1]||now[PB.R2];
  if(hot.length&&padSel>=hot.length)padSel=hot.length-1;
  if(dn(PB.L1)&&hot.length){useSlot(padSel);if(padSel>=hot.length)padSel=Math.max(0,hot.length-1)}
  if(dn(PB.L2)&&hot.length>1){padSel=(padSel+1)%hot.length;blip()}
  if(dn(PB.ST)){onKey('p');return}
  if(dn(PB.SE)){if(nearTable())openCraft();else openInv();return}
  return}
 // menús y pantallas
 if(fireDir)onKey(fireDir);
 if(dn(PB.A))onKey('enter');
 else if(dn(PB.B))onKey('escape');
 else if(dn(PB.ST))onKey(state==='pause'||state==='options'?'escape':'enter');
}
Bus.on('input',pollPad);
addEventListener('gamepadconnected',e=>{padIdx=e.gamepad.index;lastDev='pad';note('MANDO CONECTADO · '+padName())});
addEventListener('gamepaddisconnected',e=>{if(e.gamepad.index===padIdx)padIdx=-1;lastDev='kb';note('MANDO DESCONECTADO');if(state==='play'){state='pause';msel=0}});
// teclado o ratón vuelven a mostrar las indicaciones de teclado
addEventListener('keydown',()=>{lastDev='kb'},true);
addEventListener('mousedown',()=>{lastDev='kb'},true);
