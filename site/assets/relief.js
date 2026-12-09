(function(){"use strict";
if(!matchMedia("(hover:hover) and (pointer:fine)").matches||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
var BG={n:[13,22,31],i:[247,250,252],b:[188,222,252]},K={n:150,i:70,b:90},T={n:[.7,.95,1.4],i:[.4,.7,1.15],b:[.4,.7,1.1]},AC={n:[188,222,252],i:[70,135,215],b:[70,130,210]},MX={n:.14,i:.75,b:.4};
function blur(h,W,H,r,n){var t=new Float32Array(h.length),x,y,s;for(var p=0;p<n;p++){
  for(y=0;y<H;y++){s=0;for(x=-r;x<=r;x++)s+=h[y*W+Math.min(W-1,Math.max(0,x))];for(x=0;x<W;x++){t[y*W+x]=s/(2*r+1);s+=h[y*W+Math.min(W-1,x+r+1)]-h[y*W+Math.max(0,x-r)];}}
  for(x=0;x<W;x++){s=0;for(y=-r;y<=r;y++)s+=t[Math.min(H-1,Math.max(0,y))*W+x];for(y=0;y<H;y++){h[y*W+x]=s/(2*r+1);s+=t[Math.min(H-1,y+r+1)*W+x]-t[Math.max(0,y-r)*W+x];}}}}
function make(W,H,th){var h=new Float32Array(W*H),x,y;
  for(y=0;y<H;y++)for(x=0;x<W;x++){var u=(x+y)/1.414,f=(u%9)/9,l=Math.min(f,1-f)*2,m=.5+.5*Math.sin(x*.006-y*.004);h[y*W+x]=Math.max(0,1-l*3.2)*(.55+.45*m);}
  blur(h,W,H,1,1);
  var o=document.createElement("canvas");o.width=W;o.height=H;var c=o.getContext("2d"),im=c.createImageData(W,H),D=im.data,bg=BG[th],k=K[th];
  for(y=0;y<H;y++)for(x=0;x<W;x++){var p=y*W+x,gx=h[x<W-1?p+1:p]-h[x>0?p-1:p],gy=h[y<H-1?p+W:p]-h[y>0?p-W:p],sh=(gx*.75+gy*.65)*k,q=p*4;
    var m=Math.min(1,h[p]*1.8)*MX[th],a=AC[th];D[q]=bg[0]*(1-m)+a[0]*m+sh*T[th][0];D[q+1]=bg[1]*(1-m)+a[1]*m+sh*T[th][1];D[q+2]=bg[2]*(1-m)+a[2]*m+sh*T[th][2];D[q+3]=255;}
  c.putImageData(im,0,0);return o;}
document.querySelectorAll("[data-relief]").forEach(function(sec){
  var ready=false,cv,ctx,relief,mask,mx,W,H,raf=0,idle=0,lx=null,ly=null,rl=null;
  function build(){W=sec.clientWidth;H=sec.clientHeight;if(rl)rl.remove();rl=document.createElement("div");rl.className="rl";rl.setAttribute("aria-hidden","true");cv=document.createElement("canvas");cv.width=W;cv.height=H;rl.appendChild(cv);sec.insertBefore(rl,sec.firstChild);ctx=cv.getContext("2d");
    relief=make(W,H,sec.dataset.th||"n");mask=document.createElement("canvas");mask.width=W;mask.height=H;mx=mask.getContext("2d");ready=true;}
  function brush(x,y,sp){var r=Math.min(120,56+sp),g=mx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,"rgba(255,255,255,.65)");g.addColorStop(.5,"rgba(255,255,255,.38)");g.addColorStop(1,"rgba(255,255,255,0)");mx.globalCompositeOperation="source-over";mx.fillStyle=g;mx.beginPath();mx.arc(x,y,r,0,6.2832);mx.fill();}
  function frame(){mx.globalCompositeOperation="destination-out";mx.fillStyle="rgba(0,0,0,.04)";mx.fillRect(0,0,W,H);
    ctx.globalCompositeOperation="source-over";ctx.clearRect(0,0,W,H);ctx.drawImage(relief,0,0);ctx.globalCompositeOperation="destination-in";ctx.drawImage(mask,0,0);
    if(++idle>200){mx.clearRect(0,0,W,H);ctx.clearRect(0,0,W,H);raf=0;return;}raf=requestAnimationFrame(frame);}
  sec.addEventListener("pointermove",function(e){if(e.pointerType!=="mouse")return;if(!ready)build();var b=sec.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
    if(lx!==null){var dx=x-lx,dy=y-ly,d=Math.hypot(dx,dy),n=Math.max(1,Math.ceil(d/14));for(var i=1;i<=n;i++)brush(lx+dx*i/n,ly+dy*i/n,d);}else brush(x,y,0);
    lx=x;ly=y;idle=0;if(!raf)raf=requestAnimationFrame(frame);});
  sec.addEventListener("pointerleave",function(){lx=null;});
  document.addEventListener("rhythm",function(){if(rl){rl.remove();rl=null;}ready=false;if(raf){cancelAnimationFrame(raf);raf=0;}});
});})();
