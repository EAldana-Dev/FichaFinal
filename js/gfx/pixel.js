// Primitivas de dibujo pixel-art: paleta, construcción de sprites y texto/rectángulos en el canvas.

const PAL={k:'#1a1028',w:'#f4f1e8',y:'#ffd23f',o:'#ff8a1f',r:'#e8364f',p:'#ff5fa2',m:'#9b3dff',b:'#2f7bff',c:'#3ee6e6',g:'#3bdc6a',d:'#1f8a4c',s:'#f2b28a',h:'#5a3a22',n:'#2a2a4a',l:'#8a8aa8',e:'#4a4a6a',z:'#c0c0d8',t:'#b5651d'};
function mk(rows,pal){pal=pal||PAL;const w=Math.max(...rows.map(r=>r.length)),h=rows.length;const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');rows.forEach((r,j)=>{for(let i=0;i<r.length;i++){const ch=r[i];if(pal[ch]){x.fillStyle=pal[ch];x.fillRect(i,j,1,1)}}});return c}
function outline(c,col){col=col||'#0a0412';const n=document.createElement('canvas');n.width=c.width+2;n.height=c.height+2;const x=n.getContext('2d');const sil=tint(c,col);for(const [dx,dy] of [[0,1],[2,1],[1,0],[1,2]])x.drawImage(sil,dx,dy);x.drawImage(c,1,1);return n}
function tint(c,col){const n=document.createElement('canvas');n.width=c.width;n.height=c.height;const x=n.getContext('2d');x.drawImage(c,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,n.width,n.height);return n}
function flipH(c){const n=document.createElement('canvas');n.width=c.width;n.height=c.height;const x=n.getContext('2d');x.translate(c.width,0);x.scale(-1,1);x.drawImage(c,0,0);return n}
function chr(rows,pal){const c=outline(mk(rows,pal));return{n:c,f:flipH(c),w:tint(c,'#ffffff')}}
// ---- Rasterizado en la rejilla del juego (1 px de juego = S px reales).
// Nada de arc()/ellipse()/rotate() directo sobre ctx: a escala S salen suaves y rompen el pixel-art.
// Las formas rellenas van por filas de rect; lo rotado o con trazo se pinta a 1x en un lienzo auxiliar,
// se binariza el alfa (sin antialias) y se pega alineado a la rejilla.
function ellipseP(x,y,rx,ry){x=Math.round(x);y=Math.round(y);if(rx<=0||ry<=0)return;const R=Math.ceil(ry);
 for(let j=-R;j<R;j++){const v=(j+.5)/ry;if(v<=-1||v>=1)continue;const hw=Math.round(rx*Math.sqrt(1-v*v));if(hw>0)ctx.fillRect(x-hw,y+j,hw*2,1)}}
function circle(x,y,r){ellipseP(x,y,r,r)}
const _PX=document.createElement('canvas'),_px=_PX.getContext('2d',{willReadFrequently:true});
function pix(x,y,r,fn){const s=(Math.ceil(r)+2)*2;if(_PX.width!==s||_PX.height!==s){_PX.width=s;_PX.height=s}else{_px.setTransform(1,0,0,1,0,0);_px.clearRect(0,0,s,s)}
 _px.setTransform(1,0,0,1,s/2,s/2);_px.imageSmoothingEnabled=false;_px.globalAlpha=1;_px.globalCompositeOperation='source-over';fn(_px);
 const d=_px.getImageData(0,0,s,s),a=d.data;for(let i=3;i<a.length;i+=4)a[i]=a[i]<128?0:255;_px.putImageData(d,0,0);
 ctx.drawImage(_PX,Math.round(x)-s/2,Math.round(y)-s/2)}
function starPath(c,x,y,rx,ry){c.beginPath();for(let i=0;i<16;i++){const a=i/16*TAU,r=i%2?.62:1;c.lineTo(x+Math.cos(a)*rx*r,y+Math.sin(a)*ry*r)}c.closePath();c.fill()}
function star(x,y,rx,ry){const col=ctx.fillStyle;pix(x,y,Math.max(rx,ry),c=>{c.fillStyle=col;starPath(c,0,0,rx,ry)})}
function ringP(x,y,r,lw,col){if(r<=0)return;pix(x,y,r+lw,c=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke()})}
function arcP(x,y,r,a0,a1,lw,col,lw2,col2){pix(x,y,r+lw,c=>{c.lineWidth=lw;c.strokeStyle=col;c.beginPath();c.arc(0,0,r,a0,a1);c.stroke();if(lw2){c.lineWidth=lw2;c.strokeStyle=col2;c.stroke()}})}
function lineP(x0,y0,x1,y1,lw,col){x0=Math.round(x0);y0=Math.round(y0);const dx=Math.round(x1)-x0,dy=Math.round(y1)-y0;
 pix(x0,y0,Math.max(Math.abs(dx),Math.abs(dy))+lw,c=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(.5,.5);c.lineTo(dx+.5,dy+.5);c.stroke()})}
function rotSpr(img,x,y,ang){const w=img.width,h=img.height;pix(x,y,Math.hypot(w,h)/2,c=>{c.rotate(ang);c.drawImage(img,-(w>>1),-(h>>1))})}
function rotDraw(x,y,r,ang,fn){pix(x,y,r,c=>{c.rotate(ang);fn(c)})}
function lerpC(a,b,k){const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=p(a),B=p(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')+')'}
function spr(s,x,y,flip,white){const c=white?s.w:(flip?s.f:s.n);ctx.drawImage(c,Math.round(x-c.width/2),Math.round(y-c.height/2))}
function txt(s,x,y,col,size,align,ns){ctx.font=(size||8)+'px '+FONT;ctx.textAlign=align||'left';ctx.textBaseline='top';if(!ns){ctx.fillStyle='#0a0412';ctx.fillText(s,x+1,y+1)}ctx.fillStyle=col||'#f4f1e8';ctx.fillText(s,x,y)}
function rect(x,y,w,h,c){ctx.fillStyle=c;const X=Math.round(x),Y=Math.round(y);ctx.fillRect(X,Y,Math.round(x+w)-X,Math.round(y+h)-Y)}
function wrapTxt(s,n){const out=[];let l='';for(const w of s.split(' ')){if((l+w).length>n){out.push(l.trim());l=''}l+=w+' '}if(l.trim())out.push(l.trim());return out}
