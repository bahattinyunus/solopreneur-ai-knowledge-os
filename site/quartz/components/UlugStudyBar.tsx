import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { FullSlug } from "../util/path"
// @ts-ignore
import style from "./styles/ulugStudy.scss"

export default (() => {
  const UlugStudyBar: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
    const slug = (fileData.slug ?? "index") as FullSlug
    const title = fileData.frontmatter?.title ?? slug
    const tags = (fileData.frontmatter?.tags ?? []) as string[]
    const isFlagship = tags.includes("amiral-bolum")
    const isMonograph = tags.includes("arastirma-monografi")
    const isModule = tags.includes("ders-modulu")
    const isTrack = tags.includes("polimatik-rota")
    const isLab = tags.includes("kod-laboratuvari")

    const kindLabel = isFlagship
      ? "Amiral Bölüm (7/7)"
      : isMonograph
        ? "Araştırma Monografı"
        : isModule
          ? "Ders Modülü"
          : isTrack
            ? "Polimatik Rota"
            : isLab
              ? "Kod Laboratuvarı"
              : "Akademik Düğüm"

    return (
      <>
        <div class="ulug-progress-track" aria-hidden="true">
          <div class="ulug-progress-bar" data-ulug-progress-bar="" />
        </div>

        <div
          class="ulug-study-bar"
          data-ulug-study-bar=""
          data-slug={slug}
          data-title={title}
          data-kind={kindLabel}
          role="region"
          aria-label="Akademik Çalışma Araçları"
        >
          <span class="ulug-study-kind">{kindLabel}</span>

          <div class="ulug-study-actions">
            <button
              type="button"
              class="ulug-study-btn"
              data-ulug-bookmark-btn=""
              aria-pressed="false"
              title="Bu sayfayı kişisel çalışma listene kaydet"
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
              <span data-ulug-bookmark-label="">Listeye Ekle</span>
            </button>

            <button
              type="button"
              class="ulug-study-btn"
              data-ulug-complete-btn=""
              aria-pressed="false"
              title="Bu bölümü veya modülü tamamlandı olarak işaretle"
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <span data-ulug-complete-label="">Tamamlandı</span>
            </button>

            <button
              type="button"
              class="ulug-study-btn"
              data-ulug-copy-link=""
              title="Sayfa bağlantısını panoya kopyala"
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </svg>
              <span data-ulug-copy-label="">Bağlantı</span>
            </button>

            <button
              type="button"
              class="ulug-study-btn ulug-study-btn-accent"
              data-ulug-random-node=""
              title="Rastgele bir akademik disiplin veya monografa atla"
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <polyline points="16 3 21 3 21 8" />
                <line x1="4" y1="20" x2="21" y2="3" />
                <polyline points="21 16 21 21 16 21" />
                <line x1="15" y1="15" x2="21" y2="21" />
                <line x1="4" y1="4" x2="9" y2="9" />
              </svg>
              <span>Rastgele Keşfet</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          class="ulug-back-top"
          data-ulug-back-top=""
          aria-label="Sayfanın başına dön"
          title="Yukarı çık"
          hidden
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>
      </>
    )
  }

  UlugStudyBar.css = style
  return UlugStudyBar
}) satisfies QuartzComponentConstructor
