// Dibujo pixel-art de los mini-jefes y jefes nuevos, y de sus balas especiales.
// C(color) devuelve blanco cuando el jefe recibe daño.

const K0='#0a0412';
BOSS_DRAW.cambio=(b,x,y,C)=>{
 rect(x-11,y-15,22,29,C(K0));rect(x-10,y-14,20,27,C('#c0c0d8'));rect(x-10,y-14,20,7,C('#ffd23f'));rect(x-10,y-8,20,1,C('#b5651d'));
 rect(x-7,y-12,4,2,C('#1a1028'));rect(x+3,y-12,4,2,C('#1a1028'));rect(x-8,y-13,4,1,C('#1a1028'));rect(x+4,y-13,4,1,C('#1a1028'));
 rect(x-8,y-5,16,7,C('#05020a'));const on=Math.floor(time*3)%2;for(let i=0;i<4;i++)rect(x-7+i*4,y-4,3,5,C(on&&i===3?'#05020a':'#3bdc6a'));
 rect(x-2,y+4,4,1,C('#1a1028'));rect(x-7,y+7,14,4,C('#4a4a6a'));for(let i=0;i<3;i++)rect(x-5+i*4,y+8,3,2,C('#ffd23f'));
 rect(x-9,y+13,4,2,C('#1a1028'));rect(x+5,y+13,4,2,C('#1a1028'))};
BOSS_DRAW.karaoke=(b,x,y,C)=>{
 rect(x-1,y-20,2,8,C('#c0c0d8'));rect(x-3,y-24,6,5,C(K0));rect(x-2,y-23,4,3,C('#4a4a6a'));rect(x-1,y-23,1,1,C('#c0c0d8'));
 rect(x-13,y-12,26,25,C(K0));rect(x-12,y-11,24,23,C('#4a2a6a'));rect(x-12,y-11,24,2,C('#ff5fa2'));
 rect(x-10,y-8,20,10,C('#05020a'));
 if(b.mode==='estribillo'||b.mode==='falsete'){const c=['#ff5fa2','#3ee6e6','#ffd23f'];for(let i=0;i<3;i++)rect(x-9+Math.floor((time*24+i*7)%14),y-7+i*3,5,1,C(c[i]))}
 else{rect(x-6,y-6,3,4,C('#fff'));rect(x+3,y-6,3,4,C('#fff'));rect(x-5,y-5,2,2,C('#1a1028'));rect(x+4,y-5,2,2,C('#1a1028'));rect(x-3,y-1,6,1,C('#ff5fa2'))}
 for(const sx of [-6,6]){ctx.fillStyle=C('#1a1028');circle(x+sx,y+7,4);ctx.fillStyle=C('#8a8aa8');circle(x+sx,y+7,2);if(Math.floor(time*8)%2)rect(x+sx-1,y+6,2,2,C('#c0c0d8'))}
 rect(x-11,y+13,5,2,C('#1a1028'));rect(x+6,y+13,5,2,C('#1a1028'))};
BOSS_DRAW.expende=(b,x,y,C)=>{const yy=y-(b.st===1?2:0);
 rect(x-12,yy-17,24,33,C(K0));rect(x-11,yy-16,22,31,C('#e8364f'));rect(x-11,yy-16,22,3,C('#f4f1e8'));rect(x-11,yy-15,22,1,C('#e8364f'));
 rect(x-9,yy-12,13,20,C('#1a2a4a'));const cans=['#ffd23f','#3bdc6a','#3ee6e6','#ff8a1f'];
 for(let r=0;r<4;r++)for(let c=0;c<3;c++)rect(x-8+c*4,yy-11+r*5,3,4,C(cans[(r+c)%4]));
 rect(x+5,yy-12,4,11,C('#c0c0d8'));rect(x+6,yy-11,2,1,C('#e8364f'));rect(x+6,yy-9,2,1,C('#ffd23f'));rect(x+6,yy-5,2,3,C('#1a1028'));
 rect(x+5,yy-8,2,1,C('#1a1028'));rect(x+7,yy-8,2,1,C('#1a1028'));
 rect(x-9,yy+10,13,3,C('#05020a'));rect(x-10,yy+16,5,2,C('#1a1028'));rect(x+5,yy+16,5,2,C('#1a1028'))};
BOSS_DRAW.fotomaton=(b,x,y,C)=>{
 rect(x-3,y-22,6,3,C(b.st===1&&Math.floor(time*10)%2?'#ffffff':'#c0c0d8'));rect(x-1,y-19,2,2,C('#4a4a6a'));
 rect(x-13,y-18,26,35,C(K0));rect(x-12,y-17,24,33,C('#2f7bff'));rect(x-12,y-17,24,5,C('#ffd23f'));for(let i=0;i<4;i++)rect(x-10+i*6,y-16,3,3,C('#e8364f'));
 ctx.fillStyle=C('#05020a');circle(x-5,y-5,5);ctx.fillStyle=C('#4a4a6a');circle(x-5,y-5,3);ctx.fillStyle=C(b.st===1?'#ff5fa2':'#3ee6e6');circle(x-5,y-5,2);rect(x-6,y-7,1,1,C('#fff'));
 rect(x+2,y-11,9,25,C('#b5263c'));for(let i=0;i<3;i++)rect(x+3+i*3,y-11,1,25,C('#7a1828'));rect(x+2,y-11,9,1,C('#ffd23f'));
 rect(x-11,y+4,12,2,C('#1a1028'));rect(x-11,y+8,12,4,C('#1f4aa0'));rect(x-9,y+9,4,1,C('#c0c0d8'));
 if(b.st===1&&b.cnt)txt(''+b.cnt,x,y-34,'#ffd23f',10,'center')};
