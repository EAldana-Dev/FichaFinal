// Secuencia final "ERES LIBRE": amanecer, créditos y vuelta al menú.
// Módulo opcional: empieza con Bus.emit('escaped') y avisa con Bus.emit('freed').

let endT=0,eStep=0,eT=0;
const END_DUR=END.length*2.8+1.5;
const EMEL=[72,76,79,84,79,76,71,74,79,83,79,74,69,72,76,81,76,72,65,69,72,77,76,74];
function startEnding(){state='ending';endT=0;eStep=0;eT=0;SAVE.free=1;SAVE.freeN=(SAVE.freeN||0)+1;SAVE.bestScore=Math.max(SAVE.bestScore||0,score);save();fMsg=null;fQ=[];banner=null;Bus.emit('freed')}
function endMusic(dt){if(!AC||muted||!musicOn)return;eT-=dt;if(eT>0)return;eT=.3;asMusic(endNote)}
function endNote(){const n=EMEL[eStep%EMEL.length];tone(440*Math.pow(2,(n-69)/12),.55,'triangle',.04);if(eStep%6===0)tone(440*Math.pow(2,(n-24-69)/12),1.7,'sine',.07);eStep++}
function drawEnding(){const t=endT,k=Math.min(1,t/20);
 const g=ctx.createLinearGradient(0,0,0,160);g.addColorStop(0,lerpC('#120a2a','#4a7ac0',k));g.addColorStop(1,lerpC('#3a1a4a','#ffb070',k));ctx.fillStyle=g;ctx.fillRect(0,0,W,160);
 ctx.globalAlpha=Math.max(0,1-k*1.4);for(let i=0;i<40;i++)rect((i*71)%W,(i*37)%110,1,1,'#fff');ctx.globalAlpha=1;
 const sy=178-k*62;ctx.globalAlpha=.3;ctx.fillStyle='#ffd23f';circle(250,sy,26);ctx.globalAlpha=1;ctx.fillStyle='#ffe28a';circle(250,sy,16);
 ctx.fillStyle=lerpC('#0a0614','#3a2a50',k);for(let i=0;i<9;i++){const bx=140+i*22,bh=14+((i*37)%26);ctx.fillRect(bx,160-bh,20,bh)}
 if(k>.4)for(let i=0;i<4;i++){const bx=(t*14+i*60)%380-30,by=50+i*9+Math.sin(t*3+i)*3;rect(bx,by,2,1,'#1a1028');rect(bx+2,by+1,1,1,'#1a1028');rect(bx+3,by,2,1,'#1a1028')}
 rect(14,82,104,78,'#140a20');rect(14,82,104,3,'#2a1a3a');for(let i=0;i<4;i++)rect(24+i*24,112,14,10,'#0a0612');
 rect(22,90,88,14,'#0a0412');const on=t<2.5&&Math.floor(t*10)%3!==0;txt('EL ÚLTIMO NIVEL',66,94,on?'#ff5fa2':'#3a2a40',6,'center',!on);
 rect(58,130,18,30,'#05020a');ctx.globalAlpha=.4;rect(58,130,18,30,'#ffe9a8');ctx.globalAlpha=1;
 rect(0,160,W,56,'#1a1028');rect(0,160,W,2,'#3a2560');for(let i=0;i<10;i++)rect((i*41)%W,172+(i*13)%30,18,1,lerpC('#2a1a3a','#c08a60',k));
 const px=67+Math.max(0,t-1.5)*8.5,s=Math.floor(t*6)%2?SP.p1.n:SP.p0.n;if(px<W+20)ctx.drawImage(s,Math.round(px-s.width),Math.round(160-s.height*2),s.width*2,s.height*2);
 const fin=t>END_DUR;
 if(!fin){const n=Math.min(END.length,Math.floor(t/2.8)+1);for(let i=0;i<n;i++){let s2=END[i];if(i===n-1){s2=s2.slice(0,Math.floor((t-i*2.8)*24))}txt(s2,160,10+i*10,i===END.length-1?'#ffd23f':'#f4f1e8',6,'center')}}
 else{const a=Math.min(1,(t-END_DUR)*1.5);ctx.globalAlpha=a;rect(40,22,240,94,'#05020acc');
  txt('ERES LIBRE',160,30,'#e8364f',16,'center');txt('ERES LIBRE',158,28,'#ffd23f',16,'center');
  txt('GRACIAS POR JUGAR A FICHA FINAL',160,54,'#f4f1e8',6,'center');
  txt('Muertes: '+(SAVE.deaths||0)+' · Logros: '+(achCount()+(achHas('libre')?1:0))+'/'+(ACH.length+1)+' · '+score+' PTS',160,68,'#c8b8e8',5,'center');
  txt('Fichi te manda saludos. Bueno, un pitido.',160,82,'#3ee6e6',5,'center');
  txt('(La máquina dorada seguirá en el lobby)',160,93,'#a898c8',5,'center');txt('CREADO POR SALCHICHARITO',160,105,'#ff5fa2',6,'center');ctx.globalAlpha=1;
  if(Math.floor(time*2)%2)txt('ENTER: VOLVER AL MENÚ',160,H-12,'#f4f1e8',6,'center')}
}
function endingKey(k){if(['enter',' ','escape'].includes(k)){if(endT<END_DUR)endT=END_DUR+.01;else if(endT>END_DUR+1)go('menu')}}

// ---- conexión con el juego
Bus.on('escaped',startEnding);
SCREENS.ending={draw:drawEnding,key:endingKey,update:dt=>{endT+=dt;endMusic(dt)}};
