(function(){
var R=document.documentElement;
function $(s,c){return (c||document).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))}
var fine=matchMedia('(pointer:fine)').matches;
var clamp=function(v,a,b){return Math.min(b,Math.max(a,v))};
var lerp=function(a,b,t){return a+(b-a)*t};
var lvl=+R.dataset.lvl||0;

/* ---------- découpe du texte ---------- */
$$('.wd').forEach(function(w,wi){
  var t=w.textContent;w.textContent='';
  Array.prototype.forEach.call(t,function(c,i){var s=document.createElement('span');s.className='ch';s.textContent=c;s.style.setProperty('--i',i+wi*7);w.appendChild(s)});
});
function splitWords(node,ctr){
  Array.prototype.slice.call(node.childNodes).forEach(function(ch){
    if(ch.nodeType===3){
      var frag=document.createDocumentFragment();
      ch.textContent.split(/(\s+)/).forEach(function(part){
        if(!part)return;
        if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(' '));return}
        var wm=document.createElement('span');wm.className='wm';
        var wi=document.createElement('span');wi.className='wi';wi.textContent=part;wi.style.setProperty('--i',ctr.i++);
        wm.appendChild(wi);frag.appendChild(wm);
      });
      ch.parentNode.replaceChild(frag,ch);
    }else if(ch.nodeType===1){splitWords(ch,ctr)}
  });
}
$$('.split').forEach(function(h){h.setAttribute('aria-label',h.textContent.replace(/\s+/g,' ').trim());splitWords(h,{i:0});$$('.wm',h).forEach(function(n){n.setAttribute('aria-hidden','true')})});

/* ---------- compteurs ---------- */
function countUp(n){
  if(lvl<1)return;
  var to=+n.dataset.to,suf=n.dataset.suf||'',cu=$('.cu',n),t0=performance.now(),D=1300;
  (function step(t){var p=clamp((t-t0)/D,0,1),e=1-Math.pow(1-p,3);cu.textContent=Math.round(to*e)+suf;if(p<1)requestAnimationFrame(step)})(t0);
}

/* ---------- apparitions au scroll ---------- */
var io=null,targets=$$('[data-r],.split,.num');
if('IntersectionObserver' in window){
  io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');if(e.target.classList.contains('num'))countUp(e.target);io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  targets.forEach(function(el){io.observe(el)});
}else{targets.forEach(function(el){el.classList.add('in')})}
requestAnimationFrame(function(){R.classList.add('ready')});

/* ---------- aimantation légère des boutons (4 px max) ---------- */
var mx=innerWidth/2,my=innerHeight/2,mags=$$('[data-mag]');
if(lvl>=2&&fine&&mags.length){
  addEventListener('pointermove',function(e){
    mx=e.clientX;my=e.clientY;
    mags.forEach(function(m){
      var r=m.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=mx-cx,dy=my-cy,d=Math.hypot(dx,dy),R0=Math.max(r.width,r.height)*.55;
      if(d<R0){var ox=clamp(dx*.07,-4,4),oy=clamp(dy*.07,-4,4);m.style.translate=ox+'px '+oy+'px'}else{m.style.translate=''}
    });
  },{passive:true});
}

/* ---------- barre, bandeau, plaques ---------- */
var bar=$('#bar'),topbar=$('#topbar'),plates=$('#plates'),steps=$('.steps');
var apS=$$('#apr2 .step'),hv=[0,0,0,0],hl=0,apR=$('#apr2');
function setHl(n){hl=n;[plates,apR].forEach(function(el){if(!el)return;if(n)el.setAttribute('data-hl',n);else el.removeAttribute('data-hl')})}
apS.forEach(function(st){var n=+st.getAttribute('data-n');
  st.addEventListener('mouseenter',function(){if(fine)setHl(n)});st.addEventListener('mouseleave',function(){if(fine)setHl(0)});});
if(!fine&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)setHl(+e.target.getAttribute('data-n'))})},{rootMargin:'-42% 0px -42% 0px'});apS.forEach(function(st){io.observe(st)})}

