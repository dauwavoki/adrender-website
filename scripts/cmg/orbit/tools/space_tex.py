"""Paints the planet and the star sky (planet.webp, sky.webp) into the current folder. Free, no AI."""
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
rng=np.random.default_rng(7)
def fbm(h,w,scale,oct=6,seed=0,wrapy=False,persist=.5):
    r=np.random.default_rng(seed); out=np.zeros((h,w)); amp=1
    yy,xx=np.mgrid[0:h,0:w]
    f=scale
    for o in range(oct):
        gw=max(2,int(f*2)); gh=max(2,int(f))
        g=r.standard_normal((gh+3,gw)); 
        x=xx/w*gw; y=yy/h*gh+1
        g2=np.pad(g,((0,0),(3,3)),mode='wrap')
        out+=amp*map_coordinates(g2,[y,x+3],order=3,mode='nearest'); amp*=persist; f*=2
    return out/out.std()
H,W=1024,2048
# gas giant: bands + domain warp + storms
lat=np.linspace(-1,1,H)[:,None]*np.ones((1,W))
wx=fbm(H,W,5,6,1)*26; wy=fbm(H,W,4,6,2)*13
band1d=np.random.default_rng(5).standard_normal(64); 
def band(l,k,seed):
    r=np.random.default_rng(seed).standard_normal(k+4); return map_coordinates(r,[ (l+1)/2*k+2],order=3,mode='nearest')
yy,xx=np.mgrid[0:H,0:W].astype(float)
# storms: swirl the coordinates
for cx,cy,rad,s in [(1300,640,95,2.6),(520,420,55,-2.2),(860,730,40,2.0),(1750,360,48,-2.4),(200,700,60,2.2)]:
    dx=(xx-cx+W/2)%W-W/2; dy=(yy-cy)*1.7; d=np.hypot(dx,dy); a=s*np.exp(-(d/rad)**2)
    ndx=dx*np.cos(a)-dy*np.sin(a); ndy=dx*np.sin(a)+dy*np.cos(a); xx+=ndx-dx; yy+=(ndy-dy)/1.7
ly=(yy+map_coordinates(wy,[np.clip(yy,0,H-1),xx%W],order=1))/H*2-1
turb=map_coordinates(fbm(H,W,14,6,3,persist=.55),[np.clip(yy+wy*1.5,0,H-1),(xx+wx*3)%W],order=1)
fine=map_coordinates(fbm(H,W,40,4,9,persist=.6),[np.clip(yy+wy*2,0,H-1),((xx+wx*5)*.35)%W],order=1)
b=band(ly.ravel(),13,11).reshape(H,W)*.8+band(ly.ravel(),42,12).reshape(H,W)*.42+turb*.22+fine*.12
b=(b-b.min())/(b.max()-b.min())
stops=np.array([[46,20,24],[104,42,32],[168,78,44],[214,128,74],[236,186,138],[250,226,196],[206,150,120],[120,62,70]],float)/255
pos=np.array([0,.18,.36,.5,.63,.76,.88,1])
col=np.stack([np.interp(b,pos,stops[:,k]) for k in range(3)],-1)
col*= (1+.10*turb[...,None]*.5)
pole=np.clip((np.abs(lat)-.72)/.28,0,1)[...,None]; col=col*(1-pole*.55)+np.array([.30,.20,.30])*pole*.55*.8
Image.fromarray((np.clip(col,0,1)*255).astype('uint8')).resize((1536,768),Image.LANCZOS).save('planet.webp',quality=82)
# nebula sky (wide strip, wraps in x)
H,W=640,2048
n1=fbm(H,W,2.5,7,21); n2=fbm(H,W,3.5,7,22); n3=fbm(H,W,6,7,23,persist=.6)
yy=np.linspace(-1,1,H)[:,None]
core=np.exp(-((yy+.25*np.sin(np.linspace(0,2*np.pi,W))[None,:]*.6)/.42)**2)
d=np.clip(core*(.55+.35*n1)+.12*n2-.10,0,None); dust=np.clip(.6*n3+.5*n2-.2,0,1)*core
d=d*(1-.75*np.clip(dust,0,1))
c1=np.array([.30,.33,.62]);c2=np.array([.85,.42,.36]);c3=np.array([.52,.26,.62])
mix=np.clip(.5+.35*n2,0,1)[...,None]; mix2=np.clip(.35*n1,0,1)[...,None]
colr=(c1*(1-mix)+c2*mix)*(1-mix2*.6)+c3*mix2*.6
img=np.clip(d[...,None]*colr*.62,0,1)
r=np.random.default_rng(3); st=np.zeros((H,W))
for k,(num,lo,hi) in enumerate([(9000,.06,.22),(1600,.2,.6),(220,.6,1.2)]):
    ys=r.integers(0,H,num); xs=r.integers(0,W,num); keep=r.random(num)<(.35+.65*core[ys,xs]); st[ys[keep],xs[keep]]+=r.uniform(lo,hi,keep.sum())
st=st+gaussian_filter(st,.7)*1.2+gaussian_filter(np.where(st>.6,st,0),2.4)*3
tint=np.stack([fbm(H,W,30,2,40+i)*.06+1 for i in range(3)],-1)
img=np.clip(img+st[...,None]*tint*.8,0,1)
Image.fromarray((img**(1/1.25)*255).astype('uint8')).save('sky.webp',quality=80)
