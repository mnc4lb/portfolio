(function(){"use strict";
var host=document.querySelector("[data-atelier]");if(!host)return;
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
host.innerHTML='<div class="atl" id="atelier" data-open="0" data-show="0"><button class="atl-hd" id="atl-hd" type="button" aria-expanded="false" aria-controls="atl-in"><i aria-hidden="true"></i><span>Jouer dans mon bureau</span></button><div class="atl-in" id="atl-in" role="region" aria-label="Bureau : plan de travail"><div class="atl-pg"><div class="atl-col" id="cl"></div><div><svg class="atl-dsk" id="dsk" viewBox="0 0 480 330" role="img" aria-label="Plan de travail en isométrique"></svg></div><div class="atl-col atl-r" id="cr"></div></div><div class="atl-bt"><button type="button" id="e-rand">Poser au hasard</button><button type="button" id="e-clr">Vider</button></div><p class="atl-hp">Glisse un objet sur le plan. Reprends-en un pour le déplacer, lâche-le hors du plan pour l\'enlever.</p></div></div>';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
function clamp(v,a,b){return Math.min(b==null?1:b,Math.max(a==null?0:a,v))}
var at=$("#atelier"),hd=$("#atl-hd");
function setOpen(o){at.dataset.open=o?"1":"0";hd.setAttribute("aria-expanded",o)}
hd.addEventListener("click",function(){setOpen(at.dataset.open!=="1")});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&at.dataset.open==="1"){setOpen(false);hd.focus()}});
var bar=document.querySelector("#site-footer .sfb")||document.getElementById("site-footer");
new IntersectionObserver(function(es){var v=es[0].isIntersecting;at.dataset.show=v?"1":"0";if(!v)setOpen(false)}).observe(bar);
/* isométrie */
function Iso(TW){var TH=TW/2;
  function P(c,r,z){return [(c-r)*TW/2,(c+r)*TH/2-z]}
  function f(v){return v.toFixed(1)}
  function poly(pts,fill,x){return '<polygon points="'+pts.map(function(p){return f(p[0])+','+f(p[1])}).join(' ')+'" fill="'+fill+'" '+(x||'')+'/>'}
  function box(dc,dr,ac,ar,h,z0,C){var t=z0+h,top=[P(dc-ac,dr-ar,t),P(dc+ac,dr-ar,t),P(dc+ac,dr+ar,t),P(dc-ac,dr+ar,t)],
    L=[P(dc-ac,dr+ar,t),P(dc+ac,dr+ar,t),P(dc+ac,dr+ar,z0),P(dc-ac,dr+ar,z0)],R=[P(dc+ac,dr-ar,t),P(dc+ac,dr+ar,t),P(dc+ac,dr+ar,z0),P(dc+ac,dr-ar,z0)];
    return poly(L,C[1])+poly(R,C[2])+poly(top,C[0])}
  function cyl(rho,h,z0,C,dc,dr,op){dc=dc||0;dr=dr||0;var rx=.707*rho*TW,ry=.707*rho*TH,o=P(dc,dr,0),x=o[0],y=o[1]-z0,yt=y-h,ex=op?' opacity="'+op+'"':'';
    return '<g'+ex+'><path d="M'+f(x-rx)+' '+f(yt)+' L'+f(x-rx)+' '+f(y)+' A'+f(rx)+' '+f(ry)+' 0 0 0 '+f(x)+' '+f(y+ry)+' L'+f(x)+' '+f(yt+ry)+' Z" fill="'+C[1]+'"/>'+
      '<path d="M'+f(x)+' '+f(yt+ry)+' L'+f(x)+' '+f(y+ry)+' A'+f(rx)+' '+f(ry)+' 0 0 0 '+f(x+rx)+' '+f(y)+' L'+f(x+rx)+' '+f(yt)+' Z" fill="'+C[2]+'"/>'+
      '<ellipse cx="'+f(x)+'" cy="'+f(yt)+'" rx="'+f(rx)+'" ry="'+f(ry)+'" fill="'+C[0]+'"/></g>'}
  function ball(R,z0,col,hi,dc,dr){var o=P(dc||0,dr||0,0);return '<ellipse cx="'+f(o[0])+'" cy="'+f(o[1]+1)+'" rx="'+f(R*.9)+'" ry="'+f(R*.4)+'" fill="rgba(0,0,0,.18)"/><circle cx="'+f(o[0])+'" cy="'+f(o[1]-z0-R)+'" r="'+R+'" fill="'+col+'"/><circle cx="'+f(o[0]-R*.32)+'" cy="'+f(o[1]-z0-R*1.3)+'" r="'+f(R*.34)+'" fill="'+hi+'" opacity=".85"/>'}
  return {P:P,poly:poly,box:box,cyl:cyl,ball:ball,f:f,TW:TW,TH:TH}}
