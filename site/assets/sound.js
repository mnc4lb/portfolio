/* Son discret, 100 % synthétisé (Web Audio) : aucun fichier à charger.
   - musique d'ambiance générative, lancée au premier geste (règle des navigateurs)
   - petits sons sur survol / clic / envoi du formulaire
   - bouton « Son » dans l'en-tête, préférence mémorisée */
(function(){
var AC=window.AudioContext||window.webkitAudioContext;
var btn=document.getElementById('snd'),pan=document.getElementById('sndp'),mb=document.getElementById('sndm'),vol=document.getElementById('sndv'),vo=document.getElementById('sndo'),master=null;
if(!AC||!btn)return;
var KEY='snd',SK='snd-ch',VK='snd-v';
function get(k,s){try{return (s?sessionStorage:localStorage).getItem(k)}catch(e){return null}}
function set(k,v,s){try{(s?sessionStorage:localStorage).setItem(k,v)}catch(e){}}
var comp=null,want=get(KEY)!=='off',ctx=null,out=null,mus=null,sfx=null,started=false,timer=null,nextT=0,ci=+get(SK,1)||0;
var vv=parseInt(get(VK),10);if(isNaN(vv)||vv<0||vv>100)vv=40;
var gv=function(v){return 1.6*Math.pow(v/100,2)};
var fine=matchMedia('(pointer:fine)').matches;
var mf=function(m){return 440*Math.pow(2,(m-69)/12)};
/* progression douce, 8 s par accord */
var CH=[[53,57,60,64],[57,60,64,67],[48,55,59,64],[55,59,62,64]],PENT=[69,72,74,76,79,81,84],LEN=8;

function paint(){var on=want&&ctx&&ctx.state==='running',mut=!want||vv===0;
  btn.classList.toggle('on',!!want&&vv>0);btn.classList.toggle('wait',want&&!on);btn.classList.toggle('mut',mut);
  if(mb){mb.setAttribute('aria-pressed',want?'true':'false');mb.setAttribute('aria-label',want?'Couper le son':'Activer le son');mb.classList.toggle('mut',!want)}
  if(vol){vol.value=vv;vol.style.setProperty('--p',vv+'%')}if(vo)vo.textContent=vv}
function build(){
  ctx=new AC();
  comp=ctx.createDynamicsCompressor();master=ctx.createGain();master.gain.value=gv(vv);comp.connect(master);master.connect(ctx.destination);
  out=ctx.createGain();out.gain.value=0;out.connect(comp);
  mus=ctx.createGain();mus.gain.value=.45;mus.connect(out);
  sfx=ctx.createGain();sfx.gain.value=.2;sfx.connect(comp);
  /* écho doux pour les notes */
  var d=ctx.createDelay(1);d.delayTime.value=.42;var fb=ctx.createGain();fb.gain.value=.35;var lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1800;
  d.connect(lp);lp.connect(fb);fb.connect(d);lp.connect(mus);mus._echo=d;
}
function voice(f,t,dur,type,peak,dest,att){
  var o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+att);g.gain.setValueAtTime(peak,t+dur-att);g.gain.linearRampToValueAtTime(0,t+dur+att);
  o.connect(g);g.connect(dest);o.start(t);o.stop(t+dur+att+.1);
}
function chord(i,t){
  var c=CH[i%CH.length],f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=820;f.connect(mus);
  c.forEach(function(m,k){voice(mf(m),t,LEN,'triangle',.045,f,3);voice(mf(m)*1.004,t,LEN,'sine',.03,f,3.2)});
  voice(mf(c[0]-12),t,LEN,'sine',.09,mus,2.5);
  /* quelques notes éparses */
  var n=2+Math.floor(Math.random()*2);
  for(var k=0;k<n;k++){var nt=t+1+Math.random()*(LEN-2),m=PENT[Math.floor(Math.random()*PENT.length)];pluck(mf(m),nt)}
}
function pluck(f,t){
  var o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=f;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+2.4);
  o.connect(g);g.connect(mus);g.connect(mus._echo);o.start(t);o.stop(t+2.6);
}
function tick(){
  if(!ctx)return;var t=ctx.currentTime+.05;
  while(nextT<t+LEN*.6){if(nextT<t)nextT=t;chord(ci,nextT);ci++;set(SK,ci%CH.length,1);nextT+=LEN-1.2}
}
function start(){
  if(started||!want)return;
  if(!ctx)build();
  ctx.resume().then(function(){
    if(ctx.state!=='running'){paint();return}
    started=true;nextT=ctx.currentTime+.1;tick();timer=setInterval(tick,1500);
    out.gain.cancelScheduledValues(ctx.currentTime);out.gain.setValueAtTime(out.gain.value,ctx.currentTime);out.gain.linearRampToValueAtTime(.55,ctx.currentTime+4);
    paint();
  }).catch(function(){});
}
function stop(){
  if(!ctx)return;
  out.gain.cancelScheduledValues(ctx.currentTime);out.gain.setValueAtTime(out.gain.value,ctx.currentTime);out.gain.linearRampToValueAtTime(0,ctx.currentTime+.6);
  clearInterval(timer);started=false;
  setTimeout(function(){if(!want&&ctx)ctx.suspend()},700);
}
/* effets sonores */
function env(f0,f1,dur,type,peak){
  if(!want||!ctx||ctx.state!=='running')return;
  var t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+.005);g.gain.exponentialRampToValueAtTime(.0005,t+dur);
  o.connect(g);g.connect(sfx);o.start(t);o.stop(t+dur+.02);
}
var lastH=0,lastEl=null;
function hover(){var n=performance.now();if(n-lastH<90)return;lastH=n;env(1900+Math.random()*250,2300,.05,'sine',.07)}
function chime(){env(523,0,1,'sine',.22);setTimeout(function(){env(784,0,1.1,'sine',.17)},110)}

