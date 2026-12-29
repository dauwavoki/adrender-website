import json,os,numpy as np
from PIL import Image
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../../../..'))+'/'; WORK=os.environ.get('ORBIT_WORK','/tmp/orbit-work')+'/'; U=WORK+'ui/'; D=ROOT+'public/ads/orbit/ui/'; os.makedirs(D,exist_ok=True)
m=json.load(open(U+'meta.json')); out={}
def sv(im,n,lossy=None):
    im.save(D+n+'.webp',**({'lossless':True,'method':6} if not lossy else {'quality':lossy,'method':6}))
g=Image.open(U+'br_grid.png'); cards=m['cards']; 
# template card feet atlas (264 x 78 css each, 5 columns)
fw,fh=264,78; A=Image.new('RGBA',(fw*3*5,fh*3*8))
for i,c in enumerate(cards):
    x,y=c[1],c[2]+c[4]-fh+1; A.paste(g.crop((round(x*3),round((y-1)*3),round((x+fw)*3),round((y-1+fh)*3))),((i%5)*fw*3,(i//5)*fh*3))
sv(A,'foot'); print('foot',A.size)
sv(Image.open(U+'br_head.png'),'br_head')
for n in ['ov_plat2','ov_plat3','ov_plat4','ov_plat5','ov_use0','ov_use1','ov_staged']: sv(Image.open(U+n+'.png'),n)
# cockpit states: base + changed boxes
base=Image.open(U+'ck_C7.png'); sv(base,'ck_base'); B=np.asarray(base).astype(int); ck={}
for k in ['P0','P1','PM','PK','C0','CB','C1','CP','C2','C3','C4','C5','C6','CR','CQ','CY']:
    a=np.asarray(Image.open(U+f'ck_{k}.png')).astype(int); d=np.abs(a-B).max(-1)>1
    # split into left block and the rest by columns with gaps
    cols=np.where(d.any(0))[0]; boxes=[]
    if len(cols):
        br=np.where(np.diff(cols)>150)[0]; st=[cols[0]]+[cols[i+1] for i in br]; en=[cols[i] for i in br]+[cols[-1]]
        for s,e in zip(st,en):
            rows=np.where(d[:,s:e+1].any(1))[0]; x0,y0,x1,y1=s-s%3,rows[0]-rows[0]%3,e+1,rows[-1]+1; x1+=(-x1)%3; y1+=(-y1)%3
            boxes.append([x0/3,y0/3,(x1-x0)/3,(y1-y0)/3])
            sv(Image.open(U+f'ck_{k}.png').crop((x0,y0,x1,y1)),f'ck_{k}{len(boxes)-1}',88 if k=='PK' else None)
    ck[k]=boxes
print(ck); out['ckp']=ck; out['ck']=m['ck']
sv(Image.open(U+'ck_closed.png'),'ck_closed')
heads=['R9','Y9','Y6a','Y6b','Y6c','L1','L2','L3','L4']; hb=Image.open(U+'lb_head_Y9.png'); sv(hb,'lb_base'); HB=np.asarray(hb).astype(int); hd={}
for k in heads[:1]+heads[2:]:
    im=Image.open(U+f'lb_head_{k}.png'); a=np.asarray(im).astype(int); d=np.abs(a-HB).max(-1)>1; c=np.where(d.any(0))[0]; r=np.where(d.any(1))[0]
    x0,x1,y0,y1=c[0]-c[0]%3,c[-1]+1,r[0]-r[0]%3,r[-1]+1; x1+=(-x1)%3; y1+=(-y1)%3; hd[k]=[x0/3,y0/3,(x1-x0)/3,(y1-y0)/3]; sv(im.crop((x0,y0,x1,y1)),f'lb_{k}')
out['lbp']=hd; print(hd)
sv(Image.open(U+'lb_rend.png'),'lb_rend'); sv(Image.open(U+'lb_card_ready.png'),'lb_ready')
# library feet: product name is the only thing that changes, so keep the feet only
names=list(m['foots'].items()); H0=140; W0=272; F=Image.new('RGBA',(W0*3*4,H0*3*((len(names)+3)//4)))
for i,(t,f) in enumerate(names):
    im=Image.open(U+f+'.png'); F.paste(im.crop((0,im.height-H0*3,W0*3,im.height)),((i%4)*W0*3,(i//4)*H0*3))
sv(F,'lb_feet'); out['lfeet']=[t for t,_ in names]
for n in ['det_tpl','det_ad']:
    im=Image.open(U+n+'.png'); sv(im.crop((1000*2,0,2880,1800)),n+'_panel'); sv(im.crop((0,370*2,60*2,420*2)),n+'_l') if n=='det_ad' else None
for k in ['cards','media','over0','over1','staged','plats','rend','spin','lib','libm','tabs_Y9','tabs_R9','det1','det2','libcards','readycard']: out[k]=m[k]
json.dump(out,open(D+'meta.json','w'),separators=(',',':'))

# every finished ad, in library order (ids of the ad pack sets)
import re
src=open(WORK+'site/src/components/ShowcaseTest/desktop/adslib.tsx').read()
first=json.loads(re.search(r"LIB_FIRST=(\[.*?\])",src).group(1)); rest=json.loads(re.search(r"LIB_REST=(\[.*?\])",src).group(1))
out['ads']=first+rest; json.dump(out,open(D+'meta.json','w'),separators=(',',':'))
