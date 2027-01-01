"""Create material masks for the existing Go Easy character illustrations.
Run from repository root with Pillow and numpy. Original art is not regenerated.
Mask IDs: hair=1, skin=2, top/dress=3, bottoms=4, shoes=5, pet bandana=6.
Each pixel belongs to one material only. Source coordinates refer to 360px tiles.
"""
import base64, io, re
from pathlib import Path
from PIL import Image, ImageDraw
import numpy as np
from scipy.ndimage import binary_closing, binary_fill_holes
N=360

def data_image(path):
    m=re.search(r'data:image/webp;base64,([A-Za-z0-9+/=]+)',Path(path).read_text())
    return Image.open(io.BytesIO(base64.b64decode(m[1]))).convert('RGB')

def tile(im,c,r,cols,rows):
    w,h=im.size
    return im.crop((round(c*w/cols),round(r*h/rows),round((c+1)*w/cols),round((r+1)*h/rows))).resize((N,N),Image.Resampling.LANCZOS).convert('RGB')
legacy=data_image('wardrobe-v12-data.js'); icons=data_image('index.html')
styles=Image.open('styles-v20.webp'); new=Image.open('avatars-v20.webp'); dog=Image.open('yorkie-v21.webp')
# Head areas include curls/ears; separate face and neck polygons protect the complexion.
# Garment/footwear boundaries are traced from each source pose, not guessed by hue alone.
rows=[
 ('maya0',tile(legacy,0,0,4,2),[(135,5),(255,5),(255,94),(222,99),(214,83),(180,83),(159,105),(134,91)],[(177,30),(196,27),(214,29),(225,42),(223,66),(214,80),(218,99),(190,106),(183,90),(184,76),(176,65)],(140,90,259,170),(150,157,246,298),[(137,288),(250,288),(250,344),(137,344)],[(154,133,182,155),(223,135,245,155),(155,291,180,313),(210,291,238,313)]),
 ('maya1',tile(styles,0,0,5,2),[(146,7),(270,7),(270,94),(233,100),(225,84),(186,84),(168,106),(146,96)],[(186,28),(207,26),(225,29),(236,46),(234,68),(223,81),(232,98),(202,110),(191,91),(194,77),(184,64)],(150,89,270,169),(165,152,256,255),[(158,315),(263,315),(263,350),(158,350)],[(168,144,195,173),(234,145,258,172),(173,246,202,331),(212,246,244,332)]),
 ('maya2',tile(styles,0,1,5,2),[(146,5),(270,5),(270,92),(233,98),(225,81),(186,81),(168,101),(146,91)],[(186,27),(208,24),(227,28),(236,44),(234,65),(223,78),(232,99),(202,110),(192,91),(194,75),(185,62)],(150,88,275,266),None,[(158,315),(263,315),(263,350),(158,350)],[(163,128,196,175),(237,128,261,175),(175,254,203,331),(212,253,244,332)]),
 ('kai0',tile(new,1,0,3,2),[(140,6),(211,6),(211,51),(198,54),(160,54),(140,47)],[(153,28),(187,26),(199,38),(201,58),(191,74),(193,92),(167,98),(162,73),(151,64),(149,46)],(109,79,235,174),(125,162,229,299),[(116,289),(246,289),(246,347),(116,347)],[(122,144,164,185),(208,145,229,174)]),
 ('kai1',tile(styles,3,0,5,2),[(131,6),(204,6),(204,51),(191,53),(154,53),(131,48)],[(145,29),(178,26),(191,38),(193,58),(184,74),(188,94),(158,98),(155,73),(144,63),(141,45)],(105,79,232,174),(118,162,227,300),[(114,290),(236,290),(236,350),(114,350)],[(119,144,159,186),(205,143,224,175)]),
 ('kai2',tile(styles,3,1,5,2),[(133,5),(206,5),(206,49),(191,52),(156,52),(133,46)],[(146,26),(180,25),(192,36),(194,57),(184,72),(188,90),(160,96),(155,71),(144,62),(142,44)],(108,78,228,211),(121,205,225,298),[(113,287),(237,287),(237,350),(113,350)],[(119,143,158,183),(202,142,225,175)]),
]

def poly(points):
    im=Image.new('1',(N,N));ImageDraw.Draw(im).polygon(points,fill=1);return np.array(im,dtype=bool)
def rect(box):
    x,y,x2,y2=box;return poly([(x,y),(x2,y),(x2,y2),(x,y2)])
def material(im,head,face,top,bottom,shoes,limbs):
    a=np.asarray(im).astype(float);r,g,b=a.transpose(2,0,1);mx=a.max(axis=2);mn=a.min(axis=2);ch=mx-mn
    # Warm skin pigment; preserve eyes, pupils, brows, shadows and background.
    warm=(r>g+6)&(g>b+3)&(r>b+22)&(r>75)
    skinArea=poly(face)
    for box in limbs:skinArea |= rect(box)
    skin=skinArea&warm
    # The hair polygon excludes the complete face region (including facial features).
    # Foreground test excludes the blue-black background even in dark curls.
    background=np.median(a[:, :20],axis=(0,1)); distance=np.sqrt(((a-background)**2).sum(axis=2))
    fg=distance>10
    hairArea=poly(head)&~poly(face)&~skin
    hair=hairArea&fg&((r>b+1)|(r>=b*.80)|(mx<17))
    hair=(hair|binary_fill_holes(binary_closing(hair,iterations=2)))&hairArea
    # Purple/blue cloth by colour, plus charcoal-grey trousers. Keep beige undershirts,
    # tan straps, metallic details, skin, and face completely outside the clothing masks.
    textile=fg&(((b>=r*.82)&(b>=g*.90)&(ch>5))|((mx<120)&(ch<46)))&~warm
    # Fill small shadow holes in each garment without spilling beyond its traced area.
    def cloth(area):
        seed=area&textile
        return (seed|binary_fill_holes(binary_closing(seed,iterations=2)))&area&~skin
    mask=np.zeros((N,N),dtype=np.uint8)
    if bottom:mask[cloth(rect(bottom))]=4
    mask[cloth(rect(top))]=3
    # Shoes: explicitly bounded to feet, retaining bare ankles/legs.
    mask[poly(shoes)&fg&~skin]=5
    mask[hair]=1;mask[skin]=2
    return mask
atlas=Image.new('RGB',(N*4,N*2),'#101525');mat=Image.new('L',atlas.size)
for i,row in enumerate(rows):
    name,im,*geo=row; mask=material(im,*geo); x=i%4*N;y=i//4*N
    atlas.paste(im,(x,y));mat.paste(Image.fromarray(mask*32),(x,y))
    print(name,{j:int((mask==j).sum()) for j in range(1,6)})
for i,im in enumerate([tile(icons,0,1,2,2),tile(dog,0,0,2,1)],6):
    a=np.asarray(im).astype(float);r,g,b=a.transpose(2,0,1)
    # Violet scarf fabric only; no changes to fur, scales or eyes.
    mask=np.zeros((N,N),dtype=np.uint8);mask[(r>g*1.15)&(b>r*1.15)&(b>65)&rect((65,125,280,265))]=6
    x=i%4*N;y=i//4*N;atlas.paste(im,(x,y));mat.paste(Image.fromarray(mask*32),(x,y))
    print('pet',i,int((mask==6).sum()))
atlas.save('companion257.webp',lossless=True,method=6);mat.save('companion257-mask.png',optimize=True)
