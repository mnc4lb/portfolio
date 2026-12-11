import os;R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))+'/'
D=R+'site/pistes-home/'
HEAD='''<!doctype html><html lang="fr" class="lock"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>{t} — hero</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500&family=Inter:wght@400;500&display=swap">
<link rel="stylesheet" href="gal.css"><style>{css}</style></head><body>
'''
STAR='<svg viewBox="0 0 180 181" fill="currentColor" aria-hidden="true"><rect x="26.46" y="27.63" width="17.44" height="79.36" rx="6.06" transform="rotate(-22.94 26.46 27.63)"/><rect y="84.61" width="17.44" height="79.36" rx="6.06" transform="rotate(-63.04 0 84.61)"/><rect x="16.31" y="144.92" width="17.44" height="79.36" rx="6.06" transform="rotate(-103.45 16.31 144.92)"/><rect x="67.43" y="180.45" width="17.44" height="79.36" rx="6.06" transform="rotate(-142.17 67.43 180.45)"/><rect x="130.59" y="175.04" width="17.44" height="79.36" rx="6.06" transform="rotate(176.54 130.59 175.04)"/><rect x="174.89" y="131" width="17.44" height="79.36" rx="6.06" transform="rotate(137.24 174.89 131)"/><rect x="180" y="68.13" width="17.44" height="79.36" rx="6.06" transform="rotate(96.48 180 68.13)"/><rect x="143.94" y="16.66" width="17.44" height="79.36" rx="6.06" transform="rotate(57.24 143.94 16.66)"/><rect x="83.69" width="17.44" height="79.36" rx="6.06" transform="rotate(17.58 83.69 0)"/></svg>'
INTRO="Je conçois des interfaces claires pour les startups et les marques, et j'enseigne l'UX/UI."
ACTS='<div class="acts"><a class="cta" href="/contact">Lancer la conversation<i></i></a><a class="t2" href="#projets">Voir les projets</a></div>'
SW=[('h1-logo','1 · Logo animé'),('h2-minimal','2 · Minimal'),('h3-typo','3 · Typo XXL'),('h4-retrecit','4 · Rétrécit au scroll'),('h5-ouverture','5 · Ouverture'),('h6-forme','6 · Forme vidéo'),('h7-cercle','7 · Cercle'),('h8-combo','8 · Ouverture + rétrécit')]
# hero clair commun (version B)
HB_CSS='''.hb{min-height:100vh;padding-top:clamp(140px,20vh,200px);padding-bottom:clamp(56px,8vh,96px);display:grid;gap:48px;align-content:end}
.hb h1{font-size:clamp(56px,7vw,112px);line-height:.94;max-width:12ch}
.hb h1 em{font-style:normal;color:rgba(13,22,31,.24)}
.rt{display:flex;justify-content:space-between;align-items:end;gap:32px;}
.intro{font-size:17px;max-width:400px;color:rgba(13,22,31,.5)}
.acts{display:flex;align-items:center;gap:32px;flex-wrap:wrap}
.lock{overflow:hidden}
.ov{position:fixed;inset:0;z-index:80}
@media(max-width:760px){.rt{display:grid;justify-items:start;gap:24px}}'''
HB=f'<header class="w hb" id="hero"><h1>Maxime Chassard, <em>product designer et enseignant</em></h1><div class="rt"><p class="intro">{INTRO}</p>{ACTS}</div></header>'
TY_CSS='''.hd{display:flex;justify-content:space-between;align-items:baseline;gap:24px;margin-bottom:56px}.hd .h2{margin:0}
.ty a{display:flex;align-items:center;gap:.3em;flex-wrap:wrap;border-top:1px solid var(--line);padding:clamp(16px,2vw,28px) 0;font:500 clamp(44px,7.4vw,128px)/1 Figtree,Inter,sans-serif;letter-spacing:-.04em;transition:color .25s}
.ty a:last-child{border-bottom:1px solid var(--line)}
.ty .ph{display:inline-block;height:.72em;aspect-ratio:4/3;flex:none;border-radius:2px}
.ty small{margin-left:auto;font:400 15px/1.4 Inter,sans-serif;letter-spacing:0;color:var(--mut);text-align:right}
.ty:hover a{color:rgba(13,22,31,.25)}.ty:hover a:hover{color:var(--ink)}
@media(max-width:760px){.ty small{margin-left:0;text-align:left;width:100%}}'''
TY='<section class="sec" id="projets" style="padding-top:clamp(120px,14vw,200px)"><div class="w"><div class="hd" data-r><h2 class="h2">Projets</h2><a class="t2" href="/projects">Tous les projets</a></div><div class="ty" id="ty"></div></div></section>'
TY_JS="""ty.innerHTML=P.slice(0,4).map(function(p,i){var im='<span class="ph"><img src="'+p.i+'" alt=""></span>',w=p.t.split(' '),t=w.length>1?w[0]+' '+im+' '+w.slice(1).join(' '):(i%2?im+' '+p.t:p.t+' '+im);return '<a href="'+p.u+'" data-r>'+t+'<small>'+p.c+' · '+p.k+'<br>'+p.y+'</small></a>'}).join('');"""
# utilitaire commun d'intro
UTIL="""var R=document.documentElement,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;history.scrollRestoration='manual';scrollTo(0,0);
function at(ms,f){setTimeout(f,rm?0:ms)}function done(){R.classList.remove('lock');R.classList.add('done')}"""
def split(t):return ''.join('<span class="l"><i style="--k:%d">%s</i></span>'%(i,'&nbsp;' if c==' ' else c) for i,c in enumerate(t))
V={}
# 1 · Logo animé — lettres qui montent, puis le rideau entier remonte et dévoile le site
V['h1-logo']=('1 · Logo animé',HB_CSS+'''
.ov{background:var(--ink);color:#F7FAFC;display:grid;place-items:center;transition:transform 1s cubic-bezier(.76,0,.24,1)}
.wm{font:500 clamp(56px,11vw,200px)/1 Figtree,Inter,sans-serif;letter-spacing:-.045em;white-space:nowrap;transition:transform 1s cubic-bezier(.76,0,.24,1)}
.wm .l{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.06em}
.wm i{display:inline-block;font-style:normal;transform:translateY(105%);transition:transform .8s cubic-bezier(.2,.7,.2,1);transition-delay:calc(var(--k)*35ms)}
.go .wm i{transform:none}
.up .ov{transform:translateY(-100%)}
.up .wm{transform:translateY(30vh)}
.hb>*{opacity:0;transform:translateY(24px);transition:opacity .8s var(--e),transform .8s var(--e)}
.done .hb>*{opacity:1;transform:none}.done .hb>*+*{transition-delay:.12s}''',
'<div class="ov" aria-hidden="true"><div class="wm">'+split('Maxime Chassard')+'</div></div>'+HB,
UTIL+"""at(80,function(){R.classList.add('go')});at(1500,function(){R.classList.add('up')});at(2000,done);""")
# 2 · Minimal — l'étoile tourne, un balayage, le hero apparaît
V['h2-minimal']=('2 · Minimal',HB_CSS+'''
.ov{background:var(--bg);display:grid;place-items:center;transition:opacity .01s 1.6s}
.ov .s{width:64px;height:64px;color:var(--ink);transform:scale(.6) rotate(-90deg);opacity:0;transition:transform 1s cubic-bezier(.2,.7,.2,1),opacity .4s}
.go .ov .s{transform:none;opacity:1}
.sw2{position:fixed;inset:0;z-index:81;background:var(--ink);transform:scaleX(0);transform-origin:left;pointer-events:none}
.swp .sw2{animation:swp 1s cubic-bezier(.76,0,.24,1) forwards}
@keyframes swp{50%{transform:scaleX(1);transform-origin:left}50.1%{transform-origin:right}100%{transform:scaleX(0);transform-origin:right}}
.swp .ov{opacity:0}
.hb>*{opacity:0;transition:opacity 1s var(--e)}
.done .hb>*{opacity:1}''',
'<div class="ov" aria-hidden="true"><div class="s">'+STAR+'</div></div><div class="sw2" aria-hidden="true"></div>'+HB,
UTIL+"""at(60,function(){R.classList.add('go')});at(1000,function(){R.classList.add('swp')});at(1500,done);""")
# 3 · Typo XXL — l'étoile se remplit, l'écran de chargement remonte, nom géant
V['h3-typo']=('3 · Typo XXL','''.lock{overflow:hidden}.ov{position:fixed;inset:0;z-index:80}
.ov{background:var(--ink);color:#F7FAFC;display:grid;place-items:center;transition:transform .9s cubic-bezier(.76,0,.24,1)}
.ld{position:relative;width:96px;height:96px}
.ld svg{position:absolute;inset:0;width:100%;height:100%}
.ld .a{color:rgba(247,250,252,.16)}
.ld .b{clip-path:inset(100% 0 0 0);transition:clip-path 1.2s cubic-bezier(.6,0,.2,1)}
.go .ld .b{clip-path:inset(0 0 0 0)}
.pc{position:absolute;right:var(--pad);bottom:32px;font:500 15px/1 Inter,sans-serif;font-variant-numeric:tabular-nums;opacity:.6}
.up .ov{transform:translateY(-100%)}
.xx{min-height:100vh;display:grid;grid-template-rows:1fr auto;padding-top:clamp(120px,18vh,180px);padding-bottom:clamp(64px,9vh,88px)}
.xx .top{display:grid;grid-template-columns:repeat(12,1fr);gap:24px;align-items:start}
.xx .top p{grid-column:1/5;font-size:17px;color:rgba(13,22,31,.5);max-width:34ch}
.xx .top .acts{grid-column:9/13;justify-self:end}
.xx .top .role{grid-column:5/9;font-size:17px;color:var(--ink)}
.xx h1{font-size:var(--fs,12vw);line-height:.78;letter-spacing:-.06em;white-space:nowrap;margin:0 0 -.04em -.04em;overflow:hidden}
.xx h1 span{display:inline-block;transform:translateY(100%);transition:transform 1.1s cubic-bezier(.2,.7,.2,1) .15s}
.done .xx h1 span{transform:none}
.xx .top>*{opacity:0;transition:opacity .8s var(--e) .5s}.done .xx .top>*{opacity:1}
.acts{display:flex;align-items:center;gap:32px;flex-wrap:wrap}
@media(max-width:760px){.xx .top{grid-template-columns:1fr}.xx .top>*{grid-column:1!important;justify-self:start!important}.xx h1{white-space:nowrap}}''',
f'<div class="ov" aria-hidden="true"><div class="ld"><span class="a">{STAR}</span><span class="b">{STAR}</span></div><p class="pc" id="pc">0</p></div><header class="w xx" id="hero"><div class="top"><p>{INTRO}</p><p class="role">Product designer et enseignant, Paris</p>{ACTS}</div><h1><span>Maxime Chassard</span></h1></header>',
UTIL+"""var t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1300);pc.textContent=Math.round(100*(1-Math.pow(1-k,2)));if(k<1&&!rm)requestAnimationFrame(f)})(t0);
function fit(){var h=hero.querySelector('h1'),sp=h.querySelector('span'),w=hero.clientWidth-2*parseFloat(getComputedStyle(hero).paddingLeft);h.style.setProperty('--fs','100px');h.style.setProperty('--fs',(100*w/sp.scrollWidth)+'px')}fit();addEventListener('resize',fit);document.fonts.ready.then(fit);
at(60,function(){R.classList.add('go')});at(1450,function(){R.classList.add('up')});at(1900,done);""")
# 4 · Rétrécit — image plein écran qui se resserre en cadre au scroll
V['h4-retrecit']=('4 · Rétrécit','''.lock{overflow:visible}
.sk{height:170vh;position:relative}
.sk .pin{position:sticky;top:0;height:100vh;overflow:hidden}
.fr{position:absolute;inset:0;clip-path:inset(calc(var(--p,0)*12vh) calc(var(--p,0)*var(--pad)*1.6) calc(var(--p,0)*12vh) calc(var(--p,0)*var(--pad)*1.6) round calc(var(--p,0)*16px));will-change:clip-path}
.fr img{width:100%;height:100%;object-fit:cover;transform:scale(calc(1.08 - var(--p,0)*.08))}
.fr::after{content:"";position:absolute;inset:0;background:rgba(13,22,31,.38)}
.tx{position:absolute;left:0;right:0;bottom:0;z-index:2;color:#F7FAFC;padding-bottom:clamp(48px,8vh,96px);display:grid;gap:40px;transform:translateY(calc(var(--p,0)*-6vh));opacity:calc(1 - var(--p,0)*1.4)}
.tx h1{font-size:clamp(56px,7vw,112px);line-height:.94;max-width:12ch}
.tx h1 em{font-style:normal;color:rgba(247,250,252,.55)}
.tx .rt{display:flex;justify-content:space-between;align-items:end;gap:32px;}
.tx .intro{font-size:17px;max-width:400px;color:rgba(247,250,252,.72)}
.acts{display:flex;align-items:center;gap:32px;flex-wrap:wrap}
.tx .cta{background:var(--ice);color:var(--ink)}.tx .cta i{background:var(--ink)}.tx .cta i::before{background:var(--ice)}
.nv{mix-blend-mode:normal;color:#fff}
@media(max-width:760px){.tx .rt{display:grid;justify-items:start}}''',
f'<section class="sk" id="sk"><div class="pin"><div class="fr"><img src="/assets/projets/liora/card.webp" alt=""></div><div class="w tx"><h1>Maxime Chassard, <em>product designer et enseignant</em></h1><div class="rt"><p class="intro">{INTRO}</p>{ACTS}</div></div></div></section>',
"""document.documentElement.classList.remove('lock');function u(){var r=sk.getBoundingClientRect(),k=Math.min(1,Math.max(0,-r.top/(sk.offsetHeight-innerHeight)));sk.style.setProperty('--p',k.toFixed(3));document.querySelector('.nv').style.color=k>.05?'#0d161f':'#fff'}addEventListener('scroll',u,{passive:true});u();""")
# 5 · Ouverture — l'étoile, puis un petit cadre s'agrandit jusqu'au plein écran
V['h5-ouverture']=('5 · Ouverture',HB_CSS+'''
.ex{position:relative;height:100vh;overflow:hidden;background:var(--bg)}
.ex .fr{position:absolute;inset:0;clip-path:inset(38% 40% 38% 40% round 8px);transition:clip-path 1.3s cubic-bezier(.76,0,.24,1)}
.ex .fr img{width:100%;height:100%;object-fit:cover;transform:scale(1.25);transition:transform 1.6s cubic-bezier(.76,0,.24,1)}
.ex .fr::after{content:"";position:absolute;inset:0;background:rgba(13,22,31,.4);opacity:0;transition:opacity .8s .9s}
.ex .s{position:absolute;left:50%;top:50%;width:48px;height:48px;margin:-24px;color:var(--ink);opacity:0;transform:rotate(-120deg) scale(.6);transition:transform .8s cubic-bezier(.2,.7,.2,1),opacity .3s}
.go .ex .s{opacity:1;transform:none}
.open .ex .s{opacity:0;transition:opacity .2s}
.ex .fr{opacity:0}.open .ex .fr{opacity:1;clip-path:inset(0 0 0 0 round 0)}.open .ex .fr img{transform:none}.open .ex .fr::after{opacity:1}
.ex .tx{position:absolute;left:0;right:0;bottom:0;color:#F7FAFC;padding-bottom:clamp(48px,8vh,96px);display:grid;gap:40px}
.ex .tx>*{opacity:0;transform:translateY(24px);transition:opacity .8s var(--e),transform .8s var(--e)}
.done .ex .tx>*{opacity:1;transform:none}.done .ex .tx>*+*{transition-delay:.12s}
.ex h1{font-size:clamp(56px,7vw,112px);line-height:.94;max-width:12ch}.ex h1 em{font-style:normal;color:rgba(247,250,252,.55)}
.ex .rt{border-top-color:rgba(247,250,252,.24)}.ex .intro{color:rgba(247,250,252,.72)}
.ex .cta{background:var(--ice);color:var(--ink)}.ex .cta i{background:var(--ink)}.ex .cta i::before{background:var(--ice)}
.nv{mix-blend-mode:normal;color:#fff;opacity:0;transition:opacity .6s}.done .nv{opacity:1}''',
f'<section class="ex" id="hero"><span class="s">{STAR}</span><div class="fr"><img src="/assets/projets/sncf-connect/card.webp" alt=""></div><div class="w tx"><h1>Maxime Chassard, <em>product designer et enseignant</em></h1><div class="rt"><p class="intro">{INTRO}</p>{ACTS}</div></div></section>',
UTIL+"""at(60,function(){R.classList.add('go')});at(900,function(){R.classList.add('open')});at(1900,done);
addEventListener('scroll',function(){document.querySelector('.nv').style.color=scrollY>innerHeight*.9?'#0d161f':'#fff'},{passive:true});""")
# 6 · Forme vidéo — les images de projets défilent dans la forme de l'étoile
V['h6-forme']=('6 · Forme vidéo',HB_CSS+'''
.hs6{min-height:100vh;display:grid;grid-template-columns:6fr 5fr;gap:clamp(32px,5vw,80px);align-items:center;padding-top:96px;padding-bottom:64px}
.hs6 h1{font-size:clamp(52px,6vw,96px);line-height:.94}.hs6 h1 em{font-style:normal;color:rgba(13,22,31,.24)}
.hs6 .intro{margin:40px 0}
.sh{overflow:hidden;position:relative;aspect-ratio:180/181;width:100%;max-width:620px;justify-self:end}
.sh .m{overflow:hidden;position:absolute;inset:0;-webkit-mask:url(star.svg) center/contain no-repeat;mask:url(star.svg) center/contain no-repeat;animation:rot 60s linear infinite}
.sh img{position:absolute;inset:-10%;width:120%;height:120%;object-fit:cover;opacity:0;transition:opacity 1.2s;animation:rot 60s linear infinite reverse}
.sh img.on{opacity:1}
@keyframes rot{to{transform:rotate(360deg)}}
.hs6>*{opacity:0;transform:translateY(16px);transition:opacity .9s var(--e),transform .9s var(--e)}
.done .hs6>*{opacity:1;transform:none}.done .hs6>*+*{transition-delay:.15s}
@media(max-width:760px){.hs6{grid-template-columns:1fr}.sh{max-width:320px;justify-self:center}}
@media(prefers-reduced-motion:reduce){.sh .m,.sh img{animation:none}}''',
f'<header class="w hs6" id="hero"><div><h1>Maxime Chassard, <em>product designer et enseignant</em></h1><p class="intro">{INTRO}</p>{ACTS}</div><div class="sh" aria-hidden="true"><div class="m" id="mk"></div></div></header>',
UTIL+"""mk.innerHTML=P.slice(0,5).map(function(p,i){return '<img src="'+p.i+'" alt=""'+(i?'':' class="on"')+'>'}).join('');var ims=mk.querySelectorAll('img'),n=0;
if(!rm)setInterval(function(){ims[n].classList.remove('on');n=(n+1)%ims.length;ims[n].classList.add('on')},2800);at(60,done);""")
# 7 · Cercle — direction sombre : un cercle s'ouvre sur l'image, le texte monte
V['h7-cercle']=('7 · Cercle','''.lock{overflow:hidden}
body{background:var(--bg)}
.cr{position:relative;height:100vh;background:var(--ink);color:#F7FAFC;overflow:hidden}
.cr .fr{position:absolute;inset:0;clip-path:circle(0% at 72% 50%);transition:clip-path 1.6s cubic-bezier(.76,0,.24,1)}
.go .cr .fr{clip-path:circle(150% at 72% 50%)}
.cr .fr img{width:100%;height:100%;object-fit:cover;transform:scale(1.15);transition:transform 2.2s cubic-bezier(.2,.7,.2,1)}
.go .cr .fr img{transform:none}
.cr .fr::after{content:"";position:absolute;inset:0;background:rgba(13,22,31,.5)}
.cr .tx{position:absolute;left:0;right:0;bottom:0;padding-bottom:clamp(48px,8vh,96px);display:grid;gap:40px}
.cr h1{font-size:clamp(56px,7.4vw,120px);line-height:.92;max-width:11ch}
.cr h1 .ln{display:block;overflow:hidden}.cr h1 .ln span{display:block;transform:translateY(105%);transition:transform 1s cubic-bezier(.2,.7,.2,1)}
.cr h1 .ln:nth-child(2) span{transition-delay:.08s;color:rgba(247,250,252,.55)}.cr h1 .ln:nth-child(3) span{transition-delay:.16s;color:rgba(247,250,252,.55)}
.done .cr h1 .ln span{transform:none}
.cr .rt{display:flex;justify-content:space-between;align-items:end;gap:32px;;opacity:0;transition:opacity .8s .5s}
.done .cr .rt{opacity:1}
.cr .intro{font-size:17px;max-width:400px;color:rgba(247,250,252,.72)}
.acts{display:flex;align-items:center;gap:32px;flex-wrap:wrap}
.cr .cta{background:var(--ice);color:var(--ink)}.cr .cta i{background:var(--ink)}.cr .cta i::before{background:var(--ice)}
.nv{mix-blend-mode:normal;color:#fff}
@media(max-width:760px){.cr .rt{display:grid;justify-items:start}}''',
f'<section class="cr" id="hero"><div class="fr"><img src="/assets/projets/ca-joue/card.webp" alt=""></div><div class="w tx"><h1><span class="ln"><span>Maxime Chassard,</span></span><span class="ln"><span>product designer</span></span><span class="ln"><span>et enseignant</span></span></h1><div class="rt"><p class="intro">{INTRO}</p>{ACTS}</div></div></section>',
UTIL+"""at(120,function(){R.classList.add('go')});at(1100,done);
addEventListener('scroll',function(){document.querySelector('.nv').style.color=scrollY>innerHeight*.9?'#0d161f':'#fff'},{passive:true});""")

