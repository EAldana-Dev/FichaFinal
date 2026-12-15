// Fichi: sistema de diálogo y frases según lo que pasa.

function fichi(cat,force){if(!FL[cat]||fQ.length)return;if(!force&&(fCd>0||Math.random()<.35))return;const s=pick(FL[cat]);fMsg={s,n:0,t:0,life:2.6+s.length*.045,lines:wrapTxt(s,19)};fCd=force?3:6}
function drawFichi(){if(!fMsg)return;const big=room&&(room.type==='start'||room.type==='craft'),bo=ents.some(e=>e.type==='boss');
 const w=big?150:128,h=big?46:34,fs=big?6:5,cpl=big?19:20,lh=big?8:6.5,px=big?34:22,x=W-w-4,y=H-h-(bo?26:4);
 ctx.globalAlpha=Math.max(0,Math.min(1,fMsg.t*5,(fMsg.life-fMsg.t)*4));
 rect(x,y,w,h,big?'#05020aee':'#05020acc');rect(x,y,w,1,'#ffd23f');rect(x,y+h-1,w,1,'#ffd23f');
 const sp=fMsg.n<fMsg.s.length&&Math.floor(time*12)%2?FICHI1:FICHI0,k=big?2:1;ctx.drawImage(sp,x+3,y+(big?9:10)+Math.round(Math.sin(time*5)),sp.width*k,sp.height*k);
 txt('FICHI',x+px,y+2,'#ff5fa2',fs);let rem=Math.floor(fMsg.n);wrapTxt(fMsg.s,cpl).slice(0,4).forEach((l,i)=>{if(rem>0)txt(l.slice(0,rem),x+px,y+(big?12:9)+i*lh,'#f4f1e8',fs);rem-=l.length+1});ctx.globalAlpha=1}
function drawFichiWorld(x,y){const sp=fMsg&&fMsg.n<fMsg.s.length&&Math.floor(time*12)%2?FICHI1:FICHI0,by=y+Math.round(Math.sin(time*3)*2);
 ctx.globalAlpha=.35;ctx.fillStyle='#000';ellipseP(x,y+16,7,2);ctx.globalAlpha=.22;ctx.fillStyle='#ffd23f';circle(x,by,15+Math.sin(time*4));ctx.globalAlpha=1;
 ctx.drawImage(sp,x-sp.width,by-sp.height,sp.width*2,sp.height*2)}
function backLines(){const L=SAVE.last,D=SAVE.deaths||1,n=L.n,P=pick;const out=[];
 out.push(D===1?P(['Ah. Volviste. No pienso presentarme otra vez.','¿Otra vez aquí? Yo ya me presenté. Una vez. Basta.','Mira quién reapareció. Sin vergüenza ninguna.']):
  D<5?P(['Intento número '+D+'. Lo estoy anotando. Con tinta.','Muerte '+D+'. ¿Es una estrategia? Dime que es una estrategia.','Ya van '+D+'. Los fantasmas del arcade ya te saludan.']):
  D<15?P([D+' muertes. Ya tienes tarjeta de cliente frecuente.','Muerte '+D+'. A este paso me derrito y me vuelvo arandela.','¿'+D+'? El conserje ya te dejó una almohada.']):
  P([D+' muertes. Ya no te reprocho. Ahora solo me río.','Muerte '+D+'. Esto ya es tu casa. Paga renta.','Te he visto morir '+D+' veces. Ninguna con estilo.']));
 {const RT=ROOM_TYPES[L.roomType||(L.final&&'final')];if(RT&&RT.deathLines){out.push(...RT.deathLines());return out}}
 if(n<=1)out.push(P(['¿Cabina '+n+'? ¿UNA? Peluchito llegó más lejos y está cosido a un cojín.','Moriste en la primera cabina. Es la de calentar. CALENTAR.']));
 else if(L.boss)out.push(P(['Llegaste al jefe y... sí. Lo vi. Todos lo vimos.','El jefe te mandó saludos. Bueno, se rió. Es lo mismo.']));
 else if(L.rec)out.push(P(['Cabina '+n+'. Récord nuevo. No te voy a felicitar. ...Bueno, un poco.','Récord: cabina '+n+'. Lo apunto. Al lado de tus otros fracasos.']));
 else if(n===SAVE.best)out.push(P(['Cabina '+n+'. Igualaste tu récord. Igualito. Cero ambición.','Otra vez la cabina '+n+'. Te gusta esa, ¿eh? Cómprale flores.']));
 else out.push(P(['Cabina '+n+'. Tu récord es la '+SAVE.best+'. Vas para atrás, como cangrejo.','Cabina '+n+'. Ni récord ni nada. Solo... cabina '+n+'.']));
 if(L.killer)out.push(P(['¿Te mató '+L.killer+'? ¿'+L.killer.toUpperCase()+'? Qué vergüenza ajena.','Por cierto, '+L.killer+' anda presumiendo por ahí.','Lo último que viste fue a '+L.killer+'. Pobre de ti. Pobre de mí.']));
 if(!L.crafted)out.push(P(['Y no crafteaste NADA. La mesa con luces es decoración, ¿verdad?','Cero crafteos. Cero. La mesa lloró. Yo también.']));
 else if(L.form)out.push('Te transformaste y aun así perdiste. Eso tiene mérito. Del malo.');
 out.push(P(['La puerta sigue arriba. Por si se te olvidó también.','Venga. Arriba. Y esta vez, intenta no morir. Idea loca.','Puerta, arriba. Ya sabes. Bueno, "sabes".']));
 return out}
// Fichi escribe su mensaje letra a letra y se queja si no pasa nada.
function updFichi(dt){
 if(fCd>0)fCd-=dt;if(!fMsg&&fQ.length){const q=fQ.shift();fMsg={s:q,n:0,t:0,life:2.4+q.length*.05}}if(fMsg){const b4=Math.floor(fMsg.n);fMsg.n+=dt*45;if(Math.floor(fMsg.n)!==b4&&b4%3===0&&fMsg.n<fMsg.s.length)tone(rnd(500,900),.03,'square',.015);fMsg.t+=dt;if(fMsg.t>fMsg.life)fMsg=null}
 if(room.type!=='craft'&&!room.clear&&ents.length&&time-lastKill>11){lastKill=time;fichi('idle')}
}
