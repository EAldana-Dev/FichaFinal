// Guardado persistente (localStorage) y recetas conocidas.

// 3 slots de guardado. El slot 1 usa la clave de siempre, así los guardados viejos siguen ahí.
// El slot activo se recuerda aparte; cambiar de slot recarga la página para arrancar limpio.
const SLOT_KEYS=['fichafinal_v1','fichafinal_v1_s2','fichafinal_v1_s3'],SLOT_KEY='fichafinal_slot';
let SLOT=0;try{SLOT=clamp(parseInt(localStorage.getItem(SLOT_KEY))||0,0,SLOT_KEYS.length-1)}catch(e){}
function freshSave(){return{best:0,known:[],seen:[],syn:[],ach:[]}}
// Limpia datos de fuera (importados o viejos): solo objetos planos, y las listas tienen que ser listas.
function cleanSave(s){if(!s||typeof s!=='object'||Array.isArray(s))return null;const o=Object.assign(freshSave(),s);
 for(const k of ['known','seen','syn','ach'])if(!Array.isArray(o[k]))o[k]=[];return o}
function readSlot(i){try{return cleanSave(JSON.parse(localStorage.getItem(SLOT_KEYS[i])||'null'))}catch(e){return null}}
let SAVE=readSlot(SLOT)||freshSave();
function save(){try{localStorage.setItem(SLOT_KEYS[SLOT],JSON.stringify(SAVE))}catch(e){}}
const known=new Set([...ITEMS.filter(i=>i.known).map(i=>i.id),...SAVE.known]);
function learn(id){if(known.has(id))return false;known.add(id);SAVE.known=[...known];save();Bus.emit('recipeLearned',known.size);return true}
