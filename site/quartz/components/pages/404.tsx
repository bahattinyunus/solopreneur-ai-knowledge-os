import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"

const NotFound: QuartzComponent = ({ cfg }: QuartzComponentProps) => {
  const url = new URL(`https://${cfg.baseUrl ?? "example.com"}`)
  const baseDir = url.pathname.endsWith("/") ? url.pathname : `${url.pathname}/`

  return (
    <article class="popover-hint ulug-404">
      <div class="ulug-404-crest" aria-hidden="true">
        <svg viewBox="0 0 64 64" width="52" height="52" fill="none">
          <circle cx="32" cy="32" r="28" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 4" stroke-opacity="0.6" />
          <rect x="15" y="15" width="34" height="34" rx="2" stroke="currentColor" stroke-width="1.6" transform="rotate(45 32 32)" />
          <rect x="15" y="15" width="34" height="34" rx="2" stroke="currentColor" stroke-width="1.6" />
          <circle cx="32" cy="32" r="4" fill="currentColor" />
        </svg>
      </div>

      <span class="ulug-404-code">GÖZLEMEVİ KOORDİNATI BULUNAMADI · 404</span>
      <h1>Aradığınız akademik düğüm bu yörüngede değil.</h1>
      <p class="ulug-404-lead">
        Sayfa taşınmış, yeniden adlandırılmış veya bağlantıda yazım hatası olabilir. Aşağıdaki
        merkezlerden ya da tam metin aramadan (<code>Ctrl K</code>) devam edebilirsiniz.
      </p>

      <div class="ulug-404-actions">
        <a class="ulug-404-btn ulug-404-primary" href={baseDir}>
          Ana Gözlemevine Dön
        </a>
        <button type="button" class="ulug-404-btn" data-ulug-open-search="">
          Tam Metin Ara (Ctrl K)
        </button>
        <button type="button" class="ulug-404-btn" data-ulug-random-node="">
          Rastgele Disiplin Keşfet
        </button>
      </div>

      <div class="ulug-404-links">
        <a href={`${baseDir}00-Baslangic/374-disiplin-katalogu`}>374 Disiplin Kataloğu →</a>
        <a href={`${baseDir}06-Polimatik-Rotalar/`}>6 Polimatik Rota →</a>
        <a href={`${baseDir}07-Kod-Laboratuvarlari/`}>5 Kod Laboratuvarı →</a>
        <a href={`${baseDir}00-Baslangic/ulug-mimarisi`}>ULUĞ Mimarisi (00–06) →</a>
      </div>
    </article>
  )
}

NotFound.css = `
.ulug-404 {
  max-width: 680px;
  margin: 2.5rem auto;
  padding: 2.4rem 2.2rem;
  border-radius: 18px;
  border: 1px solid var(--lightgray);
  background:
    radial-gradient(circle at 18% 12%, var(--highlight), transparent 55%),
    var(--light);
  text-align: center;
}

.ulug-404-crest {
  color: var(--secondary);
  margin-bottom: 1rem;
}

.ulug-404-code {
  display: inline-block;
  font-family: var(--codeFont);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--tertiary);
  padding: 0.22rem 0.65rem;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--tertiary) 35%, var(--lightgray));
  background: color-mix(in srgb, var(--tertiary) 10%, transparent);
}

.ulug-404 h1 {
  font-family: var(--titleFont);
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  margin: 0.9rem 0 0.65rem;
  line-height: 1.18;
}

.ulug-404-lead {
  color: var(--darkgray);
  font-size: 0.94rem;
  line-height: 1.6;
  max-width: 52ch;
  margin: 0 auto 1.45rem;
}

.ulug-404-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.6rem;
  margin-bottom: 1.65rem;
}

.ulug-404-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--bodyFont);
  font-size: 0.84rem;
  font-weight: 600;
  padding: 0.58rem 1.05rem;
  border-radius: 10px;
  border: 1px solid var(--lightgray);
  background: var(--light) !important;
  color: var(--dark) !important;
  text-decoration: none;
  cursor: pointer;
}

.ulug-404-btn:hover {
  border-color: var(--secondary);
  color: var(--secondary) !important;
}

.ulug-404-primary {
  background: var(--secondary) !important;
  border-color: var(--secondary);
  color: var(--light) !important;
}

.ulug-404-primary:hover {
  opacity: 0.92;
  color: var(--light) !important;
}

.ulug-404-links {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.55rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--lightgray);
}

.ulug-404-links a {
  padding: 0.55rem 0.8rem;
  border-radius: 9px;
  border: 1px solid var(--lightgray);
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none;
  color: var(--darkgray);
  background: transparent !important;
}

.ulug-404-links a:hover {
  border-color: var(--secondary);
  color: var(--secondary);
  background: var(--highlight) !important;
}

@media (max-width: 600px) {
  .ulug-404 {
    padding: 1.6rem 1.25rem;
  }
  .ulug-404-links {
    grid-template-columns: 1fr;
  }
}
`

export default (() => NotFound) satisfies QuartzComponentConstructor
