/* Transitions entre sections « Voile » (validée le 11 déc. 2026) :
   la carte « Je transmets » arrive avec un haut bombé qui s'aplatit jusqu'à sa forme finale (coins 28 px),
   les mots des titres passent du gris à l'encre. */
(function(){
  var main=document.getElementById('main');if(!main)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  document.documentElement.classList.add('tx-on');
  var vh=innerHeight;addEventListener('resize',function(){vh=innerHeight;tick()});
  function cl(x){return x<0?0:x>1?1:x}
  function ent(el,a,b){var r=el.getBoundingClientRect();return cl((vh*a-r.top)/(vh*b))}
  var tr=main.querySelector('.tr2');if(tr){tr.style.setProperty('--r',getComputedStyle(tr).borderBottomLeftRadius);tr.classList.add('tx-dome')}
  var hs=[].slice.call(main.querySelectorAll('.k-two .k-h2,.dp1 .k-h2'));
  hs.forEach(function(h){h.innerHTML=h.textContent.trim().split(/\s+/).map(function(w){return '<span class="tx-w">'+w+'</span>'}).join(' ')});
  function tick(){raf=0;
    if(tr){var p=ent(tr,1,1.05);p=p*p*(3-2*p);tr.style.setProperty('--d',(1-p).toFixed(4))}
    hs.forEach(function(h){var ws=h.children,p=ent(h,.9,.45);for(var i=0;i<ws.length;i++)ws[i].classList.toggle('on',p*ws.length>i+.3)})}
  var raf=0;addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(tick)},{passive:true});
  tick();addEventListener('load',tick);
})();
