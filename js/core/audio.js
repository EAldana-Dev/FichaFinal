// Síntesis de sonido (WebAudio), efectos y música chiptune.

// Opciones globales (no dependen del slot): volúmenes, vibración, pausa automática.
const OPT_KEY='fichafinal_opts';
const OPTS=Object.assign({music:true,mv:7,sv:7,vib:true,autoP:true},(()=>{try{const o=JSON.parse(localStorage.getItem(OPT_KEY)||'null');return o&&typeof o==='object'&&!Array.isArray(o)?o:{}}catch(e){return{}}})());
OPTS.mv=clamp(+OPTS.mv||0,0,10);OPTS.sv=clamp(+OPTS.sv||0,0,10);
let AC=null,muted=false,musicOn=OPTS.music!==false,master=null,musG=null,toneBus=null;
function saveOpts(){OPTS.music=musicOn;try{localStorage.setItem(OPT_KEY,JSON.stringify(OPTS))}catch(e){}applyVol()}
function applyVol(){if(!AC)return;master.gain.value=OPTS.sv/10*.5;musG.gain.value=OPTS.mv/10*.5}
function audio(){if(AC)return;try{AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.connect(AC.destination);musG=AC.createGain();musG.connect(AC.destination);applyVol()}catch(e){AC=null}}
// Lo que suene dentro de fn va por el canal de música (su propio volumen).
function asMusic(fn){toneBus=musG;try{fn()}finally{toneBus=null}}
function tone(f,d,type,vol,slide,delay){if(!AC||muted)return;const t=AC.currentTime+(delay||0);const o=AC.createOscillator(),g=AC.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,slide),t+d);g.gain.setValueAtTime(vol||.08,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(toneBus||master);o.start(t);o.stop(t+d+.02)}
function noise(d,vol){if(!AC||muted)return;const b=AC.createBuffer(1,AC.sampleRate*d,AC.sampleRate);const a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);const s=AC.createBufferSource();s.buffer=b;const g=AC.createGain();g.gain.value=vol||.12;s.connect(g);g.connect(toneBus||master);s.start()}
const SFX={
 shot:()=>tone(880,.06,'square',.025,440),
 hit:()=>tone(220,.06,'square',.04,110),
 kill:()=>{tone(520,.08,'square',.05,1040);noise(.12,.06)},
 hurt:()=>{tone(180,.25,'sawtooth',.09,60);noise(.2,.1)},
 pick:()=>tone(1320,.05,'square',.03,1760),
 craft:()=>{[523,659,784,1046].forEach((f,i)=>tone(f,.1,'square',.05,0,i*.07))},
 boom:()=>{noise(.45,.22);tone(120,.4,'sawtooth',.1,30)},
 roll:()=>tone(300,.12,'triangle',.05,600),
 event:()=>{[880,660,880,660].forEach((f,i)=>tone(f,.09,'square',.05,0,i*.1))},
 door:()=>{[392,523,659,784].forEach((f,i)=>tone(f,.12,'triangle',.07,0,i*.09))},
 form:()=>{[262,330,392,523,659,784,1046].forEach((f,i)=>tone(f,.09,'square',.05,0,i*.05))},
 eshot:()=>tone(330,.05,'triangle',.02,200),
};
const BASS=[[0,0,12,0,7,0,10,12],[0,0,12,0,3,5,7,10]],ROOTS=[45,45,41,43];
let step=0,mTimer=0;
function music(dt){if(!AC||muted||!musicOn||state!=='play')return;mTimer-=dt;if(mTimer>0)return;mTimer=.15;asMusic(musicStep)}
function musicStep(){
 const bar=Math.floor(step/8)%4,root=ROOTS[bar],pat=BASS[(bar===3)?1:0];const note=root+pat[step%8];
 tone(440*Math.pow(2,(note-69)/12),.13,'triangle',.06);
 if(step%2===0&&Math.random()<.5){const ar=root+24+pick([0,3,7,12]);tone(440*Math.pow(2,(ar-69)/12),.07,'square',.015)}
 if(step%4===2)noise(.04,.03);
 step++;}