function toggleMute(){
  want=!want;set(KEY,want?'on':'off');
  if(want){started=false;if(!ctx)build();ctx.resume().then(function(){start();setTimeout(chime,60)}).catch(function(){})}else stop();
  paint();
}
function openP(o){if(!pan)return toggleMute();pan.hidden=!o;btn.setAttribute('aria-expanded',o?'true':'false')}
btn.addEventListener('click',function(e){e.stopPropagation();openP(pan.hidden)});
if(mb)mb.addEventListener('click',function(e){e.stopPropagation();toggleMute()});
if(vol)vol.addEventListener('input',function(){
  vv=+vol.value;set(VK,vv);
  if(master)master.gain.setTargetAtTime(gv(vv),ctx.currentTime,.03);
  if(vv>0&&!want){toggleMute()}else paint();
});
if(pan){document.addEventListener('click',function(e){if(!pan.hidden&&!pan.contains(e.target)&&e.target!==btn)openP(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pan.hidden){openP(false);btn.focus()}})}
/* seul le bouton « Me contacter » a un petit son (grave, court, montant), joué dès l'appui pour ne pas être coupé par le changement de page */
function tap(){env(300,420,.14,'sine',.32)}
document.addEventListener('pointerdown',function(e){var a=e.target.closest&&e.target.closest('.tcta,a.btn[href="/contact"]');if(a)tap()},true);
/* pas de son sur les survols ni les clics ordinaires : seulement la musique, le bouton Son et l'envoi du formulaire */
['pointerdown','keydown','touchend'].forEach(function(ev){addEventListener(ev,function f(){if(want&&!started)start();if(started)removeEventListener(ev,f)},{passive:true})});
var ok=document.getElementById('cok');if(ok&&window.MutationObserver)new MutationObserver(function(){if(!ok.hidden)chime()}).observe(ok,{attributes:true,attributeFilter:['hidden']});
document.addEventListener('visibilitychange',function(){if(!ctx||!want)return;if(document.hidden)ctx.suspend();else ctx.resume().then(function(){if(!started)start()})});
/* tentative silencieuse dès le chargement (acceptée si le navigateur l'autorise) */
if(want){build();ctx.resume().then(function(){if(ctx.state==='running')start();else paint()}).catch(paint)}
paint();
})();
