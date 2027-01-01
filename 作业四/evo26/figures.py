"""Crop the original papers with boundaries specified at 54 dpi."""
from pathlib import Path
import pymupdf as pdf
from PIL import Image, ImageOps
base=Path(__file__).parent
media=base/'media';media.mkdir(exist_ok=True)
def crop(doc,pg,rect,name,zoom=4,portrait=False):
    pg=doc[pg-1];clip=pdf.Rect(*(v/0.75 for v in rect));px=pg.get_pixmap(matrix=pdf.Matrix(zoom,zoom),clip=clip)
    im=Image.frombytes('RGB',(px.width,px.height),px.samples)
    if portrait:im=ImageOps.pad(im,(1480,1160),color='white',centering=(.5,.4))
    im.save(media/(name+'.png'),optimize=True)
    print(name,im.size)
with pdf.open(base.parent/'papers/Evo1_Science_2024.pdf') as doc:
    crop(doc,1,(37,9,412,306),'paper1',3,True)
    crop(doc,45,(336,169,440,275),'scaling',7)
with pdf.open(base.parent/'papers/Evo1.5_Nature_2025.pdf') as doc:
    crop(doc,1,(21,12,426,319),'paper15',3,True)
    crop(doc,2,(30,92,424,179.4),'recovery',5)
with pdf.open(base.parent/'papers/Evo2_Nature_2026.pdf') as doc:
    crop(doc,1,(21,12,426,307),'paper2',3,True)
    crop(doc,2,(284.5,212,418,356),'recall',6)
    crop(doc,2,(191,212,279,266.8),'speed',7)
