// Lógica de crafteo: costes y detección de recetas en la rejilla 3x3.

function nearTable(){return room&&room.type==='craft'&&Math.hypot(player.x-160,player.y-104)<34}
function affordable(){return ITEMS.filter(i=>known.has(i.id)&&Object.entries(costOf(i)).every(([k,v])=>res[k]>=v)).length}
function inGrid(k){return grid.filter(g=>g===k).length}
function trimGrid(){let rows=[0,1,2].map(r=>[0,1,2].map(c=>grid[r*3+c]||'.').join(''));
 while(rows.length&&/^\.+$/.test(rows[0]))rows.shift();while(rows.length&&/^\.+$/.test(rows[rows.length-1]))rows.pop();if(!rows.length)return null;
 let L=3,R=0;rows.forEach(r=>{for(let i=0;i<3;i++)if(r[i]!=='.'){L=Math.min(L,i);R=Math.max(R,i)}});return rows.map(r=>r.slice(L,R+1))}
function matchGrid(){const t=trimGrid();if(!t)return null;const a=t.join('|'),b=t.map(r=>[...r].reverse().join('')).join('|');return ITEMS.find(i=>i.key===a||i.key===b)||null}
function costOf(it){const c={};it.pat.join('').split('').forEach(ch=>{if(ch!=='.')c[ch]=(c[ch]||0)+1});return c}
function padPat(p){const out=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)out.push((p[r]&&p[r][c])||'.');return out}