var K={ice:['#E7F3FE','#BCDEFC','#8DB8DE'],navy:['#33485C','#1F3042','#0d161f'],white:['#FFFFFF','#E4EBF1','#C5D1DB'],coral:['#F4A29F','#E5625E','#B94643'],mint:['#D6F7DE','#9BE3B0','#69BC84'],wood:['#F6E3C6','#E9C58B','#C99D5B'],leaf:['#7FD39A','#4FB574','#2F8E55']};

/* objets du plan de travail */
var D=Iso(64),OBJ={};
function sh(){var o=D.P(0,0,0);return '<ellipse cx="0" cy="1" rx="17" ry="7" fill="rgba(0,0,0,.16)"/>'}
OBJ.pomme={n:'Pomme',h:22,s:function(){return D.ball(11,0,'#E5625E','#fff')+'<ellipse cx="3" cy="-24" rx="5" ry="2.4" fill="#4FB574" transform="rotate(-30 3 -24)"/><path d="M0 -21 L0 -26" stroke="#5a3b24" stroke-width="1.6"/>'}};
OBJ.livres={n:'Livres',h:19,s:function(){return sh()+D.box(0,0,.34,.24,6,0,K.navy)+D.box(.03,0,.32,.22,6,6,K.ice)+D.box(-.02,0,.3,.22,6,12,K.mint)}};
OBJ.plante={n:'Plante',h:36,s:function(){return sh()+D.cyl(.2,13,0,K.white)+'<ellipse cx="0" cy="-14" rx="6" ry="2.6" fill="#5a3b24"/>'+'<ellipse cx="-7" cy="-24" rx="4.4" ry="10" fill="#4FB574" transform="rotate(-28 -7 -24)"/><ellipse cx="7" cy="-25" rx="4.4" ry="11" fill="#7FD39A" transform="rotate(26 7 -25)"/><ellipse cx="0" cy="-29" rx="4.4" ry="11" fill="#2F8E55"/>'}};
OBJ.lampe={n:'Lampe',h:44,s:function(){return sh()+D.cyl(.2,4,0,K.navy)+'<rect x="-1.4" y="-30" width="2.8" height="27" fill="#1F3042"/><path d="M-13 -26 L-8 -44 L8 -44 L13 -26 Z" fill="#BCDEFC"/><path d="M0 -44 L8 -44 L13 -26 L0 -26 Z" fill="#8DB8DE"/><ellipse cx="0" cy="-26" rx="13" ry="4" fill="#E7F3FE"/>'}};
OBJ.mug={n:'Mug',h:16,s:function(){return sh()+'<path d="M13 -10 Q22 -10 22 -5 Q22 1 13 0" fill="none" stroke="#C5D1DB" stroke-width="3"/>'+D.cyl(.19,16,0,K.white)+'<ellipse cx="0" cy="-16" rx="9.5" ry="4.3" fill="#5a3b24"/>'}};
OBJ.verre={n:'Verre',h:24,s:function(){return sh()+D.cyl(.19,24,0,['#E7F3FE','#BCDEFC','#8DB8DE'],0,0,.78)+'<ellipse cx="0" cy="-1" rx="6.5" ry="3" fill="#1F3042"/><ellipse cx="0" cy="-24" rx="9.5" ry="4.3" fill="none" stroke="#fff" stroke-width="1"/>'}};
OBJ.cube={n:'Cube',h:26,s:function(){return sh()+D.box(0,0,.3,.3,26,0,K.wood)}};
OBJ.laptop={n:'Ordinateur',h:24,s:function(){var P=D.P,sc=[P(-.34,-.22,24),P(.34,-.22,24),P(.34,-.22,6),P(-.34,-.22,6)];
  return sh()+D.box(0,.02,.36,.3,3,0,K.navy)+D.box(0,-.26,.36,.025,24,3,K.navy)+'<polygon points="'+[P(-.31,-.235,21),P(.31,-.235,21),P(.31,-.235,6),P(-.31,-.235,6)].map(function(p){return D.f(p[0])+','+D.f(p[1])}).join(' ')+'" fill="#BCDEFC" opacity="0"/>'+
    D.poly([P(-.33,-.2,23),P(.33,-.2,23),P(.33,-.2,7),P(-.33,-.2,7)],'#BCDEFC')}};
