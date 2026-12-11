/* Pistes pour la section « Je transmets ce que je pratique » (branche de test).
   ?tr=1..4 remplace la section de l'accueil ; sans paramètre = version actuelle. */
(function(){
  var h=document.querySelector('.k-trh');if(!h)return;
  var sec=h.closest('section');sec.id='transmets';
  var P={0:'Actuelle',5:'Mix pêche clair',6:'Mix pêche',7:'Mix sable',1:'Encre',2:'Liora',3:'Bento',4:'Chiffre géant'};
  var S=location.search,th=(S.match(/[?&]tr=([meocp])/)||[])[1]||'m',ph=(S.match(/[?&]ph=([123])/)||[])[1]||'2';
  var t='2';
  var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var N=[{n:35,s:'+',l:'masterclasses UX chez Liora'},{n:1000,s:'+',l:'apprenants formés chez Liora'},{n:2,s:' h',l:'par session, UX/UI et Figma'}];
  var T='Je transmets ce que je pratique';
  function words(c){return '<h2 class="tr-h '+(c||'')+'">'+T.split(' ').map(function(w,i){return '<span style="--w:'+i+'">'+w+'</span>'}).join(' ')+'</h2>'}
  function num(x){return '<span class="tr-n"><b data-cnt="'+x.n+'">'+x.n+'</b>'+x.s+'</span>'}
  var M={
    1:'<div class="tr1"><div class="tr1-in">'+words('tr-lit')+'<div class="tr1-g">'+N.map(function(x){return '<div>'+num(x)+'<p>'+x.l+'</p></div>'}).join('')+'</div></div></div>',
    2:'<div class="tr2 th-'+th+'"><div class="tr2-in"><p class="tr2-k">Enseignement</p>'+words('tr-lit')+'<div class="tr2-g">'+N.map(function(x){return '<div>'+num(x)+'<p>'+x.l+'</p></div>'}).join('')+'</div></div>'+
      '<figure class="tr2-ph"><img src="/assets/eleves-'+ph+'.webp" alt="Apprenants en atelier" loading="lazy" decoding="async"></figure></div>',
    3:'<div class="tr3">'+words()+'<div class="tr3-g">'+
      '<div class="tr3-c tr3-a"><figure><img src="/assets/liora-learn-cours.webp" alt="" loading="lazy" decoding="async"></figure><div>'+num(N[0])+'<p>'+N[0].l+'</p></div></div>'+
      '<div class="tr3-c tr3-b">'+num(N[1])+'<p>'+N[1].l+'</p></div>'+
      '<div class="tr3-c tr3-d">'+num(N[2])+'<p>'+N[2].l+'</p></div></div></div>',
    4:'<div class="tr4"><div class="tr4-st">'+words('tr4-h')+'<div class="tr4-big" aria-live="polite">'+N.map(function(x,i){return '<div class="tr4-i'+(i?'':' on')+'" data-i="'+i+'"><span class="tr-n">'+x.n+x.s+'</span><p>'+x.l+'</p></div>'}).join('')+'</div>'+
      '<ol class="tr4-s" aria-hidden="true">'+N.map(function(x,i){return '<li'+(i?'':' class="on"')+'>'+String(i+1).padStart(2,'0')+'</li>'}).join('')+'</ol></div></div>'
  };
  function mix(){return '<div class="tr5"><p class="tr5-k">Enseignement</p>'+words('tr-lit')+'<div class="tr5-g">'+
      '<div class="tr5-c tr5-a"><figure><img src="/assets/liora-learn-cours.webp" alt="" loading="lazy" decoding="async"></figure><div>'+num(N[0])+'<p>'+N[0].l+'</p></div></div>'+
      '<div class="tr5-c tr5-b">'+num(N[1])+'<p>'+N[1].l+'</p></div>'+
      '<div class="tr5-c tr5-d">'+num(N[2])+'<p>'+N[2].l+'</p></div></div></div>'}
  M[5]=M[6]=M[7]=mix();
  if(M[t]){sec.className='tr-sec tr-sec'+t;sec.removeAttribute('style');sec.innerHTML=M[t]}

  /* compteurs */
  var cs=[].slice.call(sec.querySelectorAll('[data-cnt]'));
  if(!rm&&'IntersectionObserver' in window){cs.forEach(function(e){e.textContent='0'});
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;io.unobserve(en.target);var el=en.target,to=+el.dataset.cnt,t0=performance.now(),d=1400;
      (function f(n){var p=Math.min(1,(n-t0)/d),e=1-Math.pow(2,-10*p);el.textContent=Math.round(to*(p<1?e:1));if(p<1)requestAnimationFrame(f)})(t0)})},{threshold:.5});
    cs.forEach(function(e){io.observe(e)})}

  /* mots qui s'allument au défilement + piste 4 épinglée */
  var lit=sec.querySelector('.tr-lit'),ws=lit?[].slice.call(lit.children):[],big=sec.querySelector('.tr4');
  function onScroll(){
    var r=sec.getBoundingClientRect(),vh=innerHeight;
    if(ws.length){var p=Math.max(0,Math.min(1,(vh*.85-r.top)/(vh*.6)));ws.forEach(function(w,i){w.classList.toggle('on',p*ws.length>i+.2||rm)})}
    if(big){var q=Math.max(0,Math.min(.999,-r.top/(r.height-vh))),k=Math.floor(q*N.length);
      sec.querySelectorAll('.tr4-i').forEach(function(e,i){e.classList.toggle('on',i===k);e.classList.toggle('up',i<k)});
      sec.querySelectorAll('.tr4-s li').forEach(function(e,i){e.classList.toggle('on',i===k)})}
  }
  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();

  /* sélecteur (test) : fond + photo */
  var TH={m:'Mauve',e:'Encre',o:'Orange',c:'Corail doux',p:'Pêche'},PH={1:'Atelier post-it',2:'Groupe',3:'Trio'};
  var sw=document.createElement('nav');sw.className='ve-sw tr-sw';sw.setAttribute('aria-label','Variantes « Je transmets » (test)');
  sw.innerHTML='<span>Fond</span>'+Object.keys(TH).map(function(k){return '<a href="?tr='+k+'&ph='+ph+'#transmets"'+(k===th?' aria-current="true"':'')+'>'+TH[k]+'</a>'}).join('')+
    '<span style="margin-left:10px">Photo</span>'+Object.keys(PH).map(function(k){return '<a href="?tr='+th+'&ph='+k+'#transmets"'+(k===ph?' aria-current="true"':'')+'>'+PH[k]+'</a>'}).join('');
  document.body.appendChild(sw);
  if(location.hash==='#transmets')addEventListener('load',function(){setTimeout(function(){sec.scrollIntoView({behavior:'auto'})},900)});

})();

/* Test : hiérarchie des CTA du héros (?cta=1|2|3) */
(function(){
  var c=(location.search.match(/[?&]cta=([0-3])/)||[])[1]||'0',H=document.documentElement;if(c!=='0')H.setAttribute('data-cta',c);
  var sk=document.getElementById('k-sk');
  function f(){var b=sk?sk.getBoundingClientRect().bottom:0;H.classList.toggle('ve-hero',b>80)}
  addEventListener('scroll',f,{passive:true});f();
  var L={'0':'Actuel','1':'Lien souligné','2':'Contour','3':'Verre'};
  var sw=document.createElement('nav');sw.className='ve-sw';sw.style.bottom='auto';sw.style.top='72px';sw.setAttribute('aria-label','CTA du héros (test)');
  sw.innerHTML='<span>CTA</span>'+Object.keys(L).map(function(k){return '<a href="?cta='+k+'"'+(k===c?' aria-current="true"':'')+'>'+L[k]+'</a>'}).join('');
  document.body.appendChild(sw);
})();
