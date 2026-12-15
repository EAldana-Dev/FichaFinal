// Puntuación, combos, textos emergentes, partículas y bocadillos de enemigos.

function addScore(n){score+=n;scoreFlash=.25;Bus.emit('score',score)}
function pop(x,y,s,col,size,kind,bg){pops.push({x,y,s,col,size,kind,bg,t:0,max:kind==='shot'?.35:kind==='hit'?.45:.85,rot:kind==='num'?0:rnd(-.25,.25),vy:kind==='num'?-30:-14});if(pops.length>45)pops.shift()}
function comboTxt(c){return(c>=30?'¡¿QUÉ PASA AQUÍ?!':c>=20?'¡LLAMEN A UN ADULTO!':c>=15?'¡ESTO ES ILEGAL!':c>=10?'¡BRUTAL!':'¡BIEN!')+' x'+c}
function onKill(e){const k=e.type==='boss'?e.kind:e.type,base=e.type==='boss'?(e.mini?5000:10000):(PTS[k]||100),mult=1+Math.floor(combo/5)*.5,pts=Math.round(base*mult/10)*10;addScore(pts);
 const big=base>=1000;pop(e.x,e.y-6,pick(big?KO_BIG:KO),big?'#ffd23f':'#f4f1e8',big?14:10,'kill',pick(['#e8364f','#9b3dff','#2f7bff','#ff8a1f']));
 pop(e.x+rnd(-6,6),e.y-22,'+'+pts,mult>1?'#ffd23f':'#f4f1e8',big?10:8,'num');
 if(e.type!=='boss'&&Math.random()<.2)bubbles.push({e:{x:e.x,y:e.y,r:6,dead:true},s:pick(DEATH),t:1.4,x:e.x,y:e.y});
 lastKill=time}
function drawPops(){for(const q of pops){const k=q.t/q.max,sc=q.t<.1?1.45-q.t*4.5:1,a=k>.7?(1-k)/.3:1,X=Math.round(q.x),Y=Math.round(q.y);ctx.save();ctx.globalAlpha=Math.max(0,a);
 const fs=q.size*.72;ctx.font=fs+'px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';
 if(q.kind==='kill'){const w=ctx.measureText(q.s).width/2+5,h=fs;rotDraw(X,Y,(w+4)*sc,q.rot,c=>{c.scale(sc,sc);c.fillStyle='#1a1028';starPath(c,0,0,w+2,h+3);c.fillStyle=q.bg||'#e8364f';starPath(c,0,0,w,h+1)})}
 ctx.translate(X,Y);ctx.rotate(q.rot);ctx.scale(sc,sc);
 ctx.fillStyle='#1a1028';for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1],[1,1],[2,2]])ctx.fillText(q.s,dx,dy);ctx.fillStyle=q.col;ctx.fillText(q.s,0,0);ctx.restore()}}
function say(e,s){const B=BEST[e.type==='boss'?e.kind:e.type];if(!B||e.dead)return;bubbles=bubbles.filter(b=>b.e!==e);bubbles.push({e,s:s||pick(B.l),t:1.8,x:e.x,y:e.y})}
function meet(k){if(!BEST[k]||k==='invrow'||k==='dummy')return;if(!SAVE.seen.includes(k)){SAVE.seen.push(k);save();cards.push({k,t:4});Bus.emit('creatureSeen',SAVE.seen.length)}}
function burst(x,y,col,n){for(let i=0;i<n;i++){const a=rnd(0,TAU),s=rnd(20,90);parts.push({k:'p',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t:rnd(.2,.5),col})}}
function floatT(x,y,s,col){floats.push({x,y,s,col,t:1.1})}
function updScoreDisplay(dt){
 shownScore+=(score-shownScore)*Math.min(1,dt*10);if(score-shownScore<1)shownScore=score;if(scoreFlash>0)scoreFlash-=dt;
}
function updBubbles(dt){
 for(const b of bubbles){b.t-=dt;if(!b.e.dead){b.x=b.e.x;b.y=b.e.y}}bubbles=bubbles.filter(b=>b.t>0);
 if(cards.length){cards[0].t-=dt;if(cards[0].t<=0)cards.shift()}
}
// Partículas, textos flotantes y onomatopeyas.
function updEffects(dt){
 for(const q of parts){q.t-=dt;if(q.vx!==undefined){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.9;q.vy*=.9}}
 parts=parts.filter(q=>q.t>0);
 for(const f of floats){f.t-=dt;f.y-=12*dt}floats=floats.filter(f=>f.t>0);
 for(const q of pops){q.t+=dt;q.y+=q.vy*dt}pops=pops.filter(q=>q.t<q.max);
}