OBJ.crayons={n:'Crayons',h:30,s:function(){return sh()+'<rect x="-6" y="-33" width="3" height="22" fill="#E5625E" transform="rotate(-8 -5 -22)"/><rect x="-1" y="-36" width="3" height="25" fill="#4FB574"/><rect x="4" y="-31" width="3" height="20" fill="#BCDEFC" transform="rotate(9 5 -22)"/>'+D.cyl(.2,14,0,K.navy)}};
OBJ.cactus={n:'Cactus',h:38,s:function(){return sh()+D.cyl(.17,10,0,K.coral)+'<rect x="-6" y="-38" width="12" height="29" rx="6" fill="#4FB574"/><rect x="-6" y="-38" width="6" height="29" rx="3" fill="#7FD39A"/><path d="M6 -22 L12 -22 L12 -30" stroke="#4FB574" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'}};
OBJ.chaise={n:'Tabouret',h:30,s:function(){return sh()+'<rect x="-8" y="-17" width="3" height="16" fill="#C99D5B"/><rect x="5" y="-17" width="3" height="16" fill="#C99D5B"/>'+D.cyl(.26,5,16,K.coral)}};
var LEFT=['pomme','livres','plante','lampe','mug'],RIGHT=['verre','cube','laptop','crayons','cactus'];
function miniSvg(k,o){return '<svg viewBox="-34 -50 68 60" aria-hidden="true">'+o[k].s()+'</svg>'}
function fillCols(){$('#cl').innerHTML=LEFT.map(function(k){return '<button class="atl-it" type="button" data-k="'+k+'" aria-label="Poser : '+OBJ[k].n+'">'+miniSvg(k,OBJ)+'<span>'+OBJ[k].n+'</span></button>'}).join('');
  $('#cr').innerHTML=RIGHT.map(function(k){return '<button class="atl-it" type="button" data-k="'+k+'" aria-label="Poser : '+OBJ[k].n+'">'+miniSvg(k,OBJ)+'<span>'+OBJ[k].n+'</span></button>'}).join('')}
fillCols();

/* plan de travail */
var dsk=$('#dsk'),N=5,OX=240,OY=48,items=[],hl=null,gh=null,ddata=null,newId=-1;
function T(c,r,z){var p=D.P(c,r,z||0);return [OX+p[0],OY+p[1]]}
function deskBase(){var a=T(0,0),b=T(N,0),c=T(N,N),d=T(0,N),th=16,g='';
  g+='<ellipse cx="'+OX+'" cy="'+(OY+N*D.TH/2+th+14)+'" rx="'+(N*D.TW/2+10)+'" ry="'+(N*D.TH/2-2)+'" fill="rgba(0,0,0,.28)"/>';
  g+=D.poly([d,c,[c[0],c[1]+th],[d[0],d[1]+th]],'#8DB8DE')+D.poly([b,c,[c[0],c[1]+th],[b[0],b[1]+th]],'#6C9AC4');
  g+=D.poly([a,b,c,d],'#EEF5FB');
  for(var i=1;i<N;i++){var p=T(i,0),q=T(i,N),u=T(0,i),v=T(N,i);g+='<line x1="'+D.f(p[0])+'" y1="'+D.f(p[1])+'" x2="'+D.f(q[0])+'" y2="'+D.f(q[1])+'" stroke="rgba(13,22,31,.09)"/><line x1="'+D.f(u[0])+'" y1="'+D.f(u[1])+'" x2="'+D.f(v[0])+'" y2="'+D.f(v[1])+'" stroke="rgba(13,22,31,.09)"/>'}
  return g}
function render(){var g=deskBase();
  var per={};items.forEach(function(it){var key=it.c+','+it.r;per[key]=(per[key]||0)+OBJ[it.k].h*0+0});
  var zs={};var list=items.map(function(it,i){var key=it.c+','+it.r;var z=zs[key]||0;zs[key]=z+OBJ[it.k].h;return {it:it,z:z,i:i}});
  list.sort(function(a,b){return (a.it.c+a.it.r)-(b.it.c+b.it.r)||a.z-b.z});
  list.forEach(function(o){var p=T(o.it.c+.5,o.it.r+.5,o.z);g+='<g class="o'+(o.it.id===newId?' nw':'')+'" data-i="'+o.i+'" transform="translate('+D.f(p[0])+' '+D.f(p[1])+')" style="cursor:grab">'+OBJ[o.it.k].s()+'</g>'});
  if(hl){var a=T(hl.c,hl.r),b=T(hl.c+1,hl.r),c=T(hl.c+1,hl.r+1),d=T(hl.c,hl.r+1);g+=D.poly([a,b,c,d],'rgba(188,222,252,.55)','stroke="#0D99FF" stroke-width="1.5" pointer-events="none"')}
  dsk.innerHTML=g;newId=-1}
