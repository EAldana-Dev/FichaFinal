// Temas de cabina, eventos de sala y jefes por orden de aparición.

const START_TH={n:'EL ÚLTIMO NIVEL',y:'',g:'lobby',fl:'#120a1e',neon:['#ff5fa2','#3ee6e6','#ffd23f'],cab:'#2a1a4a',en:[],dr:'F'};
const THEMES=[
 {n:'NEBULA RAID',y:1981,g:'matamarcianos',fl:'#0d0b26',neon:['#3ee6e6','#ff5fa2','#ffd23f'],cab:'#2a2a6a',en:['inv','bug','turret','bombilla','joy'],dr:'VCKF'},
 {n:'CALLE DRAGÓN',y:1987,g:'beat em up',fl:'#22101a',neon:['#e8364f','#ff8a1f','#f4f1e8'],cab:'#5a1a2a',en:['bug','slime','claw','joy','worm'],dr:'BPRF'},
 {n:'TOPO-MANÍA',y:1976,g:'golpea al topo',fl:'#10200f',neon:['#3bdc6a','#ffd23f','#b5651d'],cab:'#2a4a1a',en:['slime','bug','topo','ladron','ghost'],dr:'TRBF'},
 {n:'GRÚA DE LA SUERTE',y:1992,g:'máquina de premios',fl:'#1a0f2a',neon:['#ff5fa2','#c0c0d8','#3ee6e6'],cab:'#4a2a6a',en:['claw','ball','bug','ladron','mimic'],dr:'TFKP'},
 {n:'PINBALL INFERNO',y:1979,g:'pinball',fl:'#200a08',neon:['#ff8a1f','#ffd23f','#e8364f'],cab:'#6a2a10',en:['ball','turret','slime','speaker','bombilla'],dr:'RVBF'},
 {n:'TURBO RALLY 8',y:1984,g:'carreras',fl:'#0c1618',neon:['#ffd23f','#f4f1e8','#2f7bff'],cab:'#1a3a4a',en:['ball','inv','joy','worm','ladron'],dr:'CKPF'},
 {n:'LABERINTO NEÓN',y:1982,g:'laberinto',fl:'#08081a',neon:['#9b3dff','#2f7bff','#ff5fa2'],cab:'#1a1a4a',en:['ghost','bug','pixelon','mimic','speaker'],dr:'PCVF'},
];
const EVENTS={
 apagon:{n:'¡APAGÓN!',s:'Alguien no pagó la luz'},
 tilt:{n:'¡TILT!',s:'¡Señor, deje de pegarle a la máquina!'},
 lluvia:{n:'¡LLUVIA DE FICHAS!',s:'Llueven fichas. Y bombas. Sobre todo bombas'},
 invasion:{n:'¡INVASIÓN!',s:'Vienen en formación. Muy ordenaditos'},
 glitch:{n:'¡GLITCH!',s:'No es un bug, es una función'},
 turbo:{n:'¡MODO TURBO!',s:'Nadie sabe qué hace. Todo va más rápido'},
 laser:{n:'¡BARRIDO LÁSER!',s:'Busca el hueco o rueda. Muy de los 80'},
 record:{n:'¡NUEVO RÉCORD!',s:'Atrapa al presumido dorado'},
 corto:{n:'¡CORTOCIRCUITO!',s:'El suelo da calambres. Literal'},
};
const EVK=Object.keys(EVENTS);
const BOSSES=['operador','grua','pinball','glitchrey','conserje','campeon','nodriza','ruleta'];
const BOSSN={operador:'EL OPERADOR NOCTURNO',grua:'LA GRÚA MAYOR',pinball:'REY TILT'};
const CRAFT_TH={n:'SALA DE CRAFTEO',y:'',g:'zona segura',fl:'#14060f',neon:['#ffd23f','#ff5fa2','#f4f1e8'],cab:'#3a1030',en:[],dr:'F'};