/* ---------- projets de l'accueil : pellicule ---------- */
(function(){
var sx=$('#projets.sx');if(!sx)return;
var bgs=$$('.sx-bg',sx),pjs=$$('.sx-pj',sx),ths=$$('.sx-th',sx),dts=$$('.sx-dot',sx),pp=$('.sx-pp',sx),N=bgs.length,DUR=7000,cur=0,timer=null,paused=matchMedia('(prefers-reduced-motion:reduce)').matches,vis=false;
function show(i){
  var prev=cur;cur=(i+N)%N;
  bgs.forEach(function(b,k){b.classList.toggle('was',k===prev&&prev!==cur);b.classList.toggle('on',k===cur)});
  pjs.forEach(function(a,k){a.classList.toggle('on',k===cur);$('.sx-cta',a).tabIndex=k===cur?0:-1});
  ths.concat(dts).forEach(function(b,k){if(k%N===cur)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
  schedule();
}
function schedule(){clearTimeout(timer);sx.style.setProperty('--dur',DUR+'ms');if(!paused&&vis)timer=setTimeout(function(){show(cur+1)},DUR)}
function setPause(p){paused=p;sx.classList.toggle('paused',p);pp.setAttribute('aria-label',p?'Reprendre le défilement automatique':'Mettre en pause le défilement automatique');
  pp.innerHTML=p?'<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z"/></svg>':'<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1" width="3" height="10"/><rect x="7" y="1" width="3" height="10"/></svg>';
  if(p)clearTimeout(timer);else schedule()}
sx.addEventListener('click',function(e){var g=e.target.closest('[data-go]');if(g)show(+g.dataset.go);if(e.target.closest('.sx-pp'))setPause(!paused)});
addEventListener('keydown',function(e){if(!vis||e.target.closest('input,textarea,select'))return;if(e.key==='ArrowRight'){show(cur+1)}else if(e.key==='ArrowLeft'){show(cur-1)}});
var x0=null;sx.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
sx.addEventListener('touchend',function(e){if(x0==null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(cur+(d<0?1:-1));x0=null});
if('IntersectionObserver' in window){new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)schedule();else clearTimeout(timer)},{threshold:.35}).observe(sx)}else{vis=true}
document.addEventListener('visibilitychange',function(){if(document.hidden)clearTimeout(timer);else schedule()});
if(paused)setPause(true);show(0);
})();

/* ---------- barre de progression, barre du haut, plaques de l'approche ---------- */
var nx=0,pz=0;
if(fine){addEventListener('pointermove',function(e){nx=e.clientX/innerWidth-.5},{passive:true})}
function frame(){
  var y=scrollY,H=document.documentElement.scrollHeight-innerHeight;
  if(bar)bar.style.transform='scaleX('+(H>0?y/H:0)+')';
  topbar.classList.toggle('sc',y>8);
  var dy=y-(window._ly||0);if(Math.abs(dy)>4){topbar.classList.toggle('hide',dy>0&&y>120&&!topbar.contains(document.activeElement));window._ly=y}
  if(plates&&steps){
    var r=steps.getBoundingClientRect(),sp=clamp((innerHeight-r.top)/(r.height+innerHeight*.3),0,1);
    plates.style.setProperty('--g',(lvl>=2?lerp(6,92,clamp((sp-.18)/.34,0,1)):85)+'px');
    pz=lerp(pz,(lvl>=2&&fine)?nx*16:0,.08);plates.style.setProperty('--pz',pz+'deg');
    var tt=lvl>=2?clamp((sp-.2)/.4,0,1):1;
    for(var k=0;k<apS.length-1;k++)apS[k].style.setProperty('--f',clamp(tt*(apS.length-1)-k,0,1).toFixed(3));
    for(var q=1;q<=3;q++){hv[q]=lvl>=1?lerp(hv[q],hl===q?30:0,.14):0;plates.style.setProperty('--h'+q,hv[q].toFixed(1)+'px')}
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* ---------- formulaire de contact (Web3Forms) ---------- */
var form=$('#cform');
if(form){
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var btn=$('button[type=submit]',form),ok=$('#cok'),err=$('#cerr');
    btn.disabled=true;err.hidden=true;ok.hidden=true;
    var data={};new FormData(form).forEach(function(v,k){data[k]=v});
    if(!data.access_key||data.access_key.indexOf('VOTRE_')===0){err.hidden=false;btn.disabled=false;return}
    fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)})
      .then(function(r){return r.json()})
      .then(function(r){if(!r.success)throw 0;form.reset();form.classList.add('done');ok.hidden=false;ok.focus()})
      .catch(function(){err.hidden=false})
      .then(function(){btn.disabled=false});
  });
}
})();

document.querySelectorAll('.bab input').forEach(function(i){var b=i.parentNode;function u(){b.style.setProperty('--p',i.value+'%')}i.addEventListener('input',u);u()});
/* prototype Figma : fenêtre intégrée (écrans larges) ; sur mobile, ouverture directe dans Figma */
(function(){var d=document.getElementById('protod');if(!d||!d.showModal)return;
var f=document.getElementById('protof'),t=document.getElementById('protot'),o=document.getElementById('protoo');
function close(){d.close()}
d.addEventListener('close',function(){f.removeAttribute('src')});
document.getElementById('protox').addEventListener('click',close);
d.addEventListener('click',function(e){if(e.target===d)close()});
document.querySelectorAll('[data-proto]').forEach(function(a){a.addEventListener('click',function(e){
  if(innerWidth<700)return;e.preventDefault();var u=a.getAttribute('data-proto');
  t.textContent='Prototype — '+a.getAttribute('data-name');o.href=u;
  f.src='https://www.figma.com/embed?embed_host=share&url='+encodeURIComponent(u);d.showModal();
})});
})();

