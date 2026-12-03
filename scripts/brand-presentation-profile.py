"""Profile original PPTX content for selecting pages; no rendering or reading implied.

The presentation's relationship order defines slide order. Image backgrounds
and slide/layout/master relationships are recorded separately from ordinary
picture objects. External relationships are only listed, never followed.
"""
from pathlib import Path, PurePosixPath
from zipfile import ZipFile
from xml.etree import ElementTree as ET
import argparse
import hashlib
import json
import posixpath

NS = {
    'p': 'http://schemas.openxmlformats.org/presentationml/2006/main',
    'a': 'http://schemas.openxmlformats.org/drawingml/2006/main',
    'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships',
}
REL = '{http://schemas.openxmlformats.org/package/2006/relationships}Relationship'

def relationships(archive, part):
    p=PurePosixPath(part)
    relpart=str(p.parent / '_rels' / (p.name+'.rels'))
    if relpart not in archive.namelist(): return {}
    out={}
    for r in ET.fromstring(archive.read(relpart)).findall(REL):
        target=r.attrib['Target']
        external=r.attrib.get('TargetMode')=='External'
        resolved=target if external else (posixpath.normpath(posixpath.join(str(p.parent),target)) if not target.startswith('/') else target[1:])
        out[r.attrib['Id']]={'type':r.attrib.get('Type','').rsplit('/',1)[-1], 'target':resolved,'external':external}
    return out

def background(archive, part, visited=None):
    visited=set() if visited is None else visited
    if part in visited or part not in archive.namelist(): return None
    visited.add(part)
    root=ET.fromstring(archive.read(part))
    bg=root.find('p:cSld/p:bg',NS)
    rels=relationships(archive,part)
    if bg is not None:
        blip=bg.find('.//a:blip',NS)
        rid=blip.get('{'+NS['r']+'}embed') if blip is not None else None
        return {'defined_in':part,'xml':ET.tostring(bg,encoding='unicode'),'image_relationship':rels.get(rid)}
    for value in rels.values():
        if value['type'] in ('slideLayout','slideMaster') and not value['external']:
            inherited=background(archive,value['target'],visited)
            if inherited: return inherited
    return None

def profile(path, text_cap):
    with ZipFile(path) as archive:
        part='ppt/presentation.xml'
        presentation=ET.fromstring(archive.read(part))
        rels=relationships(archive,part)
        ordered=[]
        for item in presentation.findall('p:sldIdLst/p:sldId',NS):
            rid=item.attrib['{'+NS['r']+'}id']
            relation=rels[rid]
            if relation['external']: raise ValueError('External slide part is unsupported')
            ordered.append(relation['target'])
        properties={}
        for prop in ('docProps/core.xml','docProps/app.xml'):
            if prop in archive.namelist():
                properties[prop]={node.tag.rsplit('}',1)[-1]:node.text for node in ET.fromstring(archive.read(prop)) if node.text}
        slides=[]
        for n, slidepart in enumerate(ordered,1):
            root=ET.fromstring(archive.read(slidepart))
            text='\n'.join(node.text or '' for node in root.findall('.//a:t',NS))
            sliderels=relationships(archive,slidepart)
            pictures=[]
            for pic in root.findall('.//p:pic',NS):
                blip=pic.find('.//a:blip',NS)
                rid=blip.get('{'+NS['r']+'}embed') if blip is not None else None
                transform=pic.find('.//a:xfrm',NS)
                crop=pic.find('.//a:srcRect',NS)
                pictures.append({'image_relationship':sliderels.get(rid), 'transform_xml':ET.tostring(transform,encoding='unicode') if transform is not None else None,'crop_xml':ET.tostring(crop,encoding='unicode') if crop is not None else None})
            slides.append({'physical_slide':n,'part':slidepart,'text':text[:text_cap],'text_characters':len(text),'text_truncated':len(text)>text_cap,'picture_objects':pictures,'ordinary_shape_count':len(root.findall('.//p:sp',NS)),'group_count':len(root.findall('.//p:grpSp',NS)),'background':background(archive,slidepart),'related_parts':sliderels})
        size=presentation.find('p:sldSz',NS)
        return {'absolute_path':str(path.resolve()),'source_id_from_path':hashlib.sha256(str(path.resolve()).encode()).hexdigest()[:16],'total_slides':len(ordered),'original_slide_size_emu':size.attrib if size is not None else None,'file_properties':properties,'slides':slides,'method':'ZIP/XML preparation only. Presentation relationship order preserved; ordinary images and inherited image backgrounds separately recorded. No slide image actually rendered/viewed by this script; no animations/audio/media played; no external links followed. Office UI/rendering identity not established.'}

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--source',help='One original PPTX; omit to prepare unread canonical PPTX in ledger')
parser.add_argument('--ledger',default='meta/brand-vi-research/library-coverage.assets/coverage.json')
parser.add_argument('--output',default='.tmp/commercial-art-library/presentation-profiles')
parser.add_argument('--text-cap',type=int,default=6500)
args=parser.parse_args()
if args.source: paths=[Path(args.source)]
else:
    ledger=json.loads(Path(args.ledger).read_text(encoding='utf-8-sig'))
    paths=[Path(r['absolute_path']) for r in ledger['records'] if r['extension']=='.pptx' and r['review_status']=='awaiting_content_and_visual_review']
out=Path(args.output);out.mkdir(parents=True,exist_ok=True)
index=[]
for path in paths:
    try:
        data=profile(path,args.text_cap)
        filename=out/(data['source_id_from_path']+'.json')
        filename.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
        index.append({'absolute_path':str(path.resolve()),'profile':filename.as_posix(),'total_slides':data['total_slides'],'slides_with_native_text':sum(bool(s['text']) for s in data['slides']),'slides_with_recorded_background':sum(s['background'] is not None for s in data['slides']),'status':'prepared_not_read'})
        print(path.name,data['total_slides'],'slides, preparation only')
    except (OSError,ValueError,KeyError,ET.ParseError) as error:
        index.append({'absolute_path':str(path.resolve()),'status':'preparation_failed','error':str(error)})
        print(path.name,'preparation failed:',str(error))
(out/'index.json').write_text(json.dumps(index,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