function tileAt(x,y){var r=dsk.getBoundingClientRect(),k=r.width/480,sx=(x-r.left)/k-OX,sy=(y-r.top)/k-OY,c=(sx/(D.TW/2)+sy/(D.TH/2))/2,rr=(sy/(D.TH/2)-sx/(D.TW/2))/2,ci=Math.floor(c),ri=Math.floor(rr);
  return (ci>=0&&ci<N&&ri>=0&&ri<N)?{c:ci,r:ri}:null}
function freeTile(){for(var t=0;t<60;t++){var c=Math.floor(Math.random()*N),r=Math.floor(Math.random()*N);if(!items.some(function(i){return i.c===c&&i.r===r}))return {c:c,r:r}}return {c:Math.floor(Math.random()*N),r:Math.floor(Math.random()*N)}}
function ghost(k,x,y){var kk=dsk.getBoundingClientRect().width/480;if(!gh){gh=document.createElement('div');gh.className='atl-ghost';gh.innerHTML='<svg viewBox="-40 -80 80 100" width="'+(80*kk)+'" height="'+(100*kk)+'" style="overflow:visible">'+OBJ[k].s()+'</svg>';document.body.appendChild(gh)}
  gh.style.left=(x-40*kk)+'px';gh.style.top=(y-80*kk)+'px'}
function startDrag(k,e,fromIdx){e.preventDefault();ddata={k:k,sx:e.clientX,sy:e.clientY,moved:false,from:fromIdx};
  if(fromIdx!=null){items.splice(fromIdx,1);render()}
  try{e.target.setPointerCapture&&e.target.setPointerCapture(e.pointerId)}catch(_){}
  addEventListener('pointermove',dmove);addEventListener('pointerup',dup);addEventListener('pointercancel',dup)}
function dmove(e){if(!ddata)return;if(Math.hypot(e.clientX-ddata.sx,e.clientY-ddata.sy)>5)ddata.moved=true;if(!ddata.moved&&ddata.from==null)return;
  ghost(ddata.k,e.clientX,e.clientY);var t=tileAt(e.clientX,e.clientY);if(JSON.stringify(t)!==JSON.stringify(hl)){hl=t;render()}}
function dup(e){removeEventListener('pointermove',dmove);removeEventListener('pointerup',dup);removeEventListener('pointercancel',dup);if(!ddata)return;
  var t=tileAt(e.clientX,e.clientY),k=ddata.k,moved=ddata.moved,from=ddata.from;
  if(gh){gh.remove();gh=null}hl=null;ddata=null;
  if(from!=null){if(t){newId=Date.now();items.push({k:k,c:t.c,r:t.r,id:newId})}}
  else if(moved){if(t){newId=Date.now();items.push({k:k,c:t.c,r:t.r,id:newId})}}
  else{var f=freeTile();newId=Date.now();items.push({k:k,c:f.c,r:f.r,id:newId})}
  items=items.slice(-24);render()}
['#cl','#cr'].forEach(function(s){$(s).addEventListener('pointerdown',function(e){var b=e.target.closest('.atl-it');if(b)startDrag(b.dataset.k,e,null)});
  $(s).addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){var b=e.target.closest('.atl-it');if(b){e.preventDefault();var f=freeTile();newId=Date.now();items.push({k:b.dataset.k,c:f.c,r:f.r,id:newId});render()}}})});
dsk.addEventListener('pointerdown',function(e){var g=e.target.closest('.o');if(g){var i=+g.dataset.i;startDrag(items[i].k,e,i)}});
$('#e-clr').addEventListener('click',function(){items=[];render()});
$('#e-rand').addEventListener('click',function(){var ks=LEFT.concat(RIGHT);items=[];for(var i=0;i<7;i++){var f=freeTile(),k=ks[Math.floor(Math.random()*ks.length)];items.push({k:k,c:f.c,r:f.r,id:i})}render()});
items=[{k:'lampe',c:3,r:0,id:1},{k:'laptop',c:2,r:1,id:2},{k:'mug',c:1,r:2,id:3},{k:'plante',c:0,r:3,id:4},{k:'verre',c:3,r:3,id:5}];render();
})();
