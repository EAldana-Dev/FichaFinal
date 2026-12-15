// Estado mutable de la partida en curso.

let fMsg=null,fCd=0,lastKill=0,score=0,shownScore=0,scoreFlash=0,transTxt='INSERTA FICHA...',deathLine='',pops=[];
let fQ=[];
let bubbles=[],cards=[];
let allies=[],flashT=0,slowT=0;
let state='menu',player,room,ents,bullets,pickups,parts,floats,portals,hazards,banner,shake=0,time=0,freezeT=0,stats,hot,res,grid=Array(9).fill(null);
let combo=0,comboT=0,comboMax=2.4,transDone=false,wipe=0,titleT=0,introLine=0,introT=0,tipIdx=Math.floor(Math.random()*TIPS.length);
