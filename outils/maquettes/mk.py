import os;R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))+'/'
import os
D=R+'site/pistes-home/'
HEAD='''<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>{t} — maquette homepage</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500&family=Inter:wght@400;500&display=swap">
<link rel="stylesheet" href="gal.css"><style>{css}</style></head><body>
'''
INTRO="Je conçois des interfaces claires pour les startups et les marques, et j'enseigne l'UX/UI."
H1='Maxime Chassard, <em>product designer et enseignant</em>'
EM='.hero h1 em{font-style:normal;color:rgba(13,22,31,.32)}'
V={}
# 1 Index
V['g1-index']=('1 · Index',EM+'''
.hero{padding-top:clamp(160px,22vh,240px);padding-bottom:clamp(64px,8vw,96px)}
.hero h1{font-size:clamp(56px,7vw,112px);line-height:.94;max-width:12ch}
.hero p{margin-top:40px;font-size:17px;max-width:420px;color:var(--mut)}
.band{aspect-ratio:21/9}
.ix{border-top:1px solid var(--line)}
.ix a{display:grid;grid-template-columns:3fr 2fr 1fr;align-items:baseline;gap:24px;padding:28px 0;border-bottom:1px solid var(--line);transition:color .25s}
.ix h3{font-size:clamp(28px,3.4vw,48px)}.ix span{color:var(--mut)}.ix span:last-child{text-align:right;font-variant-numeric:tabular-nums}
.ix:hover a{color:rgba(13,22,31,.28)}.ix:hover a:hover{color:var(--ink)}
.pv{position:fixed;right:var(--pad);top:50%;width:min(28vw,420px);aspect-ratio:4/3;border-radius:var(--r);overflow:hidden;pointer-events:none;opacity:0;transform:translateY(-50%);transition:opacity .3s;z-index:5}
.pv.on{opacity:1}.pv img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0}.pv img.on{opacity:1}
@media(max-width:760px){.ix a{grid-template-columns:1fr;gap:4px}.ix span:last-child{text-align:left}.pv{display:none}}''',
f'''<header class="w hero"><h1 data-r>{H1}</h1><p data-r>{INTRO}</p></header>
<div class="w"><div class="ph band" data-r><img src="/assets/projets/sncf-connect/card.webp" alt=""></div></div>
<section class="sec"><div class="w"><h2 class="h2" data-r>Projets</h2><div class="ix" id="ix" data-r></div><div class="pv" id="pv" aria-hidden="true"></div></div></section>''',
'''ix.innerHTML=P.map(function(p){return '<a href="'+p.u+'" data-i="'+p.i+'"><h3>'+p.t+'</h3><span>'+p.c+' · '+p.k+'</span><span>'+p.y+'</span></a>'}).join('');
pv.innerHTML=P.map(function(p){return '<img src="'+p.i+'" alt="" data-k="'+p.i+'">'}).join('');
ix.addEventListener('mouseover',function(e){var a=e.target.closest('a');if(!a)return;pv.classList.add('on');pv.querySelectorAll('img').forEach(function(i){i.classList.toggle('on',i.dataset.k===a.dataset.i)})});
ix.addEventListener('mouseleave',function(){pv.classList.remove('on')});''')
# 2 Grille asymétrique
V['g2-grille']=('2 · Grille',EM+'''
.hero{padding-top:clamp(160px,22vh,240px);padding-bottom:clamp(80px,10vw,128px);display:grid;grid-template-columns:7fr 4fr;gap:48px;align-items:end}
.hero h1{font-size:clamp(48px,6vw,96px);line-height:.96}
.hero p{font-size:17px;color:var(--mut);max-width:36ch}
.gr{display:grid;grid-template-columns:repeat(12,1fr);column-gap:clamp(16px,2vw,32px);row-gap:clamp(64px,8vw,112px)}
.gr a:nth-child(1){grid-column:1/8}.gr a:nth-child(1) .ph{aspect-ratio:4/3}
.gr a:nth-child(2){grid-column:9/13;align-self:end}.gr a:nth-child(2) .ph{aspect-ratio:4/5}
.gr a:nth-child(3){grid-column:2/6}.gr a:nth-child(3) .ph{aspect-ratio:4/5}
.gr a:nth-child(4){grid-column:7/13;margin-top:20vh}.gr a:nth-child(4) .ph{aspect-ratio:3/2}
.gr a:nth-child(5){grid-column:1/13}.gr a:nth-child(5) .ph{aspect-ratio:21/9}
.gr a:nth-child(6){grid-column:1/6}.gr a:nth-child(6) .ph{aspect-ratio:1}
.gr a:nth-child(7){grid-column:8/13;margin-top:16vh}.gr a:nth-child(7) .ph{aspect-ratio:4/3}
@media(max-width:760px){.hero{grid-template-columns:1fr}.gr a{grid-column:1/13!important;margin:0!important}}''',
f'''<header class="w hero"><h1 data-r>{H1}</h1><p data-r>{INTRO}</p></header>
<section class="w"><div class="gr" id="gr"></div></section>''',
'''gr.innerHTML=P.map(function(p){return '<a href="'+p.u+'" data-r><div class="ph"><img src="'+p.i+'" alt="'+p.t+'"></div><div class="cap"><b>'+p.t+'</b><span>'+p.c+' · '+p.y+'</span></div></a>'}).join('');''')
# 3 Plein cadre
V['g3-plein-cadre']=('3 · Plein cadre','''
.top{height:100vh;min-height:560px;position:relative}
.top .ph{position:absolute;inset:0;border-radius:0}
.hero{padding-block:clamp(56px,7vw,96px) clamp(96px,12vw,160px);display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:end}
.hero h1{font-size:clamp(48px,6vw,96px);line-height:.96}
.hero p{font-size:17px;color:var(--mut);max-width:38ch;justify-self:end}
.fc{display:grid;gap:clamp(96px,12vw,160px)}
.fc .ph{aspect-ratio:16/9}
.fc .cap{font-size:17px;margin-top:20px}
@media(max-width:760px){.top{height:70vh}.hero{grid-template-columns:1fr}.hero p{justify-self:start}}''',
f'''<div class="top"><div class="ph"><img src="/assets/projets/ca-joue/card.webp" alt=""></div></div>
<header class="w hero"><h1 data-r>Maxime Chassard</h1><p data-r>Product designer et enseignant. {INTRO}</p></header>
<section class="w"><div class="fc" id="fc"></div></section>''',
'''fc.innerHTML=P.map(function(p){return '<a href="'+p.u+'" data-r><div class="ph"><img src="'+p.i+'" alt="'+p.t+'"></div><div class="cap"><b>'+p.t+'</b><span>'+p.c+' · '+p.k+' · '+p.y+'</span></div></a>'}).join('');''')
# 4 Planche contact
V['g4-planche']=('4 · Planche',EM+'''
.hero{padding-top:clamp(160px,22vh,240px);padding-bottom:clamp(64px,8vw,96px)}
.hero h1{font-size:clamp(48px,6vw,96px);line-height:.96;max-width:14ch}
.hero p{margin-top:32px;font-size:17px;color:var(--mut);max-width:420px}
.pl{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(12px,1.6vw,24px);row-gap:40px}
.pl .ph{aspect-ratio:4/5}
.pl .cap{font-size:14px;margin-top:10px;flex-direction:column;gap:2px}
.pl a:first-child{grid-column:span 2;grid-row:span 2}.pl a:first-child .ph{aspect-ratio:auto;height:calc(100% - 52px)}
@media(max-width:760px){.pl{grid-template-columns:1fr 1fr}.pl a:first-child{grid-row:auto}.pl a:first-child .ph{aspect-ratio:4/3;height:auto}}''',
f'''<header class="w hero"><h1 data-r>{H1}</h1><p data-r>{INTRO}</p></header>
<section class="w"><div class="pl" id="pl"></div></section>''',
'''var ex=[{t:'Verre à insert',c:'Design industriel',y:2026,u:'/design-verre-a-insert',i:'/assets/verre-famille.webp'}];
pl.innerHTML=P.concat(ex).map(function(p){return '<a href="'+p.u+'" data-r><div class="ph"><img src="'+p.i+'" alt="'+p.t+'"></div><div class="cap"><b>'+p.t+'</b><span>'+p.c+' · '+p.y+'</span></div></a>'}).join('');''')
# 5 Colonne fixe
V['g5-split']=('5 · Colonne fixe','''
.sp{display:grid;grid-template-columns:5fr 7fr;gap:clamp(32px,5vw,80px)}
.sp aside{position:sticky;top:0;height:100vh;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(120px,16vh,160px) 0 96px}
.sp h1{font-size:clamp(44px,4.6vw,72px);line-height:.98}
.sp h1 em{font-style:normal;color:rgba(13,22,31,.32)}
.sp aside>div>p{margin-top:24px;font-size:17px;color:var(--mut);max-width:36ch}
.ls a{display:flex;justify-content:space-between;padding:10px 0;border-top:1px solid var(--line);color:rgba(13,22,31,.38);transition:color .25s;font-size:15px}
.ls a.on,.ls a:hover{color:var(--ink)}
.st{padding:clamp(120px,16vh,160px) 0 96px;display:grid;gap:clamp(24px,3vw,40px)}
.st .ph{aspect-ratio:4/3}
@media(max-width:760px){.sp{grid-template-columns:1fr}.sp aside{position:static;height:auto;padding-bottom:0}.ls{display:none}.st{padding-top:48px}}''',
f'''<div class="w sp"><aside><div><h1 data-r>Maxime Chassard, <em>product designer et enseignant</em></h1><p data-r>{INTRO}</p></div><nav class="ls" id="ls" data-r></nav></aside><div class="st" id="st"></div></div>''',
'''ls.innerHTML=P.map(function(p,i){return '<a href="'+p.u+'" data-n="'+i+'"><span>'+p.t+'</span><span>'+p.y+'</span></a>'}).join('');
st.innerHTML=P.map(function(p,i){return '<a href="'+p.u+'" data-n="'+i+'" class="ph"><img src="'+p.i+'" alt="'+p.t+'"></a>'}).join('');
var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){ls.querySelectorAll('a').forEach(function(a){a.classList.toggle('on',a.dataset.n===e.target.dataset.n)})}})},{rootMargin:'-45% 0px -45% 0px'});
st.querySelectorAll('a').forEach(function(a){o.observe(a)});''')
# 6 Défilant horizontal piloté par le scroll
V['g6-defilant']=('6 · Défilant',EM+'''
.hero{padding-top:clamp(160px,22vh,240px);padding-bottom:clamp(48px,6vw,80px);display:flex;justify-content:space-between;align-items:end;gap:48px}
.hero h1{font-size:clamp(48px,6vw,96px);line-height:.96;max-width:12ch}
.hero p{font-size:17px;color:var(--mut);max-width:36ch}
.hz{position:relative}
.hz .pin{position:sticky;top:0;height:100vh;overflow:hidden;display:flex;align-items:center}
.tr{display:flex;gap:clamp(16px,2vw,32px);padding:0 var(--pad);will-change:transform}
.tr a{flex:none;width:clamp(280px,34vw,560px)}
.tr .ph{aspect-ratio:4/5}
.ct{position:absolute;left:var(--pad);bottom:40px;font-size:14px;color:var(--mut);font-variant-numeric:tabular-nums}
@media(max-width:760px){.hero{display:block}.hero p{margin-top:24px}.hz{height:auto!important}.hz .pin{position:static;height:auto;overflow-x:auto;padding:24px 0}.tr{transform:none!important}.tr a{width:72vw}.ct{display:none}}''',
f'''<header class="w hero"><h1 data-r>{H1}</h1><p data-r>{INTRO}</p></header>
<section class="hz" id="hz"><div class="pin"><div class="tr" id="tr"></div><p class="ct" id="ct"></p></div></section>''',
'''tr.innerHTML=P.map(function(p){return '<a href="'+p.u+'"><div class="ph"><img src="'+p.i+'" alt="'+p.t+'"></div><div class="cap"><b>'+p.t+'</b><span>'+p.c+' · '+p.y+'</span></div></a>'}).join('');
function sz(){if(innerWidth<=760){hz.style.height='';return}var d=tr.scrollWidth-innerWidth;hz.style.height=(innerHeight+d)+'px';mv()}
function mv(){if(innerWidth<=760)return;var r=hz.getBoundingClientRect(),d=tr.scrollWidth-innerWidth,k=Math.min(1,Math.max(0,-r.top/d||0));tr.style.transform='translateX('+(-k*d)+'px)';ct.textContent=Math.min(P.length,1+Math.round(k*(P.length-1)))+' / '+P.length}
addEventListener('scroll',mv,{passive:true});addEventListener('resize',sz);addEventListener('load',sz);sz();''')
# 7 Typographique
V['g7-typo']=('7 · Typo','''
.hero{padding-top:clamp(160px,22vh,240px);padding-bottom:clamp(80px,10vw,128px)}
.hero p{font-size:17px;color:var(--mut);max-width:44ch}
.hero p b{font-weight:500;color:var(--ink)}
.ty a{display:flex;align-items:center;gap:.3em;flex-wrap:wrap;border-top:1px solid var(--line);padding:clamp(16px,2vw,28px) 0;font:500 clamp(44px,7.4vw,128px)/1 Figtree,Inter,sans-serif;letter-spacing:-.04em;transition:color .25s}
.ty a:last-child{border-bottom:1px solid var(--line)}
.ty .ph{display:inline-block;height:.72em;aspect-ratio:4/3;flex:none;border-radius:2px}
.ty small{margin-left:auto;font:400 15px/1.4 Inter,sans-serif;letter-spacing:0;color:var(--mut);text-align:right}
.ty:hover a{color:rgba(13,22,31,.25)}.ty:hover a:hover{color:var(--ink)}
@media(max-width:760px){.ty small{margin-left:0;text-align:left;width:100%}}''',
f'''<header class="w hero"><p data-r><b>Maxime Chassard</b>, product designer et enseignant à Paris. {INTRO}</p></header>
<section class="w"><div class="ty" id="ty"></div></section>''',
'''ty.innerHTML=P.map(function(p,i){var im='<span class="ph"><img src="'+p.i+'" alt=""></span>',w=p.t.split(' '),t=w.length>1?w[0]+' '+im+' '+w.slice(1).join(' '):(i%2?im+' '+p.t:p.t+' '+im);return '<a href="'+p.u+'" data-r>'+t+'<small>'+p.c+' · '+p.k+'<br>'+p.y+'</small></a>'}).join('');''')
# 8 Cartel
V['g8-cartel']=('8 · Cartel','''
.top{min-height:100vh;display:grid;place-items:center;padding:120px var(--pad) 64px}
.top figure{width:min(44vw,560px,(100vh - 280px)*.8)}
.top .ph{aspect-ratio:4/5}
.top figcaption{margin-top:20px;display:grid;grid-template-columns:1fr auto;gap:4px 24px;font-size:15px}
.top figcaption h1{font:500 15px/1.4 Inter,sans-serif;letter-spacing:0}
.top figcaption p{color:var(--mut)}
.ca{display:grid;gap:clamp(128px,18vw,240px);padding-top:clamp(64px,8vw,128px)}
.ca a{display:grid;grid-template-columns:repeat(12,1fr);gap:24px;align-items:end}
.ca .ph{aspect-ratio:4/3;grid-column:3/9}
.ca a:nth-child(even) .ph{grid-column:5/11;grid-row:1}
.ca dl{grid-column:9/12;font-size:14px;line-height:1.5}
.ca a:nth-child(even) dl{grid-column:2/5;grid-row:1;text-align:right}
.ca dt{font-weight:500;font-size:15px}.ca dd{color:var(--mut)}
@media(max-width:760px){.top figure{width:100%}.ca a{display:block}.ca dl{margin-top:16px;text-align:left!important}}''',
f'''<div class="top"><figure data-r><div class="ph"><img src="/assets/ratp-metro-quai.webp" alt=""></div><figcaption><h1>Maxime Chassard</h1><p>Paris</p><p>Product designer et enseignant. {INTRO}</p></figcaption></figure></div>
<section class="w"><div class="ca" id="ca"></div></section>''',
'''ca.innerHTML=P.map(function(p){return '<a href="'+p.u+'" data-r><div class="ph"><img src="'+p.i+'" alt="'+p.t+'"></div><dl><dt>'+p.t+'</dt><dd>'+p.c+', '+p.y+'</dd><dd>'+p.k+'</dd></dl></a>'}).join('');''')

