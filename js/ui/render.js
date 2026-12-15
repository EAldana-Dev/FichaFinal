// Renderizado principal según el estado del juego.

function draw(){
 ctx.setTransform(S,0,0,S,0,0);ctx.imageSmoothingEnabled=false;
 rect(0,0,W,H,'#05020a');
 const sc=SCREENS[state];if(sc)return sc.draw();
 let sx=0,sy=0;if(shake>0){sx=rnd(-shake,shake)*.5;sy=rnd(-shake,shake)*.5}
 ctx.save();ctx.translate(Math.round(sx),Math.round(OY+sy));
 drawRoom();
 ctx.restore();
 if(flashT>0){ctx.globalAlpha=Math.min(1,flashT/.35);rect(0,OY,W,H,'#fff');ctx.globalAlpha=1}
 if(slowT>0){ctx.globalAlpha=.12;rect(0,OY,W,H,'#9b3dff');ctx.globalAlpha=1;txt('TIC TAC '+Math.ceil(slowT),W-8,H-12,'#ffd23f',6,'right')}
 drawHUD();drawFichi();
 if(banner&&state!=='dead')drawBanner();
 if(state==='trans'){const w=wipe<1?wipe:2-wipe;rect(0,OY,W*w/2,H,'#05020a');rect(W-W*w/2,OY,W*w/2,H,'#05020a');if(w>.85)txt(transTxt,160,110,'#ffd23f',8,'center')}
 if(state==='pause')drawPause();
 if(state==='dead')drawDead();
 if(state==='play'&&mouse.act){const x=Math.round(mouse.x),y=Math.round(mouse.y);rect(x-4,y,3,1,'#ffd23f');rect(x+2,y,3,1,'#ffd23f');rect(x,y-4,1,3,'#ffd23f');rect(x,y+2,1,3,'#ffd23f')}
}
