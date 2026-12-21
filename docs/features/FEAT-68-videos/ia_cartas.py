# Adds number and title to the AI illustrations (same lettering as the deck cards).
import os, sys
from PIL import Image, ImageDraw, ImageFont, ImageOps
R="/home/cvega/Documentos/Projects/Loteria/chorroybuenas"; IA=sys.argv[1]; OUT=f"{R}/public/media/baraja/ia"
os.makedirs(OUT,exist_ok=True)
FONT=f"{R}/src/fonts/Arvo-Bold.ttf"
NAMES={1:"La Holandesita",2:"El Vaquero",3:"Los Abuelos",4:"La Payasita",5:"La Chata",6:"Los Hermanitos",7:"La Adelita",8:"La Consentida",9:"La Jefita",10:"La Cumpleañera",11:"El Parrillero",14:"El Tío",15:"Las Comadres",16:"El Gamer",21:"El Músico",24:"El Michi"}
SLUG={1:"holandesita",2:"vaquero",3:"abuelos",4:"payasita",5:"chata",6:"hermanitos",7:"adelita",8:"consentida",9:"jefita",10:"cumpleanera",11:"parrillero",14:"tio",15:"comadres",16:"gamer",21:"musico",24:"michi"}
W,H=450,675
def font(s): return ImageFont.truetype(FONT,s)
for n,slug in SLUG.items():
    p=f"{IA}/{slug}.webp"
    if not os.path.exists(p): print("falta",slug); continue
    im=ImageOps.fit(Image.open(p).convert("RGB"),(W,H),Image.LANCZOS)
    d=ImageDraw.Draw(im)
    d.text((30,26),str(n),font=font(40),fill="white",anchor="la",stroke_width=4,stroke_fill=(20,16,10))
    t=NAMES[n].upper();sz=44
    while font(sz).getlength(t)>W-70 and sz>22: sz-=1
    d.text((W//2,H-34),t,font=font(sz),fill="white",anchor="ms",stroke_width=4,stroke_fill=(20,16,10))
    im.save(f"{OUT}/{n:02d}-{slug}.jpg",quality=84,optimize=True,progressive=True)
print("ok")