V['galerie']=('Galerie',""".hero{min-height:92vh;padding-top:clamp(140px,20vh,200px);padding-bottom:clamp(56px,8vh,96px);display:grid;gap:48px;align-content:end}
.hero h1{font-size:clamp(56px,7vw,112px);line-height:.94;max-width:12ch}
.hero h1 em{font-style:normal;color:rgba(13,22,31,.24)}
.hero .intro{font-size:17px;max-width:400px;color:rgba(13,22,31,.5)}
.acts{display:flex;align-items:center;gap:32px;flex-wrap:wrap}
.av{font-size:15px;color:rgba(13,22,31,.5);display:flex;align-items:center;gap:10px}
.av::before{content:"";width:8px;height:8px;border-radius:50%;background:#3FA66B}
/* A : deux colonnes, texte et CTA en bas à droite */
.hero[data-h=a]{grid-template-columns:7fr 5fr;align-items:end}
.hero[data-h=a] .rt{display:grid;gap:32px;justify-items:start;padding-bottom:12px}
.hero[data-h=a] .av{display:none}
/* B : titre pleine largeur, ligne de base texte à gauche / CTA à droite */
.hero[data-h=b] .rt{display:flex;justify-content:space-between;align-items:end;gap:32px;border-top:1px solid var(--line);padding-top:32px}
.hero[data-h=b] .av{display:none}
/* C : titre + texte à gauche, disponibilité + CTA à droite */
.hero[data-h=c]{grid-template-columns:7fr 5fr;align-items:end}
.hero[data-h=c] .rt{display:grid;gap:24px;justify-items:end;padding-bottom:12px;grid-column:2;grid-row:1/3;align-self:end}
.hero[data-h=c] .intro{grid-column:1;grid-row:2}
.hd{display:flex;justify-content:space-between;align-items:baseline;gap:24px;margin-bottom:56px}.hd .h2{margin:0}
.ty a{display:flex;align-items:center;gap:.3em;flex-wrap:wrap;border-top:1px solid var(--line);padding:clamp(16px,2vw,28px) 0;font:500 clamp(44px,7.4vw,128px)/1 Figtree,Inter,sans-serif;letter-spacing:-.04em;transition:color .25s}
.ty a:last-child{border-bottom:1px solid var(--line)}
.ty .ph{display:inline-block;height:.72em;aspect-ratio:4/3;flex:none;border-radius:2px}
.ty small{margin-left:auto;font:400 15px/1.4 Inter,sans-serif;letter-spacing:0;color:var(--mut);text-align:right}
.ty:hover a{color:rgba(13,22,31,.25)}.ty:hover a:hover{color:var(--ink)}
.hs{max-width:calc(100vw - 24px);overflow-x:auto;scrollbar-width:none;position:fixed;left:50%;bottom:68px;transform:translateX(-50%);z-index:90;display:flex;gap:2px;padding:4px;border-radius:999px;background:#fff;box-shadow:0 6px 24px rgba(13,22,31,.18),inset 0 0 0 1px rgba(13,22,31,.08);font:500 13px/1 Inter,sans-serif}
.hs span{padding:10px 8px 10px 12px;color:rgba(13,22,31,.5)}.hs button{white-space:nowrap;border:0;background:none;font:inherit;padding:10px 12px;border-radius:999px;cursor:pointer;color:#0d161f}.hs button[aria-pressed=true]{background:#0d161f;color:#fff}

@media(max-width:760px){.hero{min-height:0}.hero[data-h]{grid-template-columns:1fr}.hero[data-h] .rt{display:grid;justify-items:start;gap:24px;border:0;padding:0}.hero[data-h=c] .intro{grid-row:auto}.ty small{margin-left:0;text-align:left;width:100%}}""",
f"""<header class="w hero" data-h="b" id="hero"><h1 data-r>{H1}</h1><p class="intro" data-r>{INTRO}</p><div class="rt" data-r><p class="av">Basé à Paris, disponible pour de nouveaux projets</p><div class="acts"><a class="cta" href="/contact">Lancer la conversation<i></i></a><a class="t2" href="#projets">Voir les projets</a></div></div></header>
<section class="sec" id="projets" style="padding-top:clamp(96px,12vw,160px)"><div class="w"><div class="hd" data-r><h2 class="h2">Projets</h2><a class="t2" href="/projects">Tous les projets</a></div><div class="ty" id="ty"></div></div></section>""",
"""ty.innerHTML=P.slice(0,4).map(function(p,i){var im='<span class="ph"><img src="'+p.i+'" alt=""></span>',w=p.t.split(' '),t=w.length>1?w[0]+' '+im+' '+w.slice(1).join(' '):(i%2?im+' '+p.t:p.t+' '+im);return '<a href="'+p.u+'" data-r>'+t+'<small>'+p.c+' · '+p.k+'<br>'+p.y+'</small></a>'}).join('');
hero.querySelector('.rt').prepend(hero.querySelector('.intro'));""")
V.pop('galerie',None)
for k,(t,css,html,js) in V.items():
  open(D+k+'.html','w').write(HEAD.format(t=t,css=css)+html+'\n<div id="S"></div>\n<script src="gal.js"></script><script>(function(){'+js+'\n})()</script></body></html>\n')
print('ok')
