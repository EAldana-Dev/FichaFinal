// Textos del juego: frases de Fichi, onomatopeyas, datos reales, intro y final.

const DEATH=['¡Dile a mi madre...!','¡Vuelvo en la secuela!','Merecido.','¡Tenía 3 vidas!','¡NOOO! ...bueno, ok','¡Reportado!','¡Era mi primer día!','¡Mi turno era el próximo!'];
const KO=['¡POW!','¡SPLAT!','¡KAPOW!','¡CRUNCH!','¡PLOF!','¡ZAS!','¡BAM!','¡KA-BLAM!','¡CHOF!','¡PUAJ!'];
const KO_BIG=['¡¡KABOOM!!','¡¡KA-CHING!!','¡¡MEGA-POW!!','¡¡SUPER-SPLAT!!'];
const HIT=['¡PAF!','¡TOC!','¡PUM!','¡ZAP!','¡CLONK!','¡PLAF!','¡PIN!'];
const SHOT={n:['PEW','PIU','PAM','BANG','PEW PEW'],cometa:['PIU','ZIIIP','PEW'],grua:['CLANK','CLIC'],pinball:['BOING','PLINK'],ninja:['SHING','FSST'],bolido:['VRUM','PEW']};
const TRANS=['INSERTA FICHA...','SOPLA EL CARTUCHO...','CALIBRANDO VIOLENCIA...','NO APAGUES LA MÁQUINA','CARGANDO CHISTES...','LIMPIANDO PEGAMENTO...'];
const CLEARS=['Abre el cofre. Es tuyo. Bueno, del local.','Nadie aplaudió. Pero Fichi sí, por dentro.','Arriba te espera la sala de crafteo. Casi siempre.','Cero bajas propias. Bueno, una o dos.'];
const FL={
 start:['¡Hola! Soy Fichi, tu ficha parlante. Sí, hablo. No, no es normal.','Bienvenido dentro de la máquina. El baño está... no hay baño.','Tranquilo, morir aquí es temporal. Creo. Nunca lo pregunté.'],
 hurt:['¡Auch! Eso me dolió a mí. Emocionalmente.','Tip gratis: las balas rojas son malas. De nada.','Rodar existe. Te lo digo con todo mi cariño.','¿Eso fue a propósito? Dime que fue a propósito.'],
 lowhp:['Te queda poca vida. Lo digo porque yo soy de metal y tú no.','Craftea un refresco antes de que te crafteen una lápida.','Si mueres, ¿me quedo tus cosas? Pregunto por un amigo.'],
 craft:['¡Lo hiciste tú solito! Con basura del suelo, pero tú solito.','Ingeniería de primer nivel. Nivel 1. Del juego.','Eso es arte. Arte reciclado, pero arte.'],
 gone:['Se rompió. Como todo en este local, la verdad.','Hecho en 1987. ¿Qué esperabas, amor eterno?','Garantía: cero días. Bienvenido al arcade.'],
 syn:['¡SINERGIA! Palabra de oficina, pero aquí sí mola.','¡Combinaste cosas! Ya eres oficialmente ingeniero.'],
 combo:['¡Combo! Mi mamá estaría orgullosa. Mi mamá es una alcancía.','¡Para! ¡No, no pares! ¡Sigue!','Esto ya es violencia artística.'],
 boss:['Ese es el jefe. Tiene mucha vida y cero terapia.','Respira. Dispara. Rueda. Llora después.','Yo me quedo en tu bolsillo. Muy valiente todo.'],
 mini:['Ahí viene alguien con mucha vida y poca autoestima.','Un mini-jefe. Como un jefe, pero con complejo.'],
 clear:['¡Limpio! Bueno, de enemigos. El suelo da asco.','Otra cabina. Ya casi... no. Esto es infinito.','Yo lo habría hecho igual. Bueno, no tengo brazos.'],
 craftroom:['La sala de crafteo. Huele a soldadura y nachos de 1994.','Mira qué luces. Alguien gastó todo el presupuesto aquí.','Organízate. Planea. O improvisa y llora, tú decides.'],
 idle:['¿Vas a disparar o lo hablamos con un café?','Yo esperaba más acción, sinceramente.','Los enemigos no se matan solos. Bueno, la Bombilla sí.'],
 thief:['¡Ese niño se lleva NUESTRAS cosas! ¡Persíguelo!','¡LADRÓN! Bueno, tú también recoges cosas del suelo.'],
 apagon:['¿Quién apagó la luz? No veo. Bueno, nunca vi: soy una ficha.'],
 tilt:['¡Señor, deje de pegarle a la máquina! ¡Estamos DENTRO!'],
 lluvia:['¡Están lloviendo mis primos! Y bombas. Sobre todo bombas.'],
 invasion:['Los Calamarcianos. Son muy pesados en las fiestas.'],
 glitch:['No es un bug, es una función. Bueno, sí es un bug.'],
 turbo:['¡MODO TURBO! Nadie sabe qué hace el botón turbo. Nadie.'],
 laser:['Láseres. Clásico. Muy de los 80. Rueda, campeón.'],
 record:['¡Atrapa a ese presumido dorado! Tiene premio. Y ego.'],
 corto:['El suelo da calambres. Como mi ex, una tragaperras.'],
 death:['Bueno, fue bonito. Inserta otra ficha. A mí no, a otra.','¿Ya? Me estaba encariñando. Mentira. Otra vez.','Moriste. Con estilo. Bueno, sin estilo. Pero moriste.','Te voy a extrañar. Unos tres segundos. Venga, otra.'],
};
const TIPS=[
 '1971: Computer Space fue la primera máquina arcade comercial.',
 "1972: el Pong de la taberna Andy Capp's se averió de tantas monedas.",
 '1978: dicen que Space Invaders agotó las monedas de 100 yenes en Japón.',
 '1981: Twin Galaxies abrió en Ottumwa, Iowa, y llevó los récords mundiales.',
 'Funspot (New Hampshire) presume de ser el arcade más grande del mundo.',
 'Galloping Ghost (Illinois) tiene cientos de máquinas en juego libre.',
 'En Akihabara, los game centers ocupan edificios de varios pisos.',
 'Las tablas de récords solo guardaban tres iniciales. AAA siempre gana.',
 'Las fichas evitaban monedas extranjeras... y que contaras lo gastado.',
];
const END=['Las máquinas se apagaron una a una.','El zumbido del local, por fin, se calló.','La puerta trasera daba a un callejón.','Afuera olía a lluvia y a pan recién hecho.','Eran las 6:14 de la mañana.','En tu bolsillo había una ficha vieja.','No hablaba. Pero juraste que te guiñó un ojo.'];
const LORE=['El Último Nivel cerró su cortina a las 23:58. Esto es lo que dicen las máquinas de sus abuelas:',...TIPS];
const INTRO=['Noche de cierre en El Último Nivel.','El conserje gritó: ¡YA CERRAMOS!','Tú no lo oíste: llevabas 6 horas','en la misma máquina. Sin parpadear.','A las 00:00, la pantalla te tragó.','Una ficha te habló: Hola, soy Fichi.','Vamos a morir mucho. Con estilo.','Sobrevive. Craftea. Transfórmate.'];
