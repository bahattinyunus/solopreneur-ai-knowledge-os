export interface Stats {
  pillars: number
  containers: number
  faculties: number
  disciplines: number
  uni_disciplines: number
  lisans: number
  onlisans: number
  extra_disciplines: number
  modules: number
  flagships: number
  course_modules: number
  monographs: number
  tracks: number
  labs: number
  extra_docs: number
  mental_models: number
  archive_files?: number
  tier_pages?: number
  code_files?: number
  total_pages: number
  corpus_records?: number
  corpus_images?: number
  mit_courses?: number
  openalex_topics?: number
  openalex_papers?: number
  arxiv_papers?: number
  openstax_books?: number
  openlibrary_books?: number
  wiki_articles?: number
  diagrams_count?: number
  polymaths_count?: number
}

export interface UniGroup {
  id: string
  code: string
  title: string
  subtitle: string
  degree_level: "lisans" | "onlisans"
  image: string
  dept_count: number
  flagship_count: number
  module_count: number
  monograph_count: number
}

export interface Pillar {
  id: string
  code: string
  order: number
  title: string
  subtitle: string
  faculty_count: number
  dept_count: number
  flagship_count: number
  module_count: number
  monograph_count: number
  faculty_keys: string[]
}

export interface DisciplineItem {
  slug: string
  page_slug: string
  name: string
  faculty_key: string
  faculty_title: string
  pillar_id: string
  degree_level: "lisans" | "onlisans" | "extra"
  uni_group: string
  uni_group_title: string
  image: string
  fallback_image?: string
  tier_count: number
  flagship: boolean
  modules: number
  monographs: number
  search: string
}

export interface Faculty {
  key: string
  title: string
  summary: string
  pillar_id: string
  pillar_title: string
  is_extra: boolean
  dept_count: number
  flagship_count: number
  module_count: number
  monograph_count: number
  disciplines: DisciplineItem[]
}

export interface TierItem {
  code: string
  label: string
  summary: string
  outcome: string
  module_count: number
}

export interface ModuleItem {
  id: string
  page_slug: string
  title: string
  tier: string
  tier_label: string
  dept_name: string
  dept_page_slug: string
  uni_group?: string
  uni_group_title?: string
  faculty_key: string
  faculty_title: string
  pillar_id: string
  read_min: number
  search: string
}

export interface MonographItem {
  id: string
  page_slug: string
  title: string
  focus: string
  dept_name: string
  dept_page_slug: string
  faculty_key: string
  faculty_title: string
  pillar_id: string
  read_min: number
  search: string
}

export interface TrackStop {
  name: string
  page_slug: string
  faculty_title: string
  modules: number
  monographs: number
}

export interface TrackItem {
  id: string
  code: string
  page_slug: string
  title: string
  subtitle: string
  banner: string
  stop_count: number
  stops: TrackStop[]
}

export interface LabItem {
  slug: string
  page_slug: string
  title: string
  lang: string
  file_count: number
  files: string[]
  dept_name: string
  dept_page_slug: string
  faculty_title: string
}

export interface ExtraDocItem {
  slug: string
  page_slug: string
  title: string
  dept_name: string
  faculty_title: string
}

export interface MentalModelItem {
  code: string
  name: string
  thinker: string
  desc: string
  page_slug: string
}

export interface CoreGuideItem {
  page_slug: string
  title: string
  subtitle: string
}

export interface CatalogData {
  stats: Stats
  uni_groups: UniGroup[]
  pillars: Pillar[]
  faculties: Faculty[]
  tiers: TierItem[]
  modules: ModuleItem[]
  monographs: MonographItem[]
  tracks: TrackItem[]
  labs: LabItem[]
  extra_docs: ExtraDocItem[]
  mental_models: MentalModelItem[]
  core_guides: CoreGuideItem[]
}

export interface PageChild {
  kind: string
  badge: string
  title: string
  page_slug: string
}

export interface TocHeading {
  id: string
  text: string
  level: number
}

export interface ArchiveFolder {
  key: string
  label: string
  count: number
}

export interface ArchiveFile {
  p: string
  s: string
  t: string
  k: PageData["kind"]
  f: string
  e: string
  m: number
}

