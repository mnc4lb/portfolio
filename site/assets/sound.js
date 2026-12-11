/* Son discret, 100 % synthétisé (Web Audio) : aucun fichier à charger, aucun droit d'auteur.
   - musique d'ambiance générative présentée en petite playlist (plusieurs « morceaux »),
     lancée au premier geste (règle des navigateurs)
   - pas de son sur les survols ni les clics ordinaires
   - API window.MCS pour la gélule musique du menu (titre, précédent/suivant, lecture/pause, volume)
   - bouton « Son » de l'en-tête (si présent), préférence mémorisée */
(function(){
var AC=window.AudioContext||window.webkitAudioContext;
var btn=document.getElementById('snd'),pan=document.getElementById('sndp'),mb=document.getElementById('sndm'),vol=document.getElementById('sndv'),vo=document.getElementById('sndo'),master=null;
if(!AC)return;
var KEY='snd',SK='snd-ch',VK='snd-v',TK='snd-t';
function get(k,s){try{return (s?sessionStorage:localStorage).getItem(k)}catch(e){return null}}
function set(k,v,s){try{(s?sessionStorage:localStorage).setItem(k,v)}catch(e){}}
var mf=function(m){return 440*Math.pow(2,(m-69)/12)};

/* Morceaux génératifs. Les titres sont provisoires (à choisir par Maxime). */
var TRACKS=[
 {t:'Matin',  ch:[[53,57,60,64],[57,60,64,67],[48,55,59,64],[55,59,62,64]],sc:[69,72,74,76,79,81,84],len:8, lp:820, w:'triangle',pl:[2,3],oct:0},
 {t:'Atelier',ch:[[50,54,57,61],[55,59,62,66],[52,55,59,62],[57,61,64,66]],sc:[74,76,78,81,83,86],     len:6, lp:1100,w:'sine',    pl:[3,4],oct:0},
 {t:'Pluie fine',ch:[[57,60,64,67],[53,57,60,64],[50,53,57,60],[52,55,59,62]],sc:[76,79,81,84,86,88],  len:9, lp:700, w:'triangle',pl:[4,6],oct:0},
 {t:'Nuit',   ch:[[45,52,55,59],[41,48,52,55],[43,50,53,57],[40,47,50,55]],sc:[64,67,69,71,74],         len:12,lp:560, w:'sine',    pl:[1,2],oct:-12}
];
var ti=+get(TK)||0;if(!(ti>=0&&ti<TRACKS.length))ti=0;

var comp=null,want=get(KEY)!=='off',ctx=null,out=null,bus=null,echo=null,sfx=null,started=false,timer=null,nextT=0,ci=+get(SK,1)||0;
var vv=parseInt(get(VK),10);if(isNaN(vv)||vv<0||vv>100)vv=40;
var gv=function(v){return 1.6*Math.pow(v/100,2)};
var subs=[];
function emit(){var s=state();subs.forEach(function(f){try{f(s)}catch(e){}});paint()}
function state(){return{playing:!!(want&&started&&ctx&&ctx.state==='running'),want:want,idx:ti,count:TRACKS.length,title:TRACKS[ti].t,vol:vv}}

function paint(){if(!btn)return;var on=want&&ctx&&ctx.state==='running',mut=!want||vv===0;
  btn.classList.toggle('on',!!want&&vv>0);btn.classList.toggle('wait',want&&!on);btn.classList.toggle('mut',mut);
  if(mb){mb.setAttribute('aria-pressed',want?'true':'false');mb.setAttribute('aria-label',want?'Couper le son':'Activer le son');mb.classList.toggle('mut',!want)}
  if(vol){vol.value=vv;vol.style.setProperty('--p',vv+'%')}if(vo)vo.textContent=vv}
function newBus(){
  var b=ctx.createGain();b.gain.value=0;b.connect(out);
  /* écho doux pour les notes */
  var d=ctx.createDelay(1);d.delayTime.value=.42;var fb=ctx.createGain();fb.gain.value=.35;var lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1800;
  d.connect(lp);lp.connect(fb);fb.connect(d);lp.connect(b);b._echo=d;
  b.gain.setValueAtTime(0,ctx.currentTime);b.gain.linearRampToValueAtTime(.45,ctx.currentTime+1.2);
  return b}
function build(){
  ctx=new AC();
  comp=ctx.createDynamicsCompressor();master=ctx.createGain();master.gain.value=gv(vv);comp.connect(master);master.connect(ctx.destination);
  out=ctx.createGain();out.gain.value=0;out.connect(comp);
  bus=newBus();
  sfx=ctx.createGain();sfx.gain.value=.2;sfx.connect(comp);
}
function voice(f,t,dur,type,peak,dest,att){
  var o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+att);g.gain.setValueAtTime(peak,t+dur-att);g.gain.linearRampToValueAtTime(0,t+dur+att);
  o.connect(g);g.connect(dest);o.start(t);o.stop(t+dur+att+.1);
}
function chord(i,t){
  var T=TRACKS[ti],c=T.ch[i%T.ch.length],b=bus,f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=T.lp;f.connect(b);
  c.forEach(function(m){voice(mf(m+T.oct),t,T.len,T.w,.045,f,3);voice(mf(m+T.oct)*1.004,t,T.len,'sine',.03,f,3.2)});
  voice(mf(c[0]-12+T.oct),t,T.len,'sine',.09,b,2.5);
  /* quelques notes éparses */
  var n=T.pl[0]+Math.floor(Math.random()*(T.pl[1]-T.pl[0]+1));
  for(var k=0;k<n;k++){var nt=t+1+Math.random()*(T.len-2),m=T.sc[Math.floor(Math.random()*T.sc.length)];pluck(mf(m),nt,b)}
}
function pluck(f,t,b){
  var o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=f;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+2.4);
  o.connect(g);g.connect(b);g.connect(b._echo);o.start(t);o.stop(t+2.6);
}
function tick(){
  if(!ctx)return;var t=ctx.currentTime+.05,L=TRACKS[ti].len;
  while(nextT<t+L*.6){if(nextT<t)nextT=t;chord(ci,nextT);ci++;set(SK,ci%4,1);nextT+=L-1.2}
}
function start(){
  if(started||!want)return;
  if(!ctx)build();
  ctx.resume().then(function(){
    if(ctx.state!=='running'){emit();return}
    started=true;nextT=ctx.currentTime+.1;tick();timer=setInterval(tick,1500);
    out.gain.cancelScheduledValues(ctx.currentTime);out.gain.setValueAtTime(out.gain.value,ctx.currentTime);out.gain.linearRampToValueAtTime(.55,ctx.currentTime+4);
    emit();
  }).catch(function(){});
}
function stop(){
  if(!ctx)return;
  out.gain.cancelScheduledValues(ctx.currentTime);out.gain.setValueAtTime(out.gain.value,ctx.currentTime);out.gain.linearRampToValueAtTime(0,ctx.currentTime+.6);
  clearInterval(timer);started=false;
  setTimeout(function(){if(!want&&ctx)ctx.suspend()},700);
}
/* changement de morceau : fondu enchaîné (l'ancien bus s'éteint, un nouveau démarre) */
function go(i){
  ti=(i+TRACKS.length)%TRACKS.length;set(TK,ti);ci=0;
  if(ctx&&started){var old=bus,t=ctx.currentTime;old.gain.cancelScheduledValues(t);old.gain.setValueAtTime(old.gain.value,t);old.gain.linearRampToValueAtTime(0,t+1.2);
    setTimeout(function(){try{old.disconnect()}catch(e){}},14000);bus=newBus();nextT=ctx.currentTime+.15;tick()}
  else if(!want){want=true;set(KEY,'on');if(!ctx)build();else{try{bus.disconnect()}catch(e){}bus=newBus()}started=false;start()}
  emit();
}
/* effets sonores */
function env(f0,f1,dur,type,peak){
  if(!want||!ctx||ctx.state!=='running')return;
  var t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+.005);g.gain.exponentialRampToValueAtTime(.0005,t+dur);
  o.connect(g);g.connect(sfx);o.start(t);o.stop(t+dur+.02);
}
function chime(){env(523,0,1,'sine',.22);setTimeout(function(){env(784,0,1.1,'sine',.17)},110)}

