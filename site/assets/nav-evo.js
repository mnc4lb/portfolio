/* Nav évolutive « Coin · Carte » + gélule musique (validée le 11 déc. 2026). */
(function(){
  var html=document.documentElement,top=document.getElementById('topbar');if(!top)return;
  var P={a:'Îlot central',b:'Coin',c:'Barre'};
  var q='b';

  var piste=P[q]?q:'b';
  var V={1:'Carte',2:'Éclosion',3:'Éventail',4:'Typo-image',5:'Goutte'};
  var qv='1';

  var bv=V[qv]?qv:'1';
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mob=matchMedia('(max-width:760px)');
  html.setAttribute('data-evo',piste);
  /* test : style du bouton Menu (secondaire) et icône — ?ms=0..3 &mi=0..4, gardés pour la session */
  var ss=sessionStorage,qs=location.search,ms=(qs.match(/[?&]ms=([0-3])/)||[])[1],mi=(qs.match(/[?&]mi=([0-4])/)||[])[1];
  try{if(ms)ss.setItem('ve-ms',ms);else ms=ss.getItem('ve-ms')||'0';if(mi)ss.setItem('ve-mi',mi);else mi=ss.getItem('ve-mi')||'0'}catch(e){ms=ms||'0';mi=mi||'0'}
  if(ms!=='0')html.setAttribute('data-ms',ms);if(mi!=='0')html.setAttribute('data-mi',mi);
  var hk=document.getElementById('k-sk');if(hk){var hf=function(){html.classList.toggle('ve-hero',hk.getBoundingClientRect().bottom>80)};addEventListener('scroll',hf,{passive:true});hf()}

  var SPOTIFY=''; /* lien de la playlist publique de Maxime, à renseigner */
  var here=location.pathname.replace(/\/$/,'').replace(/\.html$/,'')||'/';
  var L=[['/projects','Projets'],['/services','Services'],['/testimonials','Témoignages'],['/about','À propos'],['/contact','Contact']];
  var PV={'/projects':'/assets/projets/sncf-connect/card.webp','/services':'/assets/projets/naturalia/card.webp','/testimonials':'/assets/projets/liora/card.webp','/about':'/assets/hero-bg.jpg','/contact':'/assets/og-image.jpg'};
  function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
  function roll(t){var w=function(c){return '<span class="'+c+'">'+t.split('').map(function(ch,j){return '<i style="--j:'+j+'">'+(ch===' '?'&nbsp;':ch)+'</i>'}).join('')+'</span>'};
    return '<span class="nve-r" aria-hidden="true">'+w('r1')+w('r2')+'</span>'}
  var IC={
    pl:'<svg class="ic-pl" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
    pa:'<svg class="ic-pa" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/></svg>',
    pr:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17 6.5v11a.8.8 0 0 1-1.25.66L8.5 13.1V17a1 1 0 0 1-2 0V7a1 1 0 0 1 2 0v3.9l7.25-5.06A.8.8 0 0 1 17 6.5z"/></svg>',
    nx:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 6.5v11a.8.8 0 0 0 1.25.66l7.25-5.06V17a1 1 0 0 0 2 0V7a1 1 0 0 0-2 0v3.9L8.25 5.84A.8.8 0 0 0 7 6.5z"/></svg>',
    vo:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="ic-w" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/><path class="ic-x" d="M16 9.5l5 5M21 9.5l-5 5"/></svg>'
  };
  var SOC='<a href="https://www.linkedin.com/in/maximechassard/" target="_blank" rel="noopener">LinkedIn<span class="sr"> (nouvel onglet)</span></a><a href="https://dribbble.com/masha-design" target="_blank" rel="noopener">Dribbble<span class="sr"> (nouvel onglet)</span></a><a href="https://www.malt.fr/profile/maximechassard" target="_blank" rel="noopener">Malt<span class="sr"> (nouvel onglet)</span></a>';

  /* ---- gélule musique ---- */
  var gels=[];
  function gel(){
    var g=el('div','gel');g.setAttribute('role','group');g.setAttribute('aria-label','Musique');
    g.innerHTML='<div class="gel-t"><span class="gel-ti" aria-live="polite"><b></b></span><span class="gel-st"></span></div>'+
      '<button class="gel-pr" type="button" aria-label="Morceau précédent">'+IC.pr+'</button>'+
      '<button class="gel-pp" type="button" aria-label="Lecture">'+IC.pl+IC.pa+'</button>'+
      '<button class="gel-nx" type="button" aria-label="Morceau suivant">'+IC.nx+'</button>'+
      '<div class="gel-v"><button class="gel-mu" type="button" aria-label="Couper le son">'+IC.vo+'</button><span class="gel-bars" aria-hidden="true">'+'<i></i>'.repeat(10)+'</span><input type="range" min="0" max="100" step="1" aria-label="Volume"></div>';
    var S=window.MCS;
    if(S){g.querySelector('.gel-pp').onclick=function(){S.toggle()};
      g.querySelector('.gel-pr').onclick=function(){S.prev()};
      g.querySelector('.gel-nx').onclick=function(){S.next()};
      var last=40;g.querySelector('.gel-mu').onclick=function(){var v=S.state().vol;if(v>0){last=v;S.setVol(0)}else S.setVol(last||40)};
      g.querySelector('input').oninput=function(){S.setVol(+this.value)}}
    gels.push(g);return g}
  function paintGel(s){
    html.classList.toggle('ve-play',s.playing);
    gels.forEach(function(g){
      g.classList.toggle('on',s.playing);g.classList.toggle('mut',s.vol===0);
      g.querySelector('.gel-pp').setAttribute('aria-label',s.playing?'Pause':'Lecture');
      g.querySelector('.gel-mu').setAttribute('aria-label',s.vol===0?'Remettre le son':'Couper le son');
      g.querySelectorAll('.gel-bars i').forEach(function(b,i){b.classList.toggle('on',(i+1)*10<=s.vol+4)});var r=g.querySelector('input');r.value=s.vol;r.style.setProperty('--p',s.vol+'%');
      g.querySelector('.gel-st').textContent=(s.idx+1)+'/'+s.count;
      var ti=g.querySelector('.gel-ti'),b=ti.querySelector('b:not(.out)');
      if(!b.textContent){b.textContent=s.title}
      else if(b.textContent!==s.title){var n=el('b','in');n.textContent=s.title;ti.appendChild(n);
        requestAnimationFrame(function(){requestAnimationFrame(function(){b.classList.add('out');n.classList.remove('in')})});
        setTimeout(function(){b.remove()},400)}
    })}

  /* ---- construction ---- */
  var w=el('div','nve-w'),card=el('div','nve');card.id='nve';
  var btn=el('button','nve-btn','<span class="nve-t" aria-hidden="true"><span>Menu</span><span>Fermer</span></span><span class="sr nve-sr">Menu</span><span class="nve-b" aria-hidden="true"></span>');
  btn.type='button';btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','nve-in');
  var inn=el('div','nve-in');inn.id='nve-in';
  var links=el('nav','nve-l');links.setAttribute('aria-label','Menu');
  L.forEach(function(it){var a=el('a',null,(bv==='4'&&piste==='b')?'<span class="nve-tx">'+it[1]+'</span>':roll(it[1]));a.style.setProperty('--img','url('+PV[it[0]]+')');a.style.setProperty('--i',L.indexOf(it));a.href=it[0];a.setAttribute('aria-label',it[1]);a.dataset.ve=it[0];if(here===it[0])a.setAttribute('aria-current','page');links.appendChild(a)});
  var pv=el('div','nve-pv');pv.setAttribute('aria-hidden','true');
  L.forEach(function(it){var im=el('img');im.alt='';im.loading='lazy';im.decoding='async';im.src=PV[it[0]];im.dataset.ve=it[0];pv.appendChild(im)});
  var grid=el('div','nve-g');grid.appendChild(links);grid.appendChild(pv);grid.style.setProperty('--k',0);
  var meta=el('div','nve-m',SOC+(SPOTIFY?'<a href="'+SPOTIFY+'" target="_blank" rel="noopener">Spotify</a>':''));meta.style.setProperty('--k',1);
  var g1=gel();g1.style.setProperty('--k',2);
  inn.appendChild(grid);inn.appendChild(meta);inn.appendChild(g1);
  /* B5 Goutte : point qui suit le survol */
  var drop=el('span','nve-drop');drop.setAttribute('aria-hidden','true');links.appendChild(drop);
  function dropTo(a){if(!a)return;drop.style.top=(a.offsetTop+a.offsetHeight/2-6)+'px';drop.classList.add('on','mv');clearTimeout(drop._t);drop._t=setTimeout(function(){drop.classList.remove('mv')},220)}
  links.addEventListener('mouseover',function(e){dropTo(e.target.closest('a'))});
  links.addEventListener('focusin',function(e){dropTo(e.target.closest('a'))});
  /* B3 Éventail : une main de cartes, la musique est la dernière carte */
  var fan=el('div','fan');
  L.forEach(function(it){var a=el('a','fc','<img alt="" loading="lazy" decoding="async" src="'+PV[it[0]]+'"><span>'+it[1]+'</span>');a.href=it[0];if(here===it[0])a.setAttribute('aria-current','page');fan.appendChild(a)});
  var fm=el('div','fc fc-m','<span class="fc-k">Musique</span>');fm.appendChild(gel());fan.appendChild(fm);
  inn.appendChild(fan);
  var veil=el('div','ve-veil');veil.setAttribute('aria-hidden','true');document.body.appendChild(veil);

  /* piste C : barre de liens + panneaux (aperçu de la page / musique) */
  var bar=el('div','nve-bar');bar.setAttribute('role','navigation');bar.setAttribute('aria-label','Navigation principale');
  L.forEach(function(it){var a=el('a',null,it[1]);a.href=it[0];a.dataset.ve=it[0];if(here===it[0])a.setAttribute('aria-current','page');bar.appendChild(a);
    var pn=el('div','nve-pn','<figure><img alt="" loading="lazy" decoding="async" src="'+PV[it[0]]+'"><figcaption>'+it[1]+'</figcaption></figure>');pn.dataset.ve=it[0];inn.appendChild(pn)});
  var mb=el('button',null,'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>Musique');
  mb.type='button';mb.dataset.ve='music';mb.setAttribute('aria-expanded','false');bar.appendChild(mb);
  var pm=el('div','nve-pn');pm.dataset.ve='music';pm.appendChild(gel());pm.appendChild(el('div','nve-m',SOC+(SPOTIFY?'<a href="'+SPOTIFY+'" target="_blank" rel="noopener">Spotify</a>':'')));inn.appendChild(pm);

  card.appendChild(btn);card.appendChild(bar);card.appendChild(inn);w.appendChild(card);top.appendChild(w);
  if(piste==='b'||piste==='c')w.appendChild(btn);
  if(window.MCS)window.MCS.on(paintGel);

  /* ---- géométrie : gélule fermée alignée sur le logo ---- */
  var isC=function(){return piste==='c'&&!mob.matches};
  function geo(){
    var lg=top.querySelector('.logo'),tr=top.getBoundingClientRect(),r=lg?lg.getBoundingClientRect():{top:tr.top+24,height:24};
    var wr=top.querySelector('.w'),cs=wr?getComputedStyle(wr):null;
    var ph=44,ny=r.top-tr.top+r.height/2-ph/2;
    card.style.setProperty('--ny',0);w.style.setProperty('--ny',Math.max(8,ny)+'px');
    w.style.setProperty('--nx',(cs?parseFloat(cs.paddingRight):40)+(wr?(top.clientWidth-wr.getBoundingClientRect().right):0)+'px');
    var pw=isC()?bar.offsetWidth:btn.offsetWidth;card.style.setProperty('--pw',pw+'px');
    var ev=piste==='c'&&mob.matches?'b':piste;html.setAttribute('data-evo',ev);
    if(ev==='b'&&piste==='b')html.setAttribute('data-bv',bv==='3'&&mob.matches?'1':bv);else html.removeAttribute('data-bv');
    var cs2=[].slice.call(fan.children),n=cs2.length,step=Math.max(96,Math.min(150,(innerWidth-300)/n));
    cs2.forEach(function(c,j){var i=n-1-j,d=i-(n-1)/2;c.style.setProperty('--x',(i*step)+'px');c.style.setProperty('--y',(64+d*d*7)+'px');c.style.setProperty('--r',(-d*3.2)+'deg');c.style.setProperty('--d',(i*40)+'ms');c.style.zIndex=n-i});
  }
  geo();addEventListener('resize',geo);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(geo);

  /* ---- ouverture / fermeture ---- */
  function show(k){inn.querySelectorAll('.nve-pn').forEach(function(p){p.classList.toggle('on',p.dataset.ve===k)});
    bar.querySelectorAll('[data-ve]').forEach(function(a){a.classList.toggle('cur',a.dataset.ve===k)});
    pv.querySelectorAll('img').forEach(function(i){i.classList.toggle('on',i.dataset.ve===k)});
    mb.setAttribute('aria-expanded',k==='music'&&html.classList.contains('nve-open')?'true':'false')}
  var K=.5523,anim=null;
  function rr(x1,y1,x2,y2,a,b,c,d){var f=function(v){return Math.round(v*10)/10};
    return 'path("M'+f(x1+a)+','+f(y1)+' L'+f(x2-b)+','+f(y1)+' C'+f(x2-b+b*K)+','+f(y1)+' '+f(x2)+','+f(y1+b-b*K)+' '+f(x2)+','+f(y1+b)+' L'+f(x2)+','+f(y2-c)+' C'+f(x2)+','+f(y2-c+c*K)+' '+f(x2-c+c*K)+','+f(y2)+' '+f(x2-c)+','+f(y2)+' L'+f(x1+d)+','+f(y2)+' C'+f(x1+d-d*K)+','+f(y2)+' '+f(x1)+','+f(y2-d+d*K)+' '+f(x1)+','+f(y2-d)+' L'+f(x1)+','+f(y1+a)+' C'+f(x1)+','+f(y1+a-a*K)+' '+f(x1+a-a*K)+','+f(y1)+' '+f(x1+a)+','+f(y1)+' Z")'}
  function goo(o){if(html.getAttribute('data-bv')!=='5'||reduce||!card.animate)return;
    var W=card.offsetWidth,H=card.offsetHeight,pw=btn.offsetWidth,m=function(v,a,b){return Math.min(v,a/2,b/2)};
    var P0=rr(W-pw,0,W,44,22,22,22,22),
        P1=rr(W-pw-24,0,W,H*.5,22,22,m(46,pw+24,H*.5),m(70,pw+24,H*.5)),
        P2=rr(W*.12,0,W,H*.94,m(110,W*.88,H*.94),28,m(70,W*.88,H*.94),m(150,W*.88,H*.94)),
        P3=rr(0,0,W,H,28,28,28,28);
    if(anim)anim.cancel();
    anim=card.animate(o?[{clipPath:P0},{clipPath:P1,offset:.35,easing:'cubic-bezier(.4,0,.2,1)'},{clipPath:P2,offset:.72},{clipPath:P3}]:[{clipPath:P3},{clipPath:P1,offset:.6},{clipPath:P0}],
      {duration:o?760:460,easing:o?'cubic-bezier(.3,.7,.2,1)':'cubic-bezier(.6,0,.4,1)',fill:'forwards'});}
  function open(o){goo(o);html.classList.toggle('nve-open',o);btn.setAttribute('aria-expanded',o);btn.querySelector('.nve-sr').textContent=o?'Fermer le menu':'Menu';
    if(!o){bar.querySelectorAll('.cur').forEach(function(a){a.classList.remove('cur')});mb.setAttribute('aria-expanded','false')}}
  show((L.filter(function(i){return i[0]===here})[0]||L[0])[0]);bar.querySelectorAll('.cur').forEach(function(a){a.classList.remove('cur')});
  btn.addEventListener('click',function(){open(!html.classList.contains('nve-open'))});
  links.addEventListener('mouseover',function(e){var a=e.target.closest('a');if(a)show(a.dataset.ve)});
  links.addEventListener('focusin',function(e){var a=e.target.closest('a');if(a)show(a.dataset.ve)});
  /* piste C : survol d'un lien = la barre grandit ; « Musique » s'ouvre au clic */
  var tm=null,fine=matchMedia('(hover:hover)').matches;
  function cOpen(k){clearTimeout(tm);show(k);open(true);if(k==='music')mb.setAttribute('aria-expanded','true')}
  bar.addEventListener('mouseover',function(e){if(!isC()||!fine)return;var a=e.target.closest('a');if(a)cOpen(a.dataset.ve)});
  bar.addEventListener('focusin',function(e){if(!isC())return;var a=e.target.closest('a');if(a)cOpen(a.dataset.ve)});
  mb.addEventListener('click',function(){if(html.classList.contains('nve-open')&&mb.classList.contains('cur'))open(false);else cOpen('music')});
  card.addEventListener('mouseleave',function(){if(!isC()||!fine)return;var cur=bar.querySelector('.cur');if(cur&&cur.dataset.ve==='music')return;tm=setTimeout(function(){open(false)},260)});
  card.addEventListener('mouseenter',function(){clearTimeout(tm)});
  document.addEventListener('click',function(e){if(html.classList.contains('nve-open')&&!e.target.closest('.nve-btn,.nve-g,.nve-m,.gel,.nve-bar,.nve-pn,.fc'))open(false)});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&html.classList.contains('nve-open')){var f=w.contains(document.activeElement);open(false);if(f)(isC()?mb:btn).focus()}});
  w.addEventListener('focusout',function(e){if(e.relatedTarget&&!w.contains(e.relatedTarget))open(false)});
  var y0=scrollY;addEventListener('scroll',function(){if(html.classList.contains('nve-open')&&Math.abs(scrollY-y0)>80)open(false);if(!html.classList.contains('nve-open'))y0=scrollY},{passive:true});


  /* sélecteur (test) */
  if(/[?&](ms|mi)=/.test(qs)){var MS={0:'Plein (actuel)',1:'Contour',2:'Verre',3:'Texte seul'},MI={0:'Burger',1:'Plus',2:'Deux points',3:'Rond',4:'Grille'};
    var sw=el('nav','ve-sw');sw.setAttribute('aria-label','Bouton Menu (test)');sw.style.cssText='bottom:auto;top:84px;flex-wrap:wrap;max-width:calc(100vw - 32px)';
    sw.innerHTML='<span>Style</span>'+Object.keys(MS).map(function(k){return '<a href="?ms='+k+'&mi='+mi+'"'+(k===ms?' aria-current="true"':'')+'>'+MS[k]+'</a>'}).join('')+
      '<span style="margin-left:10px">Icône</span>'+Object.keys(MI).map(function(k){return '<a href="?ms='+ms+'&mi='+k+'"'+(k===mi?' aria-current="true"':'')+'>'+MI[k]+'</a>'}).join('');
    document.body.appendChild(sw)}
})();
