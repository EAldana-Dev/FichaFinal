// Bestiario: nombres, descripciones, frases y puntos de cada criatura.

const BEST={
 bug:{n:'Bitbicho',d:'Insecto de 8 bits con hambre de cables. Siempre va a por ti.',l:['¡bzzt!','¡ñam, cables!','¡8 BITS DE HAMBRE!']},
 mini:{n:'Fichita',d:'Cría de Fichoso. Pequeña y rabiosa.',l:['¡mamá!','¡pío!']},
 turret:{n:'Torreta Tilt',d:'Gira, dispara en cruz y se queja del ruido.',l:['APUNTANDO...','¡FUEGO!']},
 inv:{n:'Calamarciano',d:'Viene de Nebula Raid. Se toma la invasión muy en serio.',l:['¡RÍNDETE, HUMANO!','¡POR LA FLOTA!']},
 slime:{n:'Fichoso',d:'Una ficha mohosa que nadie quiso. Se divide al morir.',l:['¡INSERTA... A TI!','¡GLUP!']},
 claw:{n:'Garrita',d:'La garra de la grúa. Nunca suelta nada... salvo a ti.',l:['¡TE TENGO!','¡casi!','¡ESTA VEZ SÍ!']},
 ghost:{n:'Lag',d:'Fantasma de una conexión lenta. Atraviesa paredes.',l:['...cargando...','¿me ves?','buffering...']},
 ball:{n:'Bolón',d:'Bola de pinball con mal genio. Rebota sin parar.',l:['¡TILT TILT!','¡BOING!']},
 gold:{n:'Campeón Dorado',d:'Dueño del récord. Huye para que nadie lo supere.',l:['¡NADIE ME GANA!','¡AAA SIEMPRE!']},
 joy:{n:'Joystick Loco',d:'Solo se mueve en 8 direcciones y dispara al frenar.',l:['¡ARRIBA, ABAJO!','¡IZQUIERDA!','¡DIAGONAL!']},
 mimic:{n:'Cabina Mímica',d:'Parece una máquina apagada. No lo es. Muerde.',l:['PRESIONA START','¡GAME OVER!','ÑAM']},
 speaker:{n:'Altavoz Gruñón',d:'Lanza anillos de sonido. Busca el hueco del anillo.',l:['¡BAJA EL VOLUMEN!','¡TUM TUM TUM!']},
 pixelon:{n:'Pixelón',d:'Un píxel muerto que se volvió malo. Al morir explota en balas.',l:['ERROR 404','¡¡GLITCH!!']},
 topo:{n:'Topo Asomón',d:'Viaja bajo el suelo (inmune) y asoma para tirarte tierra.',l:['¿ME BUSCABAS?','¡AQUÍ!','¡NO ME DAS!']},
 ladron:{n:'Niño del Récord',d:'Roba tus recursos del suelo y huye. Atrápalo para recuperarlos.',l:['¡ESTO ES MÍO!','¡JAJA, LENTO!','¡PA MI COLECCIÓN!']},
 bombilla:{n:'Bombilla Fundida',d:'Vuela sin rumbo y explota cuando te alcanza.',l:['¡ZZZT!','¡ADIÓS!','¡ME FUNDO!']},
 worm:{n:'Tiquetero',d:'Una tira infinita de tickets. Solo la cabeza es débil.',l:['¡RIIIIP!','¡2000 TICKETS!']},
 clone:{n:'Eco Glitch',d:'Copia falsa del Glitch-Rey. Un golpe y desaparece.',l:['¿CUÁL SOY?','¡SOY YO!']},
 tecnico:{n:'EL TÉCNICO',d:'Mini-jefe. Lanza llaves boomerang y repara a los enemigos.',l:['¡ESTO LO ARREGLO YO!','¡ARREGLADO!','¿QUIÉN TOCÓ ESTO?']},
 mama:{n:'MAMÁ FICHA',d:'Mini-jefa. Salta, aplasta el suelo y llama a sus fichitas.',l:['¡A COMER, FICHITAS!','¡MIS NIÑOS NO!']},
 peluche:{n:'PELUCHE MALDITO',d:'Mini-jefe. El premio que nadie ganó. Embiste tres veces.',l:['¿ME QUIERES?','¡ABRÁZAME!','¡NADIE ME GANÓ!']},
 disco:{n:'PISTA DISCO',d:'Mini-jefa. El suelo se electrifica al ritmo de la música.',l:['¡SIGUE EL RITMO!','¡1, 2, 3, 4!','¡BAILA!']},
 cambio:{n:'EL CAMBIAFICHAS',d:'Mini-jefe. Escupe monedas que rebotan en las paredes. Y tiene un sobrino ladrón.',l:['¡CAMBIO!']},
 karaoke:{n:'LA KARAOKERA',d:'Mini-jefa. Canta fatal: anillos de notas con un hueco y barridos de letra.',l:['¡TODOS CONMIGO!']},
 expende:{n:'LA EXPENDEDORA',d:'Mini-jefa. Lanza latas que explotan y rocía refresco. Se traga tus monedas.',l:['¡REFRESCO GRATIS!']},
 fotomaton:{n:'EL FOTOMATÓN',d:'Mini-jefe. Cuenta 3, 2, 1... ¡FLASH! Y cada foto se queda disparando.',l:['¡SONRÍE!']},
 operador:{n:'EL OPERADOR NOCTURNO',d:'Jefe. La máquina que manda en el local. Espirales y esbirros.',l:['INSERTA OTRA FICHA','¿CONTINUE? 9...']},
 grua:{n:'LA GRÚA MAYOR',d:'Jefa. Nunca has ganado un peluche y nunca lo harás.',l:['¡TE ELIJO A TI!','¡PREMIO!']},
 pinball:{n:'REY TILT',d:'Jefe. Rebota por la sala dejando balas a su paso.',l:['¡MULTIBALL!','¡JACKPOT!']},
 glitchrey:{n:'GLITCH-REY',d:'Jefe. Se teletransporta y crea copias falsas de sí mismo.',l:['¿CUÁL SOY?','SEGFAULT','¡REINICIANDO!']},
 conserje:{n:'EL CONSERJE',d:'Jefe. El que cerró el arcade. Friega, tira cubos y apaga luces.',l:['¡YA CERRAMOS!','¡NO SE CORRE!','¿QUIÉN DEJÓ ESTO?']},
 campeon:{n:'EL CAMPEÓN CALLEJERO',d:'Jefe. Invicto en Calle Dragón desde 1987. Embiste, salta y lanza bolas de fuego.',l:['¡OTRO RETADOR!']},
 nodriza:{n:'LA NAVE NODRIZA',d:'Jefa. La que manda a los calamarcianos. Lluvia de balas, rayos y abducciones.',l:['¡RÍNDETE, TERRÍCOLA!']},
 ruleta:{n:'LA RULETA DE PREMIOS',d:'Jefa. Gira y te toca lo que te toca: espirales, bombas... o un premio de verdad.',l:['¡GIRA, GIRA!']},
};
BEST.invrow=BEST.inv;
const FUN={
 bug:['¡bzzt! ¿y mi café?','¡SOY BUG, NO ERROR!','¡TENGO 2 HIJOS!','¿esto es el baño?'],
 mini:['¡MAMÁ!','¡SOY PEQUE, NO DÉBIL!','¡pío! digo, ¡glup!'],
 turret:['ME PAGAN POR HORA','¿YO? ¿APUNTAR?','DISPARO, LUEGO EXISTO'],
 inv:['¡RÍNDETE, HUMANO!','MI MAMÁ ME OBLIGÓ','¿Y SI LO HABLAMOS?'],
 slime:['¡INSERTA... A TI!','huelo a moneda vieja','¡ABRÁZAME! (ácido)'],
 claw:['¡TE TENGO!','...casi','NUNCA AGARRO NADA'],
 ghost:['...cargando...','¿qué decías ayer?','ping: 9000'],
 ball:['¡TILT TILT TILT!','¡ESTOY MAREADO!','¡BOING! perdón'],
 gold:['¡NADIE ME GANA!','AAA ES MI NOMBRE','¡AUTÓGRAFOS NO!'],
 joy:['¡ARRIBA, ABAJO!','¡DIAGONAL, BEBÉ!','¡NO TENGO FRENO!'],
 mimic:['PRESIONA START','¡SORPRESA!','SOY MUEBLE. ¡NO!'],
 speaker:['¡BAJA EL VOLUMEN!','¡¡QUÉ!!','¡TUM TUM TUM!'],
 pixelon:['ERROR 404','¡¡GLITCH!!','SOY ARTE MODERNO'],
 topo:['¿ME BUSCABAS?','¡AQUÍ! no, AQUÍ','vivo bajo tierra, ok'],
 ladron:['¡ESTO ES MÍO!','¡JAJA, LENTO!','¡MI MAMÁ ME DEJA!'],
 bombilla:['¡ZZZT!','¡TENGO UNA IDEA!','¡ME FUNDO DE AMOR!'],
 worm:['¡RIIIIP!','¡2000 TICKETS!','SOY UN PREMIO, ¿NO?'],
 clone:['¿CUÁL SOY?','¡SOY EL REAL!','yo no, él'],
 tecnico:['¡ESTO LO ARREGLO YO!','¿QUIÉN TOCÓ ESTO?','COBRO POR HORA'],
 mama:['¡A COMER, FICHITAS!','¡TE CASTIGO!','¡LÁVATE LAS MANOS!'],
 peluche:['¿ME QUIERES?','¡ABRÁZAME FUERTE!','NADIE ME GANÓ :('],
 disco:['¡SIGUE EL RITMO!','¡1, 2, 3, 4!','¡BAILA O MUERE!'],
 operador:['INSERTA OTRA FICHA','¿CONTINUE? 9...','SOY EL JEFE. LITERAL'],
 grua:['¡TE ELIJO A TI!','HOY SÍ AGARRO','¡PREMIO! ...no'],
 pinball:['¡MULTIBALL!','¡JACKPOT!','¡SOY EL REY!'],
 glitchrey:['¿CUÁL SOY?','SEGFAULT','¡MI CORONA ES JPG!'],
 conserje:['¡YA CERRAMOS!','¡NO SE CORRE!','¡SIN ZAPATOS NO!'],
 cambio:['¡CAMBIO!','SOLO ACEPTO EXACTO','¡NO DOY VUELTO!','¡MONEDAS AL PISO!'],
 karaoke:['¡TODOS CONMIGO!','¡ESTA ES DE LOS 80!','¡LA LA LAAAA!','¡OTRA, OTRA!'],
 expende:['¡REFRESCO GRATIS!','SIN CAMBIO, SIN LATA','¡AGÍTAME!','¡OFERTA 2x1!'],
 fotomaton:['¡SONRÍE!','¡SALISTE PARPADEANDO!','¡OTRA, MÁS NATURAL!','¡PATATA!'],
 campeon:['¡OTRO RETADOR!','¡AQUÍ NO HAY CONTINUE!','¡PERFECT!','¡INSERTA TU MIEDO!'],
 nodriza:['¡RÍNDETE, TERRÍCOLA!','¡ABDUCCIÓN GRATIS!','LLEVO 40 AÑOS BAJANDO','¡ESCUADRÓN, ATAQUEN!'],
 ruleta:['¡GIRA, GIRA!','¡TE TOCÓ!','¡LA CASA SIEMPRE GANA!','¡HAGAN SUS APUESTAS!'],
};
for(const k in FUN)BEST[k].l=FUN[k];
BEST.bug.d='Insecto de 8 bits. Come cables. Nadie lo arregló desde 1983.';
BEST.turret.d='Dispara en cruz. Cobra por hora, no por puntería.';
BEST.ghost.d='Fantasma de una conexión lenta. Atraviesa paredes. Y tu paciencia.';
BEST.ladron.d='Roba tus recursos del suelo y huye. Atrápalo y los recuperas.';
BEST.mimic.d='Parece una máquina apagada. No lo es. Muerde. Y juzga.';
BEST.conserje.d='Jefe. El que cerró el arcade. Friega, tira cubos y odia a los niños.';
const PTS={bug:100,mini:50,turret:300,inv:200,invrow:150,slime:250,claw:300,ghost:400,ball:300,gold:5000,joy:300,mimic:500,speaker:400,pixelon:350,topo:450,ladron:1000,bombilla:150,worm:600,clone:100};
const BKEYS=Object.keys(BEST).filter(k=>k!=='invrow');
BEST.dummy={n:'Peluchito',d:'',l:['oye, ¿vas a jugar o qué?','te estoy juzgando :)','qué pantalones más feos','¿te perdiste, campeón?','huelo tu miedo. y tus nachos']};
const DUMMY_HIT=['¿eso fue un disparo?','mi abuela apunta mejor','cosquillas, campeón','ay sí, qué miedo','sigue, me relaja','¿así piensas ganar? lol','qué tierno, lo intentas','no me despeines, idiota','tu mamá craftea mejor','dispara, que me aburro','pegas como peluche','¿y el daño? ¿en casa?','vale, vale... NO.','¿ya? ¿eso es todo?'];
const MINIS=['tecnico','mama','peluche','disco','cambio','karaoke','expende','fotomaton'];
const ESPR={bug:'bug0',mini:'mini',turret:'turret',inv:'inv0',invrow:'inv0',slime:'slime',claw:'claw',ghost:'ghost',ball:'ball',gold:'gold',joy:'joy',mimic:'mimicB',speaker:'speaker',pixelon:'pixelon',topo:'moleE',ladron:'ladron',bombilla:'bombilla',worm:'worm'};
