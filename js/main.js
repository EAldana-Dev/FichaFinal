// Bucle principal: decide qué se actualiza cada frame y arranca el juego.
// Cada subsistema vive en su archivo; aquí solo se fija el orden.

function update(dt){
 time+=dt;if(shake>0)shake=Math.max(0,shake-dt*20);
 if(banner){banner.t-=dt;if(banner.t<=0)banner=null}
 if(noteT>0)noteT-=dt;
 const sc=SCREENS[state];if(sc){if(sc.update)sc.update(dt);else titleT+=dt;return}
 if(['dead','pause','craft','inv'].includes(state)){titleT+=dt;return}
 if(state==='trans'){updTransition(dt);return}
 if(state!=='play')return;
 music(dt);
 updFichi(dt);updScoreDisplay(dt);
 updPlayerTimers(dt);updBubbles(dt);updItemNews(dt);updPlayerMove(dt);
 if(flashT>0)flashT-=dt;if(slowT>0)slowT-=dt;
 updAllies(dt);updAim();
 if(updExits())return;
 updRoomProps(dt);updEnemies(dt);updBullets(dt);
 updEvents(dt);updHazards(dt);updRoom(dt);
 updPickups(dt);Bus.emit('tick',dt);
 updEnemyIdle(dt);updEffects(dt);
}

let last=performance.now();
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{Bus.emit('input',dt);update(dt);draw();drawNote();Bus.emit('overlay',dt);const cu=state==='play'?'none':'pointer';if(cv.style.cursor!==cu)cv.style.cursor=cu}catch(err){console.error(err)}requestAnimationFrame(frame)}
Bus.emit('boot');
const boot=()=>requestAnimationFrame(frame);
if(document.fonts&&document.fonts.load)document.fonts.load('8px "Press Start 2P"').then(boot,boot);else boot();
cv.focus({preventScroll:true});