/* sous-menu Projets : bascule interface / design produit (hash #design-produit) */
(function(){
  var tabs=[].slice.call(document.querySelectorAll('.ptabs [data-tab]'));
  if(!tabs.length) return;
  var panels=[].slice.call(document.querySelectorAll('[data-panel]'));
  document.documentElement.classList.add('tabs');
  function show(k,push){
    tabs.forEach(function(t){t.setAttribute('aria-selected',String(t.dataset.tab===k))});
    panels.forEach(function(p){p.hidden=p.dataset.panel!==k});
    if(push){try{history.replaceState(null,'',k==='produit'?'#design-produit':location.pathname)}catch(e){}}
  }
  tabs.forEach(function(t){t.addEventListener('click',function(){show(t.dataset.tab,true)})});
  function fromHash(){show(location.hash==='#design-produit'?'produit':'digital',false)}
  window.addEventListener('hashchange',fromHash); fromHash();
})();

/* ---------- carrousels des études de cas ---------- */
(function(){
  document.querySelectorAll('.cs-nav').forEach(function(nav){
    var tr=document.getElementById(nav.getAttribute('data-for'));if(!tr)return;
    var prev=nav.querySelector('[data-dir="-1"]'),next=nav.querySelector('[data-dir="1"]'),cnt=nav.querySelector('.cs-c');
    var items=tr.querySelectorAll('.cs-i');
    function upd(){
      var max=tr.scrollWidth-tr.clientWidth-2;
      prev.disabled=tr.scrollLeft<=2;next.disabled=tr.scrollLeft>=max;
      var idx=0,best=1e9,l=tr.getBoundingClientRect().left;
      items.forEach(function(it,i){var d=Math.abs(it.getBoundingClientRect().left-l-parseFloat(getComputedStyle(tr).paddingLeft||0));if(d<best){best=d;idx=i}});
      if(tr.scrollLeft>=max)idx=items.length-1;
      cnt.textContent=(idx+1)+' / '+items.length;
    }
    function go(d){var it=items[0],step=(it?it.getBoundingClientRect().width:300)+24;tr.scrollBy({left:d*Math.max(step,tr.clientWidth*.6)})}
    prev.addEventListener('click',function(){go(-1)});next.addEventListener('click',function(){go(1)});
    tr.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();setTimeout(upd,600);
    /* glisser à la souris */
    var down=false,sx=0,sl=0,moved=false;
    tr.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;moved=false;sx=e.clientX;sl=tr.scrollLeft});
    tr.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;if(Math.abs(dx)>4){moved=true;tr.classList.add('drag')}if(moved)tr.scrollLeft=sl-dx});
    ['pointerup','pointerleave','pointercancel'].forEach(function(t){tr.addEventListener(t,function(){down=false;tr.classList.remove('drag')})});
  });
})();

