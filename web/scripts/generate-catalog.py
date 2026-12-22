# Rebuilds src/data from the content repository's index.
#   python scripts/generate-catalog.py [content repo root]
# Without an argument the content repo is the folder above this project (the layout on GitHub,
# where this site lives in web/), else /tmp/repo. It reads readme.md, assets/curriculum_index.json
# and assets/department_images.json from there.
import json,re,collections,os,sys
WEB=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def find_root():
    if len(sys.argv)>1: return sys.argv[1]
    up=os.path.dirname(WEB)
    return up if os.path.isfile(os.path.join(up,'assets','curriculum_index.json')) else '/tmp/repo'
ROOT=find_root()
R=os.path.join(ROOT,'assets','')
O=os.path.join(WEB,'src','data','')
idx=json.load(open(R+'curriculum_index.json'))
imgs=json.load(open(R+'department_images.json'))
def strip_emoji(t):
    return re.sub(r'^[^\wÇĞİÖŞÜçğıöşü]+','',t).strip()
facs=collections.OrderedDict()
monos=[]
for x in idx:
    f=facs.setdefault(x['container'],{'slug':x['container'],'title':strip_emoji(x['container_title']),'depts':[]})
    im=imgs.get('dept--%s--%s'%(x['container'],x['slug']))
    d={'slug':x['slug'],'name':x['name'],'modules':x['course_module_count'],'monographs':x['monograph_count']}
    if im and im.get('local_file'):
        d['img']=im['local_file'].split('/')[-1]
        u=im['url'].split('?')[0]
        m=re.match(r'https://thumb\.wikimedia\.org/wikipedia/commons/thumb/(.+)/960px-(.+)$',u)
        if m: d['wm']=m.group(1)+'|'+m.group(2)
    f['depts'].append(d)
    for p in x['research_papers']:
        monos.append({'title':p['title'],'focus':p['focus'],'path':p['path'],'faculty':x['container'],'dept':x['slug'],'deptName':x['name']})
detail=collections.defaultdict(dict)
for x in idx:
    detail[x['container']][x['slug']]=[[t['dir'],t['files'][0]['filename'],t['files'][0]['title']] for t in x['tiers']]
    assert [t['code'] for t in x['tiers']]==['00','01','02','03','04','05','06'], x['path']
for k,v in detail.items():
    json.dump(v,open(O+'faculties/%s.json'%k,'w'),ensure_ascii=False,separators=(',',':'))
# pantheon
lines=open(os.path.join(ROOT,'readme.md'),encoding='utf8').read().split('\n')
pan=[];cur=None
start=next(i for i,l in enumerate(lines) if l.startswith('## ') and 'PANTEONU' in l)
end=next(i for i in range(start+1,len(lines)) if lines[i].startswith('## '))
for l in lines[start:end]:
    m=re.match(r'^### \d+\. (.+)$',l)
    if m:
        cur={'title':strip_emoji(m.group(1)),'quotes':[]};pan.append(cur);continue
    m=re.match(r'^\*\s+> \*[“"](.+?)[”"]\*\s+—\s+\*\*(.+?)\*\*',l)
    if m and cur: cur['quotes'].append({'text':m.group(1),'author':m.group(2)})
print([(p['title'],len(p['quotes'])) for p in pan])
ts='// Generated from the repository index (assets/curriculum_index.json). Do not edit by hand.\n'
ts+='export type Dept = { slug: string; name: string; modules: number; monographs: number; img?: string; wm?: string };\n'
ts+='export type Faculty = { slug: string; title: string; depts: Dept[] };\n'
ts+='export type Monograph = { title: string; focus: string; path: string; faculty: string; dept: string; deptName: string };\n'
ts+='export type PantheonGroup = { title: string; quotes: { text: string; author: string }[] };\n'
ts+='export const FACULTIES: Faculty[] = '+json.dumps(list(facs.values()),ensure_ascii=False,separators=(',',':'))+';\n'
ts+='export const MONOGRAPHS: Monograph[] = '+json.dumps(monos,ensure_ascii=False,separators=(',',':'))+';\n'
ts+='export const PANTHEON: PantheonGroup[] = '+json.dumps(pan,ensure_ascii=False,separators=(',',':'))+';\n'
open(O+'catalog.generated.ts','w',encoding='utf8').write(ts)
print(len(ts), sum(os.path.getsize(O+'faculties/'+f) for f in os.listdir(O+'faculties')))
# validate route slugs
want='''temel_bilimler/matematik meta_muhendislik/bilgisayar_muhendisligi meta_muhendislik/yapay_zeka_ve_veri_muhendisligi ozel_arastirma_alanlari/bci sosyal_ve_beseri_bilimler/psikoloji sosyal_ve_beseri_bilimler/felsefe temel_bilimler/fizik temel_bilimler/astronomi_ve_uzay_bilimleri meta_muhendislik/havacilik_ve_uzay_muhendisligi meta_muhendislik/kontrol_ve_otomasyon_muhendisligi meta_muhendislik/nukleer_enerji_muhendisligi ozel_arastirma_alanlari/uzay_madenciligi_ve_lojistigi meta_muhendislik/yazilim_muhendisligi meta_muhendislik/siber_guvenlik_muhendisligi ozel_arastirma_alanlari/kuantum_iletisim_ve_kriptografi askeri_bilimler_ve_savunma_teknolojileri/siber_savunma_ve_elektronik_harp ozel_arastirma_alanlari/osint_ileri_seviye ozel_arastirma_alanlari/hukuk_ve_ai_etigi temel_bilimler/biyoloji temel_bilimler/kimya saglik/molekuler_biyoloji_ve_genetik ozel_arastirma_alanlari/biyoinformatik meta_muhendislik/biyomedikal_muhendisligi ozel_arastirma_alanlari/bio_hacking_ve_longevity saglik/tip sosyal_ve_beseri_bilimler/iktisat meta_muhendislik/finans_muhendisligi ozel_arastirma_alanlari/fintek_ai ozel_arastirma_alanlari/blokzincir_ve_web3 meta_yetkinlikler_ve_gelisim/monk_mode_disiplin_sistemi meta_yetkinlikler_ve_gelisim/muzakere_ve_ikna_sanati sosyal_ve_beseri_bilimler/tarih epistemik/zihin_mimarisi mimarlik_ve_tasarim/mimarlik mimarlik_ve_tasarim/sehir_ve_bolge_planlama mimarlik_ve_tasarim/endustriyel_tasarim sosyal_ve_beseri_bilimler/sanat_tarihi'''.split()
paths={x['path'] for x in idx}
missing=[w for w in want if w not in paths]
print('missing',missing)
# The site links to these departments and shows the pantheon: stop the build rather than ship gaps.
if missing or not pan or any(not p['quotes'] for p in pan): sys.exit('catalogue is incomplete')
for f in facs.values(): print(f['slug'],'|',f['title'])
