/* Pistes de navigation (prototype) : ?nav=a|b|c, mémorisé entre les pages */
(function(){
  var html=document.documentElement,top=document.getElementById('topbar');if(!top)return;
  var q=new URLSearchParams(location.search).get('nav'),v=(q||localStorage.getItem('nvp')||'a').toLowerCase();
  if(!/^[abc]$/.test(v))v='a';localStorage.setItem('nvp',v);html.setAttribute('data-nav',v);
  var nav=top.querySelector('.nav'),links=[].slice.call(nav.querySelectorAll('a')),logo=top.querySelector('.logo svg'),cta=top.querySelector('.tcta');
  var PV={'/projects':'/assets/projets/sncf-connect/card.webp','/services':'/assets/projets/naturalia/card.webp','/testimonials':'/assets/projets/liora/card.webp','/about':'/assets/hero-bg.jpg','/contact':'/assets/og-image.jpg'};
  function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
  var items=links.map(function(a){return{href:a.getAttribute('href'),label:a.textContent.trim(),cur:a.getAttribute('aria-current')}});

  /* A · capsule */
  var cap=el('nav','nvp-cap');cap.setAttribute('aria-label','Navigation principale');
  var hl=el('span','nvp-hl');cap.appendChild(hl);
  var xs=el('span','nvp-x');var st=el('a','nvp-star');st.href='/';st.setAttribute('aria-label','Accueil');if(logo)st.appendChild(logo.cloneNode(true));xs.appendChild(el('span')).appendChild(st);cap.appendChild(xs);
  items.forEach(function(it){var a=el('a',null);a.href=it.href;a.textContent=it.label;if(it.cur)a.setAttribute('aria-current',it.cur);cap.appendChild(a)});
  var xe=el('span','nvp-x');var ct=el('a','nvp-ct');ct.href='/contact';ct.textContent='Contact';xe.appendChild(el('span')).appendChild(ct);cap.appendChild(xe);
  document.body.appendChild(cap);
  function move(a){if(!a){hl.style.opacity=0;cap.querySelectorAll('a.on').forEach(function(x){x.classList.remove('on')});return}
    if(a.classList.contains('nvp-ct')||a.classList.contains('nvp-star'))return move(null);
    cap.querySelectorAll('a.on').forEach(function(x){x.classList.remove('on')});a.classList.add('on');
    hl.style.width=a.offsetWidth+'px';hl.style.transform='translateX('+a.offsetLeft+'px)';hl.style.opacity=1}
  cap.addEventListener('mouseover',function(e){var a=e.target.closest('a');if(a)move(a)});
  cap.addEventListener('mouseleave',function(){move(null)});
  cap.addEventListener('focusin',function(e){move(e.target.closest('a'))});
  cap.addEventListener('focusout',function(){move(null)});
  var ticking=false;addEventListener('scroll',function(){if(ticking)return;ticking=true;requestAnimationFrame(function(){html.classList.toggle('nvp-scrolled',scrollY>160);ticking=false})},{passive:true});

  /* B · index numéroté + lettres qui roulent */
  links.forEach(function(a,i){var t=a.textContent.trim();var w=function(cls){return '<span class="'+cls+'">'+t.split('').map(function(ch,k){return '<i style="--k:'+k+'">'+(ch===' '?'&nbsp;':ch)+'</i>'}).join('')+'</span>'};
    a.setAttribute('aria-label',t);a.innerHTML='<span class="nvp-n" aria-hidden="true">0'+(i+1)+'</span><span class="nvp-roll" aria-hidden="true">'+w('nvp-r1')+w('nvp-r2')+'</span>'});

  /* C · bouton Menu + rideau */
  var mb=el('button','nvp-menu','<span class="nvp-b" aria-hidden="true"></span><span class="nvp-t">Menu</span>');mb.type='button';mb.setAttribute('aria-expanded','false');mb.setAttribute('aria-controls','nvp-sheet');
  (cta||top.querySelector('.w').lastElementChild).insertAdjacentElement('beforebegin',mb);
  var sh=el('div','nvp-sheet');sh.id='nvp-sheet';sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');sh.setAttribute('aria-label','Menu');
  var ls=el('nav','nvp-links');ls.setAttribute('aria-label','Menu');var pv=el('div','nvp-pv');pv.setAttribute('aria-hidden','true');
  var all=items.concat([{href:'/contact',label:'Contact',cur:location.pathname.replace(/\/$/,'')==='/contact'?'page':null}]);
  all.forEach(function(it,i){var a=el('a',null,'<small>0'+(i+1)+'</small><span>'+it.label+'</span>');a.href=it.href;a.style.setProperty('--k',i);if(it.cur)a.setAttribute('aria-current',it.cur);a.dataset.pv=it.href;ls.appendChild(a);
    if(PV[it.href]){var im=el('img');im.alt='';im.loading='lazy';im.decoding='async';im.src=PV[it.href];im.dataset.k=it.href;pv.appendChild(im)}});
  var ft=el('div','nvp-foot','<a href="https://www.linkedin.com/in/maximechassard/" rel="noopener">LinkedIn ↗</a><a href="https://dribbble.com/masha-design" rel="noopener">Dribbble ↗</a><a href="https://www.malt.fr/profile/maximechassard" rel="noopener">Malt ↗</a><a href="https://casar-studio.netlify.app" rel="noopener">Casar Studio ↗</a><span>Paris, disponible pour de nouveaux projets</span>');
  sh.appendChild(ls);sh.appendChild(pv);sh.appendChild(ft);document.body.appendChild(sh);
  function show(h){pv.querySelectorAll('img').forEach(function(i){i.classList.toggle('on',i.dataset.k===h)})}
  show((all.filter(function(i){return i.cur})[0]||all[0]).href);
  ls.addEventListener('mouseover',function(e){var a=e.target.closest('a');if(a)show(a.dataset.pv)});
  ls.addEventListener('focusin',function(e){var a=e.target.closest('a');if(a)show(a.dataset.pv)});
  var last=null;
  function open(o){html.classList.toggle('nvp-open',o);mb.setAttribute('aria-expanded',o);mb.querySelector('.nvp-t').textContent=o?'Fermer':'Menu';
    if(o){last=document.activeElement;setTimeout(function(){var f=ls.querySelector('a');f&&f.focus({preventScroll:true})},120)}else if(last){mb.focus()}}
  mb.addEventListener('click',function(){open(!html.classList.contains('nvp-open'))});
  addEventListener('keydown',function(e){if(!html.classList.contains('nvp-open'))return;
    if(e.key==='Escape'){open(false);return}
    if(e.key==='Tab'){var f=[mb].concat([].slice.call(sh.querySelectorAll('a')));var i=f.indexOf(document.activeElement);
      if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});

  /* Sélecteur de piste (prototype) */
  var sw=el('div','nvp-sw','<b>Nav</b>');[['a','A · Îlot'],['b','B · Index'],['c','C · Rideau']].forEach(function(p){var b=el('button',null,p[1]);b.type='button';b.setAttribute('aria-pressed',p[0]===v);
    b.onclick=function(){localStorage.setItem('nvp',p[0]);var u=new URL(location.href);u.searchParams.set('nav',p[0]);location.href=u.toString()};sw.appendChild(b)});
  document.body.appendChild(sw);
})();