/* formulaire par etapes + copie d'email */
(function(){
var f=document.getElementById('cform');
if(f&&f.classList.contains('wz')){
  var S=[].slice.call(f.querySelectorAll('.wz-s')),k=0,n=document.getElementById('wzn'),bars=f.querySelectorAll('.wz-bar i'),
      back=f.querySelector('.wz-back'),next=f.querySelector('.wz-next'),send=f.querySelector('.wz-send'),er=document.getElementById('wze'),msg=document.getElementById('wzmsg'),t=0;
  function show(j){
    k=j;er.hidden=true;
    S.forEach(function(s,i){s.hidden=i!==j});
    n.textContent='Question '+(j+1)+' sur '+S.length;
    bars.forEach(function(b,i){b.classList.toggle('on',i<=j)});
    back.hidden=j===0;next.hidden=j===S.length-1;send.hidden=j!==S.length-1;
    var el=S[j].querySelector('input[type=text],input[type=email],textarea');if(el&&j>0)el.focus({preventScroll:true});
  }
  function ok(j){
    var s=S[j],r=s.querySelectorAll('input[type=radio]');
    if(r.length){if(!s.querySelector('input:checked')){er.textContent='Choisissez une réponse pour continuer.';er.hidden=false;return false}return true}
    var good=true;[].forEach.call(s.querySelectorAll('input[required]'),function(i){
      var v=i.value.trim();if(!v||!i.checkValidity()){i.classList.add('bad');good=false}else i.classList.remove('bad')});
    if(!good){er.textContent='Renseignez votre nom et une adresse email valide.';er.hidden=false}
    return good;
  }
  function go(){if(ok(k)&&k<S.length-1)show(k+1)}
  function sync(){
    var g=function(nm){var c=f.querySelector('input[name='+nm+']:checked');return c?c.value:'—'},d=f.querySelector('textarea[name=details]');
    msg.value='Besoin : '+g('besoin')+'\nStructure : '+g('structure')+'\nDémarrage : '+g('delai')+'\n\n'+(d&&d.value.trim()?d.value.trim():'(pas de précision)');
  }
  next.addEventListener('click',go);
  back.addEventListener('click',function(){if(k>0)show(k-1)});
  f.addEventListener('change',function(e){
    sync();er.hidden=true;
    if(e.target.type==='radio'&&k<S.length-1){clearTimeout(t);t=setTimeout(function(){if(S[k].contains(e.target))go()},320)}
  });
  f.addEventListener('input',function(e){sync();if(e.target.classList)e.target.classList.remove('bad')});
  f.addEventListener('keydown',function(e){
    if(e.key==='Enter'&&e.target.tagName==='INPUT'&&e.target.type!=='radio'){e.preventDefault();if(k<S.length-1)go();else send.click()}
  });
  f.addEventListener('submit',function(){sync()},true);
  sync();
}
[].forEach.call(document.querySelectorAll('[data-copy]'),function(b){
  b.addEventListener('click',function(){
    var v=b.getAttribute('data-copy'),old=b.textContent;
    function done(){b.textContent='Copié ✓';b.classList.add('ok2');setTimeout(function(){b.textContent=old;b.classList.remove('ok2')},1800)}
    try{navigator.clipboard.writeText(v).then(done,function(){})}catch(e){}
  });
});
})();

/* sliders d'avis : défilement horizontal, boutons précédent / suivant */
(function(){document.querySelectorAll('[data-slider]').forEach(function(sl){
  var t=sl.querySelector('.rvs-t'),pv=sl.querySelector('.prev'),nx=sl.querySelector('.next');if(!t)return;
  function step(){var c=t.querySelector('.rv');return c?c.getBoundingClientRect().width+16:300}
  function upd(){var max=t.scrollWidth-t.clientWidth-2;pv.disabled=t.scrollLeft<=2;nx.disabled=t.scrollLeft>=max;t.classList.toggle('end',t.scrollLeft>=max)}
  pv.addEventListener('click',function(){t.scrollBy({left:-step(),behavior:'smooth'})});
  nx.addEventListener('click',function(){t.scrollBy({left:step(),behavior:'smooth'})});
  t.addEventListener('scroll',function(){requestAnimationFrame(upd)},{passive:true});
  t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();nx.click()}else if(e.key==='ArrowLeft'){e.preventDefault();pv.click()}});
  addEventListener('resize',upd);upd();
})})();
/* Transitions de la home : desktop uniquement, sans animation si mouvement réduit */
(function(){
  var S=function(s){return document.querySelector(s)},m=S('.moi'),en=S('.ens'),st=S('.steps'),dp=S('.dpt'),pr=S('.proof');
  if(!(m&&en&&st&&dp&&pr)||!('IntersectionObserver' in window))return;
  var mq=matchMedia('(min-width:861px) and (min-height:640px)'),rm=matchMedia('(prefers-reduced-motion:reduce)'),root=document.documentElement,on=false,io=null;
  function f(){var t=st.getBoundingClientRect().top,p=Math.min(1,Math.max(0,1-t/innerHeight));en.style.transform='scale('+(1-.025*p)+')';en.style.opacity=1-.35*p;en.style.visibility=t<=0?'hidden':'visible'}
  function start(){if(on)return;on=true;root.classList.add('tx');
    io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.target===dp?e.intersectionRatio>.4:e.isIntersecting){e.target.classList.add('txin');io.unobserve(e.target)}})},{threshold:[0,.25,.4,.6]});
    [m,en,dp,pr].forEach(function(x){io.observe(x)});
    if(!rm.matches){addEventListener('scroll',f,{passive:true});f()}
    else{[m,en,dp,pr].forEach(function(x){x.classList.add('txin')})}}
  function stop(){if(!on)return;on=false;root.classList.remove('tx');io&&io.disconnect();removeEventListener('scroll',f);[m,en,dp,pr].forEach(function(x){x.classList.remove('txin')});en.style.cssText=''}
  function sync(){mq.matches?start():stop()}
  (mq.addEventListener?mq.addEventListener('change',sync):mq.addListener(sync));sync();
})();
