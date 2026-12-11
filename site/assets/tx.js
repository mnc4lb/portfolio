/* Test : transitions entre sections (accueil) — ?tx=1|2|3|4 */
(function(){
  var html=document.documentElement,main=document.getElementById('main');if(!main)return;
  var q=(location.search.match(/[?&]tx=(\d)/)||[])[1]||sessionStorage.getItem('tx')||'1';
  sessionStorage.setItem('tx',q);html.setAttribute('data-tx',q);
  var N={1:'Voile',2:'Cartes',3:'Fenêtre',4:'Teinte'},sw=document.createElement('div');sw.className='ve-sw tx-sw';
  sw.innerHTML='Transitions'+Object.keys(N).map(function(k){return '<a href="?tx='+k+'"'+(k==q?' aria-current="true"':'')+'>'+k+' · '+N[k]+'</a>'}).join('');
  document.body.appendChild(sw);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){html.setAttribute('data-tx','0');return}
  var secs=[].slice.call(main.querySelectorAll('.k-sec')),foot=document.getElementById('site-footer'),vh=innerHeight;
  addEventListener('resize',function(){vh=innerHeight;tick()});
  function cl(x){return x<0?0:x>1?1:x}
  function ent(el,a,b){var r=el.getBoundingClientRect();return cl((vh*a-r.top)/(vh*b))} // 0 quand le haut arrive à a·vh, 1 après b·vh
  function split(h){if(!h||h.dataset.sp)return;h.dataset.sp=1;h.innerHTML=h.textContent.trim().split(/\s+/).map(function(w){return '<span class="tx-w">'+w+'</span>'}).join(' ')}
  var F=[];
  if(q=='1'){
    // la feuille claire monte en dôme sur le héros, le footer arrive en dôme sombre ; les titres passent du gris à l'encre
    var tr=main.querySelector('.tr2');if(tr)tr.classList.add('tx-dome');
    var hs=[].slice.call(main.querySelectorAll('.k-sec .k-h2'));hs.forEach(split);
    F.push(function(){
      if(tr)tr.style.setProperty('--d',1-ent(tr,1,.7));
      hs.forEach(function(h){var ws=h.children,p=ent(h,.9,.45);for(var i=0;i<ws.length;i++)ws[i].classList.toggle('on',p*ws.length>i+.3)})
    });
  }
  if(q=='2'){
    // chaque section arrive comme une carte légèrement inclinée ; la précédente s'efface ; le contenu se rétracte sur le footer
    var cs=secs.slice(1).map(function(s){return s.querySelector('.k-w')});
    main.classList.add('tx-cur');var fh=foot.offsetHeight<=vh*.95;if(fh)html.classList.add('tx-rev');
    F.push(function(){
      cs.forEach(function(w,i){var p=ent(w,1,.75),o=1-p;w.style.transform=p>=1?'':'translate3d(0,'+(o*140)+'px,0) rotate('+(-o*3)+'deg) scale('+(.94+.06*p)+')';w.style.opacity=.35+.65*p});
      var r=main.getBoundingClientRect();main.style.setProperty('--e',cl((vh-r.bottom)/Math.min(foot.offsetHeight||vh,vh)));
    });
  }
  if(q=='3'){
    // les images partent d'une petite fenêtre et s'ouvrent en grand ; le titre se resserre
    var ws=[].slice.call(main.querySelectorAll('.k-ph,.tr2,.tr2-ph'));ws.forEach(function(w){w.classList.add('tx-win')});
    var t=[].slice.call(main.querySelectorAll('.k-sec .k-h2'));t.forEach(split);
    F.push(function(){
      ws.forEach(function(w){w.style.setProperty('--o',ent(w,1.05,.85))});
      t.forEach(function(h){var p=ent(h,1,.6),c=h.children,m=(c.length-1)/2;for(var i=0;i<c.length;i++)c[i].style.transform=p>=1?'':'translate3d('+((i-m)*(1-p)*28)+'px,0,0)';h.style.opacity=.2+.8*p})
    });
  }
  if(q=='4'){
    // toute la page se teinte en mauve quand on entre dans « Je transmets », puis redevient claire
    var tr=main.querySelector('.tr2');
    F.push(function(){if(!tr)return;var r=tr.getBoundingClientRect(),d=r.top<vh*.5&&r.bottom>vh*.5;html.classList.toggle('tx-dk',d);if(d)html.classList.add('ve-hero')});
  }
  var raf=0;function tick(){raf=0;F.forEach(function(f){f()})}
  addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(tick)},{passive:true});
  // les sections déjà révélées au chargement
  if(document.readyState=='complete')tick();else addEventListener('load',tick);setTimeout(tick,60);
})();
