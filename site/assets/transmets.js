/* Pistes pour la section « Je transmets ce que je pratique » (branche de test).
   ?tr=1..4 remplace la section de l'accueil ; sans paramètre = version actuelle. */
(function(){
  var h=document.querySelector('.k-trh');if(!h)return;
  var sec=h.closest('section');sec.id='transmets';
  var P={0:'Actuelle',5:'Mix pêche clair',6:'Mix pêche',7:'Mix sable',1:'Encre',2:'Liora',3:'Bento',4:'Chiffre géant'};
  var t=(location.search.match(/[?&]tr=([0-7])/)||[])[1]||'5';
  var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var N=[{n:35,s:'+',l:'masterclasses UX chez Liora'},{n:1000,s:'+',l:'apprenants formés chez Liora'},{n:2,s:' h',l:'par session, UX/UI et Figma'}];
  var T='Je transmets ce que je pratique';
  function words(c){return '<h2 class="tr-h '+(c||'')+'">'+T.split(' ').map(function(w,i){return '<span style="--w:'+i+'">'+w+'</span>'}).join(' ')+'</h2>'}
  function num(x){return '<span class="tr-n"><b data-cnt="'+x.n+'">'+x.n+'</b>'+x.s+'</span>'}
  var M={
    1:'<div class="tr1"><div class="tr1-in">'+words('tr-lit')+'<div class="tr1-g">'+N.map(function(x){return '<div>'+num(x)+'<p>'+x.l+'</p></div>'}).join('')+'</div></div></div>',
    2:'<div class="tr2"><div class="tr2-in"><p class="tr2-k">Enseignement</p>'+words('tr-lit')+'<div class="tr2-g">'+N.map(function(x){return '<div>'+num(x)+'<p>'+x.l+'</p></div>'}).join('')+'</div></div>'+
      '<figure class="tr2-ph" aria-hidden="true"><img src="/assets/liora-learn-cours.webp" alt="" loading="lazy" decoding="async"></figure></div>',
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

  /* sélecteur (test) */
  var sw=document.createElement('nav');sw.className='ve-sw tr-sw';sw.setAttribute('aria-label','Pistes « Je transmets » (test)');
  sw.innerHTML='<span>Transmettre</span>'+['0','5','6','7','1','2','3','4'].map(function(k){return '<a href="?tr='+k+'#transmets"'+(k===t?' aria-current="true"':'')+'>'+(k==='0'?'':k+' · ')+P[k]+'</a>'}).join('');
  if(/[?&]tr=/.test(location.search))document.body.appendChild(sw);
  if(location.hash==='#transmets')addEventListener('load',function(){setTimeout(function(){sec.scrollIntoView({behavior:'auto'})},900)});
})();
/* Image du héros (test) : ?img=a|b|c — paysages Unsplash recadrés sur les montagnes ; ?cadre=N règle la position verticale */
(function(){
  var S=location.search,q=(S.match(/[?&]cadre=(\d+)/)||[])[1],k=(S.match(/[?&]img=([0a-z])/)||[])[1];
  if(q!=null)document.documentElement.style.setProperty('--hy',q+'%');
  if(k==null)return;
  var L={'0':'Actuelle',i:'Forêt',j:'Forêt dorée',n:'Sous-bois lumineux',l:'Collines dans la brume',m:'Lever sur les collines',k:'Plantations',p:'Collines au couchant',q:'Aube rose'};
  var v=(S.match(/[?&]voile=(doux)/)||[])[1];if(v)document.documentElement.setAttribute('data-voile','doux');
  var sw=document.createElement('nav');sw.className='ve-sw';sw.style.bottom='auto';sw.style.top='72px';sw.setAttribute('aria-label','Image du héros (test)');
  sw.innerHTML='<span>Image</span>'+['0','i','j','n','l','m','k','p','q'].map(function(x){return '<a href="?img='+x+(v?'&voile=doux':'')+'"'+(x===k?' aria-current="true"':'')+'>'+L[x]+'</a>'}).join('')+'<a href="?img='+k+(v?'':'&voile=doux')+'" style="margin-left:8px;background:#0d161f;color:#fff">'+(v?'Voile normal':'Voile doux')+'</a>';
  document.body.appendChild(sw);
})();
