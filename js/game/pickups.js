// Recursos del suelo: imán y recogida; botín de enemigos y cofres.

function updPickups(dt){const p=player;
 const mr=24+p.magnet*50;
 for(const k of pickups){
  const d=Math.hypot(p.x-k.x,p.y-k.y);
  if(d<mr&&!k.fall){k.vx+=(p.x-k.x)/d*400*dt;k.vy+=(p.y-k.y)/d*400*dt}
  k.x+=k.vx*dt;k.y+=k.vy*dt;
  if(k.fall){if(k.y>rnd(60,GH*T-30)||k.y>GH*T-24){k.fall=0;k.vy*=.2}}else{k.vx*=.9;k.vy*=.9}
  k.x=clamp(k.x,20,W-20);k.y=clamp(k.y,18,GH*T-20);
  if(d<9){
   if(k.k==='res'){res[k.r]++;k.dead=true;SFX.pick();floatT(k.x,k.y-8,'+1 '+RES[k.r].n,'#f4f1e8')}
   else if(k.k==='heart'){if(p.hp<p.maxhp){p.hp=Math.min(p.maxhp,p.hp+2);k.dead=true;SFX.pick();floatT(k.x,k.y-8,'+1 ♥','#e8364f')}}
   else if(k.k==='manual'){k.dead=true;const un=ITEMS.filter(i=>!known.has(i.id));if(un.length){const it=pick(un);learn(it.id);banner={t:2.6,text:'MANUAL ENCONTRADO',sub:'Receta: '+it.n}}else{res.F+=5;floatT(k.x,k.y-8,'+5 FICHAS','#ffd23f')}SFX.craft()}
  }
 }
 pickups=pickups.filter(k=>!k.dead);
}
function drop(x,y,any){const r=any?pick(RK):pick(room.th.dr+'F');const a=rnd(0,TAU),s=rnd(20,60);pickups.push({k:'res',r,x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s})}
function spawnChest(big){room.chest={x:160,y:96,open:false,big}}
function openChest(){const c=room.chest;c.open=true;SFX.craft();const n=(c.big?5:2)+ri(0,1)+Math.floor(room.n/10);for(let i=0;i<n;i++)drop(c.x,c.y,true);
 if(c.big||Math.random()<.3)pickups.push({k:'manual',x:c.x,y:c.y+10,vx:rnd(-20,20),vy:30});
}
