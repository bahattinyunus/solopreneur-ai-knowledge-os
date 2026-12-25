# Rebuilds src/data from the content repository's index.
#   python scripts/generate-catalog.py [content repo root]
# Without an argument the content repo is the nearest folder above this project that holds
# assets/curriculum_index.json (on GitHub this site lives in apps/), else /tmp/repo. It reads readme.md, assets/curriculum_index.json
# assets/department_images.json, assets/research/digest.json and assets/legacy_paths.json from there, and the unit types from
# scripts/common_metadata.py.
import json,re,collections,os,sys
WEB=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def find_root():
    if len(sys.argv)>1: return sys.argv[1]
    up=WEB
    for _ in range(3):
        up=os.path.dirname(up)
        if os.path.isfile(os.path.join(up,'assets','curriculum_index.json')): return up
    return '/tmp/repo'
ROOT=find_root()
R=os.path.join(ROOT,'assets','')
O=os.path.join(WEB,'src','data','')
sys.path.insert(0,os.path.join(ROOT,'scripts'))
from common_metadata import CONTAINER_META
idx=json.load(open(R+'curriculum_index.json'))
imgs=json.load(open(R+'department_images.json'))
# Lesson illustrations (assets/lessons/manifest.json, written by scripts/fetch_lesson_visuals.py).
man_path=R+'lessons/manifest.json'
man=json.load(open(man_path,encoding='utf8')) if os.path.isfile(man_path) else {'topics':{},'departments':{}}
atlas=collections.defaultdict(dict)
def strip_emoji(t):
    return re.sub(r'^[^\wÇĞİÖŞÜçğıöşü]+','',t).strip()
facs=collections.OrderedDict()
monos=[]
dossiers=[]
for x in idx:
    f=facs.setdefault(x['container'],{'slug':x['container'],'title':strip_emoji(x['container_title']),'kind':CONTAINER_META[x['container']]['kind'],'summary':CONTAINER_META[x['container']]['summary'],'depts':[]})
    im=imgs.get('dept--%s--%s'%(x['container'],x['slug']))
    d={'slug':x['slug'],'name':x['name'],'modules':x['course_module_count'],'monographs':x['monograph_count']}
    if im and im.get('local_file'):
        d['img']=im['local_file'].split('/')[-1]
        u=im['url'].split('?')[0]
        m=re.match(r'https://thumb\.wikimedia\.org/wikipedia/commons/thumb/(.+)/960px-(.+)$',u)
        if m: d['wm']=m.group(1)+'|'+m.group(2)
    tops=[man['topics'][t] for t in man['departments'].get(x['container']+'/'+x['slug'],[]) if t in man['topics']]
    if tops:
        # The cover is the first landscape picture that came straight from the article.
        wide=[t for t in tops if not t.get('fallback') and t['width']>=t['height']]
        d['cover']=(wide or tops)[0]['file']
    # Concept dossier (KAVRAM_DOSYASI.md, written by scripts/weave_concept_dossiers.py).
    if os.path.isfile(os.path.join(ROOT,x['path'],'KAVRAM_DOSYASI.md')):
        d['dossier']=1
        dossiers.append(x['path'])
    atlas[x['container']][x['slug']]=[[t['file'],t['title'],t.get('summary',''),t['artist'],t['license'],t['source'],t['page'],t['width'],t['height']] for t in tops]
    f['depts'].append(d)
    for p in x['research_papers']:
        monos.append({'title':p['title'],'focus':p['focus'],'path':p['path'],'faculty':x['container'],'dept':x['slug'],'deptName':x['name']})
detail=collections.defaultdict(dict)
for x in idx:
    detail[x['container']][x['slug']]=[[t['dir'],t['files'][0]['filename'],t['files'][0]['title']] for t in x['tiers']]
    assert [t['code'] for t in x['tiers']]==['00','01','02','03','04','05','06'], x['path']
for f in os.listdir(O+'faculties'): os.remove(O+'faculties/'+f)
for k,v in detail.items():
    json.dump(v,open(O+'faculties/%s.json'%k,'w'),ensure_ascii=False,separators=(',',':'))
