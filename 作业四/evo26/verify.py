"""Verify the delivered slide package and the 9 paired differences in the published figure."""
import sys,re,subprocess,statistics,posixpath
from pathlib import Path
from zipfile import ZipFile
from lxml import etree as ET

def pairs():
    pdf=Path(__file__).resolve().parent.parent/'papers/Evo1.5_Nature_2025.pdf'
    svg=ET.fromstring(subprocess.check_output(['pdftocairo','-f','2','-l','2','-svg',str(pdf),'-']))
    # Figure 1c has three panels, each with three 3-bar series. Tick spacing is 13.872 pt per 20 pp.
    bars=[]
    for node in svg.iter():
        d=node.get('d','')
        if node.get('transform') and '10.55' in d and ' L ' in d and d.split()[6]=='L':bars.append(float(d.split()[8])/.6936)
    assert len(bars)==27,'Unexpected Poppler SVG representation'
    diff=[]
    for j in (0,9,18):
        for k in range(3):
            long,short,new=bars[j+k:j+k+9:3]
            assert long<short<new
            diff.append(new-short)
    print('Figure 1c differences in percentage points', [round(x,1) for x in diff], 'average',statistics.mean(diff))
    assert [round(x,1) for x in diff]==[5.1,1.3,1.5,3.6,4.2,7.1,4.2,6.2,6.3]
    assert round(statistics.mean(diff),1)==4.4

def validate(ppt):
    P='{http://schemas.openxmlformats.org/presentationml/2006/main}'
    A='{http://schemas.openxmlformats.org/drawingml/2006/main}'
    with ZipFile(ppt) as z:
        assert z.testzip() is None
        files=set(z.namelist());anim=[];note_chars=0;links=set()
        for f in files:
            if f.endswith(('.xml','.rels')):root=ET.fromstring(z.read(f))
            if f.endswith('.rels'):
                for r in root:
                    if r.get('TargetMode')=='External':links.add(r.get('Target'));continue
                    tgt=posixpath.normpath(posixpath.join(posixpath.dirname(posixpath.dirname(f)),r.get('Target'))).lstrip('/')
                    assert tgt in files,(f,tgt)
        assert len(ET.fromstring(z.read('ppt/presentation.xml')).find(P+'sldIdLst'))==26
        for n in range(1,27):
            slide=ET.fromstring(z.read(f'ppt/slides/slide{n}.xml'))
            notes=ET.fromstring(z.read(f'ppt/notesSlides/notesSlide{n}.xml'))
            note=''.join(el.text or '' for el in notes.iter(A+'t'));assert len(note)>60 and 'In progress' not in note
            note_chars+=len(note)
            if n>1:
                assert slide[2].tag.endswith('AlternateContent')
                assert slide.find('.//{*}morph').get('option')=='byObject'
                assert slide.find('.//'+P+'fade') is not None
            ids={k.get('id') for k in slide.iter(P+'cNvPr')}
            for k in slide.iter(P+'spTgt'):assert k.get('spid') in ids
            if slide.find(P+'timing') is not None:anim.append(n)
            for xf in slide.iter(A+'xfrm'):
                a,b=xf[:2];x,y,cx,cy=[int(v) for v in [a.get('x'),a.get('y'),b.get('cx'),b.get('cy')]]
                assert min(x,y,cx,cy)>=0 and x+cx<=12192000 and y+cy<=6858000
        print('Verified 26 slides, notes',note_chars,'characters, 25 Morph + fallback, click pages',anim,'references',len(links))
        assert len(links)>=6 and len(anim)==9
if __name__=='__main__':
    pairs();validate(sys.argv[1])
