"""Contact sheet of the frames made by frames.mjs: python3 sheet.py <folder> <desktop|phone> <columns> <width of one frame>  ->  <folder>/<view>_sheet.jpg"""
import sys,glob
from PIL import Image,ImageDraw
d,view,cols,w=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); fs=sorted(glob.glob(f'{d}/{view}-*.jpg'),key=lambda f:float(f.split('-')[-1][:-4])); ims=[Image.open(f) for f in fs]; h=int(w*ims[0].height/ims[0].width); S=Image.new('RGB',(cols*w,((len(ims)+cols-1)//cols)*h)); D=ImageDraw.Draw(S)
for i,(f,im) in enumerate(zip(fs,ims)): S.paste(im.resize((w,h)),((i%cols)*w,(i//cols)*h)); D.text(((i%cols)*w+5,(i//cols)*h+4),f.split('-')[-1][:-4],fill='yellow')
S.save(f'{d}/{view}_sheet.jpg',quality=85); print(S.size)
