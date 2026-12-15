// Colisiones con la rejilla de la sala y movimiento.

function solid(tx,ty){if(tx<0||ty<0||tx>=GW||ty>=GH)return true;const v=room.g[ty][tx];if(v===0)return false;
 if(room.door&&ty===0&&(tx===9||tx===10))return false;return true}
function blocked(x,y,r){return solid(Math.floor((x-r)/T),Math.floor((y-r)/T))||solid(Math.floor((x+r)/T),Math.floor((y-r)/T))||solid(Math.floor((x-r)/T),Math.floor((y+r)/T))||solid(Math.floor((x+r)/T),Math.floor((y+r)/T))}
function move(e,dx,dy,ghost){let hx=false,hy=false;
 if(ghost){e.x=clamp(e.x+dx,20,W-20);e.y=clamp(e.y+dy,20,GH*T-20);return[false,false]}
 e.x+=dx;if(blocked(e.x,e.y,e.r)){e.x-=dx;hx=true}
 e.y+=dy;if(blocked(e.x,e.y,e.r)){e.y-=dy;hy=true}
 return[hx,hy]}
function freeSpot(minD){for(let i=0;i<60;i++){const x=rnd(28,W-28),y=rnd(28,GH*T-40);if(!blocked(x,y,7)&&Math.hypot(x-player.x,y-player.y)>(minD||70))return{x,y}}return{x:160,y:60}}
