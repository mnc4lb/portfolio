/* Pistes de footer (prototype) : ?foot=0|1|2 (0 = actuel), mémorisé */
(function(){
  var html=document.documentElement,f=document.getElementById('site-footer');if(!f)return;
  var q=new URLSearchParams(location.search).get('foot'),v=q||localStorage.getItem('nvf')||'1';if(!/^[012]$/.test(v))v='1';localStorage.setItem('nvf',v);
  if(v!=='0')html.setAttribute('data-foot',v);
  var sfx=f.querySelector('.sfx'),star=f.querySelector('.sfst svg'),cur=location.pathname.replace(/\/$/,'')||'/';
  function roll(t){var w=function(c){return '<span class="'+c+'">'+t.split('').map(function(ch,k){return '<i style="--k:'+k+'">'+(ch===' '?'&nbsp;':ch)+'</i>'}).join('')+'</span>'};
    return '<span class="nvf-r" aria-hidden="true">'+w('nvf-r1')+w('nvf-r2')+'</span>'}
  function link(h,t,ext){var c=(h===cur)?' aria-current="page"':'';return '<a href="'+h+'" aria-label="'+t+(ext?' (nouvel onglet)':'')+'"'+c+(ext?' rel="noopener" target="_blank"':'')+'>'+roll(t+(ext?' ↗':''))+'</a>'}
  var menu=[['/projects','Projets'],['/services','Services'],['/about','À propos'],['/testimonials','Témoignages'],['/contact','Contact']];
  var nets=[['https://www.linkedin.com/in/maximechassard/','LinkedIn'],['https://dribbble.com/masha-design','Dribbble'],['https://www.malt.fr/profile/maximechassard','Malt'],['https://casar-studio.netlify.app','Casar Studio']];
  var s=star?star.outerHTML:'';
  var el=document.createElement('div');el.className='nvf';
  el.innerHTML='<div class="nvf-id"><span class="nvf-star" aria-hidden="true">'+s+'</span>Maxime Chassard</div>'+
   '<div class="nvf-cols">'+
   '<div><p class="nvf-h"><b>01</b>Menu</p><nav class="nvf-l" aria-label="Pied de page">'+menu.map(function(m){return link(m[0],m[1])}).join('')+'</nav></div>'+
   '<div><p class="nvf-h"><b>02</b>Réseaux</p><div class="nvf-l">'+nets.map(function(m){return link(m[0],m[1],1)}).join('')+'</div></div>'+
   '<div><p class="nvf-h"><b>03</b>Contact</p><div class="nvf-l">'+link('mailto:maxime.chassard@hotmail.com','maxime.chassard@hotmail.com')+'<span class="nvf-m">Paris, disponible pour de nouveaux projets</span></div></div>'+
   '<a class="nvf-up" href="#" aria-label="Revenir en haut de la page"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/></svg>Haut de page</a>'+
   '</div>'+
   '<div class="nvf-word" aria-hidden="true">Maxime Chassard<span>.</span></div>'+
   '<div class="nvf-bot"><span class="nvf-star" aria-hidden="true">'+s+'</span><span>© 2026 — Paris</span></div>';
  f.appendChild(el);if(v!=='0'&&sfx)sfx.removeAttribute('data-relief');
  el.querySelector('.nvf-up').addEventListener('click',function(e){e.preventDefault();scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
  /* 1 : on sort « On commence quand ? » du footer pour qu'il recouvre le footer collé en bas */
  if(v==='1'&&sfx){var wr=document.createElement('div');wr.className='sf nvf-pre';f.parentNode.insertBefore(wr,f);wr.appendChild(sfx)}
  var word=el.querySelector('.nvf-word'),tk=false;
  function upd(){tk=false;var vh=innerHeight;
    if(v==='1'){var r=f.getBoundingClientRect(),h=f.offsetHeight,p=Math.min(1,Math.max(0,(vh-(sfx?sfx.parentNode.getBoundingClientRect().bottom:r.top))/h));var ov=Math.max(0,word.scrollWidth-el.clientWidth+parseFloat(getComputedStyle(el).paddingLeft));word.style.transform='translateX('+(-p*ov).toFixed(1)+'px)'}
    if(v==='2'&&sfx){var b=sfx.getBoundingClientRect(),p2=Math.min(1,Math.max(0,(vh-b.bottom)/(vh*.35)));sfx.style.setProperty('--p2',p2.toFixed(3))}}
  addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);upd();
  /* sélecteur (prototype) */
  var sw=document.createElement('div');sw.className='nvp-sw nvp-sw2';sw.innerHTML='<b>Footer</b>';
  [['0','Actuel'],['1','1 · Révélation'],['2','2 · Carte']].forEach(function(p){var b=document.createElement('button');b.type='button';b.textContent=p[1];b.setAttribute('aria-pressed',p[0]===v);
    b.onclick=function(){localStorage.setItem('nvf',p[0]);var u=new URL(location.href);u.searchParams.set('foot',p[0]);location.href=u.toString()};sw.appendChild(b)});
  document.body.appendChild(sw);
})();
