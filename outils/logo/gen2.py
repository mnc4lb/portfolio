import os;R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))+'/'
import math,random,re,json
svg=json.load(open(os.path.join(os.path.dirname(__file__),'v2.json')))['0 Actuel']  # ancien logo (rectangles) = base géométrique
rects=[]
for m in re.finditer(r'<rect ([^>]*)/>',svg):
    a=m.group(1);x=float(re.search(r'\bx="([-\d.]+)"',a).group(1)) if re.search(r'\bx="',a) else 0.0
    my=re.search(r'\by="([-\d.]+)"',a);y=float(my.group(1)) if my else 0.0;r=float(re.search(r'rotate\((-?[\d.]+)',a).group(1));rects.append((x,y,r))
rects=rects[:9];W,H=17.4375,79.3638;C=(90,90.5)
def outline(cl,wf,wob,rnd,N=80):
    ph=[rnd.uniform(0,6.28) for _ in range(4)]
    P=[cl(i/N) for i in range(N+1)];L=[];R=[]
    for i in range(N+1):
        t=i/N;a=P[max(0,i-1)];b=P[min(N,i+1)];dx,dy=b[0]-a[0],b[1]-a[1];l=math.hypot(dx,dy) or 1;nx,ny=-dy/l,dx/l
        for s,arr in ((1,L),(-1,R)):
            hw=wf(t);w=wob*(math.sin(t*8.2+ph[0]+s*1.7)+.55*math.sin(t*17+ph[1]*s)+.25*math.sin(t*31+ph[2]))
            h=max(0,hw+(w if hw>1 else 0));arr.append((P[i][0]+s*nx*h,P[i][1]+s*ny*h))
    pts=L+R[::-1];return 'M'+' L'.join(f'{p[0]:.2f} {p[1]:.2f}' for p in pts)+'Z'
def cap(t,w,n=3):return w/2*max(0,1-abs(2*t-1)**n)**(1/n)
def radial(P,rnd):
    out=[]
    for x,y,ang in rects:
        a=math.radians(ang);ca,sa=math.cos(a),math.sin(a)
        p0=(x+W/2*ca,y+W/2*sa);p1=(x+W/2*ca-H*sa,y+W/2*sa+H*ca)
        L=P.get('len',1)*(1+.05*rnd.uniform(-1,1));m=((p0[0]+p1[0])/2,(p0[1]+p1[1])/2)
        # shift toward/away center
        sh=P.get('shift',0);dx,dy=p1[0]-p0[0],p1[1]-p0[1];ln=math.hypot(dx,dy);ux,uy=dx/ln,dy/ln
        # which end is closer to center
        d0=math.hypot(p0[0]-C[0],p0[1]-C[1]);d1=math.hypot(p1[0]-C[0],p1[1]-C[1]);sg=-1 if d1<d0 else 1
        m=(m[0]+sg*ux*sh,m[1]+sg*uy*sh);nx,ny=-uy,ux;bend=P.get('bend',0)
        w=W*P['k']*(1+.06*rnd.uniform(-1,1))
        cl=lambda t,m=m,ux=ux,uy=uy,L=L,nx=nx,ny=ny,bend=bend:(m[0]+ux*(t-.5)*H*L+nx*bend*math.sin(math.pi*t),m[1]+uy*(t-.5)*H*L+ny*bend*math.sin(math.pi*t))
        tp=P.get('taper',0)
        wf=lambda t,w=w,tp=tp,sg=sg:cap(t,w,P.get('n',3.2))*((1-tp)+tp*2*(t if sg>0 else 1-t))
        out.append(outline(cl,wf,P['wob'],rnd))
    return out
def spiral(P,rnd):
    out=[];n=P.get('count',9)
    for i in range(n):
        th0=i*2*math.pi/n+P.get('rot',0);r0,r1,sw=P['r0'],P['r1'],P['sweep']
        cl=lambda t,th0=th0:(C[0]+(r0+(r1-r0)*t)*math.cos(th0+sw*t),C[1]+(r0+(r1-r0)*t)*math.sin(th0+sw*t))
        w=P['w']*(1+.06*rnd.uniform(-1,1));tp=P.get('taper',0)
        wf=lambda t,w=w,tp=tp:cap(t,w,P.get('n',3))*((1-tp)+tp*2*t)
        out.append(outline(cl,wf,P['wob'],rnd))
    return out
V={
 'A Doux (actuel épaissi)':(radial,dict(k=1.08,wob=.5,bend=1.2)),
 'A1 Doux épais':(radial,dict(k=1.35,wob=.7,bend=1.5)),
 'A2 Doux très épais':(radial,dict(k=1.6,wob=.8,bend=1.5,len=.96)),
 'A3 Doux courbé':(radial,dict(k=1.4,wob=.7,bend=6)),
 'A4 Roue ouverte':(radial,dict(k=1.45,wob=.7,bend=3,shift=12,len=.92)),
 'E Roue en spirale':(spiral,dict(r0=18,r1=86,sweep=1.25,w=21,wob=.8,n=3)),
 'F Tourbillon':(spiral,dict(r0=14,r1=88,sweep=1.7,w=24,wob=.8,taper=.45,n=2.4)),
}
out={'0 Actuel':svg.replace('width="24" height="24"','').replace('aria-hidden="true" focusable="false"','')}
for k,(f,P) in V.items():
    rnd=random.Random(7)
    out[k]='<svg viewBox="-8 -8 196 197" fill="currentColor" xmlns="http://www.w3.org/2000/svg">'+''.join(f'<path d="{d}"/>' for d in f(P,rnd))+'</svg>'
json.dump(out,open(os.path.join(os.path.dirname(__file__),'v2.json'),'w'))
cards=''.join(f'<div class="c"><div class="big">{s}</div><div class="row"><span class="s24">{s}</span><span class="s48">{s}</span><span class="dk s48">{s}</span></div><p>{k}</p></div>' for k,s in out.items())
open(R+'site/pistes-home/logo.html','w').write(f'''<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Logo organique</title><meta name="robots" content="noindex">
<style>body{{margin:0;background:#FAFAFA;color:#0d161f;font:500 15px Inter,system-ui,sans-serif;padding:48px}}.g{{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px}}.c{{background:#fff;border-radius:16px;padding:32px;box-shadow:0 1px 2px rgba(13,22,31,.06),0 8px 24px rgba(13,22,31,.06)}}.big svg{{width:100%;max-width:200px;display:block;margin:0 auto 32px}}.row{{display:flex;gap:16px;align-items:center;justify-content:center}}.s24 svg{{width:24px;height:24px}}.s48 svg{{width:48px;height:48px}}.dk{{background:url(/assets/hero-bg.jpg) center/cover;color:#fff;padding:12px;border-radius:12px;display:flex}}p{{text-align:center;margin:24px 0 0}}h1{{font:500 32px Figtree,Inter,sans-serif;margin:0 0 32px}}</style>
<h1>Logo organique : variantes</h1><div class="g">{cards}</div></html>''')
