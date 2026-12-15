// Teclado, ratón, pantalla completa y despacho de teclas por estado.

const keys={};let mouse={x:160,y:100,down:false,act:false};
const BLOCK=['arrowup','arrowdown','arrowleft','arrowright',' ','tab'];
addEventListener('keydown',e=>{
 const k=e.key.toLowerCase();
 if(craftOpen||invOpen){
  if(k==='escape'||(craftOpen&&k==='e')||(invOpen&&(k==='i'||k==='tab'))){e.preventDefault();craftOpen?closeCraft():closeInv();return}
  if(craftOpen&&(k==='i'||k==='tab')){e.preventDefault();closeCraft();openInv();return}
  if(invOpen&&k==='e'){closeInv();openCraft();return}
  return}
 if(BLOCK.includes(k))e.preventDefault();
 keys[k]=true;audio();
 if(k==='f'){toggleFS();return}
 if(k==='m'){musicOn=!musicOn;saveOpts();note(musicOn?'MÚSICA: SÍ':'MÚSICA: NO');return}
 onKey(k);
});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});
function mpos(e){const r=cv.getBoundingClientRect();mouse.x=(e.clientX-r.left)/r.width*W;mouse.y=(e.clientY-r.top)/r.height*H}
cv.addEventListener('mousemove',e=>{mpos(e);mouse.act=true;{const sc=SCREENS[state];if(sc&&sc.hover)sc.hover()}const h=menuHit();if(h>=0&&h!==msel){msel=h;blip()}});
cv.addEventListener('mousedown',e=>{mpos(e);audio();cv.focus();
 if(state==='play'){mouse.down=true;mouse.act=true;return}
 if(menuItems()){const h=menuHit();if(h>=0){msel=h;activate()}return}
 {const sc=SCREENS[state];if(sc&&sc.click){sc.click();return}}
 onKey('enter')});
addEventListener('mouseup',()=>mouse.down=false);
cv.addEventListener('contextmenu',e=>e.preventDefault());
const wrapEl=document.getElementById('wrap');
function isFS(){return !!(document.fullscreenElement||document.webkitFullscreenElement)}
function toggleFS(){
 try{
  if(isFS()){(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}
  const r=wrapEl.requestFullscreen||wrapEl.webkitRequestFullscreen;
  if(!r){note('Pantalla completa no disponible aquí');return}
  const p=r.call(wrapEl);if(p&&p.catch)p.catch(()=>note('Pantalla completa no disponible aquí'));
 }catch(err){note('Pantalla completa no disponible aquí')}
}
function onKey(k){
 if(menuItems()){menuKey(k);return}
 const sc=SCREENS[state];if(sc){sc.key(k);return}
 if(state==='play'){
  if(k==='e'||k==='c')openCraft();
  if(k==='i'||k==='tab')openInv();
  if(k==='p'||k==='escape'){state='pause';msel=0}
  if(k>='1'&&k<='4')useSlot(+k-1);
 }
}
function clearKeys(){for(const k in keys)keys[k]=false;mouse.down=false}