V['h8-combo']=('8 · Ouverture + rétrécit','''.lock{overflow:hidden}
.sk{height:175vh;position:relative}
.sk .pin{position:sticky;top:0;height:100vh;overflow:hidden;background:var(--bg)}
.sc{position:absolute;inset:0;clip-path:inset(calc(var(--p,0)*12vh) calc(var(--p,0)*var(--pad)*1.6) calc(var(--p,0)*12vh) calc(var(--p,0)*var(--pad)*1.6) round calc(var(--p,0)*16px))}
.fr{position:absolute;inset:0;opacity:0;clip-path:inset(38% 40% 38% 40% round 8px);transition:clip-path 1.3s cubic-bezier(.76,0,.24,1)}
.fr img{width:100%;height:100%;object-fit:cover;transform:scale(calc(1.25 - var(--o,0)*.17 - var(--p,0)*.08));transition:transform 1.6s cubic-bezier(.76,0,.24,1)}
.fr::after{content:"";position:absolute;inset:0;background:rgba(13,22,31,.36);opacity:0;transition:opacity .8s .9s}
.open .fr{opacity:1;clip-path:inset(0 0 0 0 round 0)}.open .fr{--o:1}.open .fr::after{opacity:1}
.done .fr img{transition:none}
.s8{position:absolute;left:50%;top:50%;width:48px;height:48px;margin:-24px;color:var(--ink);opacity:0;transform:rotate(-120deg) scale(.6);transition:transform .8s cubic-bezier(.2,.7,.2,1),opacity .3s;z-index:3}
.go .s8{opacity:1;transform:none}.open .s8{opacity:0;transition:opacity .2s}
.tx{position:absolute;left:0;right:0;bottom:0;z-index:2;color:#F7FAFC;padding-bottom:clamp(48px,8vh,96px);display:grid;gap:40px;transform:translateY(calc(var(--p,0)*-6vh));opacity:calc(1 - var(--p,0)*1.4)}
.tx>*{opacity:0;transform:translateY(24px);transition:opacity .8s var(--e),transform .8s var(--e)}
.done .tx>*{opacity:1;transform:none}.done .tx>*+*{transition-delay:.12s}
.tx h1{font-size:clamp(56px,7vw,112px);line-height:.94;max-width:12ch}
.tx h1 em{font-style:normal;color:rgba(247,250,252,.55)}
.tx .rt{display:flex;justify-content:space-between;align-items:end;gap:32px;}
.tx .intro{font-size:17px;max-width:400px;color:rgba(247,250,252,.72)}
.acts{display:flex;align-items:center;gap:32px;flex-wrap:wrap}
.tx .cta{background:var(--ice);color:var(--ink)}.tx .cta i{background:var(--ink)}.tx .cta i::before{background:var(--ice)}
.nv{mix-blend-mode:normal;color:#fff;opacity:0;transition:opacity .6s}.done .nv{opacity:1}
@media(max-width:760px){.tx .rt{display:grid;justify-items:start}}''',
f'<section class="sk" id="sk"><div class="pin"><span class="s8">{STAR}</span><div class="sc"><div class="fr"><img src="/assets/hero-bg.jpg" alt=""></div></div><div class="w tx"><h1>Maxime Chassard, <em>product designer et enseignant</em></h1><div class="rt"><p class="intro">{INTRO}</p>{ACTS}</div></div></div></section>',
UTIL+"""at(60,function(){R.classList.add('go')});at(900,function(){R.classList.add('open')});at(1900,done);
var nv=document.querySelector('.nv');function u(){var r=sk.getBoundingClientRect(),k=Math.min(1,Math.max(0,-r.top/(sk.offsetHeight-innerHeight)));sk.style.setProperty('--p',k.toFixed(3));nv.style.color=k>.05?'#0d161f':'#fff'}addEventListener('scroll',u,{passive:true});u();""")

sw='window.SW='+repr([list(x) for x in SW]).replace("'",'"')+';window.REPLAY=1;'
V['galerie']=V['h8-combo']
for k,(t,css,html,js) in V.items():
    open(D+k+'.html','w').write(HEAD.format(t=t,css=css+'\n'+TY_CSS)+html+'\n'+TY+'\n<div id="S"></div>\n<script>'+sw+'</script><script src="gal.js"></script><script>(function(){'+js+'\n'+TY_JS+'\n})()</script></body></html>\n')
open(D+'star.svg','w').write(STAR.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ').replace(' aria-hidden="true"',''))
print('ok')
