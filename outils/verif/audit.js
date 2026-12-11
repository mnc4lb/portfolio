// usage: node audit.js page1 page2 ...  -> liste surfaces sombres, textes clairs, bleu glace
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pages=process.argv.slice(2);
for(const pg of pages){const p=await b.newPage({viewport:{width:1440,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8080/'+pg,{waitUntil:'networkidle'});await p.addStyleTag({content:'[data-r],.rv,[data-o]{opacity:1!important;transform:none!important;clip-path:none!important}'});
// scroll pour déclencher le lazy
await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}scrollTo(0,0)});
const r=await p.evaluate(()=>{
 const P=s=>{const m=s.match(/rgba?\(([^)]+)\)/);if(!m)return null;const v=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);return {r:v[0],g:v[1],b:v[2],a:v[3]===undefined?1:v[3]}};
 const L=c=>{const f=x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)};return .2126*f(c.r)+.7152*f(c.g)+.0722*f(c.b)};
 const ice=c=>c&&c.a>.05&&Math.abs(c.r-188)<14&&Math.abs(c.g-222)<14&&Math.abs(c.b-252)<10;
 const name=el=>{let s=el.tagName.toLowerCase();if(el.id)s+='#'+el.id;if(el.className&&typeof el.className==='string')s+='.'+el.className.trim().split(/\s+/).slice(0,3).join('.');return s};
 const path=el=>{const a=[];let e=el;for(let i=0;i<3&&e&&e!==document.body;i++){a.unshift(name(e));e=e.parentElement}return a.join(' > ')};
 const bgOf=el=>{let e=el;while(e){const c=P(getComputedStyle(e).backgroundColor);if(c&&c.a>.5)return c;e=e.parentElement}return {r:255,g:255,b:255,a:1}};
 const out={dark:new Set(),lighttext:new Set(),ice:new Set(),lowc:new Set()};
 const skip=el=>el.closest('.sf,.nvf,footer,.nvp-sheet,img,svg,video,canvas,.sw');
 for(const el of document.querySelectorAll('body *')){const cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden')continue;const rc=el.getBoundingClientRect();if(rc.width<2||rc.height<2)continue;
  const bg=P(cs.backgroundColor),fg=P(cs.color),bc=P(cs.borderTopColor);
  if(ice(bg)||ice(fg)&&el.childNodes.length||(parseFloat(cs.borderTopWidth)>0&&ice(bc)))out.ice.add(path(el));
  if(skip(el))continue;
  if(bg&&bg.a>.5&&L(bg)<.2&&rc.width*rc.height>20000)out.dark.add(path(el)+' '+cs.backgroundColor);
  const hasText=[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
  if(hasText&&fg){const B=bgOf(el);const l1=L(fg),l2=L(B);const cr=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05)*(fg.a)+(1-fg.a);if(cr<2.2)out.lowc.add(path(el)+' «'+el.textContent.trim().slice(0,30)+'» '+cs.color+' on '+`rgb(${B.r},${B.g},${B.b})`)}
 }
 return {dark:[...out.dark].slice(0,25),ice:[...out.ice].slice(0,25),lowc:[...out.lowc].slice(0,40)}});
console.log('\n######',pg,errs.length?'ERR '+errs.join(' | '):'');for(const k of ['dark','ice','lowc']){console.log(' ['+k+'] '+r[k].length);r[k].forEach(x=>console.log('   ',x))}
await p.close()}
await b.close()})();
