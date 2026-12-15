// Menús navegables (principal, pausa, game over).

let msel=0;
function go(s){state=s;msel=0;titleT=0}
const MENU_Y={menu:88,pause:62,dead:122},MENU_GAP={menu:13};
const mgap=()=>MENU_GAP[state]||14;
function menuItems(){
 const op=['OPCIONES',()=>openOptions(state)];
 if(state==='menu')return[['JUGAR',()=>{go('intro');introT=0}],['GUARDADOS · SLOT '+(SLOT+1),()=>{go('slots');slotSel=SLOT;slotAct=0;slotArm=false}],['CÓMO JUGAR',()=>go('howto')],['BESTIARIO',()=>{go('bestiary');bpage=0}],...MENU_EXTRAS.map(f=>f()),['ARCHIVO DEL ARCADE',()=>go('archive')],['CRÉDITOS',()=>go('credits')],op];
 if(state==='pause')return[['CONTINUAR',()=>{state='play'}],['INVENTARIO',()=>{state='play';openInv()}],op,['MENÚ PRINCIPAL',()=>go('menu')]];
 if(state==='dead')return[['OTRA FICHA',startRun],['MENÚ PRINCIPAL',()=>go('menu')]];
 return null}
function menuHit(){const it=menuItems();if(!it)return -1;const y0=MENU_Y[state];for(let i=0;i<it.length;i++){const y=y0+i*mgap();if(mouse.y>=y-3&&mouse.y<y-3+mgap()&&Math.abs(mouse.x-160)<104)return i}return -1}
function blip(){tone(660,.04,'square',.03)}
function menuKey(k){const it=menuItems();
 if(state==='pause'&&(k==='p'||k==='escape')){state='play';return}
 if(k==='arrowup'||k==='w'){msel=(msel+it.length-1)%it.length;blip()}
 else if(k==='arrowdown'||k==='s'){msel=(msel+1)%it.length;blip()}
 else if(k==='enter'||k===' ')activate()}
function activate(){const it=menuItems();if(!it||(state==='dead'&&titleT<1))return;const a=it[msel];if(!a)return;tone(990,.08,'square',.05);a[1]()}
function drawMenuList(){const it=menuItems();const y0=MENU_Y[state];
 it.forEach((m,i)=>{const y=y0+i*mgap(),on=i===msel;
  if(on){rect(56,y-3,208,13,'#ff5fa2');rect(62,y,2,6,'#1a1028');rect(64,y+1,1,4,'#1a1028');rect(65,y+2,1,2,'#1a1028')}
  txt(m[0],160,y,on?'#1a1028':'#f4f1e8',8,'center',on)})}