function toggleMute(){
  want=!want;set(KEY,want?'on':'off');
  if(want){started=false;if(!ctx)build();ctx.resume().then(function(){start()}).catch(function(){})}else stop();
  emit();
}
function setVol(v){vv=Math.max(0,Math.min(100,Math.round(v)));set(VK,vv);
  if(master)master.gain.setTargetAtTime(gv(vv),ctx.currentTime,.03);
  if(vv>0&&!want){toggleMute()}else emit()}

/* API pour la gélule musique */
window.MCS={state:state,toggle:toggleMute,next:function(){go(ti+1)},prev:function(){go(ti-1)},setVol:setVol,tracks:TRACKS.map(function(t){return t.t}),
  on:function(f){subs.push(f);f(state())}};

/* bouton « Son » de l'en-tête (ancien réglage, conservé si présent) */
function openP(o){if(!pan)return toggleMute();pan.hidden=!o;btn.setAttribute('aria-expanded',o?'true':'false')}
if(btn)btn.addEventListener('click',function(e){e.stopPropagation();openP(pan.hidden)});
if(mb)mb.addEventListener('click',function(e){e.stopPropagation();toggleMute()});
if(vol)vol.addEventListener('input',function(){setVol(+vol.value)});
if(pan){document.addEventListener('click',function(e){if(!pan.hidden&&!pan.contains(e.target)&&e.target!==btn)openP(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pan.hidden){openP(false);btn.focus()}})}
/* seul le bouton « Me contacter » a un petit son (grave, court, montant), joué dès l'appui pour ne pas être coupé par le changement de page */
function tap(){env(300,420,.14,'sine',.32)}
document.addEventListener('pointerdown',function(e){var a=e.target.closest&&e.target.closest('.tcta,a.btn[href="/contact"]');if(a)tap()},true);
['pointerdown','keydown','touchend'].forEach(function(ev){addEventListener(ev,function f(){if(want&&!started)start();if(started)removeEventListener(ev,f)},{passive:true})});
var ok=document.getElementById('cok');if(ok&&window.MutationObserver)new MutationObserver(function(){if(!ok.hidden)chime()}).observe(ok,{attributes:true,attributeFilter:['hidden']});
document.addEventListener('visibilitychange',function(){if(!ctx||!want)return;if(document.hidden)ctx.suspend();else ctx.resume().then(function(){if(!started)start();emit()})});
/* tentative silencieuse dès le chargement (acceptée si le navigateur l'autorise) */
if(want){build();ctx.resume().then(function(){if(ctx.state==='running')start();else emit()}).catch(emit)}
emit();
})();
