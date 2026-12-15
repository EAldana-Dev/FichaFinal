// Puntos de extensión del juego.
// El núcleo (js/game, js/ui) consulta estos registros y emite eventos; los módulos opcionales
// (js/features: logros, minijuegos, sala final, final) se enchufan aquí sin que el núcleo los conozca.
// Para añadir un jefe, un enemigo, un tipo de sala o una pantalla nueva NO hace falta tocar el núcleo.

// ---- Bus de eventos
// Bus.on('evento', fn) escucha; Bus.emit('evento', ...datos) avisa.
// emit() devuelve true si algún oyente devolvió true, que significa "ya me encargo yo".
//
// Eventos que emite el núcleo:
//  score(score)          cambió la puntuación        kill(e)            murió un enemigo (true = lo gestiono yo)
//  combo(n)              el combo subió               creatureSeen(n)    nueva criatura en el bestiario (n vistas)
//  synergy(ids)          se activaron sinergias       recipeLearned(n)   receta nueva (n conocidas)
//  crafted(item)         se creó un objeto            transform(id)      el jugador usó un cartucho
//  roomEnter(room)       se generó una sala           roomClear(room)    se superó una cabina
//  dummyHit()            golpe a Peluchito            playerDied()       game over
//  lobbyEnter()          el lobby prepara diálogos    lobbyUpdate()      frame en el lobby (true = salimos)
//  lobbyDraw()           dibujar extras del lobby     tick(dt)           frame de juego
//  overlay(dt)           dibujar encima de todo       boot()             el juego terminó de cargar
//  input(dt)             inicio de cada frame, antes de update (lo usa el mando)
const Bus={
 _h:{},
 on(evt,fn){(this._h[evt]=this._h[evt]||[]).push(fn)},
 emit(evt,...args){let handled=false;for(const fn of this._h[evt]||[])if(fn(...args)===true)handled=true;return handled}
};

// ---- Tipos de sala especiales (los de combate y jefe son el comportamiento por defecto)
// ROOM_TYPES[tipo] = {
//  theme            tema visual (colores, nombre)          label      texto del HUD en vez de "CAB #n"
//  layout(g)        coloca obstáculos en la rejilla         start()    prepara la sala al entrar
//  update(dt)       lógica propia de la sala                drawFloor()/drawTop()  dibujo bajo/sobre los actores
//  leadsToNext      al salir se pasa a la cabina n+1        onExit()   sustituye a la puerta normal
//  replacesCraft(room)  si devuelve true, aparece en lugar de la sala de crafteo
//  noRecord         morir aquí no cuenta para el récord     deadLabel  texto de la pantalla de game over
//  deathLines()     frases de Fichi tras morir aquí
// }
const ROOM_TYPES={};

// ---- IA de enemigos: ENEMY_AI[tipo](e, dt, a, m)  (a = ángulo hacia el jugador, m = multiplicador de velocidad)
const ENEMY_AI={};

// ---- Jefes: BOSS_AI[tipo](b, dt, a, rage)  y  BOSS_DRAW[tipo](b, x, y, C)  (C(color) lo vuelve blanco al recibir daño)
const BOSS_AI={},BOSS_DRAW={};

// ---- Balas enemigas con dibujo propio: EBULLET_DRAW[kind](b, x, y)  (b.kind en la bala)
const EBULLET_DRAW={};

// ---- Pantallas completas: SCREENS[estado] = {draw(), key(k), update?(dt), hover?(), click?()}  (sin click(), un clic cuenta como ENTER)
const SCREENS={};

// ---- Entradas extra del menú principal: funciones que devuelven [texto, acción]
const MENU_EXTRAS=[];
