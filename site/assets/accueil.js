/* Accueil « Galerie » : intro du hero, cadre qui se resserre au scroll, apparitions, compteurs */
(function(){
  var R=document.documentElement,rm=matchMedia('(prefers-reduced-motion: reduce)').matches,sk=document.getElementById('k-sk');
  if(!sk)return;
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  function at(ms,f){setTimeout(f,rm?0:ms)}
  if(scrollY<10&&!rm){R.classList.add('k-lock');scrollTo(0,0)}
  R.classList.add('k-hero');
  at(60,function(){R.classList.add('k-go')});
  at(900,function(){R.classList.add('k-open')});
  at(1900,function(){R.classList.remove('k-lock');R.classList.add('k-done')});
  function u(){var r=sk.getBoundingClientRect(),k=Math.min(1,Math.max(0,-r.top/(sk.offsetHeight-innerHeight)));sk.style.setProperty('--p',rm?0:k.toFixed(3));R.classList.toggle('k-hero',k<.05)}
  addEventListener('scroll',u,{passive:true});u();
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});
  document.querySelectorAll('[data-k]').forEach(function(el){io.observe(el)});
  var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,to=+el.dataset.to,t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1400),v=1-Math.pow(1-k,3);el.textContent=Math.round(to*v);if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.6});
  if(!rm)document.querySelectorAll('[data-to]').forEach(function(el){el.textContent='0';co.observe(el)});
})();