os.makedirs(O+'atlas',exist_ok=True)
for f in os.listdir(O+'atlas'): os.remove(O+'atlas/'+f)
for k,v in atlas.items():
    json.dump(v,open(O+'atlas/%s.json'%k,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
HIGHLIGHTS='hubble_space_telescope mona_lisa gobekli_tepe international_space_station the_school_of_athens large_hadron_collider selimiye_mosque mandelbrot_set coral_reef dna wind_turbine rosetta_stone'.split()
highlights=[[man['topics'][h]['file'],man['topics'][h]['title']] for h in HIGHLIGHTS if h in man['topics']]
atlas_total=sum(len(v) for a in atlas.values() for v in a.values())
# Research digest (assets/research/digest.json, written by scripts/fetch_research_digest.py).
res_path=R+'research/digest.json'
res=json.load(open(res_path,encoding='utf8')) if os.path.isfile(res_path) else {'departments':{},'since':2020,'generated':''}
research=collections.defaultdict(dict)
names={x['path']:x['name'] for x in idx}
# Founding works (assets/research/classics.json, written by scripts/fetch_research_classics.py): same row shape, key 'k'.
cls_path=R+'research/classics.json'
cls=json.load(open(cls_path,encoding='utf8')) if os.path.isfile(cls_path) else {'departments':{}}
rev_path=R+'research/reviews.json'
rev=json.load(open(rev_path,encoding='utf8')) if os.path.isfile(rev_path) else {'departments':{},'since':2015}
def work_rows(works):
    return [[w['title'],w['year'],w['cited'],w['doi'].replace('https://doi.org/',''),w['venue'],', '.join(w['authors'])+(' ve %d diğer'%w['more'] if w['more'] else ''),1 if w['open'] else 0] for w in works]
for path,e in res['departments'].items():
    if path not in names: continue
    fac,dept=path.split('/')
    research[fac][dept]={'a':e['anchor'],'c':e['concept'],'p':[[p['title'],p['en'],p['works']] for p in e['pulse']],
        'w':work_rows(e['works'])}
    if path in cls['departments']: research[fac][dept]['k']=work_rows(cls['departments'][path]['works'])
    if path in rev['departments']: research[fac][dept]['r']=work_rows(rev['departments'][path]['works'])
os.makedirs(O+'research',exist_ok=True)
for f in os.listdir(O+'research'): os.remove(O+'research/'+f)
for k,v in research.items():
    json.dump(v,open(O+'research/%s.json'%k,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
research_total=sum(len(d['w']) for f in research.values() for d in f.values())
research_depts=sum(len(f) for f in research.values())
reviews_total=sum(len(d.get('r',[])) for f in research.values() for d in f.values())
classics_total=sum(len(d.get('k',[])) for f in research.values() for d in f.values())
# The home page shows the most-cited work of these departments.
RESEARCH_PICKS='muhendislik_fakultesi/yazilim_muhendisligi fen_fakultesi/biyoloji fen_fakultesi/astronomi_ve_uzay_bilimleri disiplinlerarasi_alanlar/prompt_muhendisligi disiplinlerarasi_alanlar/kuantum_iletisim_ve_kriptografi mimarlik_fakultesi/sehir_ve_bolge_planlama'.split()
tops=[]
for path in RESEARCH_PICKS:
    fac,dept=path.split('/')
    if dept in research.get(fac,{}):
        w=research[fac][dept]['w'][0]
        tops.append([w[0],w[1],w[2],w[3],fac,dept,names[path]])
# pantheon
lines=open(os.path.join(ROOT,'readme.md'),encoding='utf8').read().split('\n')
pan=[];cur=None
start=next(i for i,l in enumerate(lines) if l.startswith('## ') and 'PANTEONU' in l)
end=next(i for i in range(start+1,len(lines)) if lines[i].startswith('## '))
for l in lines[start:end]:
    m=re.match(r'^(?:### |<summary><b>)\d+\. (.+?)(?:</b></summary>)?$',l)
    if m:
        cur={'title':strip_emoji(m.group(1)),'quotes':[]};pan.append(cur);continue
    m=re.match(r'^\*\s+> \*[“"](.+?)[”"]\*\s+—\s+\*\*(.+?)\*\*',l)
    if m and cur: cur['quotes'].append({'text':m.group(1),'author':m.group(2)})
print([(p['title'],len(p['quotes'])) for p in pan])
ts='// Generated from the repository index (assets/curriculum_index.json). Do not edit by hand.\n'
ts+='export type Dept = { slug: string; name: string; modules: number; monographs: number; img?: string; wm?: string; cover?: string; dossier?: 1 };\n'
ts+='export type UnitKind = "fakulte" | "myo" | "alan" | "sertifika" | "ortak";\n'
ts+='export type Faculty = { slug: string; title: string; kind: UnitKind; summary: string; depts: Dept[] };\n'
ts+='export type Monograph = { title: string; focus: string; path: string; faculty: string; dept: string; deptName: string };\n'
ts+='export type PantheonGroup = { title: string; quotes: { text: string; author: string }[] };\n'
ts+='export const FACULTIES: Faculty[] = '+json.dumps(list(facs.values()),ensure_ascii=False,separators=(',',':'))+';\n'
ts+='export const MONOGRAPHS: Monograph[] = '+json.dumps(monos,ensure_ascii=False,separators=(',',':'))+';\n'
ts+='/** Lesson illustrations: how many are placed in lessons, and a few to show on the home page. */\n'
ts+='export const ATLAS_TOTAL = %d;\n'%atlas_total
ts+='export const ATLAS_HIGHLIGHTS: [file: string, title: string][] = '+json.dumps(highlights,ensure_ascii=False,separators=(',',':'))+';\n'
ts+='/** Research digest: works listed, departments covered, first year counted, and the day it was compiled. */\n'
ts+='export const RESEARCH_TOTAL = %d;\nexport const RESEARCH_DEPTS = %d;\nexport const RESEARCH_SINCE = %d;\nexport const RESEARCH_UPDATED = %s;\n'%(research_total,research_depts,res['since'],json.dumps(res['generated']))
ts+='/** Founding works listed: the most-cited works published before RESEARCH_SINCE. */\nexport const RESEARCH_CLASSICS_TOTAL = %d;\n'%classics_total
ts+='/** Open-access review articles listed, and the first year counted. */\nexport const RESEARCH_REVIEWS_TOTAL = %d;\nexport const RESEARCH_REVIEWS_SINCE = %d;\n'%(reviews_total,rev.get('since',2015))
ts+='export const RESEARCH_HIGHLIGHTS: [title: string, year: number, cited: number, doi: string, faculty: string, dept: string, deptName: string][] = '+json.dumps(tops,ensure_ascii=False,separators=(',',':'))+';\n'
ts+='/** Departments that have a concept dossier (KAVRAM_DOSYASI.md). */\nexport const DOSSIER_TOTAL = %d;\n'%len(dossiers)
ts+='export const PANTHEON: PantheonGroup[] = '+json.dumps(pan,ensure_ascii=False,separators=(',',':'))+';\n'
open(O+'catalog.generated.ts','w',encoding='utf8').write(ts)
# Read by vite.config.ts so the Pages build prerenders every dossier.
json.dump(dossiers,open(O+'dossiers.json','w',encoding='utf8'),separators=(',',':'))
legacy=json.load(open(R+'legacy_paths.json',encoding='utf8'))
json.dump(legacy,open(O+'legacy-paths.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print(len(ts), sum(os.path.getsize(O+'faculties/'+f) for f in os.listdir(O+'faculties')))
# validate route slugs
want='''fen_fakultesi/matematik muhendislik_fakultesi/bilgisayar_muhendisligi muhendislik_fakultesi/yapay_zeka_ve_veri_muhendisligi disiplinlerarasi_alanlar/beyin_bilgisayar_arayuzu edebiyat_fakultesi/psikoloji edebiyat_fakultesi/felsefe fen_fakultesi/fizik fen_fakultesi/astronomi_ve_uzay_bilimleri muhendislik_fakultesi/havacilik_ve_uzay_muhendisligi muhendislik_fakultesi/kontrol_ve_otomasyon_muhendisligi muhendislik_fakultesi/nukleer_enerji_muhendisligi disiplinlerarasi_alanlar/uzay_madenciligi_ve_lojistigi muhendislik_fakultesi/yazilim_muhendisligi muhendislik_fakultesi/siber_guvenlik_muhendisligi disiplinlerarasi_alanlar/kuantum_iletisim_ve_kriptografi savunma_ve_guvenlik_bilimleri/siber_savunma_ve_elektronik_harp savunma_ve_guvenlik_bilimleri/acik_kaynak_istihbarati disiplinlerarasi_alanlar/hukuk_ve_yapay_zeka_etigi fen_fakultesi/biyoloji fen_fakultesi/kimya fen_fakultesi/molekuler_biyoloji_ve_genetik disiplinlerarasi_alanlar/biyoinformatik muhendislik_fakultesi/biyomedikal_muhendisligi disiplinlerarasi_alanlar/uzun_omur_bilimi tip_ve_saglik_bilimleri/tip iktisadi_ve_idari_bilimler_fakultesi/iktisat muhendislik_fakultesi/finans_muhendisligi disiplinlerarasi_alanlar/finansal_teknolojiler disiplinlerarasi_alanlar/blokzincir_ve_web3 ortak_dersler_ve_yetkinlikler/monk_mode_disiplin_sistemi ortak_dersler_ve_yetkinlikler/muzakere_ve_ikna_sanati edebiyat_fakultesi/tarih ortak_dersler_ve_yetkinlikler/zihin_mimarisi mimarlik_fakultesi/mimarlik mimarlik_fakultesi/sehir_ve_bolge_planlama mimarlik_fakultesi/endustriyel_tasarim edebiyat_fakultesi/sanat_tarihi'''.split()
paths={x['path'] for x in idx}
missing=[w for w in want if w not in paths]
print('missing',missing)
# The site links to these departments and shows the pantheon: stop the build rather than ship gaps.
if missing or not pan or any(not p['quotes'] for p in pan): sys.exit('catalogue is incomplete')
for f in facs.values(): print(f['slug'],'|',f['title'])
