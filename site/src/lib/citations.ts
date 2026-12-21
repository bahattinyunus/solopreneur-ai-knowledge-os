import { foldTurkish } from "./store"

export interface CitationPaperInput {
  title: string
  authors: string[]
  year?: number | string | null
  venue?: string
  url?: string
  doi?: string
  keyPrefix?: string
}

export interface CitationBookInput {
  title: string
  authors: string[]
  year?: number | string | null
  publisher?: string
  url?: string
}

export interface CitationUlugPageInput {
  title: string
  subtitle?: string
  page_slug: string
  kind: string
}

function makeAsciiKey(seed: string, fallback = "ulug"): string {
  const clean = foldTurkish(seed).replace(/[^a-z0-9]+/g, "")
  return clean || fallback
}

function formatAuthorsApa(authors: string[]): string {
  const list = authors.map((a) => a.trim()).filter(Boolean)
  if (list.length === 0) return "Anonim"
  if (list.length === 1) return list[0]
  if (list.length === 2) return `${list[0]}, & ${list[1]}`
  if (list.length <= 6) {
    return `${list.slice(0, -1).join(", ")}, & ${list[list.length - 1]}`
  }
  return `${list.slice(0, 6).join(", ")}, ... ${list[list.length - 1]}`
}

function formatAuthorsBibtex(authors: string[]): string {
  const list = authors.map((a) => a.trim()).filter(Boolean)
  return list.length > 0 ? list.join(" and ") : "Anonymous"
}

function firstAuthorKey(authors: string[], fallback: string): string {
  const first = authors.find((a) => a.trim().length > 0) || ""
  const lastWord = first.trim().split(/\s+/).pop() || fallback
  return makeAsciiKey(lastWord, fallback).slice(0, 18)
}

function firstTitleWord(title: string): string {
  const words = foldTurkish(title)
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 3 && !["the", "and", "for", "with", "from", "bir", "icin"].includes(w))
  return (words[0] || "work").slice(0, 18)
}

function cleanDoi(doi?: string): string {
  if (!doi) return ""
  return doi.trim().replace(/^https?:\/\/(dx\.)?doi\.org\//i, "")
}

export function formatApaPaper(p: CitationPaperInput): string {
  const authors = formatAuthorsApa(p.authors)
  const year = p.year ? String(p.year).slice(0, 4) : "t.y."
  const title = p.title.trim().replace(/\.$/, "")
  const venue = p.venue?.trim()
  const doi = cleanDoi(p.doi)
  const parts = [`${authors} (${year}).`, `${title}.`]
  if (venue) parts.push(`${venue}.`)
  if (doi) parts.push(`https://doi.org/${doi}`)
  else if (p.url?.trim()) parts.push(p.url.trim())
  return parts.join(" ")
}

export function formatBibtexPaper(p: CitationPaperInput): string {
  const year = p.year ? String(p.year).slice(0, 4) : "2026"
  const key = makeAsciiKey(
    `${p.keyPrefix || ""}${firstAuthorKey(p.authors, "author")}${year}${firstTitleWord(p.title)}`,
    "paper",
  )
  const fields: Array<[string, string]> = [
    ["title", `{${p.title.trim()}}`],
    ["author", formatAuthorsBibtex(p.authors)],
    ["year", year],
  ]
  if (p.venue?.trim()) fields.push(["journal", p.venue.trim()])
  const doi = cleanDoi(p.doi)
  if (doi) fields.push(["doi", doi])
  if (p.url?.trim()) fields.push(["url", p.url.trim()])
  const body = fields.map(([k, v]) => `  ${k} = {${v}}`).join(",\n")
  return `@article{${key},\n${body}\n}`
}

export function formatApaBook(b: CitationBookInput): string {
  const authors = formatAuthorsApa(b.authors)
  const year = b.year ? String(b.year).slice(0, 4) : "t.y."
  const title = b.title.trim().replace(/\.$/, "")
  const publisher = b.publisher?.trim() || "Open Educational Resources"
  const parts = [`${authors} (${year}).`, `${title}.`, `${publisher}.`]
  if (b.url?.trim()) parts.push(b.url.trim())
  return parts.join(" ")
}

export function formatBibtexBook(b: CitationBookInput): string {
  const year = b.year ? String(b.year).slice(0, 4) : "2026"
  const key = makeAsciiKey(
    `${firstAuthorKey(b.authors, "book")}${year}${firstTitleWord(b.title)}`,
    "book",
  )
  const fields: Array<[string, string]> = [
    ["title", `{${b.title.trim()}}`],
    ["author", formatAuthorsBibtex(b.authors)],
    ["year", year],
    ["publisher", b.publisher?.trim() || "Open Educational Resources"],
  ]
  if (b.url?.trim()) fields.push(["url", b.url.trim()])
  const body = fields.map(([k, v]) => `  ${k} = {${v}}`).join(",\n")
  return `@book{${key},\n${body}\n}`
}

const KIND_LABEL_MAP: Record<string, string> = {
  department: "Bölüm Müfredatı",
  module: "Ders Modülü",
  monograph: "Araştırma Monografı",
  track: "Polimatik Rota",
  lab: "Kod Laboratuvarı",
  guide: "Sistem Rehberi",
}

function ulugPageUrl(pageSlug: string): string {
  return `https://bahattinyunus.github.io/university-courses/#/p/${encodeURIComponent(pageSlug)}`
}

export function formatApaUlugPage(page: CitationUlugPageInput): string {
  const year = new Date().getFullYear()
  const typeLabel = KIND_LABEL_MAP[page.kind] || "Akademik İçerik"
  const title = page.title.trim().replace(/\.$/, "")
  const sub = page.subtitle?.trim() ? ` — ${page.subtitle.trim().replace(/\.$/, "")}` : ""
  return `ULUĞ Açık Akademik İşletim Sistemi (${year}). ${title}${sub} [${typeLabel}]. ${ulugPageUrl(page.page_slug)}`
}

export function formatBibtexUlugPage(page: CitationUlugPageInput): string {
  const year = new Date().getFullYear()
  const key = makeAsciiKey(`ulug${year}${firstTitleWord(page.title)}${page.page_slug.slice(-6)}`, "ulugpage")
  const entryType = page.kind === "monograph" ? "techreport" : "misc"
  const note = KIND_LABEL_MAP[page.kind] || "ULUĞ Açık Akademik Kaynak"
  const fields: Array<[string, string]> = [
    ["title", `{${page.title.trim()}}`],
    ["author", "{ULUĞ Açık Akademik İşletim Sistemi}"],
    ["year", String(year)],
    ["howpublished", note],
    ["url", ulugPageUrl(page.page_slug)],
  ]
  const body = fields.map(([k, v]) => `  ${k} = {${v}}`).join(",\n")
  return `@${entryType}{${key},\n${body}\n}`
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}