BOSS_DRAW.campeon=(b,x,y,C)=>{
 if(b.air){const k=clamp(1-b.t/.85,0,1);x=Math.round(b.sx+(b.jx-b.sx)*k);y=Math.round(b.sy+(b.jy-b.sy)*k-Math.sin(k*Math.PI)*60)}
 const sk='#f2b28a',gi='#f4f1e8',f=player&&player.x<x?-1:1,hit=b.st===2&&(b.mode==='combo'||b.mode==='dash');
 rect(x-9,y-9,18,14,C(K0));rect(x-6,y-19,12,12,C(K0));rect(x-8,y+3,16,12,C(K0));
 rect(x-5,y-18,10,10,C(sk));rect(x-5,y-19,10,3,C('#1a1028'));rect(x-6,y-16,12,2,C('#e8364f'));const tw=Math.floor(time*8)%2;rect(f>0?x-10:x+6,y-16+tw,4,1,C('#e8364f'));
 rect(x-3,y-13,2,2,C('#1a1028'));rect(x+1,y-13,2,2,C('#1a1028'));rect(x-2,y-10,4,1,C('#b5651d'));
 rect(x-8,y-8,16,11,C(gi));rect(x-2,y-8,4,3,C(sk));rect(x-8,y+2,16,2,C('#1a1028'));rect(x+3*f-1,y+2,2,4,C('#1a1028'));
 rect(x-7,y+4,6,9,C(gi));rect(x+1,y+4,6,9,C(gi));rect(x-7,y+12,6,2,C(sk));rect(x+1,y+12,6,2,C(sk));
 if(hit){rect(f>0?x+8:x-16,y-7,8,4,C(sk));rect(f>0?x+14:x-18,y-8,4,6,C('#e8364f'))}
 else{rect(x-12,y-7,4,4,C('#e8364f'));rect(x+8,y-7,4,4,C('#e8364f'))}};
BOSS_DRAW.nodriza=(b,x,y,C)=>{
 if(b.mode==='abduccion'){ctx.globalAlpha=.22;rect(x-12,y+10,24,GH*T-y-10,'#3ee6e6');ctx.globalAlpha=.4;for(let k=0;k<6;k++)rect(x-12,y+10+Math.floor((time*50+k*24)%(GH*T-y-12)),24,1,'#c8f0ff');ctx.globalAlpha=1}
 ctx.fillStyle=C(K0);ellipseP(x,y-3,12,10);ctx.fillStyle=C('#3ee6e6');ellipseP(x,y-3,11,9);rect(x-6,y-9,3,2,C('#c8f0ff'));
 rect(x-4,y-6,8,6,C('#3bdc6a'));rect(x-3,y-5,2,2,C('#05020a'));rect(x+1,y-5,2,2,C('#05020a'));rect(x-4,y-8,1,2,C('#3bdc6a'));rect(x+3,y-8,1,2,C('#3bdc6a'));
 rect(x-25,y,50,9,C(K0));rect(x-24,y+1,48,7,C('#8a8aa8'));rect(x-27,y+3,54,4,C(K0));rect(x-26,y+3,52,3,C('#c0c0d8'));
 const L=['#ff5fa2','#ffd23f','#3ee6e6'];for(let i=0;i<7;i++)rect(x-21+i*7,y+4,3,1,C(L[(i+Math.floor(time*6))%3]));
 rect(x-7,y+9,14,3,C('#4a4a6a'));rect(x-5,y+10,2,1,C('#e8364f'));rect(x+3,y+10,2,1,C('#e8364f'))};
BOSS_DRAW.ruleta=(b,x,y,C)=>{const ang=b.ang||0,n=RUL.length;
 rect(x-3,y+13,6,8,C('#4a4a6a'));rect(x-11,y+20,22,3,C('#1a1028'));
 ctx.fillStyle=C(K0);circle(x,y,16);
 pix(x,y,16,c=>{for(let i=0;i<n;i++){c.fillStyle=C(RUL[i].c);c.beginPath();c.moveTo(0,0);c.arc(0,0,14.5,ang+i*TAU/n,ang+(i+1)*TAU/n);c.closePath();c.fill()}});
 for(let i=0;i<12;i++){const a=i/12*TAU;rect(x+Math.round(Math.cos(a)*15.5)-1,y+Math.round(Math.sin(a)*15.5),1,1,C((i+Math.floor(time*8))%2?'#fff6d8':'#b5651d'))}
 ctx.fillStyle=C(K0);circle(x,y,4);ctx.fillStyle=C('#ffd23f');circle(x,y,3);
 rect(x-12,y-26,24,7,C(K0));rect(x-11,y-25,22,5,C('#e8364f'));rect(x-7,y-24,4,2,C('#fff'));rect(x+3,y-24,4,2,C('#fff'));rect(x-6,y-24,2,2,C('#1a1028'));rect(x+4,y-24,2,2,C('#1a1028'));
 rect(x-2,y-19,5,2,C(K0));rect(x-1,y-19,3,2,C('#ffd23f'));rect(x,y-17,1,2,C('#ffd23f'))};

// ---- balas especiales de estos jefes
EBULLET_DRAW.coin=(b,x,y)=>{rect(x-3,y-2,6,5,'#1a1028');rect(x-2,y-3,4,7,'#1a1028');rect(x-2,y-2,4,5,Math.floor(time*12)%2?'#ffd23f':'#ff8a1f');rect(x-1,y-1,1,2,'#fff6d8')};
EBULLET_DRAW.fire=(b,x,y)=>{ctx.fillStyle='#1a1028';circle(x,y,7);ctx.fillStyle=Math.floor(time*16)%2?'#e8364f':'#ff8a1f';circle(x,y,6);ctx.fillStyle='#ffd23f';circle(x,y,3);rect(x-1,y-1,2,2,'#fff6d8')};
