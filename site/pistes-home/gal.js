/* Variantes « Galerie » — données, sections communes, nav, footer, sélecteur */
window.P=[
 {s:'sncf-connect',t:'SNCF Connect',c:'UX / UI',k:'Top 3 du hackathon',y:2024},
 {s:'ca-joue',t:'Ça joue',c:'UX / UI',k:'200+ écrans',y:2026},
 {s:'liora',t:'Liora',c:'Product Design',k:'+21 % de visiteurs',y:2025},
 {s:'naturalia',t:'Naturalia',c:'E-commerce',k:'Équipe de 3',y:2025},
 {s:'hirepower',t:'HirePower',c:'UX / UI',k:'Du pitch aux maquettes',y:2025},
 {s:'learn-nexus',t:'Learn & Nexus',c:'Product Design',k:'Équipe produit, 2 designers',y:2024},
 {s:'datascientest-studio',t:'DataScientest Studio',c:'UX / UI',k:'Projet en solo',y:2023}
];
P.forEach(function(p){p.u='/project-'+p.s;p.i='/assets/projets/'+p.s+'/card.webp'});
(function(){
  var V=window.SW||[['galerie','★ Galerie'],['g1-index','Index'],['g2-grille','Grille'],['g3-plein-cadre','Plein cadre'],['g4-planche','Planche'],['g5-split','Colonne fixe'],['g6-defilant','Défilant'],['g7-typo','Typo'],['g8-cartel','Cartel']];
  var T=[['#FAFAFA','Blanc cassé'],['#F5F7F9','Blanc froid'],['#EEF0F2','Gris perle']];
  var root=document.documentElement,saved=localStorage.getItem('gal-bg');
  function tone(c){root.style.setProperty('--bg',c);localStorage.setItem('gal-bg',c);document.querySelectorAll('.sw button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.c===c)});var l=document.querySelector('.sw .tl');if(l)l.textContent=T.filter(function(t){return t[0]===c})[0][1]+' '+c}
  var star='<svg viewBox="0 0 180 181" fill="currentColor" aria-hidden="true"><rect x="26.46" y="27.63" width="17.44" height="79.36" rx="6.06" transform="rotate(-22.94 26.46 27.63)"/><rect y="84.61" width="17.44" height="79.36" rx="6.06" transform="rotate(-63.04 0 84.61)"/><rect x="16.31" y="144.92" width="17.44" height="79.36" rx="6.06" transform="rotate(-103.45 16.31 144.92)"/><rect x="67.43" y="180.45" width="17.44" height="79.36" rx="6.06" transform="rotate(-142.17 67.43 180.45)"/><rect x="130.59" y="175.04" width="17.44" height="79.36" rx="6.06" transform="rotate(176.54 130.59 175.04)"/><rect x="174.89" y="131" width="17.44" height="79.36" rx="6.06" transform="rotate(137.24 174.89 131)"/><rect x="180" y="68.13" width="17.44" height="79.36" rx="6.06" transform="rotate(96.48 180 68.13)"/><rect x="143.94" y="16.66" width="17.44" height="79.36" rx="6.06" transform="rotate(57.24 143.94 16.66)"/><rect x="83.69" width="17.44" height="79.36" rx="6.06" transform="rotate(17.58 83.69 0)"/></svg>';
  // sections communes
  var S=document.getElementById('S');
  if(S&&!S.children.length)S.innerHTML=
   '<div class="w logos" data-r><img src="/assets/logos.svg" alt="Ils m\'ont fait confiance : FAIRE, CACD2, Liora, Dataiku, a+, DataScientest, Edifil, Doctoform"></div>'+
   '<section class="sec"><div class="w two"><h2 class="h2" data-r>Du marketing digital au product design</h2><div data-r><p>Diplômé de l\'EFREI Paris, j\'ai commencé dans le marketing digital chez Dataiku, puis je suis passé à l\'UX/UI par goût de l\'impact. Aujourd\'hui, product designer en freelance et enseignant chez Liora.</p><p style="margin-top:32px"><a class="t2" href="/about" style="color:var(--ink)">En savoir plus</a></p></div></div></section>'+
   '<section class="sec" style="padding-top:0"><div class="w"><h2 class="tr-h" data-r>Je transmets ce que je pratique</h2><div class="nums" data-r><div><span data-to="35">35</span>+<small>masterclasses UX chez Liora</small></div><div><span data-to="1000">1000</span>+<small>apprenants formés chez Liora</small></div><div><span data-to="2">2</span> h<small>par session, UX/UI et Figma</small></div></div></div></section>'+
   '<section class="sec" style="padding-top:0"><a class="w two" href="/design-produit" style="display:grid"><div><h2 class="h2" data-r>Du design produit au design industriel</h2><span class="t2" data-r>Voir les projets</span></div><figure class="ph" data-r style="aspect-ratio:4/3"><img src="/assets/verre-famille.webp" alt="Verre à insert, quatre couleurs"></figure></a></section>'+
   '<section class="sec" style="padding-top:0"><div class="w qw"><figure class="rv" data-r><blockquote>« Maxime a apporté une réelle valeur ajoutée au projet. »</blockquote><figcaption><span class="av">YD</span><span><b>Younes</b><br>Daiki Consulting · avis Malt, septembre 2025</span></figcaption></figure><p class="rvl" data-r><a class="t2" href="/testimonials">Lire tous les retours</a></p></div></section>'+
   '<section class="sec end" style="padding-top:0"><div class="w"><h2 data-r>On commence quand ?</h2><a class="cta" data-r href="/contact">Lancer la conversation<i></i></a></div></section>';
  // nav
  var n=document.createElement('nav');n.className='nv';n.innerHTML='<a class="lg" href="/" aria-label="Accueil">'+star+'</a><a href="/projects">Projets</a><a href="/services">Services</a><a href="/testimonials">Témoignages</a><a href="/about">À propos</a><a href="/contact">Contact</a>';
  document.body.prepend(n);
  // footer
  var f=document.createElement('footer');f.className='ft';f.innerHTML='<div class="w cols"><div><h4>Menu</h4><a href="/projects">Projets</a><a href="/services">Services</a><a href="/about">À propos</a><a href="/testimonials">Témoignages</a><a href="/contact">Contact</a></div><div><h4>Réseaux</h4><a href="https://www.linkedin.com/in/maximechassard/" target="_blank" rel="noopener">LinkedIn ↗</a><a href="https://dribbble.com/masha-design" target="_blank" rel="noopener">Dribbble ↗</a><a href="https://www.malt.fr/profile/maximechassard" target="_blank" rel="noopener">Malt ↗</a><a href="https://casar-studio.netlify.app" target="_blank" rel="noopener">Casar Studio ↗</a></div><div><h4>Contact</h4><a href="mailto:maxime.chassard@hotmail.com">maxime.chassard@hotmail.com</a><span style="font-size:15px;opacity:.55">Paris, disponible pour de nouveaux projets</span></div><div><a href="#" class="up">↑ Haut de page</a></div></div><div class="mq" aria-hidden="true"><span>Maxime Chassard</span><span>Maxime Chassard</span><span>Maxime Chassard</span></div>';
  document.body.appendChild(f);
  f.querySelector('.up').addEventListener('click',function(e){e.preventDefault();scrollTo({top:0,behavior:'smooth'})});
  function roll(a){var t=a.textContent,w=function(c){return '<span class="'+c+'">'+t.split('').map(function(ch,k){return '<i style="--k:'+k+'">'+(ch===' '?'&nbsp;':ch)+'</i>'}).join('')+'</span>'};a.setAttribute('aria-label',t);a.innerHTML='<span class="rl" aria-hidden="true">'+w('r1')+w('r2')+'</span>'}
  document.querySelectorAll('.nv a:not(.lg),.ft .cols a').forEach(roll);
  // sélecteur
  var cur=location.pathname.split('/').pop().replace(/\.html$/,'');
  var sw=document.createElement('div');sw.className='sw';
  sw.innerHTML=V.map(function(v,i){return '<a href="'+v[0]+'"'+(cur===v[0]?' aria-current="page"':'')+'>'+(window.SW?'':(i?i+' · ':''))+v[1]+'</a>'}).join('')+(window.REPLAY?'<a href="#" class="rp">↻ Rejouer</a>':'')+(window.SW?'<a href="galerie">Galerie</a>':'')+'<a href="/">Actuel</a><hr>'+T.map(function(t){return '<button type="button" data-c="'+t[0]+'" style="background:'+t[0]+'" aria-label="Fond '+t[1]+'" title="'+t[1]+' '+t[0]+'"></button>'}).join('')+'<span class="tl"></span>';
  document.body.appendChild(sw);
  sw.addEventListener('click',function(e){if(e.target.closest('.rp')){e.preventDefault();scrollTo(0,0);location.reload();return}var b=e.target.closest('button');if(b)tone(b.dataset.c)});
  tone(saved&&T.some(function(t){return t[0]===saved})?saved:T[0][0]);
  var a=sw.querySelector('[aria-current]');if(a)a.scrollIntoView({inline:'center',block:'nearest'});
  // apparition
  document.addEventListener('DOMContentLoaded',function(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});
  document.querySelectorAll('[data-r]').forEach(function(el){io.observe(el)});
  var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,to=+el.dataset.to,t0=performance.now(),d=1400;if(rm)return;(function f(t){var k=Math.min(1,(t-t0)/d),v=1-Math.pow(1-k,3);el.textContent=Math.round(to*v);if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.6});
  document.querySelectorAll('[data-to]').forEach(function(el){if(!rm)el.textContent='0';co.observe(el)})});
})();