export interface ArchiveData {
  total: number
  folders: ArchiveFolder[]
  kinds: Record<string, number>
  files: ArchiveFile[]
}

export interface PageData {
  page_slug: string
  source_path?: string
  title: string
  subtitle: string
  kind:
    | "department"
    | "module"
    | "monograph"
    | "track"
    | "lab"
    | "extra"
    | "guide"
    | "faculty"
    | "tier"
    | "doc"
    | "code"
  badge: string
  image?: string
  fallback_image?: string
  uni_group?: string
  uni_group_title?: string
  faculty_key: string
  faculty_title: string
  pillar_id: string
  pillar_title: string
  dept_name: string
  dept_page_slug: string
  read_min: number
  tags: string[]
  markdown: string
  toc: TocHeading[]
  children: PageChild[]
  prev: { page_slug: string; title: string } | null
  next: { page_slug: string; title: string } | null
  wiki_summary?: WikiSummary
  related_diagrams?: RelatedDiagram[]
}

export interface WikiLangSummary {
  title: string
  url: string
  intro: string
  categories?: string[]
}

export interface WikiSummary {
  tr?: WikiLangSummary
  en?: WikiLangSummary
}

export interface RelatedDiagram {
  file: string
  title: string
  category: string
  license: string
  source_url: string
}

export interface CorpusSummary {
  generated_at: string
  total_records: number
  total_images: number
  total_dataset_mb: number
  total_visual_mb: number
  counts: {
    mit_ocw: number
    openalex_topics: number
    openalex_papers: number
    arxiv_papers: number
    openstax_books: number
    openlibrary_books: number
    wiki_tr: number
    wiki_en: number
    departments: number
    diagrams: number
    polymaths: number
    mit_ocw_visuals: number
    textbooks: number
    faculties: number
  }
  faculties_papers: Array<{ key: string; title: string; count: number }>
  diagram_categories: Array<{ key: string; count: number }>
}

export interface MitCourseItem {
  n: string
  t: string
  y: string
  tm: string
  lv: string[]
  dp: string[]
  tp: string[]
  desc: string
  inst: string[]
  u: string
  img: string
}

export interface OpenAlexTopicItem {
  id: string
  n: string
  d: string
  f: string
  sf: string
  desc: string
  kw: string[]
  w: number
  c: number
}

export interface OpenAlexTaxonomyData {
  stats: { domains?: number; fields?: number; subfields?: number; topics?: number }
  domains: string[]
  topics: OpenAlexTopicItem[]
}

export interface OpenAlexPaperItem {
  t: string
  y: number | null
  c: number
  au: string[]
  v: string
  tp: string
  u: string
  doi: string
  ab: string
}

export interface ArxivPaperItem {
  id: string
  t: string
  cat: string
  cats: string[]
  au: string[]
  pub: string
  pdf: string
  u: string
  ab: string
}

export interface OpenStaxBookItem {
  id: number
  t: string
  slug: string
  desc: string
  sub: string[]
  au: string[]
  cov: string
  web: string
  pdf: string
  yr: string
  lic: string
}

export interface OpenLibraryBookItem {
  k: string
  t: string
  au: string[]
  y: number | null
  ed: number
  qs: string[]
  sub: string[]
  cov: number | null
}

export interface WikiIndexItem {
  slug: string
  name: string
  fk: string
  tr: { t: string; u: string; ch: number; intro: string } | null
  en: { t: string; u: string; ch: number; intro: string } | null
}

export interface GalleryData {
  diagrams: RelatedDiagram[]
  diagram_categories: Array<{ key: string; count: number }>
  polymaths: Array<{ slug: string; name: string; file: string; source: string; url: string }>
  mit_ocw: Array<{
    file: string
    title: string
    course_number: string
    department: string
    course_url: string
    license: string
  }>
  textbooks: Array<{ file: string; title: string; subjects: string[]; license: string; url: string }>
}

export interface StudyEntry {
  page_slug: string
  title: string
  badge: string
  ts: number
}

export interface StudyState {
  bookmarks: StudyEntry[]
  completed: StudyEntry[]
  recent: StudyEntry[]
}
