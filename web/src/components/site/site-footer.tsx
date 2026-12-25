import { Link } from "@tanstack/react-router";
import { GITHUB_URL } from "@/lib/catalog";
import { BrandMark } from "./brand";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-ink print:hidden">
      <div className="rule-dawn" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5 text-primary">
            <BrandMark />
            <span className="font-display text-xl font-medium text-foreground">ZEHRA</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Zihinsel Etkileşim, Hakikat ve Rehberlik Atlası. Mültidisipliner solopreneurlar için açık kaynak bilgi
            mimarisi.
          </p>
          <p className="mt-6 font-display text-base italic text-foreground/80">
            “Bilgi arayışı; merakla beslenen, akılla terbiye edilen ve hakikatle taçlanan sonu olmayan
            bir yolculuktur.”
          </p>
        </div>

        <div>
          <h2 className="eyebrow">Keşfet</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li><Link to="/bolumler" className="hover:text-foreground">Tüm bölümler</Link></li>
            <li><Link to="/fakulteler" className="hover:text-foreground">Fakülteler</Link></li>
            <li><Link to="/monograflar" className="hover:text-foreground">Araştırma monografları</Link></li>
            <li><Link to="/rotalar" className="hover:text-foreground">Rehberli öğrenme rotaları</Link></li>
            <li><Link to="/atlas" className="hover:text-foreground">Görsel atlas</Link></li>
            <li><Link to="/sozluk" className="hover:text-foreground">Kavram sözlüğü</Link></li>
            <li><Link to="/tekrar" className="hover:text-foreground">Kavram kartları</Link></li>
            <li><Link to="/arastirma" className="hover:text-foreground">Araştırma gündemi</Link></li>
            <li><Link to="/metodoloji" className="hover:text-foreground">Metodoloji</Link></li>
            <li><Link to="/panteon" className="hover:text-foreground">Polimatlar panteonu</Link></li>
            <li><Link to="/masam" className="hover:text-foreground">Çalışma masam</Link></li>
            <li><Link to="/yardimci" className="hover:text-foreground">ZEHRA Yardımcısı</Link></li>
            <li><Link to="/uygulama" className="hover:text-foreground">Android uygulaması</Link></li>
            <li><Link to="/gizlilik" className="hover:text-foreground">Gizlilik</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="eyebrow">Depo</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li><a href={GITHUB_URL} target="_blank" rel="noreferrer" className="hover:text-foreground">GitHub</a></li>
            <li><a href={`${GITHUB_URL}/blob/main/CONTRIBUTING.md`} target="_blank" rel="noreferrer" className="hover:text-foreground">Katkı rehberi</a></li>
            <li><a href={`${GITHUB_URL}/blob/main/datasets/DATASET_CATALOG.md`} target="_blank" rel="noreferrer" className="hover:text-foreground">Veri kataloğu</a></li>
            <li><a href={`${GITHUB_URL}/blob/main/LICENSE`} target="_blank" rel="noreferrer" className="hover:text-foreground">MIT Lisansı</a></li>
          </ul>
        </div>

        <div>
          <h2 className="eyebrow">Mimar</h2>
          <p className="mt-4 text-sm text-foreground">Bahattin Yunus Çetin</p>
          <p className="text-sm text-muted-foreground">Yazılım Mühendisi & Araştırmacı</p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li><a href="https://github.com/bahattinyunus" target="_blank" rel="noreferrer" className="hover:text-foreground">GitHub profili</a></li>
            <li><a href="https://linkedin.com/in/bahattinyunuscetin" target="_blank" rel="noreferrer" className="hover:text-foreground">LinkedIn</a></li>
            <li><a href="https://github.com/ARAT-DYNAMICS" target="_blank" rel="noreferrer" className="hover:text-foreground">Arat Dynamics</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-5 font-mono text-xs text-muted-foreground sm:px-8">
          <span>ZEHRA v5.5 · MIT Lisansı</span>
          <span>Bilgi insanlığın ortak mirasıdır.</span>
        </div>
      </div>
    </footer>
  );
}
