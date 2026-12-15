// Datos de objetos, recetas, cartuchos (formas) y sinergias.

const IC={
 turbo:["..oooo..",".oywyyo.",".oyyyyo.","eeeeeeee","..llll..","..zzzz..","..llll..","..zzzz.."],
 over:[".z.z.z..","zrrrrrrz",".rkyykr.","zrkyykrz",".rrrrrr.","zrrrrrrz",".z.z.z.."],
 triple:["r..r..r.","r..r..r.","y..y..y.",".k.k.k..","..kkk...","..kkk...","...k...."],
 lente:["..zzzz..",".zccccz.","zcwcccbz","zccccbbz",".zcbbbz.","..zzzz.."],
 corazon:[".mm.mm..","mwmmmmm.","mmmmmmm.",".mmmmm..","..mmm...","...m...."],
 zapas:["........","..ww....","..wrw...","..wwrww.",".wwwwwww","kkkkkkkk"],
 iman:["r....b..","r....b..","r....b..","r....b..","rr..bb..",".rrbb..."],
 rebote:["...zz...","..zwzz..","..zzzz..","...zz...","y.....y.",".y...y..","..y.y...","...y...."],
 fant:["..cccc..",".cwcwcc.",".cccccc.",".cccccc.",".c.cc.c."],
 rastreo:["...rr...","..rkkr..",".rkrrkr.","rkrwwrkr",".rkrrkr.","..rkkr..","...rr..."],
 dorado:["........","yyyyyyyy","ywyyyyyy",".yoyoyy.","yyyyyyyy","oooooooo"],
 escudo:[".cccccc.","cwcccccc","cccbbccc","ccbbbbcc",".ccbbcc.","..cccc..","...cc..."],
 bomba:["....yo..","...k....","..mmmm..",".mpwmmm.",".mmmmmm.",".mmmmmm.","..mmmm.."],
 refresco:["..zzzz..","..rrrr..","..rwrr..","..ryyr..","..rrrr..","..rrrr..","..zzzz.."],
 pausa:[".bbbbbb.","bbwbbwbb","bbwbbwbb","bbwbbwbb","bbwbbwbb",".bbbbbb."],
};
Object.assign(IC,{
 vampiro:[".z.z.z..","zrrrrrrz",".rwrrwr.","zrkrrkrz",".rrrrrr.","zrwrrwrz",".z.z.z.."],
 espinas:["z..z..z.",".zlllz..","zlllllz.",".lllll..","zlllllz.",".zlllz..","z..z..z."],
 veneno:["..zz....",".gggg...",".gwgg...",".gggg...",".gddg...",".gggg...","..g.g...","..g..g.."],
 hielo:["..cc....","c.cc.c..",".cwwc...","ccwwcc..",".cwwc...","c.cc.c..","..cc...."],
 gigante:[".zzzz...","zcwccz..","zccccz..","zccccz..",".zzzzt..",".....tt.","......tt"],
 eco:["gg..gg..","gwg.gwg.","gg..gg..","........",".gg..gg.",".gwg.gwg",".gg..gg."],
 trebol:[".gg.gg..","gggggg..",".gggg...","gggggg..",".gg.gg..","...t....","...t...."],
 resorte:["yyyyyy..",".zzzz...","zzzzzz..",".zzzz...","zzzzzz..",".zzzz...","rrrrrr.."],
 torreta:["...ee...","..ezze..",".eeyyee.",".eekkee.","..eeee..",".eeeeee.","e..ee..e"],
 nuke:["........","..rrrr..",".rwrrrr.","rrrrrrrr","ekkkkkke","eyykyyke","eeeeeeee"],
 curita:["........","......pp",".....ppp","...wpwp.","..pwpw..",".ppp....","pp......"],
 reloj:["..yyyy..",".yowwoy.","yowkwwoy","yowkkwoy","yowwwwoy",".yowwoy.","..yyyy.."],
 aspira:[".eee....","e...e...","e...eee.",".eee.lll",".....lzl",".....lll"],
});
function cartIcon(form){const c=document.createElement('canvas');c.width=16;c.height=16;const x=c.getContext('2d');x.fillStyle='#1a1028';x.fillRect(1,1,14,15);x.fillStyle=form.col;x.fillRect(2,2,12,13);x.fillStyle='#1a1028';x.fillRect(4,13,8,2);x.fillStyle='#f4f1e8';x.fillRect(3,3,10,9);const s=SP[form.id].n;const k=Math.min(9/s.width,8/s.height);x.imageSmoothingEnabled=false;x.drawImage(s,8-s.width*k/2,7.5-s.height*k/2,s.width*k,s.height*k);return c}
const FORMS={
 cometa:{id:'cometa',n:'PILOTO COMETA',from:'Nebula Raid (1981)',col:'#2f7bff',d:'Nave veloz con láseres triples y cadencia brutal.'},
 dragon:{id:'dragon',n:'PUÑO DRAGÓN',from:'Calle Dragón (1987)',col:'#e8364f',d:'Golpes cuerpo a cuerpo que rompen balas y empujan.'},
 topo:{id:'topo',n:'TOPO-MAZO',from:'Topo-Manía (1976)',col:'#b5651d',d:'Martillazo en área que sacude toda la sala.'},
 grua:{id:'grua',n:'GRÚA-BOT',from:'Grúa de la Suerte (1992)',col:'#c0c0d8',d:'Garras rastreadoras. Cada baja suelta premio extra.'},
 pinball:{id:'pinball',n:'BOLA LOCA',from:'Pinball Inferno (1979)',col:'#ffd23f',d:'Bolas enormes que rebotan cuatro veces.'},
 bolido:{id:'bolido',n:'BÓLIDO 8',from:'Turbo Rally 8 (1984)',col:'#ff8a1f',d:'Velocidad extrema, embestidas y estela de fuego.'},
 ninja:{id:'ninja',n:'NINJA NEÓN',from:'Laberinto Neón (1982)',col:'#9b3dff',d:'Abanico de shurikens perforantes y rodar sin pausa.'},
};
Object.assign(FORMS,{
 dj:{id:'dj',n:'DJ CASETE',from:'Ritmo Total (1990)',col:'#ff5fa2',d:'Ondas de sonido que atraviesan y empujan. Cada 4 disparos: ¡DROP!'},
 pizza:{id:'pizza',n:'PIZZERO LOCO',from:'Pizza Manía (1983)',col:'#ff8a1f',d:'Lanza pizzas que se parten en 4 porciones al impactar.'},
 mecha:{id:'mecha',n:'MECHA-GANCHO',from:'Robo Rumble (1985)',col:'#8a8aa8',d:'Lento y blindado: cohetes explosivos y 50% de bloquear golpes.'},
});
const ITEMS=[
 {id:'turbo',n:'Botón Turbo',k:'pas',pat:["B","R"],d:'+25% cadencia de disparo.',fx:p=>p.rate*=1.25,known:1},
 {id:'over',n:'Chip Overclock',k:'pas',pat:["CPC"],d:'+1 de daño por disparo.',fx:p=>p.dmg+=1,known:1},
 {id:'triple',n:'Cable Triple',k:'pas',pat:["KKK",".C."],d:'Disparas 2 proyectiles más en abanico.',fx:p=>p.multi+=2,known:1},
 {id:'corazon',n:'Corazón 8-bit',k:'pas',pat:["P.P","PPP",".P."],d:'+1 corazón máximo y te cura.',fx:p=>{p.maxhp+=2},on:p=>{p.hp+=2},known:1},
 {id:'lente',n:'Lente CRT',k:'pas',pat:["VCV"],d:'Más alcance y velocidad de bala.',fx:p=>{p.range+=.25;p.sspd+=30}},
 {id:'zapas',n:'Zapatillas de Récord',k:'pas',pat:["R.R","T.T"],d:'Corres más rápido.',fx:p=>p.spd+=12},
 {id:'iman',n:'Imán de Fichas',k:'pas',pat:["F.F","F.F","KKK"],d:'Atraes los recursos desde lejos.',fx:p=>p.magnet+=1},
 {id:'rebote',n:'Rebote Pinball',k:'pas',pat:["R","V","R"],d:'Las balas rebotan en las paredes.',fx:p=>p.bounce+=2},
 {id:'fant',n:'Bala Fantasma',k:'pas',pat:["V.V",".P."],d:'Las balas atraviesan a un enemigo más.',fx:p=>p.pierce+=1},
 {id:'rastreo',n:'Chip Rastreador',k:'pas',pat:["CV","VC"],d:'Las balas persiguen enemigos.',fx:p=>p.homing+=1},
 {id:'dorado',n:'Ticket Dorado',k:'pas',pat:["TFT"],d:'Los enemigos sueltan más recursos.',fx:p=>p.luck+=.35},
 {id:'escudo',n:'Escudo Tilt',k:'pas',pat:["VVV","VBV"],d:'Bloquea el primer golpe de cada sala.',fx:p=>{p.shield=1},on:p=>{p.shieldUp=true}},
 {id:'bomba',n:'Bomba de Píxeles',k:'use',pat:["P","K"],d:'Explota a tu alrededor y borra las balas.',known:1},
 {id:'refresco',n:'Refresco de Máquina',k:'use',pat:["V","T","V"],d:'Recupera 1 corazón.',known:1},
 {id:'pausa',n:'Botón PAUSA',k:'use',pat:["BB"],d:'Congela a los enemigos 5 segundos.'},
 {id:'vampiro',n:'Chip Vampiro',k:'pas',pat:["P","C","P"],d:'Cada 25 bajas recuperas medio corazón.',fx:p=>{p.vamp=1}},
 {id:'espinas',n:'Carcasa Puntiaguda',k:'pas',pat:["KBK"],d:'Al recibir daño sueltas un anillo de púas.',fx:p=>{p.thorns=1}},
 {id:'veneno',n:'Pila Corroída',k:'pas',pat:["T","V","T"],d:'Tus balas envenenan: daño extra durante 2 s.',fx:p=>{p.poison+=1}},
 {id:'hielo',n:'Ventilador Helado',k:'pas',pat:["VV","KK"],d:'Tus balas congelan: los enemigos van un 40% más lentos.',fx:p=>{p.slow=1}},
 {id:'gigante',n:'Lupa de Feria',k:'pas',pat:["V.",".V"],d:'Balas gigantes con +0.5 de daño, pero más lentas.',fx:p=>{p.bigShot=1;p.dmg+=.5;p.sspd-=25}},
 {id:'eco',n:'Chip Eco',k:'pas',pat:["CC","FF"],d:'30% de que cada ráfaga se repita sola.',fx:p=>{p.echo+=.3}},
 {id:'trebol',n:'Trébol de Ticket',k:'pas',pat:["T.T",".T.","T.T"],d:'+15% de críticos (x3 de daño).',fx:p=>{p.crit+=.15}},
 {id:'resorte',n:'Muelle Saltarín',k:'pas',pat:["RR"],d:'Ruedas más lejos y más seguido.',fx:p=>{p.rollBoost=1},known:1},
 {id:'torreta',n:'Mini-Torreta Amiga',k:'use',pat:["C","B","R"],d:'Coloca una torreta que dispara por ti durante 12 s.'},
 {id:'nuke',n:'Botón ROJO GRANDE',k:'use',pat:["BBB","BPB","BBB"],d:'Daña a TODOS los enemigos de la sala y borra sus balas.'},
 {id:'curita',n:'Curita de Arcade',k:'use',pat:["PT"],d:'Recupera medio corazón. Barata y pegajosa.',known:1},
 {id:'reloj',n:'Reloj de Ficha',k:'use',pat:["FVF"],d:'Cámara lenta para los enemigos durante 6 s.'},
 {id:'aspira',n:'Aspiradora de Premios',k:'use',pat:["K","F"],d:'Atrae todos los recursos de la sala hacia ti.'},
 {id:'cometa',n:'Cartucho: Piloto Cometa',k:'form',pat:["CVC","KPK","C.C"],known:1},
 {id:'dragon',n:'Cartucho: Puño Dragón',k:'form',pat:["B.B","PPP","R.R"]},
 {id:'topo',n:'Cartucho: Topo-Mazo',k:'form',pat:["RRR",".K.",".K."]},
 {id:'grua',n:'Cartucho: Grúa-Bot',k:'form',pat:["K.K","KCK",".F."]},
 {id:'pinball',n:'Cartucho: Bola Loca',k:'form',pat:["RVR","VFV","RVR"]},
 {id:'bolido',n:'Cartucho: Bólido 8',k:'form',pat:["P.P","BCB","P.P"]},
 {id:'ninja',n:'Cartucho: Ninja Neón',k:'form',pat:["F.F",".K.","F.F"]},
 {id:'dj',n:'Cartucho: DJ Casete',k:'form',pat:["BPB",".K.","BPB"]},
 {id:'pizza',n:'Cartucho: Pizzero Loco',k:'form',pat:["TTT","PRP"]},
 {id:'mecha',n:'Cartucho: Mecha-Gancho',k:'form',pat:["KCK","RVR"]},
];
for(const it of ITEMS){
 if(it.k==='form'){const f=FORMS[it.id];it.d=f.d+' Personaje de '+f.from+'. Dura 25 s.';it.c=cartIcon(f)}
 else it.c=outline(mk(IC[it.id]));
 it.url=it.c.toDataURL();
 const w=Math.max(...it.pat.map(r=>r.length));it.pat=it.pat.map(r=>r.padEnd(w,'.'));it.key=it.pat.join('|');
}
const ITEM=Object.fromEntries(ITEMS.map(i=>[i.id,i]));
const STL={vampiro:'+VIDA POR BAJAS',espinas:'PÚAS AL RECIBIR DAÑO',veneno:'BALAS VENENOSAS',hielo:'BALAS HELADAS',gigante:'BALAS GIGANTES',eco:'DISPARO ECO',trebol:'+CRÍTICOS',resorte:'+RODAR',torreta:'AL BOLSILLO',nuke:'AL BOLSILLO',curita:'AL BOLSILLO',reloj:'AL BOLSILLO',aspira:'AL BOLSILLO',turbo:'+CADENCIA',over:'+1 DAÑO',triple:'+2 BALAS',corazon:'+1 CORAZÓN',lente:'+ALCANCE',zapas:'+VELOCIDAD',iman:'+IMÁN',rebote:'BALAS REBOTAN',fant:'BALAS PERFORAN',rastreo:'BALAS TELEDIRIGIDAS',dorado:'+SUERTE',escudo:'ESCUDO POR SALA',bomba:'AL BOLSILLO',refresco:'AL BOLSILLO',pausa:'AL BOLSILLO'};
for(const it of ITEMS)it.st=STL[it.id]||'CARTUCHO DE TRANSFORMACIÓN';
const DUR={vampiro:3,espinas:3,veneno:2,hielo:3,gigante:3,eco:2,trebol:3,resorte:3,turbo:3,over:3,triple:2,corazon:3,lente:3,zapas:3,iman:3,rebote:2,fant:2,rastreo:2,dorado:3,escudo:3};
for(const it of ITEMS)if(it.k==='pas'){it.dur=DUR[it.id];it.d+=' Dura '+it.dur+' cabinas.'}
const JOKE={vampiro:'No bebe sangre. Bebe RAM.',espinas:'Abrazos no recomendados.',veneno:'No lamer. En serio.',hielo:'Huele a polvo de 1991.',gigante:'Ganada en una feria tras 40 intentos.',eco:'Eco... eco... eco...',trebol:'Cuatro hojas. Bueno, tres y un ticket.',resorte:'Boing. Profesional.',torreta:'Leal hasta que se le acaba la pila.',nuke:'NO PRESIONAR. (Presiónalo.)',curita:'Huele a chicle de fresa.',reloj:'Funciona con fichas. Como todo aquí.',aspira:'Lo chupa todo. Menos tus problemas.',turbo:'Nadie supo qué hacía el botón turbo. Ahora sí.',over:'Garantía anulada.',triple:'Tres cables, cero normas de seguridad.',corazon:'Late en 8 bits. Suena a pitido.',lente:'Todo en HD. HD de 1985.',zapas:'Con luces en la suela. Obvio.',iman:'No acercar a tarjetas de crédito.',rebote:'Física de pinball: o sea, ninguna.',fant:'Las balas ya no creen en las paredes.',rastreo:'Las balas trabajan por ti. Como debe ser.',dorado:'Huele a dinero. Y a palomitas.',escudo:'Diseñado por alguien que pateaba máquinas.',bomba:'¡KABOOM! (dicho en voz baja).',refresco:'Sabor: azul.',pausa:'Pausar la vida real no está incluido.'};
for(const it of ITEMS)if(JOKE[it.id])it.d+=' '+JOKE[it.id];
const SYN=[
 {id:'metra',n:'Ametralladora Arcade',req:['turbo','triple'],d:'+35% de cadencia extra.',fx:p=>p.rate*=1.35},
 {id:'espectro',n:'Pinball Espectral',req:['rebote','fant'],d:'Balas con +2 perforación y +1 rebote.',fx:p=>{p.pierce+=2;p.bounce+=1}},
 {id:'misil',n:'Misil Buscador',req:['rastreo','over'],d:'Las balas explotan al impactar.',fx:p=>p.explode=1},
 {id:'nitido',n:'Pantalla Nítida',req:['lente','over'],d:'25% de críticos que hacen x3 de daño.',fx:p=>p.crit+=.25},
 {id:'fiebre',n:'Fiebre de Fichas',req:['iman','dorado'],d:'El combo dura el doble y cada 10 bajas suelta un recurso.',fx:p=>p.comboBonus=1},
 {id:'blindado',n:'Corazón Blindado',req:['corazon','escudo'],d:'El escudo se recarga cada 10 s.',fx:p=>p.shieldRegen=10},
 {id:'nova',n:'Zapatilla Nova',req:['zapas','rebote'],d:'Al rodar disparas un anillo de 8 balas.',fx:p=>p.rollNova=1},
 {id:'escopeta',n:'Escopeta Fantasma',req:['triple','fant'],d:'+2 balas extra que atraviesan.',fx:p=>{p.multi+=2;p.pierce+=1}},
 {id:'racha',n:'Racha Dorada',req:['dorado','zapas'],d:'Rodar a través de balas enemigas las borra y da fichas.',fx:p=>p.grazeF=1},
 {id:'total',n:'Overclock Total',req:['over','turbo','lente'],d:'+2 de daño y balas gigantes.',fx:p=>{p.dmg+=2;p.bigShot=1}},
 {id:'toxico',n:'Misil Tóxico',req:['veneno','rastreo'],d:'El veneno hace el doble de daño.',fx:p=>{p.poison*=2}},
 {id:'glaciar',n:'Rayo Glaciar',req:['hielo','lente'],d:'Los enemigos congelados reciben +40% de daño.',fx:p=>{p.frostDmg=1}},
 {id:'erizo',n:'Erizo Blindado',req:['espinas','escudo'],d:'Anillo de 20 púas y escudo que se recarga cada 15 s.',fx:p=>{p.thornN=20;if(!p.shieldRegen||p.shieldRegen>15)p.shieldRegen=15}},
 {id:'sangre',n:'Overclock Sangriento',req:['vampiro','over'],d:'Te curas cada 15 bajas en vez de 25.',fx:p=>{p.vampN=15}},
 {id:'multieco',n:'Eco Múltiple',req:['eco','triple'],d:'El eco salta el 70% de las veces.',fx:p=>{p.echo=Math.max(p.echo,.7)}},
 {id:'treboles',n:'Lluvia de Tréboles',req:['trebol','dorado'],d:'Los críticos pueden soltar fichas.',fx:p=>{p.critF=1}},
 {id:'patines',n:'Patines Turbo',req:['resorte','zapas'],d:'Rodar atropella enemigos (x2 de daño).',fx:p=>{p.rollHit=1}},
 {id:'feria',n:'Bala de Feria',req:['gigante','over'],d:'+2 de daño extra.',fx:p=>{p.dmg+=2}},
 {id:'tormenta',n:'Tormenta de Hielo',req:['hielo','veneno','eco'],d:'Congelas, envenenas y el eco salta siempre.',fx:p=>{p.echo=1}},
];
const BASE={dmg:2,rate:3,sspd:150,range:.75,multi:1,bounce:0,pierce:0,homing:0,spd:80,luck:1,magnet:0,shield:0,maxhp:6,crit:0,explode:0,shieldRegen:0,rollNova:0,comboBonus:0,bigShot:0,grazeF:0,vamp:0,vampN:25,thorns:0,thornN:10,poison:0,slow:0,echo:0,rollBoost:0,frostDmg:0,rollHit:0,critF:0};
const KLBL={pas:'PASIVO',use:'USABLE',form:'CARTUCHO'};
