import sys, os, glob
from PIL import Image
src = Image.open(sys.argv[1]).convert('RGB'); res = sys.argv[2]
import shutil; shutil.rmtree(os.path.join(res,'mipmap-anydpi-v26'), ignore_errors=True)
def fit(w,h,frac):
    bg=Image.new('RGB',(w,h),(255,255,255)); s=int(min(w,h)*frac)
    bg.paste(src.resize((s,s),Image.LANCZOS),((w-s)//2,(h-s)//2)); return bg
for n,s in [('mdpi',48),('hdpi',72),('xhdpi',96),('xxhdpi',144),('xxxhdpi',192)]:
    d=os.path.join(res,'mipmap-'+n); os.makedirs(d,exist_ok=True)
    for f in ['ic_launcher','ic_launcher_round','ic_launcher_foreground']:
        fit(s,s,1.0).save(os.path.join(d,f+'.png'))
for p in glob.glob(os.path.join(res,'drawable*','splash.png')):
    w,h=Image.open(p).size; fit(w,h,0.45).save(p)
print('icones ok')
