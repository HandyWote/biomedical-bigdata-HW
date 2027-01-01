"""Attach native PowerPoint transitions, click groups and font declarations."""
from lxml import etree as ET
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import re,sys,collections
P='http://schemas.openxmlformats.org/presentationml/2006/main'
A='http://schemas.openxmlformats.org/drawingml/2006/main'
MC='http://schemas.openxmlformats.org/markup-compatibility/2006'
NS=dict(p=P,a=A)
def elem(parent,tag,**attrs):
    return ET.SubElement(parent,'{'+P+'}'+tag,{k:str(v) for k,v in attrs.items()})
def effects(root,groups):
    uid=iter(range(1,5000))
    def timing(el,tag,**kw):
        return elem(elem(el,tag),'cTn',id=next(uid),**kw)
    def start(n,delay):elem(elem(n,'stCondLst'),'cond',delay=delay)
    tree=timing(elem(elem(root,'timing'),'tnLst'),'par',dur='indefinite',restart='never',nodeType='tmRoot')
    seq=elem(elem(tree,'childTnLst'),'seq',concurrent='1',nextAc='seek')
    main=elem(seq,'cTn',id=next(uid),dur='indefinite',nodeType='mainSeq')
    steps=elem(main,'childTnLst');build=[]
    for key,ids in sorted(groups.items()):
        step=timing(steps,'par',fill='hold');start(step,'indefinite');block=timing(elem(step,'childTnLst'),'par',fill='hold');start(block,0)
        effects=elem(block,'childTnLst')
        for idx,shape in enumerate(ids):
            fx=timing(effects,'par',presetID=10,presetClass='entr',presetSubtype=0,fill='hold',grpId=0,nodeType='withEffect' if idx else 'clickEffect');start(fx,0)
            branch=elem(fx,'childTnLst');vis=elem(branch,'set');bh=elem(vis,'cBhvr');n=elem(bh,'cTn',id=next(uid),dur=1,fill='hold');start(n,0)
            elem(elem(bh,'tgtEl'),'spTgt',spid=shape);elem(elem(bh,'attrNameLst'),'attrName').text='style.visibility';elem(elem(vis,'to'),'strVal',val='visible')
            fade=elem(branch,'animEffect',transition='in',filter='fade');bh=elem(fade,'cBhvr');elem(bh,'cTn',id=next(uid),dur=340);elem(elem(bh,'tgtEl'),'spTgt',spid=shape);build.append(shape)
    for name,ev in [('prevCondLst','onPrev'),('nextCondLst','onNext')]:
        elem(elem(elem(elem(seq,name),'cond',evt=ev,delay='0'),'tgtEl'),'sldTgt')
    builds=elem(root.find('p:timing',NS),'bldLst')
    for shape in build:elem(builds,'bldP',spid=shape,grpId='0')

def finalize(src,dst):
    clickpages={};frames={}
    with ZipFile(src) as inp,ZipFile(dst,'w',ZIP_DEFLATED) as out:
        for f in inp.namelist():
            data=inp.read(f);m=re.fullmatch('ppt/slides/slide(\\d+)\\.xml',f)
            if m:
                k=int(m[1]);root=ET.fromstring(data);groups=collections.defaultdict(list);ids=set();matched={}
                for obj in root.xpath('//p:cNvPr',namespaces=NS):
                    sid=obj.get('id');name=obj.get('name');assert sid not in ids,(k,sid);ids.add(sid)
                    if not name.startswith('!!'):continue
                    assert name not in matched,(k,name)
                    matched[name]=sid
                    clk=re.match('!!click([12])_',name)
                    if clk:groups[int(clk[1])].append(sid)
                frames[k]=matched
                if k>1:
                    dur=820 if k in [2,6,7,8,9,11,12,13,14,16,19,22,24,26] else 600
                    trans=ET.fromstring(f'<mc:AlternateContent xmlns:mc="{MC}" xmlns:p="{P}" xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main" xmlns:p159="http://schemas.microsoft.com/office/powerpoint/2015/09/main"><mc:Choice Requires="p159"><p:transition spd="med" p14:dur="{dur}"><p159:morph option="byObject"/></p:transition></mc:Choice><mc:Fallback><p:transition spd="med"><p:fade/></p:transition></mc:Fallback></mc:AlternateContent>')
                    # The transition must follow both the common slide and any colour map override.
                    base=root.find('p:cSld',NS)
                    if base.getnext() is not None and base.getnext().find('a:masterClrMapping',NS) is not None:
                        base=base.getnext()
                    base.addnext(trans)
                if groups:
                    effects(root,groups);clickpages[k]=len(groups)
                for r in root.xpath('//a:rPr',namespaces=NS):
                    face=r.find('a:ea',NS)
                    if face is not None:face.set('typeface','Noto Sans CJK SC')
                    if k==26 and r.find('a:hlinkClick',NS) is not None:
                        fill=r.find('a:solidFill',NS)
                        if fill is not None:
                            fill.clear();ET.SubElement(fill,'{'+A+'}srgbClr',val='63E7CB')
                data=ET.tostring(root,encoding='UTF-8',standalone=True,xml_declaration=True)
            if f.startswith('ppt/notesSlides/notesSlide') and f.endswith('.xml'):
                data=data.replace(b'lang="en-US"',b'lang="zh-CN"')
            if f=='ppt/theme/theme1.xml':data=data.replace(b'<a:hlink><a:srgbClr val="0563C1"',b'<a:hlink><a:srgbClr val="63E7CB"')
            out.writestr(f,data)
    print('Click steps:',clickpages,'Morph pairs:',sum(len(set(frames[i])&set(frames[i-1])) for i in range(2,27)))
if __name__=='__main__':finalize(*sys.argv[1:])
