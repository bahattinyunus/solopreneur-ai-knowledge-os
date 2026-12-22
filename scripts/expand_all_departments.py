#!/usr/bin/env python3
"""
ZEHRA / ULUĞ — Comprehensive Sub-Content Expansion Engine (374/374 Full 7-Tier Coverage)

Expands every unpopulated department across all 21 canonical containers so that:
  - All 374 departments achieve 7/7 tier coverage (00_ ... 06_).
  - Existing custom department READMEs (>1500 bytes) are NEVER overwritten.
  - Existing course modules and all 60 curated `arastirma_*.md` monographs are NEVER overwritten.
  - In Tier 04, departments without an existing monograph receive
    `ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md` (preserving monograph prestige).
  - Every bridge link is verified to exist on disk (`os.path.isfile`) before writing.
  - All output is deterministic UTF-8 with LF line endings and zero DERS_SABLONU strings.
"""
from __future__ import annotations

import os
import re
import sys

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")

SCRIPTS_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPTS_DIR not in sys.path:
    sys.path.insert(0, SCRIPTS_DIR)

from common_metadata import (
    CANONICAL_CONTAINERS,
    CONTAINER_META,
    ROOT_DIR,
    TIER_NAMES,
    extract_monograph_metadata,
    format_dept_name,
)

TIER_MODULE_FILES: dict[str, str] = {
    "00": "ders_00_terminoloji_ve_akademik_hazirlik.md",
    "01": "ders_01_temel_aksiyomlar_ve_giris.md",
    "02": "ders_02_cekirdek_kuram_ve_uygulama.md",
    "03": "ders_03_ileri_uzmanlik_ve_proje_tasarimi.md",
    "04": "ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md",
    "05": "ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md",
    "06": "ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md",
}

DEFAULT_TIER_DIRS: dict[str, str] = {
    "00": "00_Akademik_Hazirlik_ve_Dil",
    "01": "01_Temel_Bilimler_ve_Giris",
    "02": "02_Alan_Dersleri",
    "03": "03_Secmeli_ve_Ileri_Uygulama",
    "04": "04_Arastirma_ve_Bitirme",
    "05": "05_Lisansustu_ve_Akademik_Kariyer",
    "06": "06_Sertifikasyon_ve_Endustriyel_Standartlar",
}

# ---------------------------------------------------------------------------
# Fine-grained domain knowledge profiles (45+ specialized academic clusters)
# ---------------------------------------------------------------------------
def _make_profile(
    *,
    emoji: str,
    domain_label: str,
    quote: str,
    principles: list[tuple[str, str]],
    glossary: list[tuple[str, str, str]],
    conventions: list[tuple[str, str]],
    axioms: list[tuple[str, str, str]],
    syllabus: list[tuple[str, str, str, str]],
    mermaid: str,
    lab_title: str,
    lab_body: str,
    tracks: list[tuple[str, str, str]],
    research_methods: list[tuple[str, str]],
    open_problems: list[str],
    journals: list[tuple[str, str]],
    standards: list[tuple[str, str, str, str]],
    career: list[tuple[str, str, str]],
    textbooks: list[tuple[str, str, str]],
    tools: list[tuple[str, str]],
    bridges: list[tuple[str, str, str]],
    prereqs: list[tuple[str, str]],
    core_summary: str,
    exam_plan: list[tuple[str, str]],
    portfolio: list[tuple[str, str]],
) -> dict:
    return {
        "emoji": emoji,
        "domain_label": domain_label,
        "quote": quote,
        "principles": principles,
        "glossary": glossary,
        "conventions": conventions,
        "axioms": axioms,
        "syllabus": syllabus,
        "mermaid": mermaid,
        "lab_title": lab_title,
        "lab_body": lab_body,
        "tracks": tracks,
        "research_methods": research_methods,
        "open_problems": open_problems,
        "journals": journals,
        "standards": standards,
        "career": career,
        "textbooks": textbooks,
        "tools": tools,
        "bridges": bridges,
        "prereqs": prereqs,
        "core_summary": core_summary,
        "exam_plan": exam_plan,
        "portfolio": portfolio,
    }


PROFILES: dict[str, dict] = {
    # ---------------- 1. ENGINEERING: CS / AI / CYBER ----------------
    "eng_cs": _make_profile(
        emoji="💻",
        domain_label="Bilişim ve Hesaplamalı Sistemler",
        quote="“Basitlik ve güvenilirlik, mühendislik zarafetinin ayrılmaz iki yüzüdür.” — **Edsger W. Dijkstra**",
        principles=[
            ("Soyutlama ve Arayüz Sözleşmeleri", "Karmaşık donanım, ağ ve yazılım katmanlarını deterministik arayüzlerle ayrıştırarak bakım ve ölçeklenebilirlik sağlamak."),
            ("Algoritmik ve Kaynak Verimliliği", "Zaman-bellek karmaşıklığını ($\\mathcal{O}$-notasyonu) gecikme, bant genişliği ve enerji bütçesiyle birlikte optimize etmek."),
            ("Doğrulanabilirlik ve Güvenlik", "Biçimsel yöntemler, otomatik test piramidi ve tehdit modellemesiyle sistem değişmezlerini güvenceye almak."),
        ],
        glossary=[
            ("Algoritmik Karmaşıklık", "Algorithmic Complexity", "Girdi boyutu $n \\to \\infty$ iken zaman veya bellek tüketiminin asimptotik büyüme oranı."),
            ("Eşzamanlılık", "Concurrency", "Birden fazla görev akışının çakışan zaman aralıklarında güvenli biçimde koordine edilmesi."),
            ("Veri Bütünlüğü", "Data Integrity", "Verinin yaşam döngüsü boyunca doğruluk, tutarlılık ve yetkisiz değişimlere karşı korunması."),
            ("Dağıtık Tutarlılık", "Distributed Consistency", "Çok düğümlü sistemlerde çoğaltılmış durumun ağ bölünmeleri altında senkron kalma düzeyi."),
            ("Gözlemlenebilirlik", "Observability", "Günlükler (logs), metrikler ve dağıtık izler (traces) üzerinden sistem iç durumunun çıkarılması."),
            ("Tehdit Modelleme", "Threat Modeling", "Saldırı yüzeyi, aktör yetkinliği ve güvenlik açıklarının yapılandırılmış analizi."),
            ("Sürüm Kontrolü", "Version Control", "Kaynak kodu ve konfigürasyon değişikliklerinin izlenebilir dallanma grafiğiyle yönetimi."),
            ("Konteynerleştirme", "Containerization", "Uygulama ve bağımlılıkların yalıtılmış ad alanları içinde taşınabilir paketlenmesi."),
            ("Yük Dengeleme", "Load Balancing", "Gelen istek trafiğinin sağlığı doğrulanan servis düğümlerine optimal dağıtılması."),
            ("İdempotensi", "Idempotency", "Aynı işlemin birden fazla yürütülmesinde sistem durumunun tek yürütmeyle özdeş kalması."),
            ("Önbellek Yerelliği", "Cache Locality", "Zamansal ve uzamsal erişim yakınlığından yararlanarak bellek gecikmesini düşürme."),
            ("Sıfır Güven Mimarisi", "Zero Trust Architecture", "Ağ konumundan bağımsız olarak her istekte sürekli kimlik doğrulama ve yetkilendirme ilkesi."),
        ],
        conventions=[
            ("Asimptotik Notasyon", "Üst sınır $\\mathcal{O}(f(n))$, alt sınır $\\Omega(f(n))$, sıkı sınır $\\Theta(f(n))$ ile gösterilir."),
            ("Birim Standardı", "Bellek hesaplarında SI (`KB`, `MB`) yerine IEC ikilik birimleri (`KiB`, `MiB`, `GiB`) esas alınır."),
            ("API ve Veri Şemaları", "Arayüz sözleşmeleri OpenAPI/JSON Schema veya Protocol Buffers ile sürüm kontrollü tanımlanır."),
            ("Kaynak Atfı", "Akademik bildirilerde IEEE veya ACM kaynakça biçimi; RFC referanslarında numara ve yıl kullanılır."),
        ],
        axioms=[
            ("Amdahl Yasası", "Paralelleştirilemeyen kesir $s$ ve işlemci sayısı $P$ için kuramsal hızlanma sınırı.", "$$S(P) = \\frac{1}{s + \\frac{1 - s}{P}}$$"),
            ("Little Yasası", "Kararlı kuyruk sistemlerinde ortalama öğe sayısı $L$, varış hızı $\\lambda$ ve bekleme süresi $W$ ilişkisi.", "$$L = \\lambda \\cdot W$$"),
            ("Shannon Kanal Kapasitesi", "Bant genişliği $B$ ve sinyal-gürültü oranı $SNR$ altında hatasız maksimum iletim hızı.", "$$C = B \\log_2(1 + \\mathrm{SNR})$$"),
        ],
        syllabus=[
            ("1–2", "Matematiksel ve Algoritmik Temeller", "Ayrık yapılar, asimptotik analiz, olasılık ve modelleme", "Karmaşıklık analizi raporu"),
            ("3–4", "Veri Yapıları ve Sistem Mimarisi", "Ağaçlar, çizgeler, bellek hiyerarşisi ve çekirdek arayüzleri", "Performans kıyaslama deneyi"),
            ("5–6", "Yazılım ve Altyapı Tasarımı", "Modüler mimari, tasarım kalıpları, CI/CD ve test otomasyonu", "Mimari karar kaydı (ADR)"),
            ("7–8", "Ağlar ve Güvenli İletişim", "TCP/IP, TLS, yönlendirme, erişim kontrolü ve kimlik yönetimi", "Paket ve protokol analizi"),
            ("9–10", "Veri Mühendisliği ve Analitik", "İlişkisel/NoSQL modelleme, indeksleme, istatistiksel çıkarım", "Veri hattı prototipi"),
            ("11–12", "Ölçeklenebilir ve Dağıtık Sistemler", "Replikasyon, önbellekleme, mesaj kuyrukları ve hata toleransı", "Yük testi ve arıza senaryosu"),
            ("13–14", "Gözlemlenebilirlik ve Siber Dayanıklılık", "Telemetri, tehdit analizi, SLO/SLI hata bütçeleri", "Bütünleşik sistem teslimi"),
        ],
        mermaid="""flowchart LR
    A["Gereksinim & Tehdit Analizi"] --> B["Sistem Mimarisi & Veri Modeli"]
    B --> C["Çekirdek Uygulama & Otomasyon"]
    C --> D["Test, Doğrulama & Kıyaslama"]
    D --> E["Üretim Dağıtımı & Gözlemlenebilirlik"]
    E -->|"Geri Bildirim & SLO"| A""",
        lab_title="Çalıştırılabilir Python Laboratuvarı: Kuyruk Gecikmesi ve Amdahl Hızlanma Analizi",
        lab_body="""```python
def amdahl_speedup(serial_fraction: float, cores: int) -> float:
    return 1.0 / (serial_fraction + (1.0 - serial_fraction) / cores)

def mm1_wait_time(arrival_rate: float, service_rate: float) -> float:
    if arrival_rate >= service_rate:
        return float("inf")
    rho = arrival_rate / service_rate
    return rho / (service_rate - arrival_rate)

if __name__ == "__main__":
    for p in [1, 4, 8, 16, 64]:
        print(f"P={p:>2} çekirdek | %10 seri hızlanma: {amdahl_speedup(0.10, p):.2f}x")
    print(f"M/M/1 ortalama bekleme (λ=80, μ=100 req/s): {mm1_wait_time(80, 100)*1000:.2f} ms")
```""",
        tracks=[
            ("Çekirdek & Sistem Mimarisi", "Düşük gecikmeli I/O, bellek güvenliği ve işletim sistemi katmanı", "Kıyaslanmış sistem prototipi"),
            ("Bulut Yerel & Dağıtık Altyapı", "Çok bölgeli yüksek erişilebilirlik, orkestrasyon ve SRE", "IaC ile kurulu dayanıklı küme"),
            ("Veri & Uygulamalı Zeka", "Büyük ölçekli veri akışları, model eğitimi ve değerlendirme", "Üretime hazır ML/veri hattı"),
            ("Güvenlik & Adli Analiz", "Tehdit tespiti, güvenli kodlama ve olay müdahale otomasyonu", "Tehdit modeli & sertleştirme raporu"),
        ],
        research_methods=[
            ("Kontrollü Kıyaslama (Benchmarking)", "Tekrarlanabilir donanım/yazılım ortamında gecikme (p50/p95/p99), verim ve bellek ölçümü."),
            ("Ablasyon ve Duyarlılık Analizi", "Mimari bileşenlerin tek tek çıkarılmasıyla başarım katkısının nicel ayrıştırılması."),
            ("Biçimsel Doğrulama ve Model Kontrolü", "TLA+, Alloy veya statik analizle kritik durum makinesi değişmezlerinin sınanması."),
        ],
        open_problems=[
            "Heterojen donanım (CPU/GPU/NPU) üzerinde enerji-verimli zamanlama ve bellek paylaşımı",
            "Dağıtık sistemlerde düşük gecikmeli ve deterministik hata kurtarma mekanizmaları",
            "Yapay zeka destekli yazılım/altyapı bileşenlerinde doğrulanabilir güvenlik ve açıklanabilirlik",
        ],
        journals=[
            ("IEEE Transactions on Software Engineering / Computers", "Sistem ve yazılım mühendisliği amiral dergileri"),
            ("ACM Computing Surveys", "Kapsamlı kuramsal ve uygulamalı tarama makaleleri"),
            ("SOSP / OSDI / NSDI", "İşletim sistemleri, dağıtık sistemler ve ağ zirve konferansları"),
            ("IEEE Security & Privacy (S&P) / USENIX Security", "Bilgi güvenliği ve sistem sertleştirme literatürü"),
            ("arXiv (cs.DC, cs.SE, cs.CR, cs.LG)", "Açık erişimli ön baskı (preprint) takip merkezi"),
        ],
        standards=[
            ("Kalite Modeli", "ISO/IEC 25010", "ISO/IEC", "Yazılım ürün kalitesi, güvenilirlik ve sürdürülebilirlik çerçevesi."),
            ("Bilgi Güvenliği", "ISO/IEC 27001 & NIST CSF", "ISO / NIST", "Kurumsal bilgi güvenliği yönetim sistemi ve risk kontrol kataloğu."),
            ("Yazılım Yaşam Döngüsü", "IEEE/ISO/IEC 12207", "IEEE", "Gereksinimden emekliliğe standart süreç tanımları."),
            ("Bulut Orkestrasyon", "CKA / CKAD / CKS", "CNCF", "Üretim düzeyi Kubernetes yönetim ve güvenlik yetkinliği."),
            ("Bulut Mimarisi", "AWS SAA / Azure AZ-305 / GCP PCA", "Bulut Sağlayıcılar", "Yüksek erişilebilirlikli ve maliyet etkin dağıtık tasarım."),
            ("Güvenli Yazılım", "OWASP ASVS & SAMM", "OWASP", "Uygulama güvenliği doğrulama ve olgunluk ölçütleri."),
        ],
        career=[
            ("Giriş / Uzman (L3–L4)", "Mühendis / Analist", "İyi tanımlı modülleri geliştirir, birim/entegrasyon testlerini ve temel dokümantasyonu yürütür."),
            ("Kıdemli (L5)", "Senior Engineer", "Alt sistem mimarisi tasarlar, üretim olaylarını yönetir ve teknik mentorluk sağlar."),
            ("Kurmay (L6)", "Staff Engineer / Architect", "Takımlar arası standartları belirler, teknik borcu ve ölçekleme stratejisini yönlendirir."),
            ("Başmimar (L7+)", "Principal / Distinguished", "Kurum çapında teknoloji yol haritasına ve Ar-Ge yatırımlarına yön verir."),
        ],
        textbooks=[
            ("Martin Kleppmann", "Designing Data-Intensive Applications", "Dağıtık veri sistemleri, replikasyon ve güvenilirlik mimarisi."),
            ("Thomas H. Cormen et al.", "Introduction to Algorithms (CLRS)", "Algoritmik analiz ve temel veri yapıları kanonu."),
            ("Ian Sommerville / R. Pressman", "Software Engineering", "Süreç modelleri, gereksinim ve kalite güvence temelleri."),
            ("James F. Kurose & Keith W. Ross", "Computer Networking: A Top-Down Approach", "Uygulamadan fiziksel katmana ağ mimarisi."),
        ],
        tools=[
            ("Geliştirme & Otomasyon", "`Git`, `Linux/POSIX`, `Docker`, `Python`, `Go/Rust`, `GitHub Actions`"),
            ("Veri & Gözlemlenebilirlik", "`PostgreSQL`, `Redis`, `Prometheus`, `Grafana`, `OpenTelemetry`"),
            ("Güvenlik & Doğrulama", "`Wireshark`, `pytest`, `k6`, `OWASP ZAP`, `Trivy`, `Terraform`"),
        ],
        bridges=[
            ("muhendislik_fakultesi", "bilgisayar_muhendisligi", "Çekirdek sistem mimarisi, işletim sistemleri ve algoritmalar"),
            ("muhendislik_fakultesi", "yazilim_muhendisligi", "Büyük ölçekli tasarım, test ve yaşam döngüsü yönetimi"),
            ("muhendislik_fakultesi", "yapay_zeka_ve_veri_muhendisligi", "İstatistiksel öğrenme ve veri hattı otomasyonu"),
            ("fen_fakultesi", "matematik", "Ayrık yapılar, olasılık ve biçimsel ispat temelleri"),
        ],
        prereqs=[
            ("Linux ve Komut Satırı", "Temel dosya/süreç yönetimi, kabuk betikleri ve ağ tanılama komutları."),
            ("Sürüm Kontrolü (Git)", "Dallanma, birleştirme, kod inceleme ve temiz commit geçmişi."),
            ("Programlama Disiplini", "Python veya C/C++ ile modüler kod yazımı, hata ayıklama ve birim testleri."),
            ("Teknik İngilizce", "Birincil dokümantasyon, RFC ve akademik makaleleri okuyup özetleme."),
        ],
        core_summary="Hesaplamalı kuram, sistem mimarisi, veri mühendisliği ve güvenli uygulama geliştirme sütunlarını 14 haftalık uygulamalı müfredatta birleştirir.",
        exam_plan=[
            ("Temel Mimari ve Ağ (%30)", "Protokol katmanları, yalıtım, yük dengeleme ve yüksek erişilebilirlik."),
            ("Uygulama ve Veri Güvenliği (%25)", "Kimlik doğrulama, şifreleme, şema tasarımı ve en az yetki."),
            ("Otomasyon ve Gözlemlenebilirlik (%25)", "CI/CD hatları, IaC, metrik/iz toplama ve olay müdahale."),
            ("Sorun Giderme ve Performans (%20)", "Kök neden analizi, profil çıkarma ve kapasite planlama."),
        ],
        portfolio=[
            ("Mimari Tasarım Dokümanı", "Sistem sınırları, tehdit modeli ve ödünleşim (trade-off) analizi."),
            ("Tekrarlanabilir Dağıtım", "Docker/Terraform ile tek komutla ayağa kalkabilen prototip ortam."),
            ("Otomatik Test ve Yük Raporu", "Birim, entegrasyon ve p95 gecikme hedefli yük testi çıktıları."),
            ("SRE Olay Kitabı (Runbook)", "Hata senaryoları, izleme alarmları ve kurtarma adımları."),
        ],
    ),

    # ---------------- 2. ENGINEERING: ELECTRICAL / ELECTRONICS / COMMS ----------------
    "eng_eee": _make_profile(
        emoji="⚡",
        domain_label="Elektrik, Elektronik, Sinyal ve Enerji Sistemleri",
        quote="“Doğanın enerjisini anlamak ve onu insanlığın hizmetine dönüştürmek mühendisliğin en saf sanatlarındandır.” — **Nikola Tesla**",
        principles=[
            ("Alan ve Devre Dualitesi", "Maxwell denklemlerinin toplu elemanlı devre modellerine indirgenmesi ve sınır koşullarının korunması."),
            ("Sinyal, Gürültü ve Bant Genişliği", "Bilgi iletimini zaman ve frekans domenlerinde SNR ve distorsiyon sınırları içinde optimize etmek."),
            ("Güç Kalitesi ve Elektromanyetik Uyumluluk", "Enerji dönüşüm verimliliği, harmonik bastırma ve EMC/EMI standartlarına tam uyum."),
        ],
        glossary=[
            ("Empedans", "Impedance", "Alternatif akım devrelerinde direnç ile reaktansın karmaşık bileşkesi ($Z = R + jX$)."),
            ("Fourier Dönüşümü", "Fourier Transform", "Zaman domeni sinyalini frekans bileşenlerine ayıran doğrusal integral dönüşümü."),
            ("Geri Besleme", "Feedback", "Çıkış büyüklüğünün kararlılık ve doğruluk amacıyla girişe oranlanması mekanizması."),
            ("Harmonik Distorsiyon", "THD", "Doğrusal olmayan yüklerin temel frekans katlarında oluşturduğu bozulma oranı."),
            ("Güç Faktörü", "Power Factor", "Aktif gücün görünür güce oranı ($\\cos \\varphi$); şebeke verimlilik ölçütü."),
            ("Modülasyon", "Modulation", "Taşıyıcı sinyalin genlik, frekans veya fazının bilgi sinyaline göre değiştirilmesi."),
            ("Örnekleme Teoremi", "Nyquist–Shannon", "Sinyalin kayıpsız geri kazanımı için $f_s \\ge 2 f_{\\max}$ şartı."),
            ("Gürültü Figürü", "Noise Figure", "Yükselteç veya alıcı katının SNR değerinde yarattığı bozulma ölçüsü (dB)."),
            ("Yarıiletken Eklem", "PN Junction", "Diyot, BJT ve MOSFET anahtarlama davranışının fiziksel temeli."),
            ("S-Parametreleri", "Scattering Parameters", "Yüksek frekanslı RF devrelerde yansıma ve iletim katsayıları matrisi."),
            ("PLC / SCADA", "Control & Automation", "Endüstriyel tesislerde gerçek zamanlı izleme, mantık denetim ve veri toplama."),
            ("EMC / EMI", "Electromagnetic Compatibility", "Cihazların çevresine bozucu yayım yapmadan ve etkilenmeden çalışma yeteneği."),
        ],
        conventions=[
            ("Fazör Notasyonu", "Sinüzoidal kararlı durum analizinde büyüklükler RMS fazör ve $j = \\sqrt{-1}$ notasyonuyla yazılır."),
            ("SI ve Desibel Birimleri", "Güç oranları $10\\log_{10}$, gerilim/akım oranları $20\\log_{10}$ (dB, dBm, dBW) ile ifade edilir."),
            ("Şema Standartları", "Devre çizimleri IEC 60617 veya IEEE Std 315 sembol standartlarına uyar."),
            ("Koruma ve Güvenlik", "Alçak/orta gerilim tasarımlarında IEC 60364 ve topraklama kuralları zorunludur."),
        ],
        axioms=[
            ("Kirchhoff Yasaları (KCL/KVL)", "Düğümde akımların ve kapalı çevrimde gerilimlerin cebirsel toplamı sıfırdır.", "$$\\sum_k I_k = 0, \\quad \\sum_m V_m = 0$$"),
            ("Maxwell–Faraday ve Ampère", "Değişen manyetik ve elektrik alanların uzaysal kuplajı.", "$$\\nabla \\times \\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t}, \\quad \\nabla \\times \\mathbf{H} = \\mathbf{J} + \\frac{\\partial \\mathbf{D}}{\\partial t}$$"),
            ("Bode / Nyquist Kararlılık", "Kapalı çevrim transfer fonksiyonunda kutupların sol yarı düzlemde yer alma koşulu.", "$$T(s) = \\frac{G(s)}{1 + G(s)H(s)}$$"),
        ],
        syllabus=[
            ("1–2", "Doğru ve Alternatif Akım Devre Analizi", "Düğüm/çevre yöntemleri, Thévenin/Norton, geçici rejim", "LTspice devre simülasyonu"),
            ("3–4", "Analog Elektronik ve Yarıiletkenler", "Op-Amp, BJT/MOSFET yükselteçler, küçük sinyal analizi", "PCB yükselteç prototipi"),
            ("5–6", "Sayısal Tasarım ve Mikrodenetleyiciler", "Mantık sentezi, FSM, gömülü C ve haberleşme arayüzleri (SPI/I2C/UART)", "FPGA veya MCU laboratuvarı"),
            ("7–8", "Sinyaller, Sistemler ve DSP", "Konvolüsyon, Laplace, Z-dönüşümü ve sayısal filtre tasarımı", "FIR/IIR filtre uygulaması"),
            ("9–10", "Elektromanyetik Alanlar ve RF", "İletim hatları, Smith abakı, anten ve empedans eşleme", "VNA / anten ölçüm raporu"),
            ("11–12", "Güç Sistemleri ve Güç Elektroniği", "Dönüştürücüler (DC-DC, inverter), yük akışı ve koruma röleleri", "PWM inverter analizi"),
            ("13–14", "Kontrol, Haberleşme ve EMC Uyumu", "PID/durum-uzayı kontrolü, OFDM/QAM modülasyonu, PCB EMC", "Bütünleşik sistem doğrulaması"),
        ],
        mermaid="""flowchart LR
    A["Fiziksel Model & Spesifikasyon"] --> B["Devre / RF / Güç Simülasyonu"]
    B --> C["Şematik & Çok Katmanlı PCB"]
    C --> D["Gömülü Yazılım & Kontrol"]
    D --> E["Osiloskop / VNA / EMC Testi"]
    E -->|"Revizyon"| B""",
        lab_title="Çalıştırılabilir Python Laboratuvarı: RLC Rezonans ve Bant Genişliği Hesaplayıcı",
        lab_body="""```python
import math

def rlc_series_metrics(r_ohm: float, l_henry: float, c_farad: float) -> dict:
    w0 = 1.0 / math.sqrt(l_henry * c_farad)
    f0 = w0 / (2.0 * math.pi)
    q = (1.0 / r_ohm) * math.sqrt(l_henry / c_farad)
    bw = f0 / q
    return {"f0_hz": f0, "Q": q, "BW_hz": bw}

if __name__ == "__main__":
    m = rlc_series_metrics(r_ohm=10.0, l_henry=10e-3, c_farad=1e-6)
    print(f"Rezonans: {m['f0_hz']:.1f} Hz | Kalite Faktörü Q: {m['Q']:.2f} | Bant Genişliği: {m['BW_hz']:.1f} Hz")
```""",
        tracks=[
            ("Analog / RF / Tümleşik Devre", "CMOS IC, MMIC, yüksek hızlı veri yolları ve anten dizileri", "Bant genişliği doğrulanmış RF/IC tasarımı"),
            ("Güç Sistemleri ve Akıllı Şebekeler", "HVDC, yenilenebilir entegrasyon, batarya yönetim (BMS)", "Yük akışı ve koruma koordinasyonu raporu"),
            ("Haberleşme ve Sinyal İşleme", "5G/6G, MIMO, radar sinyal işleme ve gömülü DSP", "SDR tabanlı alıcı-verici prototipi"),
            ("Kontrol ve Gömülü Otomasyon", "Gerçek zamanlı denetleyiciler, servo sürücüler ve endüstriyel IoT", "Kapalı çevrim motor/sistem kontrolü"),
        ],
        research_methods=[
            ("Spice ve EM Alan Simülasyonu", "Devre düzeyi geçici rejim ve 3B sonlu elemanlar (FEM/FDTD) elektromanyetik analizi."),
            ("Donanım Çevrimiçi (HIL) Doğrulama", "Güç ve kontrol algoritmalarının gerçek zamanlı simülatörle stres testi."),
            ("Spektral ve Gürültü Karakterizasyonu", "Faz gürültüsü, THD, BER ve EMI ön uyumluluk ölçümleri."),
        ],
        open_problems=[
            "Geniş bant aralıklı yarıiletkenlerde (SiC/GaN) yüksek anahtarlama hızlarında EMI azaltımı",
            "Düşük güç tüketimli uç yapay zeka (Edge AI) ve analog/nöromorfik donanım mimarileri",
            "Yüksek yenilenebilir penetrasyonlu şebekelerde sentetik atalet ve kararlılık yönetimi",
        ],
        journals=[
            ("IEEE Transactions on Circuits and Systems / Power Systems", "Devre ve enerji mühendisliği kanonik dergileri"),
            ("IEEE Transactions on Signal Processing / Communications", "Sinyal işleme ve kablosuz iletişim zirve literatürü"),
            ("IEEE Journal of Solid-State Circuits (JSSC)", "Entegre devre tasarımında altın standart"),
            ("IEEE Transactions on Industrial Electronics", "Güç elektroniği ve kontrol uygulamaları"),
            ("IEEE Control Systems Magazine", "Kuramsal ve uygulamalı kontrol sentezi"),
        ],
        standards=[
            ("Elektriksel Tesisat", "IEC 60364 / NEC", "IEC / NFPA", "Alçak gerilim tesisatları, koruma ve topraklama standartları."),
            ("EMC / EMI", "CISPR 32 / FCC Part 15", "IEC / FCC", "Radyo frekans yayımı ve elektromanyetik bağışıklık limitleri."),
            ("Telsiz & Spektrum", "IEEE 802.11 / 3GPP 5G NR", "IEEE / 3GPP", "Kablosuz yerel ağ ve hücresel haberleşme standartları."),
            ("Akıllı Şebeke", "IEC 61850 / IEEE 1547", "IEC / IEEE", "Trafo otomasyonu ve dağıtık üretim şebeke bağlantısı."),
            ("Fonksiyonel Güvenlik", "IEC 61508", "IEC", "Elektrik/elektronik güvenlik ilişkili sistem bütünlüğü (SIL)."),
            ("PCB Tasarım", "IPC-2221 / IPC-A-610", "IPC", "Baskılı devre kartı tasarım ve kabul kriterleri."),
        ],
        career=[
            ("Giriş / Tasarım (L3–L4)", "Elektronik / Elektrik / Test Mühendisi", "Şematik çizimi, ölçüm otomasyonu, devre doğrulama ve saha devreye alma."),
            ("Kıdemli (L5)", "Senior Hardware / Power / RF Engineer", "Alt sistem mimarisi, EMC/termal optimizasyon ve üretim aktarım sorumluluğu."),
            ("Kurmay (L6)", "Lead / Staff Systems Architect", "Çok disiplinli donanım-yazılım arayüzleri ve uyumluluk stratejisi."),
            ("Başmimar (L7+)", "Principal / Chief Engineer", "Yeni nesil silikon, şebeke veya haberleşme platformu vizyonu."),
        ],
        textbooks=[
            ("Adel S. Sedra & Kenneth C. Smith", "Microelectronic Circuits", "Analog ve sayısal elektronik devre tasarımının temel kaynağı."),
            ("Alan V. Oppenheim & Alan S. Willsky", "Signals and Systems", "Zaman-frekans analizi ve doğrusal sistem teorisi."),
            ("David K. Cheng / M. N. O. Sadiku", "Field and Wave Electromagnetics", "Elektromanyetik alan ve dalga yayılım temelleri."),
            ("Muhammad H. Rashid", "Power Electronics", "Anahtarlamalı güç dönüştürücüleri ve motor sürücüleri."),
        ],
        tools=[
            ("Devre & PCB EDA", "`KiCad`, `LTspice`, `ngspice`, `Altium Designer`, `EasyEDA`"),
            ("Simülasyon & Kontrol", "`MATLAB/Simulink`, `GNU Octave`, `Python (scipy.signal, control)`"),
            ("Gömülü & RF", "`STM32Cube`, `Yosys/Verilator`, `GNU Radio`, `OpenEMS`, `Sigrok`"),
        ],
        bridges=[
            ("muhendislik_fakultesi", "elektrik_elektronik_muhendisligi", "Çekirdek devre, sinyal ve güç mühendisliği omurgası"),
            ("muhendislik_fakultesi", "kontrol_ve_otomasyon_muhendisligi", "Geri besleme, durum uzayı ve endüstriyel otomasyon"),
            ("fen_fakultesi", "fizik", "Elektromanyetizma, katıhal ve optik temelleri"),
            ("muhendislik_fakultesi", "bilgisayar_muhendisligi", "Sayısal mantık, gömülü sistemler ve donanım-yazılım arayüzü"),
        ],
        prereqs=[
            ("Diferansiyel Denklemler ve Karmaşık Sayılar", "Laplace/Fourier analizi ve fazör cebirine tam hakimiyet."),
            ("Temel Laboratuvar Güvenliği", "Multimetre, osiloskop, güç kaynağı kullanımı ve yüksek gerilim kuralları."),
            ("Devre Simülasyonu", "SPICE ortamında DC, AC frekans taraması ve geçici rejim analizi."),
            ("Gömülü Programlama", "C dili ve temel bit düzeyi yazmaç (register) manipülasyonu."),
        ],
        core_summary="Devre teorisi, yarıiletken elektroniği, sinyal işleme, elektromanyetik ve güç/kontrol sistemlerini ölçüm ve PCB pratiğiyle bütünleştirir.",
        exam_plan=[
            ("Devre, Elektronik ve Yarıiletkenler (%30)", "KCL/KVL, Op-Amp, MOSFET ve analog tasarım ilkeleri."),
            ("Sinyal, Sistem ve Haberleşme (%25)", "Spektral analiz, örnekleme, modülasyon ve filtreleme."),
            ("Güç ve Enerji Sistemleri (%25)", "Trafo, motor, dönüştürücü verimliliği ve koruma."),
            ("Standartlar, Test ve Güvenlik (%20)", "EMC/EMI, IEC kuralları ve ölçüm doğrulama."),
        ],
        portfolio=[
            ("Doğrulanmış PCB Tasarımı", "ERC/DRC hatasız şematik, Gerber çıktıları ve malzeme listesi (BOM)."),
            ("Simülasyon ve Ölçüm Raporu", "Teorik hesap, SPICE simülasyonu ve laboratuvar karşılaştırması."),
            ("Gömülü/DSP Prototip", "Mikrodenetleyici veya FPGA üzerinde çalışan kontrol/filtre uygulaması."),
            ("EMC & Güvenlik Kontrol Listesi", "Topraklama, kaçak akım ve koruma sınıflandırması."),
        ],
    ),

    # ---------------- 3. ENGINEERING: MECHANICAL / AUTO / RAIL / MANUFACTURING ----------------
    "eng_mech": _make_profile(
        emoji="⚙️",
        domain_label="Makine, Mekanik, Termodinamik ve İmalat Sistemleri",
        quote="“Bilim var olanı inceler; mühendislik ise hiç var olmamış olanı inşa eder.” — **Theodore von Kármán**",
        principles=[
            ("Korunum Yasaları", "Kütle, momentum ve enerji korunumunu kontrol hacmi ve serbest cisim diyagramları üzerinden kurmak."),
            ("Tasarım–Malzeme–İmalat Üçgeni", "Mekanik dayanımı, ağırlık, yorulma ömrü ve üretilebilirlik kısıtlarıyla birlikte optimize etmek."),
            ("Deneysel Doğrulama ve Tolerans", "CAD/FEA/CFD tahminlerini fiziksel test verisi ve GD&T boyutsal toleranslarla eşleştirmek."),
        ],
        glossary=[
            ("Gerilme ve Şekil Değiştirme", "Stress & Strain", "Birim alana etkiyen iç kuvvet ($\\sigma$) ile göreceli boyutsal uzama ($\\varepsilon$) ilişkisi."),
            ("Yorulma Ömrü", "Fatigue Life", "Tekrarlı yükleme altında malzemenin çatlak başlatıp kırılana dek dayandığı çevrim sayısı."),
            ("Sonlu Elemanlar Analizi", "FEA", "Karmaşık geometrilerde gerilme, titreşim ve ısı transferini sayısal çözme yöntemi."),
            ("Hesaplamalı Akışkanlar Dinamiği", "CFD", "Navier–Stokes denklemlerini ayrıklaştırarak akış ve ısı alanlarını modelleme."),
            ("GD&T", "Geometric Dimensioning & Tolerancing", "Parçaların işlevsel montajını güvenceleyen uluslararası tolerans dili."),
            ("Entropi", "Entropy", "Termodinamik süreçlerde tersinmezlik ve enerji kalitesi kaybının durum fonksiyonu."),
            ("Reynolds Sayısı", "Reynolds Number", "Atalet kuvvetlerinin viskoz kuvvetlere oranı; laminer/türbülanslı akış ölçütü."),
            ("Doğal Frekans", "Natural Frequency", "Mekanik sistemin sönümsüz serbest titreşim frekansı; rezonans sınır değeri."),
            ("Eklemeli İmalat", "Additive Manufacturing", "Katman katman malzeme biriktirerek karmaşık geometrili parça üretimi."),
            ("Triboloji", "Tribology", "Temas halindeki yüzeylerin sürtünme, aşınma ve yağlama bilimi."),
            ("Termik Verim", "Thermal Efficiency", "Isıl makinede elde edilen net işin harcanan ısı girdisine oranı."),
            ("DFMA", "Design for Mfg & Assembly", "Parça sayısını ve montaj maliyetini azaltmaya yönelik tasarım metodolojisi."),
        ],
        conventions=[
            ("SI Birim Disiplini", "Kuvvet (N), basınç (Pa/MPa), enerji (J), güç (W), tork (N·m) hesaplarda tutarlı SI ile yürütülür."),
            ("Teknik Resim", "İzdüşüm ve toleranslandırma ISO 128, ISO 1101 ve ASME Y14.5 standartlarına dayanır."),
            ("Güvenlik Katsayısı", "Statik, dinamik ve yorulma yüklerinde güvenlik katsayısı $n$ ve belirsizlik marjı açıkça belirtilir."),
            ("Bölümleme ve Sınır Koşulları", "Her FEA/CFD raporunda ağ (mesh) yakınsama testi ve sınır koşulları belgelenir."),
        ],
        axioms=[
            ("Newton–Euler Hareket", "Öteleme ve dönme dinamiklerinin temel denklemleri.", "$$\\sum \\mathbf{F} = m\\mathbf{a}, \\quad \\sum \\mathbf{M}_G = I_G\\boldsymbol{\\alpha} + \\boldsymbol{\\omega} \\times (I_G\\boldsymbol{\\omega})$$"),
            ("Termodinamiğin 1. ve 2. Yasası", "Kapalı ve açık sistemlerde enerji korunumu ile entropi üretimi.", "$$\\dot{Q} - \\dot{W} = \\sum \\dot{m}_e h_e - \\sum \\dot{m}_i h_i, \\quad \\dot{S}_{\\text{gen}} \\ge 0$$"),
            ("Hooke Yasası ve von Mises", "Elastik davranış ve sünek malzemeler için eşdeğer akma kriteri.", "$$\\sigma_{\\text{vm}} = \\sqrt{\\frac{(\\sigma_1-\\sigma_2)^2 + (\\sigma_2-\\sigma_3)^2 + (\\sigma_3-\\sigma_1)^2}{2}}$$"),
        ],
        syllabus=[
            ("1–2", "Statik, Dinamik ve Teknik Resim", "Denge, kafes sistemler, kinematik, ISO teknik resim ve CAD", "Parametrik CAD montajı"),
            ("3–4", "Mukavemet ve Malzeme Seçimi", "Eksenel/eğilme/burulma gerilmesi, Mohr çemberi, yorulma", "Mil ve kiriş dayanım hesabı"),
            ("5–6", "Termodinamik ve Isı Çevrimleri", "Saf maddeler, Rankine, Brayton, Otto/Diesel ve soğutma çevrimleri", "Çevrim verim optimizasyonu"),
            ("7–8", "Akışkanlar Mekaniği", "Bernoulli, boru kayıpları, pompa/türbin ve sınır tabaka", "Boru hattı ve basınç kaybı analizi"),
            ("9–10", "Isı Transferi ve Isı Değiştiriciler", "İletim, taşınım, ışınım, boyutsuz sayılar (Nu, Pr, Re)", "Isı değiştirici boyutlandırma"),
            ("11–12", "Makine Elemanları ve İmalat", "Dişliler, rulmanlar, cıvata bağlantıları, talaşlı/eklemeli imalat", "Güç aktarım kutusu tasarımı"),
            ("13–14", "Titreşim, Kontrol ve FEA/CFD", "Modal analiz, sönüm, yakınsama testi ve tasarım doğrulama", "Doğrulanmış bitirme simülasyonu"),
        ],
        mermaid="""flowchart LR
    A["İşlev & Yük Tanımı"] --> B["Analitik Hesap & Malzeme"]
    B --> C["Parametrik 3B CAD & GD&T"]
    C --> D["FEA / CFD / Termal Doğrulama"]
    D --> E["Prototip & Test Standı"]
    E -->|"Tasarım İyileştirme"| C""",
        lab_title="Çalıştırılabilir Python Laboratuvarı: Euler Burkulma ve Carnot/Rankine Verim Analizi",
        lab_body="""```python
import math

def euler_critical_load(e_pa: float, i_m4: float, l_eff_m: float) -> float:
    return (math.pi ** 2) * e_pa * i_m4 / (l_eff_m ** 2)

def carnot_efficiency(t_cold_k: float, t_hot_k: float) -> float:
    return 1.0 - (t_cold_k / t_hot_k)

if __name__ == "__main__":
    p_cr = euler_critical_load(e_pa=200e9, i_m4=8.33e-6, l_eff_m=2.0)
    print(f"Çelik kolon kritik burkulma yükü: {p_cr / 1e3:.1f} kN")
    print(f"Carnot üst verim sınırı (300 K / 900 K): {carnot_efficiency(300, 900):.1%}")
```""",
        tracks=[
            ("Yapısal Tasarım & Titreşim", "Yorulma, kırılma mekaniği, hafifletme ve topoloji optimizasyonu", "FEA onaylı yük taşıyıcı mekanizma"),
            ("Isıl Sistemler & Enerji", "Türbomakine, HVAC, batarya termal yönetimi ve ısı eşanjörleri", "CFD destekli soğutma/ısıtma tasarımı"),
            ("İmalat & Endüstri 4.0", "CNC, eklemeli imalat, kalite kontrol ve dijital ikiz", "Üretim hücresi simülasyonu"),
            ("Mobilite & Güç Aktarma", "Elektrikli aktarma organları, süspansiyon ve raylı/kara araçları", "Alt sistem dinamiği modeli"),
        ],
        research_methods=[
            ("Sayısal Ağ Bağımsızlığı (Mesh Independence)", "FEA/CFD çözümlerinde ayrıklaştırma hatasının nicel olarak sınırlandırılması."),
            ("Deney Tasarımı (DoE / Taguchi)", "Parametrik varyasyonların minimum deneyle en yüksek bilgi kazancıyla incelenmesi."),
            ("Tahribatsız Muayene ve Test", "Ultrasonik, termografik ve gerinim ölçer (strain gauge) doğrulaması."),
        ],
        open_problems=[
            "Eklemeli imalatla üretilen metal parçalarda anizotropi ve artık gerilme kontrolü",
            "Yüksek güç yoğunluklu elektrikli tahrik ve batarya paketlerinde pasif/aktif termal dengeleme",
            "Gerçek zamanlı fizik-bilinçli yapay zeka (PINN) ile hızlı FEA/CFD vekil modelleri",
        ],
        journals=[
            ("Journal of Mechanical Design (ASME)", "Mekanik tasarım ve optimizasyon zirve dergisi"),
            ("International Journal of Heat and Mass Transfer", "Isı-kütle transferi amiral dergisi"),
            ("International Journal of Fatigue", "Malzeme ve yapısal yorulma araştırmaları"),
            ("Additive Manufacturing (Elsevier)", "İleri imalat teknolojileri literatürü"),
            ("Journal of Sound and Vibration", "Titreşim, akustik ve modal analiz"),
        ],
        standards=[
            ("Teknik Resim / Tolerans", "ISO 1101 / ASME Y14.5", "ISO / ASME", "Geometrik boyutlandırma ve toleranslandırma standardı."),
            ("Basınçlı Kaplar", "ASME BPVC / PED 2014/68/EU", "ASME / AB", "Basınçlı sistem tasarım, test ve belgelendirme."),
            ("Kalite Yönetimi", "ISO 9001 / IATF 16949", "ISO / IATF", "Genel ve otomotiv üretim kalite standardı."),
            ("Makine Emniyeti", "ISO 12100 / 2006/42/EC", "ISO / AB", "Risk değerlendirme ve güvenli makine tasarımı."),
            ("Kaynaklı İmalat", "ISO 3834 / EN 1090", "ISO / CEN", "Metalik yapı ve kaynak kalite yeterlilikleri."),
            ("Enerji / Termal", "ASHRAE 90.1 / ISO 50001", "ASHRAE / ISO", "Isıl sistem verimliliği ve enerji yönetimi."),
        ],
        career=[
            ("Giriş (L3–L4)", "Tasarım / İmalat / Test Mühendisi", "CAD modelleme, teknik resim, prototip testi ve üretim desteği."),
            ("Kıdemli (L5)", "Senior Mechanical / CAE Engineer", "Alt sistem tasarımı, FEA/CFD doğrulaması ve tedarikçi teknik onayı."),
            ("Kurmay (L6)", "Lead / Staff Systems Engineer", "Ürün platform mimarisi, DfMA stratejisi ve güvenilirlik mühendisliği."),
            ("Başmimar (L7+)", "Chief Mechanical Engineer", "Çok disiplinli araç/makine geliştirme liderliği."),
        ],
        textbooks=[
            ("R. C. Hibbeler", "Engineering Mechanics & Mechanics of Materials", "Statik, dinamik ve mukavemetin standart ders kaynağı."),
            ("Yunus A. Çengel & Michael A. Boles", "Thermodynamics: An Engineering Approach", "Termodinamik ve enerji çevrimleri."),
            ("Frank M. White", "Fluid Mechanics", "Akışkanlar mekaniği ve boyutsuz analiz."),
            ("Richard G. Budynas & J. Keith Nisbett", "Shigley's Mechanical Engineering Design", "Makine elemanları ve yorulma tasarımı."),
        ],
        tools=[
            ("CAD & Teknik Resim", "`FreeCAD`, `SolidWorks`, `Siemens NX`, `Fusion 360`"),
            ("FEA & CFD", "`OpenFOAM`, `CalculiX`, `Code_Aster`, `ANSYS`, `ParaView`"),
            ("Hesap & Test", "`Python (NumPy/SciPy)`, `MATLAB`, `Arduino/DAQ`, `Gmsh`"),
        ],
        bridges=[
            ("muhendislik_fakultesi", "makine_muhendisligi", "Termodinamik, mukavemet ve mekanik tasarım çekirdeği"),
            ("muhendislik_fakultesi", "metalurji_ve_malzeme_muhendisligi", "Malzeme seçimi, mikroyapı ve yorulma dayanımı"),
            ("muhendislik_fakultesi", "mekatronik_muhendisligi", "Sensör, aktüatör ve gömülü kontrol entegrasyonu"),
            ("fen_fakultesi", "fizik", "Klasik mekanik, akışkan ve termal yasalar"),
        ],
        prereqs=[
            ("Vektör Cebiri ve Kalkülüs", "Çok değişkenli türev, integral ve diferansiyel denklemler."),
            ("Fizik (Mekanik ve Isı)", "Newton yasaları, iş-enerji ilkesi ve temel termodinamik."),
            ("Teknik Resim Okuma", "Üç görünüş, kesit alma ve boyutlandırma kuralları."),
            ("Sayısal Hesaplama", "Python/MATLAB ile denklem çözümü ve veri görselleştirme."),
        ],
        core_summary="Katı mekaniği, termodinamik, akışkanlar mekaniği, malzeme seçimi ve imalat teknolojilerini CAD/FEA/CFD iş akışıyla sentezler.",
        exam_plan=[
            ("Statik, Dinamik ve Mukavemet (%30)", "Denge, gerilme analizi, yorulma ve burkulma."),
            ("Termodinamik ve Isı Transferi (%25)", "Çevrim analizi, ısı değiştiriciler ve verimlilik."),
            ("Akışkanlar Mekaniği (%20)", "Basınç kayıpları, pompa/türbin seçimi ve akış rejimleri."),
            ("Tasarım, Malzeme ve İmalat (%25)", "GD&T, makine elemanları, DfMA ve emniyet standartları."),
        ],
        portfolio=[
            ("Parametrik 3B CAD Montajı", "Tam tanımlı teknik resimler ve tolerans yığın (stack-up) analizi."),
            ("FEA / CFD Doğrulama Raporu", "Ağ yakınsama çalışması ve güvenlik katsayısı özeti."),
            ("Termal / Akış Hesap Notları", "Tekrarlanabilir Python/MATLAB boyutlandırma defteri."),
            ("Üretim Planı & Malzeme Dosyası", "Maliyet, işlenebilirlik ve çevresel etki karşılaştırması."),
        ],
    ),

    # ---------------- 4. ENGINEERING: AERO / UAV / SPACE ----------------
    "eng_aero": _make_profile(
        emoji="✈️",
        domain_label="Havacılık, Uzay ve Otonom Uçuş Sistemleri",
        quote="“Uçmak, yerçekimini inkâr etmek değil; fiziğin yasalarını kusursuz bir hassasiyetle yönetmektir.” — **Orville Wright**",
        principles=[
            ("Ağırlık–İtki–Sürükleme Dengesi", "Her gram kütleyi taşıma/sürükleme oranı ($L/D$) ve özgül yakıt tüketimi üzerinden gerekçelendirmek."),
            ("Uçuş Güvenliği ve Yedeklilik", "Kritik aviyonik, eyleyici ve yapısal bileşenlerde tek nokta arızasına karşı çoklu yedeklilik kurmak."),
            ("Sertifikasyon ve Doğrulama", "Her alt sistemi gereksinimden yer/uçuş testine izlenebilir V-model doğrulama zinciriyle onaylamak."),
        ],
        glossary=[
            ("Taşıma-Sürükleme Oranı", "L/D Ratio", "Aerodinamik verimlilik göstergesi; süzülme ve menzil belirleyicisi."),
            ("Mach Sayısı", "Mach Number", "Uçuş hızının ortamdaki ses hızına oranı; sıkıştırılabilirlik rejimi."),
            ("Özgül İtki", "Specific Impulse ($I_{sp}$)", "Birim yakıt debisi başına üretilen itki kuvveti; itki verimliliği."),
            ("Statik Kararlılık", "Static Stability", "Bozucu etkiden sonra uçağın denge durumuna dönme eğilimi."),
            ("Breguet Menzil Denklemi", "Breguet Range", "Aerodinamik, itki ve kütle oranını menzile bağlayan temel ilişki."),
            ("Çırpıntı (Flutter)", "Aeroelastic Flutter", "Aerodinamik ve yapısal modların kuplajıyla oluşan yıkıcı titreşim."),
            ("Aviyonik Veri Yolu", "Avionics Bus", "MIL-STD-1553, ARINC 429 veya CAN gibi deterministik uçuş haberleşme ağları."),
            ("Delta-V ($\\Delta v$)", "Velocity Budget", "Yörünge manevraları için gereken toplam hız değişimi bütçesi."),
            ("Yedeklilik", "Redundancy", "Birincil bileşen arızasında görevi sürdüren paralel donanım/yazılım mimarisi."),
            ("Uçuşa Elverişlilik", "Airworthiness", "Hava aracının güvenli uçuş standartlarına uyduğunu belgeleyen resmi statü."),
            ("Kalman Filtresi", "Sensor Fusion", "IMU, GPS ve barometre verilerini optimal birleştiren durum kestiricisi."),
            ("Tsiolkovsky Denklemi", "Rocket Equation", "Yakıt kütlesi oranı ve egzoz hızından elde edilen $\\Delta v$ sınırı."),
        ],
        conventions=[
            ("Eksen Takımları", "Gövde, rüzgar ve Dünya sabit (NED/ECEF) koordinat dönüşümleri Euler/kuaterniyon ile verilir."),
            ("Birim Standardı", "Hesaplarda SI esas alınır; operasyonel havacılıkta ft, kt, NM dönüşümleri açıkça yazılır."),
            ("Kütle Bütçesi", "Her tasarımda kuru kütle, faydalı yük, yakıt ve büyüme marjı (%10–15) ayrı raporlanır."),
            ("İzlenebilirlik", "Sistem gereksinimleri DO-178C / ARP4754A doğrulama matrisleriyle eşleştirilir."),
        ],
        axioms=[
            ("Tsiolkovsky Roket Denklemi", "Uzay itki ve yörünge bütçesi temel bağıntısı.", "$$\\Delta v = I_{\\mathrm{sp}} g_0 \\ln\\left(\\frac{m_0}{m_f}\\right)$$"),
            ("Breguet Menzil Bağıntısı", "Pervaneli/jet hava aracı menzil tahmini.", "$$R = \\frac{V}{c}\\frac{L}{D}\\ln\\left(\\frac{W_i}{W_f}\\right)$$"),
            ("Taşıma Kuvveti", "Dinamik basınç, kanat alanı ve taşıma katsayısı ilişkisi.", "$$L = \\frac{1}{2}\\rho V^2 S C_L$$"),
        ],
        syllabus=[
            ("1–2", "Atmosfer Fiziği ve Uçuş Mekaniği", "Standart atmosfer (ISA), uçuş performansı ve zarf analizi", "Uçuş performans hesabı"),
            ("3–4", "Sıkıştırılamaz ve Sıkıştırılabilir Aerodinamik", "Kanat profilleri, şok dalgaları, kaldırma-sürükleme kutbu", "XFLR5 / OpenFOAM profil analizi"),
            ("5–6", "Hava/Uzay Yapıları ve Aeroelastisite", "İnce cidarlı kabuklar, kompozitler, çırpıntı ve yorulma", "Kanat kutusu FEA raporu"),
            ("7–8", "İtki Sistemleri ve Termodinamik", "Turbofan, roket nozülü, elektrikli/hibrit İHA tahriki", "İtki çevrim ve menzil hesabı"),
            ("9–10", "Uçuş Kararlılığı ve Otopilot Kontrolü", "Doğrusal uçuş modelleri, LQR/PID, durum kestirimi", "Simulink / Python 6-DoF model"),
            ("11–12", "Yörünge Mekaniği ve Uzay Sistemleri", "Kepler kanunları, Hohmann transferi, ADCS ve güç bütçesi", "Görev bütçesi (mission budget)"),
            ("13–14", "Aviyonik, Görev Bilgisayarı ve Sertifikasyon", "MAVLink/ARINC, emniyet analizi (FHA/FMEA), uçuş testi", "Ön tasarım incelemesi (PDR)"),
        ],
        mermaid="""flowchart LR
    A["Görev Gereksinimleri"] --> B["Aerodinamik & Kütle Bütçesi"]
    B --> C["Yapı, İtki & Aviyonik"]
    C --> D["6-DoF Simülasyon & HIL"]
    D --> E["Rüzgar Tüneli & Uçuş Testi"]
    E -->|"Sertifikasyon"| A""",
        lab_title="Çalıştırılabilir Python Laboratuvarı: Tsiolkovsky Delta-V ve Hohmann Transfer Hesabı",
        lab_body="""```python
import math

def tsiolkovsky_dv(isp_s: float, m0: float, mf: float, g0: float = 9.80665) -> float:
    return isp_s * g0 * math.log(m0 / mf)

def hohmann_dv(r1_km: float, r2_km: float, mu: float = 398600.4418) -> tuple[float, float]:
    v1 = math.sqrt(mu / r1_km)
    v2 = math.sqrt(mu / r2_km)
    vt1 = math.sqrt(mu * (2.0 / r1_km - 2.0 / (r1_km + r2_km)))
    vt2 = math.sqrt(mu * (2.0 / r2_km - 2.0 / (r1_km + r2_km)))
    return abs(vt1 - v1), abs(v2 - vt2)

if __name__ == "__main__":
    print(f"Delta-V (Isp=320s, m0/mf=3.5): {tsiolkovsky_dv(320, 3500, 1000):.1f} m/s")
    dv1, dv2 = hohmann_dv(6778, 42164)
    print(f"LEO->GEO Hohmann toplam Δv: {dv1 + dv2:.2f} km/s (dv1={dv1:.2f}, dv2={dv2:.2f})")
```""",
        tracks=[
            ("Aerodinamik & CFD", "Yüksek kaldırma, ses üstü akış ve düşük gürültülü pervane tasarımı", "Doğrulanmış 3B CFD gövde raporu"),
            ("Otonomi, GNC & Aviyonik", "Kılavuzluk, navigasyon, kontrol ve sürü İHA algoritmaları", "HIL onaylı otopilot yazılımı"),
            ("Yapısal & Kompozit", "Karbon fiber kabuklar, aeroelastik kuyruk ve hasar toleransı", "Hafifletilmiş yapı testi"),
            ("Uzay Görev & İtki", "Küçük uydu (CubeSat), elektrikli itki ve yörünge planlama", "Tam sistem bütçeli görev dosyası"),
        ],
        research_methods=[
            ("6-Serbestlik Dereceli (6-DoF) Simülasyon", "Rüzgar, sensör gürültüsü ve eyleyici doyması altında Monte Carlo uçuş analizi."),
            ("Rüzgar Tüneli ve Ölçekleme", "Reynolds/Mach benzerlik kriterleriyle deneysel aerodinamik katsayı ölçümü."),
            ("Emniyet ve Güvenilirlik Analizi", "FTA, FMEA ve arıza enjeksiyonu testleriyle kritik mod analizi."),
        ],
        open_problems=[
            "Düşük Reynolds sayılarında sessiz ve yüksek verimli elektrikli eVTOL/İHA rotor tasarımı",
            "GPS'siz ve elektronik harp ortamında görsel/ataletsel sağlam navigasyon",
            "Tekrar kullanılabilir fırlatıcılarda otonom hassas iniş ve yapısal sağlık izleme",
        ],
        journals=[
            ("AIAA Journal / Journal of Aircraft", "Havacılık ve aerodinamik amiral dergileri"),
            ("Journal of Guidance, Control, and Dynamics (AIAA)", "GNC ve otopilot teorisi zirve yayını"),
            ("Acta Astronautica", "Uzay sistemleri ve görev tasarımı"),
            ("Aerospace Science and Technology (Elsevier)", "Çok disiplinli havacılık araştırmaları"),
            ("IEEE Transactions on Aerospace and Electronic Systems", "Aviyonik, radar ve navigasyon"),
        ],
        standards=[
            ("Yazılım Güvencesi", "RTCA DO-178C", "RTCA / EUROCAE", "Hava aracı kritik yazılım geliştirme ve doğrulama."),
            ("Donanım Güvencesi", "RTCA DO-254", "RTCA / EUROCAE", "Karmaşık elektronik donanım sertifikasyonu."),
            ("Sistem Emniyeti", "SAE ARP4754A / ARP4761", "SAE", "Sistem geliştirme ve emniyet değerlendirme süreci."),
            ("Kalite Sistemi", "AS9100D", "IAQG", "Havacılık, uzay ve savunma kalite yönetim standardı."),
            ("İHA Operasyon", "SHGM SHT-İHA / EASA U-Space", "SHGM / EASA", "Sivil insansız hava aracı operasyon ve hava sahası kuralları."),
            ("Askeri Uyumluluk", "MIL-STD-810H / MIL-STD-1553", "DoD", "Çevresel dayanıklılık ve veri yolu standartları."),
        ],
        career=[
            ("Giriş (L3–L4)", "Tasarım / Uçuş Test / GNC Mühendisi", "Alt sistem modelleme, test veri işleme ve dokümantasyon."),
            ("Kıdemli (L5)", "Senior Aerospace / Systems Engineer", "Disiplin liderliği, PDR/CDR incelemeleri ve sertifikasyon paketi."),
            ("Kurmay (L6)", "Chief Systems Architect", "Araç düzeyi bütçeler (kütle, güç, maliyet) ve uçuş emniyet otoritesi."),
            ("Başmimar (L7+)", "Program Technical Fellow", "Yeni nesil platform ve uzay görevi stratejik liderliği."),
        ],
        textbooks=[
            ("John D. Anderson", "Introduction to Flight & Fundamentals of Aerodynamics", "Aerodinamik ve uçuş performans kanonu."),
            ("Howard D. Curtis", "Orbital Mechanics for Engineering Students", "Yörünge dinamiği ve uzay manevraları."),
            ("Robert C. Nelson", "Flight Stability and Automatic Control", "Uçuş kararlılığı ve otopilot temelleri."),
            ("Daniel P. Raymer", "Aircraft Design: A Conceptual Approach", "Kavramsal hava aracı boyutlandırma ve bütçeleme."),
        ],
        tools=[
            ("Aerodinamik & Görev", "`OpenVSP`, `XFLR5`, `SU2`, `OpenFOAM`, `GMAT`"),
            ("Simülasyon & Otopilot", "`PX4`, `ArduPilot`, `MAVSDK`, `JSBSim`, `MATLAB/Simulink`"),
            ("Yapı & CAD", "`FreeCAD`, `CalculiX`, `ParaView`, `Python (poliastro, scipy)`"),
        ],
        bridges=[
            ("muhendislik_fakultesi", "havacilik_ve_uzay_muhendisligi", "Aerodinamik, itki ve uçuş mekaniği çekirdeği"),
            ("muhendislik_fakultesi", "kontrol_ve_otomasyon_muhendisligi", "GNC, durum kestirimi ve kararlılık kuramı"),
            ("savunma_ve_guvenlik_bilimleri", "siber_savunma_ve_elektronik_harp", "Elektronik harp ve güvenli haberleşme bağlantıları"),
            ("fen_fakultesi", "astronomi_ve_uzay_bilimleri", "Gök mekaniği ve uzay ortamı fiziği"),
        ],
        prereqs=[
            ("İleri Matematik ve Mekanik", "Vektör analizi, diferansiyel denklemler ve rijit cisim dinamiği."),
            ("Termodinamik ve Akışkanlar", "Temel sıkıştırılabilir akış ve gaz dinamiği bilgisi."),
            ("Programlama & Simülasyon", "Python/C++ veya MATLAB ile diferansiyel denklem entegrasyonu."),
            ("İngilizce Teknik Literatür", "EASA/FAA/MIL standartlarını ve AIAA makalelerini okuma."),
        ],
        core_summary="Aerodinamik, yapısal dayanım, itki, uçuş kontrolü ve sertifikasyon disiplinlerini bütüncül sistem mühendisliğiyle birleştirir.",
        exam_plan=[
            ("Aerodinamik ve Performans (%30)", "Taşıma/sürükleme, menzil, tırmanma ve zarf hesabı."),
            ("Yapı ve İtki (%25)", "Hafif yapılar, kompozitler ve itki çevrim verimliliği."),
            ("GNC ve Aviyonik (%25)", "Kararlılık, kontrol döngüleri ve veri yolları."),
            ("Emniyet ve Sertifikasyon (%20)", "DO-178C/254, FMEA ve uçuş test prosedürleri."),
        ],
        portfolio=[
            ("Kavramsal Tasarım Dosyası (PDR)", "Kütle, güç, aerodinamik ve görev bütçesi tabloları."),
            ("6-DoF Simülasyon Modeli", "Kararlılık ve bozucu etki tepkisini gösteren tekrarlanabilir kod."),
            ("Aerodinamik / Yapı Analiz Raporu", "XFLR5/CFD/FEA doğrulama çıktıları."),
            ("Uçuş Test & Emniyet Planı", "Risk matrisi ve adım adım kontrol listesi."),
        ],
    ),

    # ---------------- 5. ENGINEERING: CIVIL / GEOMATICS / ENV ----------------
    "eng_civil": _make_profile(
        emoji="🏗️",
        domain_label="İnşaat, Yapı, Altyapı, Harita ve Çevre Mühendisliği",
        quote="“Sağlam bir yapı yalnızca yükü taşımaz; zamanı, depremi ve doğanın dengesini saygıyla karşılar.” — **Mimar Sinan**",
        principles=[
            ("Yapısal Güvenlik ve Süneklik", "Deprem ve ekstrem yüklerde göçmeden enerji sönümleyen dayanım–süneklik dengesi kurmak."),
            ("Sürdürülebilir Altyapı ve Yaşam Döngüsü", "Karbon ayak izi, su dengesi ve işletme maliyetlerini tasarım anında optimize etmek."),
            ("Saha Doğruluğu ve Jeodezik Hassasiyet", "Zemin etüdü, konumsal veri ve ölçüm belirsizliğini mühendislik kararlarına entegre etmek."),
        ],
        glossary=[
            ("Süneklik", "Ductility", "Yapı elemanının taşıma gücünü kaybetmeden plastik şekil değiştirme yeteneği."),
            ("Zemin Sıvılaşması", "Liquefaction", "Deprem sırasında suya doygun gevşek kumların kayma direncini yitirmesi."),
            ("BIM", "Building Information Modeling", "Yapının geometri, maliyet, takvim ve işletme verilerini bütünleştiren dijital model."),
            ("GNSS / RTK", "Real-Time Kinematic", "Santimetre düzeyinde anlık uydu konumlandırma tekniği."),
            ("BOİ / KOİ", "BOD / COD", "Su ve atıksuda organik kirlilik yükünü ölçen biyokimyasal/kimyasal oksijen ihtiyacı."),
            ("Hidrolik İletkenlik", "Hydraulic Conductivity", "Zemin veya kaya ortamının suyu iletme yeteneği (m/s)."),
            ("Spektral İvme", "Spectral Acceleration", "Belirli periyot ve sönümdeki yapıların maruz kaldığı tasarım deprem ivmesi."),
            ("Taşıma Gücü", "Bearing Capacity", "Zeminin kesme kırılması yaşamadan taşıyabileceği maksimum temel basıncı."),
            ("CBS / GIS", "Geographic Information Systems", "Mekansal verilerin depolanması, analizi ve haritalandırılması platformu."),
            ("Yaşam Döngüsü Değerlendirmesi", "LCA", "Bir yapının hammaddeden yıkıma toplam çevresel etkisinin nicel hesabı."),
            ("Kararlı Akım", "Steady Flow", "Zamanla hız ve debi özelliklerinin sabit kaldığı hidrolik rejim."),
            ("Kentsel Isı Adası", "Urban Heat Island", "Yapılı çevrenin doğal çevreye göre daha yüksek sıcaklık göstermesi."),
        ],
        conventions=[
            ("Deprem ve Tasarım Yönetmelikleri", "Yapısal tasarımda TBDY 2018, TS 500, Eurocode 2/3/8 esas alınır."),
            ("Koordinat ve Datum", "Harita ve altyapı projelerinde ITRF96/TM veya WGS84 datum ve yükseklik sistemi açıkça yazılır."),
            ("Çevresel Limit Değerler", "Emisyon ve deşarj analizlerinde WHO/AB direktifleri ve ulusal çevre yönetmelikleri referans alınır."),
            ("Metraj ve Maliyet", "Birim fiyat, keşif ve iş programları standart poz tanımlarına göre hazırlanır."),
        ],
        axioms=[
            ("Terzaghi Efektif Gerilme", "Zeminin mekanik davranışı toplam gerilme ile boşluk suyu basıncı farkına bağlıdır.", "$$\\sigma' = \\sigma - u$$"),
            ("Euler–Bernoulli Kiriş Denklemi", "Eğilme momenti ve çökme arasındaki dördüncü mertebe diferansiyel bağıntı.", "$$\\frac{d^2}{dx^2}\\left(EI \\frac{d^2 w}{dx^2}\\right) = q(x)$$"),
            ("Manning Açık Kanal Akışı", "Akarsu ve drenaj kanallarında ortalama hız ve debi tahmini.", "$$V = \\frac{1}{n} R_h^{2/3} S_0^{1/2}$$"),
        ],
        syllabus=[
            ("1–2", "Statik, Yapı Malzemeleri ve Ölçme", "Beton/çelik davranışı, jeodezik ölçüm, CAD ve topoğrafya", "Saha ölçüm ve malzeme raporu"),
            ("3–4", "Yapı Statiği ve Zemin Mekaniği", "İzostatik/hiperstatik sistemler, efektif gerilme, konsolidasyon", "Zemin etüdü ve temel analizi"),
            ("5–6", "Betonarme ve Çelik Tasarım", "Kesme, eğilme, kolon-kiriş birleşimleri ve stabilite", "Taşıyıcı sistem ön tasarımı"),
            ("7–8", "Deprem Mühendisliği ve Geoteknik", "Tepki spektrumu, modal analiz, şev stabilitesi, iksa", "TBDY 2018 uyumlu deprem analizi"),
            ("9–10", "Hidrolik, Su ve Çevre Sistemleri", "Açık kanal, şebeke hidroliği, içme suyu ve atıksu arıtma", "Arıtma veya drenaj boyutlandırma"),
            ("11–12", "Ulaştırma, CBS ve Uzaktan Algılama", "Geometrik yol tasarımı, trafik akışı, uydu görüntü işleme", "QGIS mekansal analiz haritası"),
            ("13–14", "BIM, Proje Yönetimi ve Sürdürülebilirlik", "Maliyet/süre optimizasyonu, LCA, yeşil altyapı ve mevzuat", "Bütünleşik altyapı projesi"),
        ],
        mermaid="""flowchart LR
    A["Jeodezik / Zemin & Çevre Etüdü"] --> B["Kavramsal & Hidrolik Tasarım"]
    B --> C["Yapısal / Deprem Analizi"]
    C --> D["BIM, Metraj & İş Programı"]
    D --> E["Saha Uygulama & Kalite Kontrol"]
    E -->|"İzleme & Bakım"| A""",
        lab_title="Çalıştırılabilir Python Laboratuvarı: Manning Kanal Debisi ve Deprem Taban Kesme Kuvveti",
        lab_body="""```python
def manning_discharge(area_m2: float, perimeter_m: float, slope: float, n: float = 0.015) -> float:
    rh = area_m2 / perimeter_m
    v = (1.0 / n) * (rh ** (2.0 / 3.0)) * (slope ** 0.5)
    return v * area_m2

def equivalent_lateral_force(mass_tons: float, sa_g: float, r_factor: float = 8.0, i_factor: float = 1.0) -> float:
    w_kn = mass_tons * 9.81
    cs = (sa_g * i_factor) / r_factor
    return w_kn * cs

if __name__ == "__main__":
    print(f"Dikdörtgen kanal debisi: {manning_discharge(area_m2=6.0, perimeter_m=7.0, slope=0.002):.2f} m³/s")
    print(f"Deprem taban kesme kuvveti: {equivalent_lateral_force(1200, sa_g=0.85, r_factor=7.0):.1f} kN")
```""",
        tracks=[
            ("Yapı ve Deprem Mühendisliği", "Sismik yalıtım, performans esaslı tasarım ve güçlendirme", "Doğrusal olmayan itme analizi raporu"),
            ("Geoteknik ve Altyapı", "Derin kazılar, tüneller, barajlar ve zemin iyileştirme", "Sonlu elemanlar iksa tasarımı"),
            ("Geomatik, CBS ve Uzaktan Algılama", "LiDAR, uydu fotogrametrisi ve afet risk haritalama", "Otomatik CBS risk portalı"),
            ("Su ve Çevre Teknolojileri", "Döngüsel su ekonomisi, katı atık, hava kalitesi ve arıtma", "Entegre havza/arıtma modeli"),
        ],
        research_methods=[
            ("Sayısal Yapısal/Jeoteknik Modelleme", "Zaman tanım alanında deprem analizi ve zemin-yapı etkileşimi."),
            ("Mekansal İstatistik ve Uzaktan Algılama", "Sentinel/Landsat ve InSAR verileriyle deformasyon ve kirlilik takibi."),
            ("Yaşam Döngüsü ve Karbon Envanteri", "Malzeme ve enerji akışlarının çevresel etki modellemesi."),
        ],
        open_problems=[
            "Mevcut yaşlı yapı stokunun düşük maliyetli, hızlı sismik güçlendirme yöntemleri",
            "İklim değişikliği kaynaklı aşırı yağış ve kuraklıklara dirençli sünger kent altyapıları",
            "Düşük karbonlu bağlayıcılar ve geri dönüştürülmüş agrega ile dayanıklı beton üretimi",
        ],
        journals=[
            ("Engineering Structures / Earthquake Engineering", "Yapısal ve sismik mühendislik zirve dergileri"),
            ("Water Research / Environmental Science & Technology", "Su ve çevre mühendisliği amiral yayınları"),
            ("ISPRS Journal of Photogrammetry and Remote Sensing", "Geomatik ve uzaktan algılama"),
            ("Géotechnique", "Zemin mekaniği ve geoteknik kuramı"),
            ("Automation in Construction", "BIM, dijital ikiz ve inşaat otomasyonu"),
        ],
        standards=[
            ("Deprem Tasarımı", "TBDY 2018 / Eurocode 8", "AFAD / CEN", "Deprem etkisi altında bina tasarımı esasları."),
            ("Betonarme & Çelik", "TS 500 / Eurocode 2–3", "TSE / CEN", "Taşıyıcı eleman kesit ve donatı standartları."),
            ("BIM Yönetimi", "ISO 19650", "ISO", "Yapı bilgi modellemesi bilgi yönetim standardı."),
            ("Çevre Yönetimi", "ISO 14001 / ISO 14040 (LCA)", "ISO", "Çevresel yönetim ve yaşam döngüsü değerlendirmesi."),
            ("Coğrafi Veri", "OGC / ISO 19115", "OGC / ISO", "Mekansal veri birlikte çalışabilirlik ve metaveri."),
            ("İSG (Şantiye)", "ISO 45001 / 6331 Sayılı Kanun", "ISO / ÇSGB", "Şantiye ve altyapı iş güvenliği yönetimi."),
        ],
        career=[
            ("Giriş (L3–L4)", "Saha / Proje / CBS Mühendisi", "Uygulama kontrolü, metraj, haritalama ve hesap föyleri."),
            ("Kıdemli (L5)", "Kıdemli Statik / Geoteknik / Çevre Müh.", "Onaylı tasarım sorumluluğu, şantiye şefliği ve raporlama."),
            ("Kurmay (L6)", "Proje Müdürü / BIM Direktörü", "Çok paydaşlı sözleşme, bütçe ve risk yönetimi."),
            ("Başmimar (L7+)", "Teknik Direktör / Başdanışman", "Mega altyapı ve bölgesel sürdürülebilirlik stratejisi."),
        ],
        textbooks=[
            ("R. C. Hibbeler", "Structural Analysis", "Yapı statiği ve çözüm yöntemleri."),
            ("Braja M. Das", "Principles of Geotechnical Engineering", "Zemin mekaniği ve temel mühendisliği."),
            ("Metcalf & Eddy", "Wastewater Engineering: Treatment and Resource Recovery", "Su ve atıksu mühendisliği kanonu."),
            ("Paul R. Wolf & Charles D. Ghilani", "Elementary Surveying", "Geomatik ve ölçme temelleri."),
        ],
        tools=[
            ("CBS & Uzaktan Algılama", "`QGIS`, `GDAL`, `PostGIS`, `GRASS GIS`, `SNAP (ESA)`"),
            ("Yapı & Hidrolik", "`OpenSees`, `HEC-RAS`, `EPANET`, `SWMM`, `SAP2000/ETABS`"),
            ("BIM & CAD", "`BlenderBIM/IfcOpenShell`, `FreeCAD`, `Revit`, `Civil 3D`"),
        ],
        bridges=[
            ("muhendislik_fakultesi", "insaat_muhendisligi", "Yapı statiği, deprem ve geoteknik temeller"),
            ("mimarlik_fakultesi", "mimarlik", "Mekansal tasarım ve taşıyıcı sistem entegrasyonu"),
            ("mimarlik_fakultesi", "sehir_ve_bolge_planlama", "Kentsel dirençlilik ve altyapı planlaması"),
            ("tip_ve_saglik_bilimleri", "acil_yardim_ve_afet_yonetimi", "Afet risk azaltma ve acil durum mühendisliği"),
        ],
        prereqs=[
            ("Matematik ve Fizik", "Kalkülüs, lineer cebir, vektör statiği ve temel hidrostatik."),
            ("CAD ve Harita Okuma", "Plan/kesit çizimi, ölçek ve koordinat okuma becerisi."),
            ("Malzeme ve Ölçüm Temeli", "Temel deney raporlama ve istatistiksel hata analizi."),
            ("Yönetmelik Okuryazarlığı", "Standart ve teknik şartname yapılarını takip edebilme."),
        ],
        core_summary="Yapısal dayanım, zemin davranışı, su/çevre mühendisliği, jeodezik doğruluk ve BIM tabanlı altyapı yönetimini birleştirir.",
        exam_plan=[
            ("Yapı, Mekanik ve Deprem (%30)", "Taşıyıcı sistem, yük aktarımları ve yönetmelik."),
            ("Zemin ve Altyapı (%25)", "Geoteknik, temel tasarımı ve ulaşım."),
            ("Su, Çevre ve Sürdürülebilirlik (%25)", "Hidrolik, arıtma ve çevresel etki."),
            ("Ölçme, CBS ve Proje Yönetimi (%20)", "Haritalama, BIM, metraj ve İSG."),
        ],
        portfolio=[
            ("Hesap ve Tasarım Raporu", "Yönetmelik referanslı taşıyıcı/hidrolik/çevre boyutlandırma dosyası."),
            ("Mekansal Analiz Haritası", "QGIS/CBS ile üretilmiş katmanlı risk veya altyapı haritası."),
            ("BIM / 3B Model ve Metraj", "Metraj tablosu ve zaman planıyla uyumlu dijital model."),
            ("Sürdürülebilirlik / LCA Özeti", "Malzeme ve karbon azaltım alternatiflerinin karşılaştırması."),
        ],
    ),

    # ---------------- 6. ENGINEERING: CHEM / MATERIALS / TEXTILE / BIO ----------------
    "eng_chem": _make_profile(
        emoji="⚗️",
        domain_label="Kimya, Malzeme, Süreç ve Polimer/Tekstil Mühendisliği",
        quote="“Doğada hiçbir şey yoktan var olmaz, var olan da yok olmaz; yalnızca biçim değiştirir.” — **Antoine Lavoisier**",
        principles=[
            ("Kütle ve Enerji Denkliği", "Her proses birimini giriş-çıkış, dönüşüm ve birikim denklikleriyle kapatmak."),
            ("Yapı–İşlem–Özellik İlişkisi", "Mikroyapı ve moleküler düzenin makroskobik dayanım, geçirgenlik ve reaktiviteyi belirlemesi."),
            ("Proses Güvenliği ve Yeşil Kimya", "Toksik atık ve kaza riskini tasarımda azaltmak (HAZOP ve atom ekonomisi)."),
        ],
        glossary=[
            ("Kütle ve Isı Aktarımı", "Transport Phenomena", "Taşınım, difüzyon ve iletim yoluyla fazlar arası aktarım süreçleri."),
            ("Faz Diyagramı", "Phase Diagram", "Sıcaklık, basınç ve bileşim fonksiyonu olarak denge fazlarını gösteren harita."),
            ("Kimyasal Kinetik", "Reaction Kinetics", "Tepkime hızı, aktivasyon enerjisi ve katalizör mekanizmasının analizi."),
            ("Atom Ekonomisi", "Atom Economy", "Tepkime girdilerinin hedeflenen ürüne dönüşme verimlilik oranı."),
            ("Reoloji", "Rheology", "Polimer, gıda ve süspansiyonların akış ve şekil değiştirme davranışı."),
            ("Korozyon", "Corrosion", "Malzemenin çevresel elektrokimyasal reaksiyonlarla bozulması."),
            ("HAZOP", "Hazard and Operability Study", "Proses akış şemaları üzerinden sistematik güvenlik ve sapma analizi."),
            ("Isıl İşlem", "Heat Treatment", "Metal ve alaşımlarda kontrollü ısıtma-soğutma ile mikroyapı mühendisliği."),
            ("Spektroskopi", "Spectroscopy", "FTIR, XRD, SEM ve NMR ile bileşim ve yapısal karakterizasyon."),
            ("Ayırma Süreçleri", "Separation Processes", "Damıtma, ekstraksiyon, membran ve adsorpsiyonla saflaştırma."),
            ("Ölçek Büyütme", "Scale-Up", "Laboratuvar bulgusunun pilot ve endüstriyel tesise güvenli aktarımı."),
            ("Kompozit Malzeme", "Composite", "Matris ve takviye fazlarının sinerjik özellik üreten birleşimi."),
        ],
        conventions=[
            ("Mol ve Stokiyometri", "Tüm denkliklerde mol, kütle kesri ($x_i, w_i$) ve baz (kuru/ıslak) açıkça belirtilir."),
            ("P&ID Standartları", "Proses ve enstrümantasyon diyagramları ISA-5.1 ve ISO 10628 kurallarına uyar."),
            ("Malzeme Güvenlik Bilgi Formu", "Laboratuvar ve tesislerde SDS/MSDS sınıflandırması (GHS) zorunludur."),
            ("Ölçüm Belirsizliği", "Analitik karakterizasyonlarda tekrarlanabilirlik, kalibrasyon eğrisi ve $R^2$ verilir."),
        ],
        axioms=[
            ("Arrhenius Hız Yasası", "Tepkime hız sabitinin sıcaklığa üstel bağımlılığı.", "$$k(T) = A e^{-E_a / (RT)}$$"),
            ("Fick Birinci Yasası", "Konsantrasyon gradyanına bağlı moleküler difüzyon akısı.", "$$J = -D \\frac{dC}{dx}$$"),
            ("Genel Kütle Denkliği", "Kontrol hacmi için zamanla birikim dengesi.", "$$\\text{Giriş} - \\text{Çıkış} + \\text{Üretim} - \\text{Tüketim} = \\text{Birikim}$$"),
        ],
        syllabus=[
            ("1–2", "Genel ve Fiziksel Kimya Temelleri", "Stokiyometri, termokimya, faz dengesi ve kimyasal bağ", "Kütle-enerji denklik föyü"),
            ("3–4", "Taşınım Olayları", "Momentum, ısı ve kütle transferinin birleşik analizi", "Isı/kütle transfer deneyi"),
            ("5–6", "Termodinamik ve Faz Dengeleri", "Buhar-sıvı dengesi, aktivite katsayıları, çözeltiler", "Faz diyagramı yorumlama"),
            ("7–8", "Malzeme Bilimi ve Karakterizasyon", "Kristal yapılar, XRD/SEM/FTIR, mekanik testler", "Mikroyapı analiz raporu"),
            ("9–10", "Reaktör ve Proses Tasarımı", "Kesikli, CSTR, PFR reaktörler; damıtma ve membran", "Reaktör boyutlandırma hesabı"),
            ("11–12", "Otomasyon, Reoloji ve Ölçek Büyütme", "PID proses kontrolü, akışkan davranışları, pilot tesis", "Proses akış şeması (PFD)"),
            ("13–14", "Proses Güvenliği ve Sürdürülebilirlik", "HAZOP, yeşil çözücüler, atık geri kazanımı ve maliyet", "Ekonomik/güvenli tesis projesi"),
        ],
        mermaid="""flowchart LR
    A["Hammadde & Karakterizasyon"] --> B["Tepkime / Mikroyapı Modeli"]
    B --> C["Ayırma & Proses Akış Şeması"]
    C --> D["Pilot Ölçek & Kalite Testi"]
    D --> E["HAZOP Güvenlik & Çevre"]
    E -->|"Süreç Optimizasyonu"| B""",
        lab_title="Çalıştırılabilir Python Laboratuvarı: Arrhenius Kinetiği ve CSTR Hacim Hesabı",
        lab_body="""```python
import math

def arrhenius_k(a_pre: float, ea_j_mol: float, temp_k: float, r: float = 8.31446) -> float:
    return a_pre * math.exp(-ea_j_mol / (r * temp_k))

def cstr_volume_first_order(flow_m3_s: float, k_1_s: float, conversion: float) -> float:
    return (flow_m3_s * conversion) / (k_1_s * (1.0 - conversion))

if __name__ == "__main__":
    k = arrhenius_k(1e7, 55000.0, 350.0)
    vol = cstr_volume_first_order(flow_m3_s=0.05, k_1_s=k, conversion=0.85)
    print(f"T=350 K hız sabiti k: {k:.4f} 1/s | %85 dönüşüm için CSTR hacmi: {vol:.2f} m³")
```""",
        tracks=[
            ("İleri Malzemeler & Kompozitler", "Biyomalzeme, seramik, polimer ve yüksek performanslı alaşımlar", "Karakterize edilmiş numune ve rapor"),
            ("Proses Tasarımı & Ölçek Büyütme", "PFD/P&ID, simülasyon ve enerji entegrasyonu (Pinch)", "Aspen/DWSIM proses simülasyonu"),
            ("Biyoproses & Sürdürülebilir Üretim", "Fermantasyon, karbon yakalama ve döngüsel ekonomi", "Yeşil proses yaşam döngüsü dosyası"),
            ("Proses Güvenliği & Kalite", "HAZOP, LOPA, istatistiksel proses kontrolü (SPC)", "Risk ve güvenlik denetim paketi"),
        ],
        research_methods=[
            ("Deneysel Karakterizasyon", "XRD, SEM/TEM, DSC/TGA, çekme ve sertlik testleri."),
            ("Proses Simülasyonu ve Optimizasyon", "Termodinamik paket seçimiyle kütle-enerji ve duyarlılık analizi."),
            ("İstatistiksel Deney Tasarımı", "Yanıt yüzeyi yöntemiyle (RSM) verim ve kalite optimizasyonu."),
        ],
        open_problems=[
            "Düşük enerjili karbon yakalama ve yeşil hidrojen katalizörlerinin geliştirilmesi",
            "Geri dönüştürülebilir biyopolimerlerin mekanik ve bariyer özelliklerinin iyileştirilmesi",
            "Yapay zeka destekli yüksek verimli malzeme keşfi (in-silico screening)",
        ],
        journals=[
            ("Chemical Engineering Journal / AIChE Journal", "Proses ve kimya mühendisliği amiral yayınları"),
            ("Acta Materialia / Progress in Materials Science", "Malzeme bilimi zirve dergileri"),
            ("Green Chemistry (RSC)", "Sürdürülebilir ve yeşil kimyasal süreçler"),
            ("Polymer / Macromolecules", "Polimer bilimi ve reoloji"),
            ("Journal of Loss Prevention in the Process Industries", "Proses güvenliği ve risk mühendisliği"),
        ],
        standards=[
            ("Laboratuvar Akreditasyonu", "ISO/IEC 17025", "ISO/IEC", "Test ve kalibrasyon laboratuvar yeterliliği."),
            ("Kimyasal Güvenlik", "REACH / GHS / KKDİK", "AB / ÇŞİDB", "Kimyasalların kaydı, değerlendirilmesi ve etiketlenmesi."),
            ("Kalite & Proses", "ISO 9001 / GMP", "ISO / WHO", "İyi üretim uygulamaları ve proses kontrolü."),
            ("Malzeme Testleri", "ASTM / ISO / TS EN", "ASTM / ISO", "Mekanik, termal ve kimyasal karakterizasyon testleri."),
            ("Tehlike Analizi", "IEC 61882 (HAZOP)", "IEC", "Proses tehlike ve işletilebilirlik çalışmaları."),
            ("Çevre ve Emisyon", "ISO 14001 / 14064", "ISO", "Kurumsal çevre ve sera gazı envanteri."),
        ],
        career=[
            ("Giriş (L3–L4)", "Proses / Ar-Ge / Kalite Mühendisi", "Laboratuvar testleri, SPC takibi ve üretim optimizasyonu."),
            ("Kıdemli (L5)", "Senior Process / Materials Engineer", "Tesis tasarımı, ölçek büyütme ve tedarikçi malzeme onayı."),
            ("Kurmay (L6)", "Lead / Plant Technical Manager", "Üretim hattı verimliliği, HAZOP liderliği ve yatırım planı."),
            ("Başmimar (L7+)", "R&D Director / Principal Scientist", "Yeni ürün platformları ve sürdürülebilirlik dönüşümü."),
        ],
        textbooks=[
            ("W. D. Callister & D. G. Rethwisch", "Materials Science and Engineering", "Malzeme biliminin temel ansiklopedisi."),
            ("R. B. Bird, W. E. Stewart, E. N. Lightfoot", "Transport Phenomena", "Taşınım olayları klasiği."),
            ("H. Scott Fogler", "Elements of Chemical Reaction Engineering", "Kinetik ve reaktör tasarımı."),
            ("R. Sinnott & G. Towler", "Chemical Engineering Design", "Proses ve tesis tasarımı."),
        ],
        tools=[
            ("Proses Simülasyonu", "`DWSIM`, `Cantera`, `Python (thermo, CoolProp)`"),
            ("Karakterizasyon & Görüntü", "`ImageJ/Fiji`, `VESTA`, `GSAS-II`, `Origin/SciPy`"),
            ("Moleküler & Veri", "`RDKit`, `ASE`, `Jupyter`, `LibreOffice Calc`"),
        ],
        bridges=[
            ("fen_fakultesi", "kimya", "Termokimya, organik ve analitik kimya temelleri"),
            ("muhendislik_fakultesi", "kimya_muhendisligi", "Proses, reaktör ve taşınım olayları"),
            ("muhendislik_fakultesi", "metalurji_ve_malzeme_muhendisligi", "Faz dönüşümleri ve ileri alaşımlar"),
            ("disiplinlerarasi_alanlar", "iklim_teknolojileri_ve_karbon_yakalama", "Karbon yakalama ve yeşil dönüşüm teknolojileri"),
        ],
        prereqs=[
            ("Genel Kimya ve Fizik", "Stokiyometri, termodinamik ve temel elektrik/mekanik."),
            ("Laboratuvar Güvenliği", "KKD kullanımı, MSDS okuma ve kimyasal atık ayrıştırma."),
            ("Matematiksel Araçlar", "Diferansiyel denklemler, istatistik ve regresyon analizi."),
            ("Veri Analizi", "Excel/Python ile grafik çizimi ve eğri uydurma."),
        ],
        core_summary="Kütle-enerji denklikleri, taşınım olayları, malzeme karakterizasyonu ve güvenli proses tasarımını laboratuvar uygulamalarıyla birleştirir.",
        exam_plan=[
            ("Kütle-Enerji ve Termodinamik (%30)", "Denklikler, faz dengeleri ve tepkime verimi."),
            ("Taşınım ve Reaktör Tasarımı (%25)", "Isı/kütle transferi, CSTR/PFR ve ayırma."),
            ("Malzeme ve Karakterizasyon (%25)", "Mikroyapı, mekanik/kimyasal test yöntemleri."),
            ("Güvenlik, Kalite ve Standartlar (%20)", "HAZOP, REACH/GHS ve ISO/ASTM protokolleri."),
        ],
        portfolio=[
            ("PFD / Kütle-Enerji Bilançosu", "Açık varsayımlarla hazırlanmış akış şeması."),
            ("Karakterizasyon Analiz Dosyası", "XRD/SEM/DSC/mekanik test yorum ve karşılaştırma raporu."),
            ("Ölçek Büyütme & Maliyet Notu", "Laboratuvardan pilot üretime geçiş parametreleri."),
            ("HAZOP / Güvenlik Değerlendirmesi", "Sapma senaryoları ve önleyici kontrol matrisi."),
        ],
    ),

    # ---------------- 7. ENGINEERING: INDUSTRIAL / OPS / MANAGEMENT ----------------
    "eng_ind": _make_profile(
        emoji="📊",
        domain_label="Endüstri, Yöneylem, Sistem ve Operasyon Mühendisliği",
        quote="“Ölçemediğiniz şeyi iyileştiremez, optimize etmediğiniz sistemi ölçekleyemezsiniz.” — **W. Edwards Deming**",
        principles=[
            ("Bütünsel Sistem Düşüncesi", "Yerel alt-optimizasyon yerine tüm değer zincirinin toplam maliyet, kalite ve çevrim süresini gözetmek."),
            ("Veriye Dayalı Karar Verme", "Belirsizliği olasılık dağılımları, simülasyon ve istatistiksel hipotez testleriyle nicelleştirmek."),
            ("Yalın ve Dayanıklı Akış", "İsrafı (Muda) azaltırken şoklara karşı tedarik ve kapasite esnekliğini korumak."),
        ],
        glossary=[
            ("Doğrusal Programlama", "Linear Programming", "Doğrusal kısıtlar altında amaç fonksiyonunu maksimize/minimize etme yöntemi."),
            ("Darboğaz", "Bottleneck", "Bir sistemin toplam çıktı hızını sınırlayan en düşük kapasiteli süreç adımı."),
            ("Kuyruk Teorisi", "Queueing Theory", "Bekleme hatları, varış ve hizmet hızlarının matematiksel analizi."),
            ("Kesikli Olay Simülasyonu", "DES", "Üretim ve hizmet sistemlerinin zaman içindeki dinamik stokastik modellemesi."),
            ("OEE", "Overall Equipment Effectiveness", "Kullanılabilirlik × Performans × Kalite çarpımıyla ekipman verimliliği."),
            ("Güvenlik Stoku", "Safety Stock", "Talep ve tedarik süresi oynaklığına karşı tutulan tampon envanter."),
            ("Six Sigma (DMAIC)", "Process Improvement", "Tanımla-Ölç-Analiz Et-İyileştir-Kontrol Et tabanlı kalite azaltım döngüsü."),
            ("İstatistiksel Süreç Kontrolü", "SPC", "Kontrol grafikleriyle (X-bar, R, p) süreç varyasyonunu gerçek zamanlı izleme."),
            ("Ergonomi", "Human Factors", "İnsan-makine-çevre uyumunu güvenlik ve verimlilik için optimize etme."),
            ("Karar Ağacı", "Decision Analysis", "Olasılıklı sonuçlar ve beklenen parasal değer üzerinden karar modelleme."),
            ("MRP / ERP", "Enterprise Planning", "Malzeme ihtiyaç ve kurumsal kaynak planlama yazılım omurgası."),
            ("Tamsayılı Optimizasyon", "MILP", "Atama, çizelgeleme ve ağ tasarımında karar değişkenlerinin tam sayı kısıtı."),
        ],
        conventions=[
            ("Model Formülasyonu", "Her optimizasyon probleminde kümeler, parametreler, karar değişkenleri, amaç ve kısıtlar ayrı yazılır."),
            ("İstatistiksel Anlamlılık", "Hipotez testlerinde $\\alpha$ anlamlılık düzeyi, $p$-değeri ve güven aralığı raporlanır."),
            ("Süreç Diyagramları", "İş akışları BPMN 2.0 veya Değer Akış Haritalama (VSM) sembolleriyle belgelenir."),
            ("Tekrarlanabilirlik", "Simülasyon deneylerinde rastgele sayı tohumu (seed) ve tekrar sayısı belirtilir."),
        ],
        axioms=[
            ("Kingman Kuyruk Yaklaşımı", "Değişkenlik ve kullanım oranı yükseldikçe bekleme süresi üstel artar.", "$$W_q \\approx \\left(\\frac{\\rho}{1 - \\rho}\\right)\\left(\\frac{c_a^2 + c_s^2}{2}\\right)\\frac{1}{\\mu}$$"),
            ("Ekonomik Sipariş Miktarı (EOQ)", "Sipariş maliyeti $S$ ve elde tutma maliyeti $H$ dengesi.", "$$Q^* = \\sqrt{\\frac{2 D S}{H}}$$"),
            ("Doğrusal Optimizasyon", "Kısıtlı kaynak dağılımının kanonik biçimi.", "$$\\min_{x} \\mathbf{c}^\\top \\mathbf{x} \\quad \\text{s.t. } A\\mathbf{x} \\ge \\mathbf{b},\\; \\mathbf{x} \\ge 0$$"),
        ],
        syllabus=[
            ("1–2", "Sistem Mühendisliği ve Süreç Analizi", "VSM, iş etüdü, ergonomi ve BPMN süreç haritalama", "Değer akış haritası"),
            ("3–4", "Olasılık ve Mühendislik İstatistiği", "Dağılımlar, güven aralıkları, ANOVA ve regresyon", "İstatistiksel kalite raporu"),
            ("5–6", "Yöneylem Araştırması I (Deterministik)", "LP, Simpleks, duyarlılık analizi, ulaştırma ve atama", "PuLP/OR-Tools optimizasyon"),
            ("7–8", "Yöneylem Araştırması II (Stokastik)", "Markov zincirleri, kuyruk teorisi ve envanter modelleri", "Stokastik kapasite modeli"),
            ("9–10", "Üretim Planlama ve Çizelgeleme", "Talep tahmini, MRP, çizelgeleme algoritmaları ve ERP", "Haftalık üretim çizelgesi"),
            ("11–12", "Tedarik Zinciri ve Simülasyon", "Ağ tasarımı, kamçı etkisi, SimPy kesikli olay simülasyonu", "Tedarik ağı stres testi"),
            ("13–14", "Kalite (Six Sigma) ve Karar Destek", "SPC, Cp/Cpk, çok kriterli karar verme (AHP/TOPSIS)", "DMAIC iyileştirme dosyası"),
        ],
        mermaid="""flowchart LR
    A["Veri Toplama & Süreç Haritası"] --> B["İstatistiksel Teşhis & Tahmin"]
    B --> C["Optimizasyon (MILP) & Simülasyon"]
    C --> D["Pilot İyileştirme (DMAIC)"]
    D --> E["KPI / OEE / SPC İzleme"]
    E -->|"Sürekli İyileştirme"| A""",
        lab_title="Çalıştırılabilir Python Laboratuvarı: EOQ ve Kingman Kuyruk Analizi",
        lab_body="""```python
import math

def eoq(demand_annual: float, order_cost: float, hold_cost: float) -> float:
    return math.sqrt(2.0 * demand_annual * order_cost / hold_cost)

def kingman_wq(utilization: float, cv_a: float, cv_s: float, service_time: float) -> float:
    return (utilization / (1.0 - utilization)) * ((cv_a**2 + cv_s**2) / 2.0) * service_time

if __name__ == "__main__":
    print(f"Optimal EOQ sipariş miktarı: {eoq(12000, 150, 4.5):.0f} birim")
    for rho in [0.6, 0.8, 0.9, 0.95]:
        print(f"Kullanım ρ={rho:.2f} -> Ortalama bekleme: {kingman_wq(rho, 1.0, 1.0, 10.0):.1f} dk")
```""",
        tracks=[
            ("Optimizasyon & Karar Analitiği", "MILP, meta-sezgiseller, araç rotalama ve fiyatlandırma", "Çözücü tabanlı rotalama/atama aracı"),
            ("Tedarik Zinciri & Lojistik", "Dayanıklı tedarik ağları, envanter politikaları ve S&OP", "Çok kademeli stok simülasyonu"),
            ("Kalite & Yalın Dönüşüm", "Six Sigma, OEE artırma, TPM ve fabrika tasarımı", "Doğrulanmış DMAIC projesi"),
            ("Veri Bilimi & İş Zekası", "Talep tahmini, süreç madenciliği ve karar destek panoları", "Otomatik KPI/tahmin hattı"),
        ],
        research_methods=[
            ("Matematiksel Programlama", "Büyük ölçekli MILP/MINLP modellerin ayrıştırma ve dal-sınır yöntemleriyle çözümü."),
            ("Simülasyon–Optimizasyon Hibritleri", "Belirsizlik altında dayanıklı (robust) politika arama."),
            ("Süreç Madenciliği ve Saha Gözlemi", "ERP/MES olay günlüklerinden darboğaz ve sapma keşfi."),
        ],
        open_problems=[
            "Jeopolitik ve iklim şokları altında maliyet-dayanıklılık dengeli tedarik zinciri tasarımı",
            "Gerçek zamanlı sipariş/üretim akışında pekiştirmeli öğrenme destekli çizelgeleme",
            "İnsan-robot işbirliği hücrelerinde ergonomi ve verimlilik eş-optimizasyonu",
        ],
        journals=[
            ("Operations Research / Management Science", "Yöneylem ve karar bilimi amiral dergileri"),
            ("European Journal of Operational Research (EJOR)", "Uygulamalı optimizasyon ve lojistik"),
            ("IISE Transactions", "Endüstri mühendisliği yöntemleri"),
            ("International Journal of Production Economics", "Üretim, envanter ve tedarik ekonomisi"),
            ("Interfaces (INFORMS Journal on Applied Analytics)", "Endüstriyel vaka uygulamaları"),
        ],
        standards=[
            ("Kalite Yönetimi", "ISO 9001 / AS9100", "ISO / IAQG", "Süreç tabanlı kalite yönetim sistemi."),
            ("Yalın / Six Sigma", "ASQ CSSGB / CSSBB", "ASQ / IASSC", "İstatistiksel kalite ve varyasyon azaltma."),
            ("Tedarik Zinciri", "APICS CSCP / CPIM", "ASCM", "Küresel tedarik ve üretim planlama standartları."),
            ("Proje Yönetimi", "PMP / PRINCE2", "PMI / Axelos", "Kapsam, takvim, bütçe ve risk yönetimi."),
            ("İş Güvenliği / Ergonomi", "ISO 45001 / ISO 11228", "ISO", "Ergonomik taşıma ve iş sağlığı standartları."),
            ("Süreç Modelleme", "BPMN 2.0", "OMG", "Standart iş süreci modelleme notasyonu."),
        ],
        career=[
            ("Giriş (L3–L4)", "Süreç / Planlama / Analitik Mühendisi", "KPI takibi, veri temizleme, zaman etüdü ve planlama desteği."),
            ("Kıdemli (L5)", "Senior Operations / Supply Chain Engineer", "Ağ optimizasyonu, kapasite yatırımı ve iyileştirme liderliği."),
            ("Kurmay (L6)", "Operations Lead / Principal Analyst", "Bölgesel tedarik stratejisi, ERP dönüşümü ve bütçe sahipliği."),
            ("Üst Düzey (L7+)", "VP of Operations / COO", "Kurum çapında değer zinciri ve stratejik mükemmeliyet."),
        ],
        textbooks=[
            ("W. L. Winston", "Operations Research: Applications and Algorithms", "Yöneylem araştırması kanonu."),
            ("Wallace J. Hopp & Mark L. Spearman", "Factory Physics", "Üretim ve akış fiziğinin temel yasaları."),
            ("Douglas C. Montgomery", "Introduction to Statistical Quality Control", "SPC ve deney tasarımı."),
            ("Sunil Chopra", "Supply Chain Management", "Strateji, planlama ve tedarik ağı tasarımı."),
        ],
        tools=[
            ("Optimizasyon", "`Google OR-Tools`, `PuLP`, `Pyomo`, `HiGHS`, `SCIP`"),
            ("Simülasyon & Analiz", "`SimPy`, `Python (pandas/statsmodels)`, `R`, `Arena`"),
            ("Süreç & BI", "`BPMN/Camunda`, `Power BI/Metabase`, `SQL`, `Excel Solver`"),
        ],
        bridges=[
            ("muhendislik_fakultesi", "endustri_muhendisligi", "Yöneylem, üretim planlama ve kalite sistemleri"),
            ("iktisadi_ve_idari_bilimler_fakultesi", "iktisat", "Karar teorisi, mikroekonomi ve piyasa analizi"),
            ("muhendislik_fakultesi", "yapay_zeka_ve_veri_muhendisligi", "Tahminleme ve büyük ölçekli analitik"),
            ("sertifika_programlari", "six_sigma_green_black_belt", "DMAIC ve istatistiksel kalite sertifikasyonu"),
        ],
        prereqs=[
            ("Lineer Cebir ve Kalkülüs", "Matris işlemleri, türevli optimizasyon ve kısıt kavramı."),
            ("Temel Olasılık/İstatistik", "Ortalama, varyans, olasılık dağılımları ve hipotez testleri."),
            ("Veri İşleme", "Elektronik tablo (Excel) ve temel Python/SQL kullanımı."),
            ("İletişim & Sunum", "Nicel bulguları yönetici özetine dönüştürebilme."),
        ],
        core_summary="Optimizasyon, istatistiksel kalite, simülasyon, üretim planlama ve tedarik zinciri yönetimini tek sistem çerçevesinde birleştirir.",
        exam_plan=[
            ("Yöneylem ve Optimizasyon (%30)", "LP/MILP modelleme, duyarlılık ve yorumlama."),
            ("İstatistik ve Kalite (%25)", "Hipotez testi, SPC, Cp/Cpk ve DMAIC."),
            ("Üretim ve Tedarik Zinciri (%25)", "Tahmin, envanter, MRP ve çizelgeleme."),
            ("Simülasyon ve Ergonomi (%20)", "Kuyruk analizi, DES ve iş tasarımı."),
        ],
        portfolio=[
            ("Çözülmüş Optimizasyon Modeli", "Formülasyon, Python kodu ve duyarlılık analizi."),
            ("Değer Akış Haritası (VSM)", "Mevcut/gelecek durum ve darboğaz çözüm önerisi."),
            ("Simülasyon Stres Testi", "Kapasite ve envanter senaryolarının karşılaştırması."),
            ("DMAIC Vaka Raporu", "Önce/sonra metrikleri ve finansal kazanım özeti."),
        ],
    ),

    # ---------------- 8. HEALTH: CLINICAL / DENTISTRY / VET / NURSING / THERAPY ----------------
    "health_clinical": _make_profile(
        emoji="🩺",
        domain_label="Klinik Sağlık, Tanı, Tedavi ve Bakım Bilimleri",
        quote="“İyi uygulayıcı hastalığı tedavi eder; büyük uygulayıcı ise hastayı bütünüyle anlar ve korur.” — **William Osler**",
        principles=[
            ("Kanıta Dayalı Uygulama", "Klinik kararları güncel sistematik derlemeler, randomize çalışmalar ve ulusal/uluslararası kılavuzlara dayandırmak."),
            ("Hasta Güvenliği ve Biyoetik", "Önce zarar verme (primum non nocere), aydınlatılmış onam, mahremiyet ve enfeksiyon kontrolünü mutlak kılmak."),
            ("Multidisipliner Ekip Bakımı", "Tanı, tedavi, rehabilitasyon ve takip süreçlerinde hekim, hemşire, eczacı ve terapist eşgüdümü sağlamak."),
        ],
        glossary=[
            ("Anamnez", "Medical History", "Tanıya temel oluşturan sistematik şikayet, öykü ve risk faktörü sorgulaması."),
            ("Ayırıcı Tanı", "Differential Diagnosis", "Benzer semptomlara yol açan olasılıkların kanıt düzeyine göre sıralanması."),
            ("Homeostaz", "Homeostasis", "İç ortamın (pH, elektrolit, ısı, basınç) fizyolojik denge aralığında korunması."),
            ("Asepsi / Antisepsi", "Infection Control", "Patojen mikroorganizmaların ortam ve dokudan uzaklaştırılması protokolleri."),
            ("Biyoyararlanım", "Bioavailability", "Uygulanan etken maddenin değişmeden sistemik dolaşıma ulaşan oranı."),
            ("Vital Bulgular", "Vital Signs", "Nabız, kan basıncı, solunum sayısı, vücut sıcaklığı ve $\\mathrm{SpO}_2$ izlemi."),
            ("Triyaj", "Triage", "Aciliyet ve yaşam tehdidi önceliğine göre hasta sınıflandırması."),
            ("Prognoz", "Prognosis", "Hastalığın beklenen klinik seyri, iyileşme ve komplikasyon olasılığı."),
            ("Aydınlatılmış Onam", "Informed Consent", "Müdahalenin yarar, risk ve alternatiflerini kavrayan hastanın özgür irade onayı."),
            ("İzlem ve Rehabilitasyon", "Follow-Up & Rehab", "Akut faz sonrası fonksiyonel bağımsızlığın ve yaşam kalitesinin geri kazanımı."),
            ("Duyarlılık / Özgüllük", "Sensitivity / Specificity", "Tanı testinin gerçek hastaları ve gerçek sağlamları ayırt etme başarımı."),
            ("Multidisipliner Bakım", "Integrated Care", "Farklı sağlık mesleklerinin ortak bakım planıyla koordinasyonu."),
        ],
        conventions=[
            ("Terminoloji", "Uluslararası anatomik ve klinik terimlerde Latince/İngilizce Nomina Anatomica ve ICD-11 kodları kullanılır."),
            ("Kanıt Kaynakları", "Klinik iddialarda GRADE kanıt düzeyi, Cochrane derlemeleri ve PubMed/PMID atıfları belirtilir."),
            ("Kayıt Standartları", "Hasta değerlendirme notları SOAP (Subjektif, Objektif, Değerlendirme, Plan) yapısında tutulur."),
            ("Gizlilik ve Etik", "Vaka paylaşımlarında kimliksizleştirme (KVKK/HIPAA) ve etik kurul ilkelerine uyulur."),
        ],
        axioms=[
            ("Bayesyen Tanı Güncellemesi", "Test öncesi olasılık ve olabilirlik oranı (LR) ile hastalık olasılığını güncelleme.", "$$P(D\\mid T^+) = \\frac{P(T^+\\mid D)P(D)}{P(T^+)}$$"),
            ("Doz ve Klirens İlişkisi", "Kararlı durum plazma derişimi ve infüzyon hızı dengesi.", "$$C_{ss} = \\frac{R_0}{CL}$$"),
            ("Kanıt Düzeyi Hiyerarşisi", "Sistematik derleme > RKÇ > Kohort > Vaka-kontrol > Uzman görüşü."),
        ],
        syllabus=[
            ("1–2", "Anatomi, Fizyoloji ve Etik Temeller", "Sistemik yapı-işlev bütünlüğü, biyogüvenlik ve hasta iletişimi", "Anatomik/etik vaka özeti"),
            ("3–4", "Mikrobiyoloji, Hijyen ve Biyokimya", "Enfeksiyon zinciri, sterilizasyon, laboratuvar değerleri", "Asepsi uygulama kontrol listesi"),
            ("5–6", "Patofizyoloji ve Klinik Değerlendirme", "Hücresel hasar, enflamasyon, fizik muayene ve vital izlem", "SOAP değerlendirme formu"),
            ("7–8", "Farmakoloji ve Güvenli Uygulama", "İlaç grupları, etkileşimler, yan etki ve doz güvenliği", "Akılcı ilaç vaka çalışması"),
            ("9–10", "Çekirdek Klinik Protokoller", "Akut/kronik olgu yönetimi, algoritma ve komplikasyon önleme", "Klinik senaryo simülasyonu"),
            ("11–12", "Rehabilitasyon ve Koruyucu Sağlık", "Fonksiyonel değerlendirme, hasta eğitimi ve toplum sağlığı", "Bireyselleştirilmiş bakım planı"),
            ("13–14", "Acil Yaklaşım, Kalite ve Dokümantasyon", "Triyaj, temel yaşam desteği, hasta güvenliği ve kayıt", "OSCE klinik beceri değerlendirmesi"),
        ],
        mermaid="""flowchart TD
    A["Başvuru & Vital Bulgular"] --> B["Anamnez & Klinik Değerlendirme"]
    B --> C{"Acil Tehdit / Kırmızı Bayrak?"}
    C -->|"Evet"| D["Acil Stabilizasyon & Triyaj"]
    C -->|"Hayır"| E["Ayırıcı Tanı & Hedefe Yönelik Tetkik"]
    E --> F["Kanıta Dayalı Tedavi / Bakım Planı"]
    F --> G["İzlem, Hasta Eğitimi & Rehabilitasyon"]""",
        lab_title="Yapılandırılmış Klinik Olgu ve Protokol Uygulaması (SOAP Yaklaşımı)",
        lab_body="""- **S (Subjektif):** Başvuru yakınması, başlangıç zamanı, eşlik eden belirtiler, kronik hastalık/alerji ve ilaç öyküsü sistematik alınır.
- **O (Objektif):** Vital bulgular ($KB$, nabız, solunum, ateş, $\\mathrm{SpO}_2$), odaklı fizik muayene bulguları ve kritik laboratuvar/görüntüleme parametreleri kaydedilir.
- **A (Değerlendirme):** Kırmızı bayraklar dışlanır; olasılık sırasına göre en az 3 ayırıcı tanı ve gerekçeleri oluşturulur.
- **P (Plan):** Akut stabilizasyon, kanıta dayalı tedavi/bakım girişimleri, yan etki izlem parametreleri, hasta eğitimi ve kontrol randevusu tanımlanır.
- **Güvenlik Kontrolü:** Kimlik doğrulama, alerji kontrolü, el hijyeni (5 endikasyon) ve doğru doz/zaman/yol ilkesi her adımda doğrulanır.""",
        tracks=[
            ("Akut ve Yoğun Klinik Bakım", "Kritik hasta izlemi, erken uyarı skorları ve hızlı müdahale", "Simülasyonlu acil olgu portföyü"),
            ("Kronik Hastalık ve Rehabilitasyon", "Uzun dönem yönetim, uyum izlemi ve fonksiyonel iyileşme", "Çok disiplinli bakım protokolü"),
            ("Koruyucu ve Toplum Sağlığı", "Tarama programları, sağlık okuryazarlığı ve epidemiyoloji", "Toplum müdahale planı"),
            ("Klinik Kalite ve Sağlık Bilişimi", "Hasta güvenliği göstergeleri, elektronik kayıt ve karar destek", "Kalite iyileştirme denetimi"),
        ],
        research_methods=[
            ("Sistematik Derleme ve Meta-Analiz", "PRISMA protokolü ile çoklu klinik çalışma bulgularının sentezlenmesi."),
            ("Gözlemsel ve Klinik Araştırma Tasarımı", "Kohort, vaka-kontrol ve randomize kontrollü çalışma ilkeleri (CONSORT)."),
            ("Biyoistatistiksel Değerlendirme", "Güven aralığı, risk oranı (OR/RR), sağkalım (Kaplan–Meier) analizi."),
        ],
        open_problems=[
            "Antimikrobiyal dirençle mücadelede hızlı yatak başı tanı ve akılcı tedavi protokolleri",
            "Yaşlanan nüfusta çoklu hastalık (multimorbidite) ve polifarmasi yönetimi",
            "Klinik yapay zeka karar destek araçlarının güvenilir, yanlılıktan arınmış entegrasyonu",
        ],
        journals=[
            ("The New England Journal of Medicine (NEJM)", "Yüksek etkili klinik tıp ve sağlık araştırmaları"),
            ("The Lancet / BMJ", "Küresel sağlık, klinik kılavuz ve halk sağlığı"),
            ("JAMA (Journal of the American Medical Association)", "Klinik uygulama ve kanıt sentezi"),
            ("Cochrane Database of Systematic Reviews", "Kanıta dayalı tıp altın standardı"),
            ("Journal of Clinical Epidemiology", "Araştırma metodolojisi ve tanısal doğruluk"),
        ],
        standards=[
            ("Hasta Güvenliği & Kalite", "JCI / SAS (Sağlıkta Akreditasyon)", "JCI / TÜSKA", "Hastane ve klinik kalite güvenlik standartları."),
            ("Hastalık Sınıflandırma", "ICD-11 / ICF", "WHO", "Uluslararası tanı ve işlevsellik kodlama sistemleri."),
            ("Temel/İleri Yaşam Desteği", "BLS / ACLS / ERC", "AHA / ERC", "Resüsitasyon ve acil kardiyopulmoner müdahale."),
            ("Enfeksiyon Kontrolü", "WHO 5 Moments / CDC", "WHO / CDC", "El hijyeni ve hastane enfeksiyonlarını önleme."),
            ("Araştırma Etiği", "Helsinki Bildirgesi / GCP", "WMA / ICH", "İnsan gönüllüleri içeren araştırmalarda etik ilkeler."),
            ("Veri Gizliliği", "KVKK / HIPAA / HL7 FHIR", "KVKK / HL7", "Sağlık verilerinin güvenliği ve birlikte çalışabilirliği."),
        ],
        career=[
            ("Giriş (L3–L4)", "Klinik Uygulayıcı / Uzman Yardımcısı", "Standart bakım protokolleri, kayıt ve ekip koordinasyonu."),
            ("Kıdemli (L5)", "Kıdemli Uzman / Klinik Sorumlusu", "Karmaşık vaka yönetimi, eğitim ve kalite denetimi."),
            ("Lider (L6)", "Birim / Servis Koordinatörü", "Multidisipliner süreç tasarımı, kaynak ve risk yönetimi."),
            ("Akademik / İleri (L7+)", "Başuzman / Akademisyen / Direktör", "Klinik kılavuz geliştirme, araştırma ve politika liderliği."),
        ],
        textbooks=[
            ("J. Loscalzo, A. Fauci et al.", "Harrison's Principles of Internal Medicine", "Klinik muhakeme ve iç hastalıkları referansı."),
            ("V. Kumar, A. Abbas, J. Aster", "Robbins & Cotran Pathologic Basis of Disease", "Genel ve sistemik patoloji."),
            ("J. E. Hall", "Guyton and Hall Textbook of Medical Physiology", "İnsan fizyolojisi ve homeostaz."),
            ("B. G. Katzung", "Basic & Clinical Pharmacology", "Klinik farmakoloji ve ilaç güvenliği."),
        ],
        tools=[
            ("Literatür & Kanıt", "`PubMed`, `Cochrane Library`, `GRADEpro`, `Zotero`"),
            ("Veri & Biyoistatistik", "`R (epiR, survival)`, `Jamovi`, `SPSS`, `REDCap`"),
            ("Klinik Referans & Eğitim", "`WHO ICD-11`, `UpToDate`, `Anki`, `3D Organon/BioDigital`"),
        ],
        bridges=[
            ("tip_ve_saglik_bilimleri", "tip", "Temel klinik tanı ve patofizyoloji çerçevesi"),
            ("tip_ve_saglik_bilimleri", "eczacilik", "Farmakoterapi ve akılcı ilaç güvenliği"),
            ("fen_fakultesi", "molekuler_biyoloji_ve_genetik", "Hastalıkların moleküler ve genetik temelleri"),
            ("fen_fakultesi", "biyoistatistik", "Klinik araştırma tasarımı ve biyoistatistiksel çıkarım"),
        ],
        prereqs=[
            ("Temel Biyoloji ve Kimya", "Hücre yapısı, biyomoleküller ve fizyolojik temel."),
            ("Hijyen ve Biyogüvenlik", "Enfeksiyon önleme, kişisel koruyucu donanım (KKD) ve atık yönetimi."),
            ("Etik ve İletişim", "Hasta mahremiyeti, empatik iletişim ve ekip çalışması."),
            ("İngilizce Okuma", "PubMed özetlerini ve uluslararası kılavuzları takip edebilme."),
        ],
        core_summary="Temel sağlık bilimleri, enfeksiyon kontrolü, klinik muhakeme, farmakolojik güvenlik ve hasta odaklı bakım uygulamalarını birleştirir.",
        exam_plan=[
            ("Temel Sağlık & Patofizyoloji (%25)", "Anatomi, fizyoloji ve hastalık mekanizmaları."),
            ("Klinik Değerlendirme ve Protokol (%30)", "Vital izlem, ayırıcı tanı ve vaka yönetimi."),
            ("Güvenlik, Farmakoloji ve Hijyen (%25)", "İlaç güvenliği, asepsi ve acil müdahale."),
            ("Etik, İletişim ve Kanıt (%20)", "Aydınlatılmış onam, SOAP kayıt ve kanıta dayalı karar."),
        ],
        portfolio=[
            ("Yapılandırılmış SOAP Vaka Dosyaları", "Kimliksizleştirilmiş değerlendirme ve bakım planı örnekleri."),
            ("Klinik Beceri (OSCE) Kontrol Listesi", "Asepsi, vital izlem ve iletişim yeterlilik kanıtı."),
            ("Kanıt Sentezi / Literatür Özeti", "En az 5 güncel makalelik klinik uygulama analizi."),
            ("Hasta Eğitim Materyali", "Anlaşılır, görsel ve güvenli bilgilendirme broşürü."),
        ],
    ),

    # ---------------- 9. HEALTH: PHARMA / MOLECULAR / BIOINFO / BIOTECH ----------------
    "health_bio": _make_profile(
        emoji="🧬",
        domain_label="Moleküler Bilimler, Eczacılık ve Biyoteknoloji",
        quote="“Yaşam, moleküler bilginin termodinamik ve evrimsel zaman içinde ustaca orkestrasyonudur.” — **Francis Crick**",
        principles=[
            ("Merkezi Doğma ve Çoklu-Omik Bütünlük", "Genom, transkriptom, proteom ve metabolom katmanlarını birlikte çözümlemek."),
            ("Doz, Hedef ve Seçicilik", "Terapötik pencereyi farmakokinetik (ADME) ve hedef özgüllüğüyle en üst düzeye çıkarmak."),
            ("Biyoetik ve Tekrarlanabilirlik", "Veri bütünlüğü, biyogüvenlik düzeyi (BSL) ve iyi laboratuvar uygulamalarına (GLP) tam uyum."),
        ],
        glossary=[
            ("Farmakokinetik (ADME)", "Pharmacokinetics", "Emilim, dağılım, metabolizma ve atılım süreçlerinin nicel analizi."),
            ("Farmakodinamik", "Pharmacodynamics", "İlacın hedef reseptör üzerindeki etki ve doz-yanıt mekanizması."),
            ("Terapötik İndeks", "Therapeutic Index", "Toksik doz ile etkin doz arasındaki güvenlik oranı ($LD_{50}/ED_{50}$)."),
            ("CRISPR-Cas9", "Gene Editing", "Hedefli genom düzenleme sağlayan RNA güdümlü endonükleaz sistemi."),
            ("qPCR / RT-PCR", "Quantitative PCR", "Nükleik asit miktarını gerçek zamanlı amplifikasyonla ölçen yöntem."),
            ("NGS", "Next-Generation Sequencing", "Yüksek verimli DNA/RNA dizileme ve varyant keşif platformu."),
            ("Protein Katlanması", "Protein Folding", "Amino asit dizisinden üç boyutlu işlevsel konformasyonun oluşumu."),
            ("Biyoyararlanım", "Bioavailability", "Etken maddenin sistemik dolaşıma geçen aktif yüzdesi."),
            ("Stabilite & Formülasyon", "Formulation", "Etken maddenin raf ömrü ve biyoyararlanımını koruyan taşıyıcı tasarım."),
            ("Biyogüvenlik (BSL)", "Biosafety Level", "Biyolojik ajanların risk grubuna göre laboratuvar yalıtım standardı."),
            ("Biyobelirteç", "Biomarker", "Hastalık varlığı, seyri veya tedavi yanıtını yansıtan ölçülebilir gösterge."),
            ("GLP / GMP", "Quality Standards", "İyi laboratuvar ve iyi üretim uygulamaları düzenlemeleri."),
        ],
        conventions=[
            ("Gen ve Protein Notasyonu", "İnsan genleri *İTALİK BÜYÜK* (*BRCA1*), proteinleri düz büyük (BRCA1) yazılır."),
            ("Birim ve Konsantrasyon", "Çözelti ve doz hesaplarında molarite (M, mM, µM, nM) ve mg/kg kullanılır."),
            ("Sekans ve Veri Paylaşımı", "Dizileme verileri GenBank/NCBI/EBI accession numaralarıyla izlenebilir tutulur."),
            ("Kılavuz Uyumu", "İlaç geliştirme ve analizlerde ICH, EMA, FDA ve TİTCK kılavuzları esas alınır."),
        ],
        axioms=[
            ("Michaelis–Menten Kinetiği", "Enzimatik tepkime hızı ve substrat derişimi ilişkisi.", "$$v = \\frac{V_{\\max}[S]}{K_m + [S]}$$"),
            ("Henderson–Hasselbalch", "İlaç iyonizasyonu ve emilim davranışının pH/$pK_a$ dengesi.", "$$\\mathrm{pH} = \\mathrm{p}K_a + \\log\\left(\\frac{[A^-]}{[HA]}\\right)$$"),
            ("Yarı Ömür ve Eliminasyon", "Birinci derece kinetikte plazma yarı ömrü.", "$$t_{1/2} = \\frac{0.693 \\cdot V_d}{CL}$$"),
        ],
        syllabus=[
            ("1–2", "Biyomoleküller ve Biyogüvenlik", "Proteinler, nükleik asitler, pipetleme, çözelti hazırlama", "Tampon ve molarite hesabı"),
            ("3–4", "Hücre Biyolojisi ve Genetik", "Gen ekspresyonu, sinyal iletimi, hücre döngüsü ve mutasyon", "PCR / jel elektroforez planı"),
            ("5–6", "Analitik Yöntemler ve Enstrümantasyon", "HPLC, UV-Vis, kütle spektrometrisi, ELISA", "Kalibrasyon ve validasyon raporu"),
            ("7–8", "Farmakoloji / Moleküler Mekanizmalar", "Reseptörler, ADME, ilaç-ilaç etkileşimleri, enzim kinetiği", "Doz-yanıt eğrisi analizi"),
            ("9–10", "Genomik, Biyoinformatik ve Çoklu-Omik", "Hizalama, diferansiyel ekspresyon, yapısal modelleme", "RNA-seq / hizalama boru hattı"),
            ("11–12", "Formülasyon, Biyoproses ve Nanotaşıyıcılar", "Salım sistemleri, stabilite testi, steril üretim", "Preformülasyon tasarım dosyası"),
            ("13–14", "Düzenleyici Bilim, GLP/GMP ve Biyoetik", "Klinik fazlar (I–IV), ruhsatlandırma ve patent", "Kalite ve ruhsat yol haritası"),
        ],
        mermaid="""flowchart LR
    A["Hedef Keşfi & Omik Analiz"] --> B["Moleküler Tasarım / Tarama"]
    B --> C["In-Vitro / Analitik Validasyon"]
    C --> D["Formülasyon & PK/PD Modeli"]
    D --> E["Preklinik & Klinik Fazlar"]
    E -->|"Ruhsat & Farmakovijilans"| A""",
        lab_title="Çalıştırılabilir Python Laboratuvarı: Michaelis–Menten ve Tek Bölmeli PK Simülasyonu",
        lab_body="""```python
import math

def mm_velocity(s: float, vmax: float, km: float) -> float:
    return (vmax * s) / (km + s)

def pk_conc(dose_mg: float, vd_l: float, ke_per_h: float, t_h: float) -> float:
    return (dose_mg / vd_l) * math.exp(-ke_per_h * t_h)

if __name__ == "__main__":
    print(f"V([S]=Km): {mm_velocity(5.0, 100.0, 5.0):.1f} µmol/min")
    t_half = math.log(2) / 0.12
    print(f"Yarı ömür t1/2: {t_half:.2f} saat | t=6s derişim: {pk_conc(500, 40, 0.12, 6):.2f} mg/L")
```""",
        tracks=[
            ("İlaç Keşfi ve PK/PD", "Hesaplamalı bağlanma (docking), QSAR ve farmakokinetik", "ADME/PK simülasyon raporu"),
            ("Genomik ve Hesaplamalı Biyoloji", "NGS varyant analizi, tek hücre transkriptomik", "Tekrarlanabilir omik boru hattı"),
            ("Formülasyon ve Biyofarmasötikler", "Lipid nanopartikül, biyobenzerler ve stabilite", "Steril/hedefli taşıyıcı tasarımı"),
            ("Ruhsatlandırma ve Kalite Güvence", "GLP/GMP denetimi, ICH kılavuzları ve farmakovijilans", "CTD modül özeti"),
        ],
        research_methods=[
            ("Analitik Yöntem Validasyonu", "Doğruluk, keskinlik, seçicilik, LOD/LOQ (ICH Q2) belirleme."),
            ("Hesaplamalı Moleküler Modelleme", "Protein yapı tahmini (AlphaFold) ve moleküler dinamik/docking."),
            ("Fonksiyonel Doğrulama Deneyleri", "Gen baskılama/aşırı ekspresyon ve sitotoksisite (MTT) testleri."),
        ],
        open_problems=[
            "İlaç keşfinde preklinik toksisitenin erken ve yüksek doğrulukla tahmini",
            "Tek hücre ve uzamsal omik verilerinin klinik karara dönüştürülmesi",
            "Kişiselleştirilmiş genom düzenleme tedavilerinde güvenli teslimat (delivery)",
        ],
        journals=[
            ("Nature Biotechnology / Nature Medicine", "Biyoteknoloji ve translasyonel araştırma zirvesi"),
            ("Cell / Molecular Cell", "Moleküler biyoloji ve hücresel mekanizmalar"),
            ("Journal of Medicinal Chemistry", "İlaç tasarımı ve yapı-aktivite ilişkileri"),
            ("Bioinformatics (Oxford)", "Hesaplamalı biyoloji ve algoritma geliştirme"),
            ("Advanced Drug Delivery Reviews", "Hedefli taşıyıcı sistemler ve formülasyon"),
        ],
        standards=[
            ("İyi Laboratuvar / Üretim", "GLP / GMP (EU Annex 1)", "OECD / EMA", "Laboratuvar veri bütünlüğü ve steril ilaç üretimi."),
            ("Analitik Validasyon", "ICH Q2(R2) / Q8–Q10", "ICH", "Kalite odaklı tasarım (QbD) ve yöntem doğrulama."),
            ("Biyogüvenlik", "WHO Lab Biosafety Manual", "WHO", "BSL-1..4 yalıtım ve biyorisk yönetimi."),
            ("Ulusal Ruhsatlandırma", "TİTCK / EMA / FDA", "Düzenleyici Otoriteler", "İlaç, aşı ve tıbbi ürün ruhsat süreçleri."),
            ("Klinik Araştırma", "ICH-GCP (E6)", "ICH", "İyi klinik uygulamalar standardı."),
            ("Kalite Akreditasyonu", "ISO/IEC 17025 / ISO 13485", "ISO", "Test laboratuvarı ve tanı cihazı kalite sistemi."),
        ],
        career=[
            ("Giriş (L3–L4)", "Ar-Ge / QC / Biyoinformatik Uzmanı", "Rutin analiz, protokol yürütme ve veri doğrulama."),
            ("Kıdemli (L5)", "Senior Scientist / Formulation Lead", "Deney tasarımı, validasyon ve klinik öncesi geliştirme."),
            ("Kurmay (L6)", "QA / Regulatory Affairs Manager", "Ruhsat dosyaları, denetim ve ürün yaşam döngüsü."),
            ("Üst Düzey (L7+)", "Principal Scientist / CSO", "Yeni nesil biyoterapötik ve platform liderliği."),
        ],
        textbooks=[
            ("D. L. Nelson & M. M. Cox", "Lehninger Principles of Biochemistry", "Biyokimya ve metabolizma kanonu."),
            ("B. Alberts et al.", "Molecular Biology of the Cell", "Hücre ve moleküler genetik başyapıtı."),
            ("M. E. Aulton & K. M. G. Taylor", "Aulton's Pharmaceutics", "İlaç şekilleri ve formülasyon bilimi."),
            ("L. L. Brunton", "Goodman & Gilman's Pharmacology", "Farmakokinetik ve farmakodinamik standardı."),
        ],
        tools=[
            ("Biyoinformatik", "`Biopython`, `Bioconductor (R)`, `BLAST`, `Scanpy`, `Nextflow`"),
            ("Yapısal & Kimya", "`PyMOL`, `ChimeraX`, `RDKit`, `AutoDock Vina`, `AlphaFold DB`"),
            ("Laboratuvar & İstatistik", "`GraphPad/R`, `ImageJ`, `Zotero`, `Benchling`"),
        ],
        bridges=[
            ("tip_ve_saglik_bilimleri", "eczacilik", "Farmakokinetik, formülasyon ve ilaç güvenliği"),
            ("fen_fakultesi", "molekuler_biyoloji_ve_genetik", "Genomik, CRISPR ve hücresel mekanizmalar"),
            ("disiplinlerarasi_alanlar", "biyoinformatik", "Hesaplamalı biyoloji ve çoklu-omik boru hatları"),
            ("fen_fakultesi", "kimya", "Organik, analitik ve fizikokimya temelleri"),
        ],
        prereqs=[
            ("Genel Kimya ve Biyoloji", "Asit-baz dengesi, organik fonksiyonel gruplar ve hücre yapısı."),
            ("Laboratuvar Disiplini", "Steril çalışma, çözelti hazırlama ve laboratuvar defteri tutma."),
            ("Temel İstatistik", "Standart sapma, ANOVA ve regresyon doğrulaması."),
            ("Temel Betik Yazımı", "Veri işleme ve grafikleme için Python veya R."),
        ],
        core_summary="Moleküler genetik, analitik kimya, farmakokinetik, biyoinformatik ve kalite-düzenleme standartlarını bütünleştirir.",
        exam_plan=[
            ("Biyokimya ve Moleküler Temeller (%30)", "Biyomoleküller, gen ifadesi ve enzim kinetiği."),
            ("Analitik ve Formülasyon (%25)", "HPLC/MS, validasyon ve taşıyıcı sistemler."),
            ("PK/PD ve Farmakoloji (%25)", "ADME, yarı ömür, doz ve güvenlik."),
            ("Kalite, Biyoetik ve Düzenleme (%20)", "GLP/GMP, ICH ve klinik faz süreçleri."),
        ],
        portfolio=[
            ("Deney ve Validasyon Raporu", "Ham verili kalibrasyon, LOD/LOQ ve istatistiksel analiz."),
            ("PK/PD veya Enzim Kinetik Defteri", "Tekrarlanabilir Python/R simülasyon çıktısı."),
            ("Biyoinformatik Analiz Örneği", "Sekans/ekspresyon verisi ve görselleştirme."),
            ("Kalite & Biyogüvenlik SOP'si", "Adım adım standart işletim prosedürü."),
        ],
    ),

    # ---------------- 10. BASIC SCIENCES: MATH / STATS / ACTUARIAL ----------------
    "sci_math": _make_profile(
        emoji="📐",
        domain_label="Matematik, İstatistik, Olasılık ve Aktüerya Bilimleri",
        quote="“Matematik, doğanın yazıldığı evrensel dildir; kesinlik onun grameridir.” — **Galileo Galilei**",
        principles=[
            ("Aksiyomatik Kesinlik ve İspat", "Her önermenin tanımlı aksiyomlardan mantıksal adımlarla türetilmesi ve karşı örnek disiplini."),
            ("Soyutlama ve Yapısal Genelleme", "Somut problemleri vektör uzayları, gruplar veya olasılık uzayları olarak modellemek."),
            ("Belirsizliğin Nicel Yönetimi", "Rastgeleliği dağılımlar, asimptotik teoremler ve güvenilir kestiricilerle ölçmek."),
        ],
        glossary=[
            ("Doğrudan / Çelişkiyle İspat", "Proof Techniques", "Önermenin aksiyomlardan dedüksiyon veya olumsuzun çürütülmesiyle gösterilmesi."),
            ("Özdeğer ve Özvektör", "Eigenvalues & Eigenvectors", "Doğrusal dönüşüm altında yalnızca ölçeklenen yön ve katsayıları ($Av = \\lambda v$)."),
            ("Yakınsama", "Convergence", "Dizi, seri veya olasılık değişkeninin limit davranışının kesin tanımı."),
            ("Büyük Sayılar Yasası", "LLN", "Örneklem ortalamasının beklenen değere yakınsamasını garanti eden teorem."),
            ("Merkezi Limit Teoremi", "CLT", "Bağımsız özdeş dağılımlı toplamların normalize edilmiş limitinin normal dağılıma gitmesi."),
            ("Maksimum Olabilirlik", "MLE", "Gözlenen verinin olasılığını en yüksek kılan parametre kestirimi."),
            ("Bayes Teoremi", "Bayes' Theorem", "Önsel inancın yeni veri ışığında sonsal olasılığa güncellenmesi."),
            ("Kompaktlık", "Compactness", "Kapalı ve sınırlı olma özelliğinin topolojik/analitik genellemesi."),
            ("Hipotez Testi & Güç", "Hypothesis Testing", "Tip I ($\\alpha$) ve Tip II ($\\beta$) hata dengesi altında karar kuralı."),
            ("Martingal", "Martingale", "Geçmiş bilgiye koşullu beklenen gelecek değeri bugünkü değere eşit süreç."),
            ("Kuyruk Riski (VaR/CVaR)", "Tail Risk", "Ekstrem kayıp olasılıklarını ölçen aktüeryal ve finansal risk metrikleri."),
            ("İzomorfi", "Isomorphism", "İki cebirsel veya topolojik yapının tüm işlemlerini koruyan birebir eşleşme."),
        ],
        conventions=[
            ("İspat Yapısı", "Tanım → Lemma → Teorem → İspat ($\\square$) → Sonuç hiyerarşisi izlenir."),
            ("Niceleyiciler", "Evrensel ($\\forall$), varoluşsal ($\\exists$), gerektirme ($\\Rightarrow$) ve ancak ve ancak ($\\Leftrightarrow$) titizlikle kullanılır."),
            ("İstatistiksel Raporlama", "Tahminlerde nokta değeri, standart hata, %95 güven aralığı ve etki büyüklüğü birlikte sunulur."),
            ("Dizgi", "Tüm sembolik ifadeler LaTeX/KaTeX standartlarında (amsmath/amssymb) yazılır."),
        ],
        axioms=[
            ("Bayes Güncelleme Kuralı", "Sonsal olasılık yoğunluğu.", "$$p(\\theta \\mid x) = \\frac{p(x \\mid \\theta) p(\\theta)}{\\int p(x \\mid \\theta') p(\\theta')\\,d\\theta'}$$"),
            ("Cauchy–Schwarz Eşitsizliği", "İç çarpım uzaylarında temel üst sınır.", "$$|\\langle u, v \\rangle| \\le \\|u\\| \\cdot \\|v\\|$$"),
            ("Cramér–Rao Alt Sınırı", "Yansız bir kestiricinin ulaşabileceği minimum varyans.", "$$\\mathrm{Var}(\\hat{\\theta}) \\ge \\frac{1}{I(\\theta)}$$"),
        ],
        syllabus=[
            ("1–2", "Mantık, Kümeler ve İspat Teknikleri", "Tümevarım, bağıntılar, sayılabilirlik ve temel cebir", "İspat portföyü"),
            ("3–4", "Analiz ve Lineer Cebir", "Limit, süreklilik, vektör uzayları, özdeğer ve SVD", "Matris ayrışım uygulaması"),
            ("5–6", "Olasılık ve Rastgele Değişkenler", "Koşullu olasılık, dağılım aileleri, moment üreten fonksiyonlar", "Monte Carlo simülasyonu"),
            ("7–8", "İstatistiksel Çıkarım", "MLE, yöntemler, hipotez testleri, güven aralıkları, ANOVA", "Hipotez ve etki analizi raporu"),
            ("9–10", "Regresyon ve Çok Değişkenli Analiz", "OLS, GLM, temel bileşenler (PCA) ve düzenlileştirme", "Tahminleme ve tanı grafikleri"),
            ("11–12", "Stokastik Süreçler ve Zaman Serileri", "Markov zincirleri, Poisson, ARIMA ve sağkalım analizi", "Zaman serisi / risk modeli"),
            ("13–14", "Optimizasyon ve Sayısal Yöntemler", "Dışbükey analiz, Newton-Raphson, gradyan inişi ve hesaplama", "Tekrarlanabilir R/Python raporu"),
        ],
        mermaid="""flowchart LR
    A["Problem Tanımı & Aksiyom"] --> B["Matematiksel / Olasılıksal Model"]
    B --> C["Teorem / İspat veya Kestirim"]
    C --> D["Sayısal Simülasyon & Veri Testi"]
    D --> E["Duyarlılık & Varsayım Kontrolü"]
    E -->|"Model İyileştirme"| B""",
        lab_title="Çalıştırılabilir Python Laboratuvarı: Merkezi Limit Teoremi ve Güven Aralığı Simülasyonu",
        lab_body="""```python
import random, math

def simulate_clt(n_samples: int = 2000, sample_size: int = 40) -> tuple[float, float]:
    random.seed(42)
    means = [sum(random.random() for _ in range(sample_size)) / sample_size for _ in range(n_samples)]
    mu = sum(means) / len(means)
    var = sum((m - mu) ** 2 for m in means) / len(means)
    return mu, math.sqrt(var)

if __name__ == "__main__":
    mu, sd = simulate_clt()
    theoretical_sd = math.sqrt((1.0 / 12.0) / 40.0)
    print(f"Simüle ortalama: {mu:.4f} (Kuramsal: 0.5000)")
    print(f"Simüle SS: {sd:.4f} (Kuramsal: {theoretical_sd:.4f})")
```""",
        tracks=[
            ("Soyut ve Uygulamalı Matematik", "Kısmi diferansiyel denklemler, topoloji ve kriptografi", "Teorem/sayısal çözücü çalışması"),
            ("İstatistiksel Modelleme & Veri Bilimi", "Bayesyen çıkarım, nedensel analiz ve yüksek boyutlu veri", "Yayın kalitesinde analiz defteri"),
            ("Aktüerya ve Kantitatif Risk", "Hayat/hayat dışı sigorta, VaR/CVaR ve rezerv modelleme", "Solvency uyumlu risk raporu"),
            ("Optimizasyon & Sayısal Analiz", "Dışbükey optimizasyon, FEM/FDM ve bilimsel hesaplama", "Yakınsama analizi kodu"),
        ],
        research_methods=[
            ("Aksiyomatik Teorem Geliştirme", "Yeni yapıların varlık, teklik ve kararlılık ispatları."),
            ("Monte Carlo ve Bootstrap", "Analitik kapalı biçimi olmayan dağılımların sayısal tahmini."),
            ("Çapraz Doğrulama ve Model Seçimi", "AIC, BIC ve örneklem dışı kestirim hatasıyla karşılaştırma."),
        ],
        open_problems=[
            "Yüksek boyutlu istatistikte az örneklemli ve dayanıklı kestirim sınırları",
            "Nedensel çıkarım ile makine öğrenmesi tahminlerinin biçimsel birleştirilmesi",
            "Ekstrem iklim ve finans olaylarının ağır kuyruklu (heavy-tailed) risk modellemesi",
        ],
        journals=[
            ("Annals of Mathematics / Inventiones", "Temel matematik zirve yayınları"),
            ("Journal of the American Statistical Association (JASA)", "İstatistiksel kuram ve uygulama amirali"),
            ("Annals of Statistics / Biometrika", "Kuratik ve biyoistatistiksel çıkarım"),
            ("SIAM Review / SIAM Journal on Applied Math", "Uygulamalı matematik ve modelleme"),
            ("ASTIN Bulletin / Insurance: Math & Economics", "Aktüerya ve risk teorisi"),
        ],
        standards=[
            ("İstatistiksel Kalite", "ASA Ethical Guidelines", "ASA", "Şeffaf veri, $p$-değeri disiplini ve raporlama."),
            ("Finansal/Sigorta Riski", "Solvency II / IFRS 17", "EIOPA / IASB", "Aktüeryal sermaye yeterliliği ve rezerv muhasebesi."),
            ("Veri Tekrarlanabilirliği", "FAIR Veri İlkeleri", "Force11", "Bulunabilir, erişilebilir, birlikte çalışabilir veri."),
            ("Aktüeryal Yeterlilik", "SEG Aktüerya / SOA / IFoA", "SEG / SOA", "Profesyonel aktüer sınav ve lisanslama yolları."),
            ("Kriptografik Standart", "NIST FIPS / PQC", "NIST", "Sayı teorisine dayalı güvenlik standartları."),
            ("Bilimsel Yazım", "LaTeX / BibTeX Standardı", "AMS", "Hakemli matematiksel yayın dizgisi."),
        ],
        career=[
            ("Giriş (L3–L4)", "Veri Analisti / Aktüer Yardımcısı", "Dağılım analizi, raporlama ve temel model kurulumu."),
            ("Kıdemli (L5)", "Senior Statistician / Quant / Actuary", "Tahmin ve risk modelleri, deney tasarımı ve validasyon."),
            ("Kurmay (L6)", "Principal Data Scientist / Chief Actuary", "Stratejik risk bütçeleri ve model yönetişimi."),
            ("Akademik (L7+)", "Araştırmacı / Profesör / Fellow", "Kuramsal atılımlar ve yeni metodoloji üretimi."),
        ],
        textbooks=[
            ("G. Strang", "Introduction to Linear Algebra", "Doğrusal cebirin sezgisel ve uygulamalı kanonu."),
            ("W. Rudin", "Principles of Mathematical Analysis", "Kesin analiz ve ispat disiplini."),
            ("G. Casella & R. L. Berger", "Statistical Inference", "Matematiksel istatistik temel eseri."),
            ("S. Ross", "Introduction to Probability Models", "Olasılık ve stokastik süreçler."),
        ],
        tools=[
            ("Hesaplama & İstatistik", "`Python (NumPy/SciPy/SymPy/PyMC)`, `R (tidyverse/Stan)`, `Julia`"),
            ("Dizgi & Notasyon", "`LaTeX`, `Quarto`, `JupyterLab`, `Typst`"),
            ("Biçimsel & Sayısal", "`SageMath`, `Lean 4`, `Octave`, `SQL`"),
        ],
        bridges=[
            ("fen_fakultesi", "matematik", "Pür analiz, cebir ve topoloji çekirdeği"),
            ("muhendislik_fakultesi", "yapay_zeka_ve_veri_muhendisligi", "Olasılıksal öğrenme ve optimizasyon"),
            ("iktisadi_ve_idari_bilimler_fakultesi", "iktisat", "Ekonometri, oyun teorisi ve karar modelleri"),
            ("fen_fakultesi", "fizik", "Matematiksel fizik ve diferansiyel geometri"),
        ],
        prereqs=[
            ("Temel Cebir ve Fonksiyonlar", "Eşitsizlikler, diziler, trigonometri ve grafik okuma."),
            ("İspat Okuryazarlığı", "Mantıksal çıkarım ve karşı örnek arayışı."),
            ("Betik Yazımı", "Python veya R ile vektörleştirilmiş hesaplama."),
            ("Akademik Dizgi", "Temel Markdown ve LaTeX matematik notasyonu."),
        ],
        core_summary="Aksiyomatik ispat, lineer cebir, olasılık, istatistiksel çıkarım, stokastik modelleme ve sayısal hesaplamayı bütünleştirir.",
        exam_plan=[
            ("Analiz ve Lineer Cebir (%30)", "Limit, matris ayrışımı, türev ve yakınsama."),
            ("Olasılık ve Stokastik (%25)", "Dağılımlar, koşullu beklenti ve limit teoremleri."),
            ("İstatistiksel Çıkarım (%25)", "MLE, hipotez testleri ve regresyon tanısı."),
            ("Modelleme ve Uygulama (%20)", "Simülasyon, risk/aktüerya ve optimizasyon."),
        ],
        portfolio=[
            ("Biçimsel İspat Defteri", "Seçili teoremlerin eksiksiz ve temiz LaTeX ispatları."),
            ("Simülasyon ve Çıkarım Raporu", "Monte Carlo, güven aralığı ve varsayım testleri."),
            ("Uygulamalı Veri/Risk Modeli", "Tahmin performansı ve artık analizi içeren proje."),
            ("Tekrarlanabilir R/Python Deposu", "Sabit tohumlu, belgelenmiş kod paketi."),
        ],
    ),

    # ---------------- 11. BASIC SCIENCES: PHYSICS / CHEM / BIO / EARTH ----------------
    "sci_nat": _make_profile(
        emoji="🧪",
        domain_label="Doğa Bilimleri, Fizik, Kimya, Biyoloji ve Yer/Deniz Sistemleri",
        quote="“Doğa yalnızca en sade ve en derin yasalarla konuşur; deney ise tek hakemdir.” — **Richard Feynman**",
        principles=[
            ("Gözlem, Hipotez ve Yanlışlanabilirlik", "Kuramsal modelleri deneysel ve gözlemsel verilerle sınayarak revize etmek."),
            ("Ölçekler Arası Bağlantı", "Atomik/moleküler etkileşimleri makroskobik sistem ve ekosistem davranışına bağlamak."),
            ("Ölçüm Belirsizliği ve Hata Yayılımı", "Her sayısal bulguyu sistematik/rastgele hata payı ve anlamlı basamak disipliniyle sunmak."),
        ],
        glossary=[
            ("Deneysel Belirsizlik", "Uncertainty", "Ölçüm sonucunun etrafındaki istatistiksel ve aletsel güven aralığı."),
            ("Korunum Yasası", "Conservation Law", "Yalıtılmış sistemde enerji, momentum, yük veya kütlenin sabitliği."),
            ("Denge Durumu", "Equilibrium", "Net kuvvet, kimyasal potansiyel veya ekosistem akışlarının dengelendiği hal."),
            ("Spektrum", "Spectrum", "Enerji, dalga boyu veya frekans dağılımı üzerinden madde/olay kimliği."),
            ("Örnekleme Tasarımı", "Sampling Design", "Arazi veya laboratuvarda yanlılıktan arınmış temsili veri toplama planı."),
            ("Katalizör / Enzim", "Catalyst", "Tüketilmeden aktivasyon enerjisini düşürerek süreci hızlandıran etken."),
            ("Biyoçeşitlilik", "Biodiversity", "Genetik, tür ve ekosistem düzeyindeki doğal çeşitlilik ölçütü."),
            ("Tektonik / Stratigrafi", "Geology Core", "Yer kabuğu hareketleri ve tabakalanma kronolojisi."),
            ("Faz Geçişi", "Phase Transition", "Kritik sıcaklık/basınç altında maddenin yapısal durum değişimi."),
            ("Kalibrasyon", "Calibration", "Ölçüm cihazının izlenebilir referans standardına göre doğrulanması."),
            ("İzotop Analizi", "Isotope Dating", "Radyoaktif/kararlı izotop oranlarıyla yaş ve köken belirleme."),
            ("Biyogeo-Kimyasal Döngü", "Biogeochemical Cycle", "Karbon, azot ve suyun atmosfer, hidrosfer ve biyosfer arasındaki akışı."),
        ],
        conventions=[
            ("SI ve Anlamlı Basamak", "Tüm fiziksel/kimyasal değerler belirsizlikleri ve SI birimleriyle ($\\pm \\Delta x$) raporlanır."),
            ("Numune İzlenebilirliği", "Arazi ve laboratuvar örnekleri tarih, koordinat ve saklama koşuluyla etiketlenir."),
            ("Tür Adlandırması", "Biyolojik türler binominal Latince adlandırmaya göre (*italik*) yazılır."),
            ("Kaynak ve Veri", "Ham veri ve analiz betikleri açık erişimli depolarda DOI ile arşivlenir."),
        ],
        axioms=[
            ("Enerji ve Termodinamik", "Kapalı sistemde iç enerji değişimi ve serbest enerji yönelimi.", "$$\\Delta G = \\Delta H - T\\Delta S$$"),
            ("Dalga–Frekans Bağıntısı", "Elektromanyetik ve mekanik dalgalarda yayılım yasası.", "$$v = \\lambda f, \\quad E = h f$$"),
            ("Üstel Bozunma / Büyüme", "Birinci derece süreç ve radyoaktif yaş tayini.", "$$N(t) = N_0 e^{-\\lambda t}$$"),
        ],
        syllabus=[
            ("1–2", "Bilimsel Yöntem ve Laboratuvar Güvenliği", "Ölçüm, hata yayılımı, kalibrasyon ve veri kaydı", "Belirsizlik analizi deneyi"),
            ("3–4", "Temel Kuram ve Matematiksel Modeller", "Mekanik/yapısal temeller, denge ve diferansiyel modeller", "Kavramsal model raporu"),
            ("5–6", "Yapı, Bileşim ve Etkileşim", "Spektroskopi, mikroskopi, kimyasal/jeolojik/biyolojik analiz", "Numune karakterizasyon dosyası"),
            ("7–8", "Dinamik Süreçler ve Akışlar", "Kinetik, dalga/alan, ekosistem veya yer dinamiği", "Zaman serisi gözlem analizi"),
            ("9–10", "Arazi / Gözlem / Deney Metodolojisi", "Örnekleme planı, saha ölçümü, kontrol grupları", "Arazi veya laboratuvar raporu"),
            ("11–12", "Veri Analizi ve Sayısal Modelleme", "İstatistiksel testler, görselleştirme ve simülasyon", "Python/R veri analizi defteri"),
            ("13–14", "Sentez, Sürdürülebilirlik ve Bilim Etiği", "Çevresel etki, restorasyon ve bilimsel yayın hazırlığı", "Bilimsel poster ve makale taslağı"),
        ],
        mermaid="""flowchart LR
    A["Doğa Gözlemi & Soru"] --> B["Yanlışlanabilir Hipotez"]
    B --> C["Kontrollü Deney / Saha Ölçümü"]
    C --> D["İstatistiksel & Hata Analizi"]
    D --> E["Model Doğrulama / Revizyon"]
    E -->|"Yeni Öngörü"| A""",
        lab_title="Çalıştırılabilir Python Laboratuvarı: Radyoaktif Bozunma ve Hata Yayılımı",
        lab_body="""```python
import math

def decay_age(n_over_n0: float, half_life: float) -> float:
    lam = math.log(2.0) / half_life
    return -math.log(n_over_n0) / lam

def relative_error_product(rel_errors: list[float]) -> float:
    return math.sqrt(sum(e ** 2 for e in rel_errors))

if __name__ == "__main__":
    print(f"C-14 örnek yaşı (%60 kalan): {decay_age(0.60, 5730.0):.0f} yıl")
    print(f"Çarpım toplam bağıl belirsizlik: {relative_error_product([0.02, 0.03, 0.015]):.2%}")
```""",
        tracks=[
            ("Deneysel & Analitik Bilim", "İleri enstrümantasyon, spektroskopi ve hassas ölçüm", "Kalibre edilmiş deney protokolü"),
            ("Saha, Ekoloji & Koruma", "Habitat izleme, restorasyon ve çevresel risk değerlendirme", "Arazi envanteri ve yönetim planı"),
            ("Kuramsal & Hesaplamalı Modelleme", "Sayısal simülasyon, diferansiyel modeller ve veri bilimi", "Açık kaynak simülasyon paketi"),
            ("Bilim İletişimi & Politika", "Bilimsel veri sentezi, raporlama ve doğa politikası", "Kanıt temelli politika özeti"),
        ],
        research_methods=[
            ("Kontrollü Laboratuvar Deneyi", "Kör/kontrol gruplu tekrarlı ölçüm ve sistematik hata ayıklama."),
            ("Arazi Örneklemesi ve İzleme", "Tranşekt, quadrat, sondaj veya astronomik/okyanografik gözlem."),
            ("Sayısal Modelleme", "Fiziksel/ekolojik süreçlerin Python/R üzerinde simülasyonu."),
        ],
        open_problems=[
            "İklim değişikliği altında ekosistem eşik noktalarının (tipping points) erken tespiti",
            "Çok ölçekli gözlem verilerinin (uydu, sensör, laboratuvar) bütünleştirilmesi",
            "Açık bilim ve deneysel tekrarlanabilirlik krizinin çözümü",
        ],
        journals=[
            ("Nature / Science", "Temel ve disiplinlerarası bilim zirve yayınları"),
            ("PNAS", "Ulusal Bilimler Akademisi çok disiplinli araştırmaları"),
            ("Physical Review Letters / JACS / Ecology", "Alan bazlı amiral dergiler"),
            ("Nature Geoscience / Earth-Science Reviews", "Yer ve deniz bilimleri"),
            ("Methods in Ecology and Evolution", "Saha ve analitik yöntem yenilikleri"),
        ],
        standards=[
            ("Kalite & Kalibrasyon", "ISO/IEC 17025", "ISO/IEC", "Test ve ölçüm laboratuvar yeterliliği."),
            ("Araştırma Veri Standardı", "FAIR / Darwin Core", "Force11 / TDWG", "Biyoçeşitlilik ve doğa bilimleri açık veri standardı."),
            ("Çevresel Değerlendirme", "ISO 14001 / EIA (ÇED)", "ISO / ÇŞİDB", "Çevresel etki değerlendirmesi ve izleme."),
            ("Laboratuvar Güvenliği", "OSHA 29 CFR 1910.1450 / GHS", "OSHA / BM", "Kimyasal ve fiziksel laboratuvar emniyeti."),
            ("Doğa Koruma", "IUCN Kırmızı Liste Kriterleri", "IUCN", "Tür koruma statüsü değerlendirme protokolü."),
            ("Atıf ve Yayın Etiği", "COPE İlkeleri", "COPE", "Bilimsel yayın ve veri dürüstlüğü standardı."),
        ],
        career=[
            ("Giriş (L3–L4)", "Araştırma / Saha / Laboratuvar Uzmanı", "Numune toplama, ölçüm, veri girişi ve ön analiz."),
            ("Kıdemli (L5)", "Senior Scientist / Specialist", "Proje tasarımı, laboratuvar sorumluluğu ve yayın üretimi."),
            ("Lider (L6)", "Araştırma Grubu / Merkez Lideri", "Fon/proje yönetimi (TÜBİTAK/Horizon) ve strateji."),
            ("Üst Düzey (L7+)", "Baş Araştırmacı / Profesör", "Bilim dalında öncü kuram ve ulusal/küresel program liderliği."),
        ],
        textbooks=[
            ("D. Halliday, R. Resnick, J. Walker", "Fundamentals of Physics", "Temel fizik ve problem çözme."),
            ("P. Atkins & J. de Paula", "Physical Chemistry", "Termodinamik, kinetik ve spektroskopi."),
            ("N. A. Campbell & J. B. Reece", "Campbell Biology", "Modern biyoloji ve ekoloji temelleri."),
            ("S. Marshak", "Earth: Portrait of a Planet", "Jeoloji ve yer sistemleri bilimi."),
        ],
        tools=[
            ("Veri & Modelleme", "`Python (SciPy/Matplotlib/Astropy)`, `R (vegan/ggplot2)`, `Jupyter`"),
            ("Gözlem & Mekansal", "`QGIS`, `ImageJ/Fiji`, `Zotero`, `Stellarium`"),
            ("Laboratuvar & Yazım", "`LaTeX`, `OpenLab/ELN`, `Git`, `LibreOffice`"),
        ],
        bridges=[
            ("fen_fakultesi", "fizik", "Mekanik, alanlar ve temel doğa yasaları"),
            ("fen_fakultesi", "kimya", "Madde yapısı, tepkime ve analitik yöntemler"),
            ("fen_fakultesi", "biyoloji", "Hücre, evrim ve ekosistem bütünlüğü"),
            ("fen_fakultesi", "istatistik", "Deneysel tasarım ve belirsizlik analizi"),
        ],
        prereqs=[
            ("Temel Fen ve Matematik", "Fonksiyonlar, logaritma, temel türev ve birim dönüşümleri."),
            ("Güvenli Saha/Lab Alışkanlığı", "Etiketleme, güvenlik ekipmanı ve atık kuralları."),
            ("Grafik ve Tablo Okuma", "Hata çubukları, logaritmik eksenler ve korelasyon yorumu."),
            ("Merak ve Bilimsel Sorgulama", "Gözlem ile yorum arasındaki farkı ayırt edebilme."),
        ],
        core_summary="Gözlem, kontrollü deney, ölçüm belirsizliği, istatistiksel çözümleme ve kuramsal modellemeyi doğa bilimleri bütünlüğünde sunar.",
        exam_plan=[
            ("Temel Kuram ve Yasalar (%30)", "Korunum ilkeleri, yapı ve denge mekanizmaları."),
            ("Deney ve Arazi Yöntemleri (%25)", "Örnekleme, kalibrasyon ve güvenlik."),
            ("Veri ve Hata Analizi (%25)", "Belirsizlik yayılımı, grafikleme ve hipotez testi."),
            ("Sentez ve Bilim Etiği (%20)", "Literatür yorumu, tekrarlanabilirlik ve çevresel etki."),
        ],
        portfolio=[
            ("Standart Laboratuvar/Saha Raporu", "Amaç, yöntem, ham veri, hata analizi ve tartışma."),
            ("Python/R Analiz Defteri", "Tekrarlanabilir grafikler ve istatistiksel testler."),
            ("Literatür Sentez Poster/Özeti", "Güncel araştırmaları birleştiren görsel sunum."),
            ("Çevresel/Etik Değerlendirme Notu", "Çalışmanın risk ve sürdürülebilirlik çerçevesi."),
        ],
    ),

    # ---------------- 12. SOCIAL: ECONOMICS / FINANCE / ACCOUNTING / INSURANCE ----------------
    "soc_econ": _make_profile(
        emoji="📈",
        domain_label="İktisat, Finans, Muhasebe, Ekonometri ve Risk Yönetimi",
        quote="“İyi iktisatçı yalnızca bir politikanın görünen etkilerini değil, görünmeyen uzun dönem sonuçlarını da okur.” — **Frédéric Bastiat**",
        principles=[
            ("Teşvikler ve Fırsat Maliyeti", "Her kararı vazgeçilen en iyi alternatif ve aktörlerin tepkisel teşvikleriyle analiz etmek."),
            ("Denge ve Nakit Akışı Gerçekçiliği", "Defter kârından ziyade risk-ayarlı serbest nakit akışı ve bilanço dayanıklılığını esas almak."),
            ("Nedensel Çıkarım Disiplini", "Korelasyonu nedensellikten ayırmak için ekonometrik tanımlama stratejileri kullanmak."),
        ],
        glossary=[
            ("Fırsat Maliyeti", "Opportunity Cost", "Bir seçim yapılırken vazgeçilen en değerli alternatifin getirisi."),
            ("Marjinal Analiz", "Marginal Analysis", "İlave bir birimin getirdiği ek fayda ile ek maliyetin karşılaştırılması."),
            ("Esneklik", "Elasticity", "Bir değişkendeki %1 değişimin diğerinde yarattığı yüzdesel tepki."),
            ("NPV / IRR", "Discounted Cash Flow", "Gelecekteki nakit akışlarının bugünkü değere indirgenerek değerlendirilmesi."),
            ("Bilanço & Gelir Tablosu", "Financial Statements", "Varlık-kaynak dengesi ve dönemsel faaliyet performansının standart sunumu."),
            ("Faiz / İskonto Oranı", "Discount Rate", "Paranın zaman değerini ve risk primini yansıtan fiyat."),
            ("Enflasyon & Reel Değer", "Inflation", "Genel fiyat düzeyi artışı ve satın alma gücü düzeltmesi."),
            ("Endojenite", "Endogeneity", "Açıklayıcı değişkenin hata terimiyle ilişkili olarak kestirimi saptırması."),
            ("Farkların Farkı (DiD)", "Difference-in-Differences", "Politika etkisini ölçmede kullanılan yarı-deneysel yöntem."),
            ("Likidite & Kaldıraç", "Liquidity & Leverage", "Kısa vadeli borç ödeme gücü ve yabancı kaynak kullanım oranı."),
            ("VaR / Beklenen Kayıp", "Risk Metrics", "Belirli güven düzeyinde potansiyel portföy/kurum kaybı tahmini."),
            ("Dışsallık", "Externality", "Piyasa fiyatına yansımayan üçüncü taraf yarar veya maliyetleri."),
        ],
        conventions=[
            ("Muhasebe Standartları", "Finansal raporlamada TFRS/IFRS ve Tekdüzen Hesap Planı ilkeleri esas alınır."),
            ("Nominal–Reel Ayrımı", "Zaman serisi karşılaştırmalarında enflasyondan arındırılmış reel değerler kullanılır."),
            ("Ekonometrik Tablo", "Regresyon tablolarında katsayı, sağlam standart hata, $R^2$ ve gözlem sayısı verilir."),
            ("Atıf", "Akademik metinlerde APA 7 veya Chicago kaynakça standardı uygulanır."),
        ],
        axioms=[
            ("Net Bugünkü Değer (NPV)", "Paranın zaman değeri temel yatırım ölçütü.", "$$\\mathrm{NPV} = \\sum_{t=0}^{T} \\frac{CF_t}{(1+r)^t}$$"),
            ("Fisher Denklemi", "Nominal faiz ($i$), reel faiz ($r$) ve beklenen enflasyon ($\\pi^e$) dengesi.", "$$1 + i = (1 + r)(1 + \\pi^e)$$"),
            ("Doğrusal Regresyon (OLS)", "Temel ekonometrik ilişki ve tahmin.", "$$y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i$$"),
        ],
        syllabus=[
            ("1–2", "Mikroekonomi ve Karar Temelleri", "Arz-talep, esneklik, tüketici/üretici teorisi, piyasa yapıları", "Piyasa dengesi vaka analizi"),
            ("3–4", "Makroekonomi ve Para-Maliye", "GSYH, enflasyon, merkez bankası, maliye politikası", "Makro gösterge panosu"),
            ("5–6", "Finansal Muhasebe ve Raporlama", "Bilanço, gelir tablosu, nakit akışı ve oran analizi", "Şirket mali tablo çözümlemesi"),
            ("7–8", "Kurumsal Finans ve Değerleme", "NPV/IRR, WACC, sermaye yapısı ve risk-getiri (CAPM)", "DCF değerleme şablonu"),
            ("9–10", "Ekonometri ve Veri Analizi", "OLS, heterokedastisite, panel veri ve DiD", "R/Python ekonometrik çalışma"),
            ("11–12", "Risk, Sigorta ve Uluslararası Ticaret", "Döviz/faiz riski, türevler, ödemeler dengesi ve gümrük", "Riskten korunma (hedging) notu"),
            ("13–14", "Kamu Politikası, Vergi ve Denetim", "Bütçe, vergi analizi, iç kontrol ve etik yönetişim", "Bütünleşik finans/politika raporu"),
        ],
        mermaid="""flowchart LR
    A["Ekonomik / Finansal Soru"] --> B["Kuramsal Model & Veri"]
    B --> C["Tablo / Ekonometrik Analiz"]
    C --> D["Senaryo & Duyarlılık Testi"]
    D --> E["Risk-Ayarlı Karar Önerisi"]
    E -->|"Performans İzleme"| A""",
        lab_title="Çalıştırılabilir Python Laboratuvarı: DCF / NPV Değerleme ve Duyarlılık Analizi",
        lab_body="""```python
def npv(rate: float, cash_flows: list[float]) -> float:
    return sum(cf / ((1.0 + rate) ** t) for t, cf in enumerate(cash_flows))

if __name__ == "__main__":
    cfs = [-1000.0, 280.0, 320.0, 360.0, 410.0]
    for r in [0.08, 0.10, 0.12, 0.15]:
        print(f"İskonto %{r*100:>2.0f} -> NPV: {npv(r, cfs):>8.2f} birim")
```""",
        tracks=[
            ("Kantitatif Finans & Değerleme", "Portföy optimizasyonu, türev fiyatlama ve şirket değerleme", "DCF + Monte Carlo değerleme modeli"),
            ("Ekonometri & Politika Analizi", "Nedensel çıkarım, makro tahmin ve etki değerlendirme", "Politika etki analizi makalesi"),
            ("Denetim, Vergi & Raporlama", "IFRS/TFRS uyumu, iç denetim ve vergi planlaması", "Tam mali tablo denetim dosyası"),
            ("Risk, Bankacılık & Sigorta", "Kredi/piyasa riski, Basel III ve aktüeryal fiyatlama", "Stres testi ve risk raporu"),
        ],
        research_methods=[
            ("Yarı-Deneysel Ekonometri", "DiD, araç değişken (IV) ve süreksizlik tasarımı (RDD)."),
            ("Zaman Serisi Modelleme", "VAR, eşbütünleşme ve yapısal kırılma testleri."),
            ("Finansal Stres Testi", "Faiz, kur ve talep şokları altında bilanço dayanıklılığı."),
        ],
        open_problems=[
            "Yapay zeka ve otomasyonun işgücü piyasası ve gelir dağılımına etkileri",
            "İklim risklerinin finansal varlık fiyatlarına ve sigorta primlerine entegrasyonu",
            "Dijital merkez bankası paraları (CBDC) ve küresel para politikası aktarımı",
        ],
        journals=[
            ("American Economic Review / Quarterly Journal of Economics", "İktisat biliminin en yüksek etkili dergileri"),
            ("Journal of Finance / Review of Financial Studies", "Finansal kuram ve ampirik değerleme"),
            ("Econometrica", "Matematiksel iktisat ve ekonometrik yöntemler"),
            ("Journal of Accounting and Economics", "Muhasebe ve kurumsal yönetişim"),
            ("Journal of Banking & Finance", "Bankacılık ve risk yönetimi"),
        ],
        standards=[
            ("Finansal Raporlama", "IFRS / TFRS", "IASB / KGK", "Uluslararası ve ulusal finansal raporlama standartları."),
            ("Bankacılık Riski", "Basel III / IV", "BCBS", "Sermaye yeterliliği ve likidite düzenlemeleri."),
            ("Bağımsız Denetim", "ISA / BDS", "IAASB / KGK", "Güvence ve denetim uygulama standartları."),
            ("Yatırım ve Etik", "CFA Institute GIPS", "CFA Institute", "Performans sunumu ve etik ilkeler."),
            ("Sigorta Sermayesi", "Solvency II / IFRS 17", "EIOPA / IASB", "Sigorta yükümlülük ve risk ölçümü."),
            ("İç Kontrol", "COSO Framework", "COSO", "Kurumsal risk ve iç kontrol çerçevesi."),
        ],
        career=[
            ("Giriş (L3–L4)", "Finansal / Ekonomik / Denetim Analisti", "Veri derleme, mali tablo analizi ve raporlama."),
            ("Kıdemli (L5)", "Senior Analyst / Risk Specialist", "Değerleme, bütçe modelleme ve kredi/yatırım komitesi notları."),
            ("Lider (L6)", "Finance Manager / Ekonomist", "Sermaye tahsisi, hazine ve stratejik planlama."),
            ("Üst Düzey (L7+)", "CFO / Chief Economist / Partner", "Kurum çapında finansal strateji ve yönetişim."),
        ],
        textbooks=[
            ("G. N. Mankiw", "Principles of Economics", "Mikro ve makroekonomi temel çerçevesi."),
            ("R. A. Brealey, S. C. Myers, F. Allen", "Principles of Corporate Finance", "Kurumsal finans ve değerleme kanonu."),
            ("J. M. Wooldridge", "Introductory Econometrics", "Uygulamalı ekonometri ve nedensellik."),
            ("J. C. Hull", "Options, Futures, and Other Derivatives", "Türev ürünler ve risk yönetimi."),
        ],
        tools=[
            ("Veri & Ekonometri", "`Python (pandas/statsmodels)`, `R (fixest/AER)`, `Stata/gretl`, `SQL`"),
            ("Modelleme & Raporlama", "`Excel/LibreOffice`, `Power BI`, `EVDS/FRED API`, `Quarto`"),
            ("Dokümantasyon", "`LaTeX`, `Zotero`, `Git`"),
        ],
        bridges=[
            ("iktisadi_ve_idari_bilimler_fakultesi", "iktisat", "Mikro/makro kuram ve kamu politikası"),
            ("muhendislik_fakultesi", "finans_muhendisligi", "Stokastik fiyatlama ve nicel modeller"),
            ("sertifika_programlari", "cfa_chartered_financial_analyst", "Kurumsal değerleme ve portföy etiği"),
            ("fen_fakultesi", "istatistik", "Olasılık ve ekonometrik çıkarım temeli"),
        ],
        prereqs=[
            ("Temel Matematik", "Türev, yüzde/faiz hesapları ve doğrusal fonksiyonlar."),
            ("Veri Okuryazarlığı", "Tablo, zaman serisi grafiği ve oran yorumlama."),
            ("Elektronik Tablo", "Excel formülleri, pivot tablolar ve duyarlılık matrisleri."),
            ("Güncel Ekonomi Takibi", "Merkez bankası ve istatistik kurumu raporlarını okuma."),
        ],
        core_summary="Mikro/makro iktisat, finansal raporlama, değerleme, ekonometrik analiz ve kurumsal risk yönetimini vaka ve kodla birleştirir.",
        exam_plan=[
            ("İktisadi Kuram (%25)", "Piyasa dengesi, esneklik, para ve maliye politikası."),
            ("Muhasebe ve Raporlama (%25)", "Bilanço, gelir/nakit tabloları ve IFRS/TFRS."),
            ("Finans ve Risk (%30)", "NPV/IRR, WACC, CAPM ve risk metrikleri."),
            ("Ekonometri ve Veri (%20)", "Regresyon, hipotez testi ve nedensellik."),
        ],
        portfolio=[
            ("Şirket/Proje Değerleme Dosyası", "DCF modeli ve duyarlılık analizi tablosu."),
            ("Ekonometrik Çalışma Raporu", "Gerçek makro/piyasa verisiyle tekrarlanabilir analiz."),
            ("Mali Oran ve Risk Özeti", "En az 3 dönemlik likidite, kârlılık ve borçluluk analizi."),
            ("Politika / Strateji Notu", "Yönetici özeti formatında kanıt temelli öneri."),
        ],
    ),

    # ---------------- 13. SOCIAL: BUSINESS / MANAGEMENT / HR / LOGISTICS ----------------
    "soc_mgmt": _make_profile(
        emoji="🏢",
        domain_label="İşletme, Yönetim, Strateji, Ticaret ve Lojistik Bilimleri",
        quote="“Strateji, ne yapacağınıza olduğu kadar ne yapmayacağınıza karar vermektir.” — **Michael Porter**",
        principles=[
            ("Değer Üretimi ve Müşteri Odağı", "Kaynakları ölçülebilir müşteri ve paydaş değerine en verimli yolla dönüştürmek."),
            ("Stratejik Uyum ve Rekabet Avantajı", "Dış çevre fırsatlarıyla iç yetkinlikleri sürdürülebilir farklılaşma için eşleştirmek."),
            ("Etik Liderlik ve Şeffaf Yönetişim", "Hesap verebilirlik, sürdürülebilirlik ve insan odaklı örgüt kültürünü tesis etmek."),
        ],
        glossary=[
            ("Değer Zinciri", "Value Chain", "Hammadde tedarikinden satış sonrası hizmete değer üreten faaliyetler dizisi."),
            ("SWOT / PESTEL", "Strategic Analysis", "İç güçlü-zayıf yönler ile makro çevresel faktörlerin sistematik taraması."),
            ("KPI / OKR", "Performance Metrics", "Stratejik hedefleri ölçülebilir sonuçlara bağlayan yönetim çerçevesi."),
            ("Birim Ekonomi", "Unit Economics", "Müşteri edinme maliyeti (CAC) ile yaşam boyu değer (LTV) dengesi."),
            ("Kurumsal Yönetişim", "Corporate Governance", "Şeffaflık, adillik, sorumluluk ve hesap verebilirlik ilkeleri."),
            ("Incoterms", "Trade Terms", "Uluslararası ticarette risk, maliyet ve teslimat sorumluluğunu belirleyen kurallar."),
            ("CRM / ERP", "Enterprise Systems", "Müşteri ilişkileri ve kurumsal operasyonların bütünleşik veri yönetimi."),
            ("Paydaş Analizi", "Stakeholder Analysis", "Etkilenen kişi ve kurumların güç-ilgi matrisiyle yönetimi."),
            ("ESG", "Sustainability Reporting", "Çevresel, sosyal ve yönetişim performans göstergeleri."),
            ("Çevik Yönetim (Agile)", "Iterative Delivery", "Kısa döngülerle geri bildirim alan uyarlanabilir proje yaklaşımı."),
            ("Tedarik Esnekliği", "Supply Resilience", "Kesintilerde operasyonu sürdürebilme ve hızlı toparlanma kapasitesi."),
            ("Marka Konumlandırma", "Positioning", "Hedef kitle zihninde ayırt edici değer önerisi inşa etme."),
        ],
        conventions=[
            ("Vaka Analizi Yapısı", "Problem → Veri/Çerçeve → Seçenekler → Karar & Risk → Uygulama Planı akışı izlenir."),
            ("Finansal Bağlam", "Her stratejik öneri yatırım geri dönüşü (ROI), başabaş noktası ve nakit etkisiyle desteklenir."),
            ("Kaynak ve Atıf", "Raporlarda APA 7 formatı ve birincil sektör/düzenleyici verileri kullanılır."),
            ("Sözleşme & Ticaret", "Dış ticaret ve lojistik dokümanlarında ICC Incoterms 2020 kodları esas alınır."),
        ],
        axioms=[
            ("Birim Ekonomi Dengesi", "Sürdürülebilir büyüme için yaşam boyu değerin edinme maliyetine oranı.", "$$\\frac{\\mathrm{LTV}}{\\mathrm{CAC}} \\ge 3$$"),
            ("Başabaş Noktası", "Sabit maliyetlerin katkı payıyla karşılandığı satış hacmi.", "$$Q_{\\mathrm{BE}} = \\frac{F}{P - VC}$$"),
            ("Yatırım Getirisi (ROI)", "Sermaye kullanım etkinliğinin temel göstergesi.", "$$\\mathrm{ROI} = \\frac{\\text{Net Getiri} - \\text{Maliyet}}{\\text{Maliyet}}$$"),
        ],
        syllabus=[
            ("1–2", "Yönetim Bilimi ve Örgüt Kuramı", "Planlama, örgütleme, liderlik, kontrol ve örgüt kültürü", "Kurum analizi notu"),
            ("3–4", "Pazarlama ve Müşteri İçgörüsü", "Segmentasyon, değer önerisi, fiyatlandırma ve kanal yönetimi", "Pazarlama planı taslağı"),
            ("5–6", "Finansal Yönetim ve Bütçeleme", "Nakit akışı, başabaş, maliyet muhasebesi ve bütçe kontrolü", "İş planı finansal tablosu"),
            ("7–8", "İnsan Kaynakları ve Örgütsel Davranış", "Yetkinlik, performans, motivasyon ve çatışma yönetimi", "İşe alım/yetkinlik matrisi"),
            ("9–10", "Operasyon, Dış Ticaret ve Lojistik", "Tedarik ağları, Incoterms, gümrük ve stok stratejisi", "Dış ticaret maliyet hesabı"),
            ("11–12", "Dijital Dönüşüm ve Girişimcilik", "İş modeli kanvası, veri analitiği, platform ekonomisi", "MVP doğrulama dosyası"),
            ("13–14", "Stratejik Yönetim, Etik ve ESG", "Porter 5 Güç, kurumsal yönetişim ve sürdürülebilirlik", "Kapsamlı strateji raporu"),
        ],
        mermaid="""flowchart LR
    A["Çevre & Pazar Analizi"] --> B["Değer Önerisi & Strateji"]
    B --> C["Kaynak, Bütçe & Ekip Planı"]
    C --> D["Operasyon & Tedarik Yürütme"]
    D --> E["KPI / OKR & Müşteri Geri Bildirimi"]
    E -->|"Uyarlama"| B""",
        lab_title="Uygulamalı İş Vakası: Başabaş, Birim Ekonomi ve Stratejik Karar Analizi",
        lab_body="""```python
def unit_economics(arpu_monthly: float, gross_margin: float, churn_monthly: float, cac: float) -> dict:
    ltv = (arpu_monthly * gross_margin) / churn_monthly
    payback_months = cac / (arpu_monthly * gross_margin)
    return {"LTV": ltv, "ratio": ltv / cac, "payback_m": payback_months}

if __name__ == "__main__":
    res = unit_economics(arpu_monthly=120, gross_margin=0.75, churn_monthly=0.05, cac=350)
    print(f"LTV: {res['LTV']:.0f} | LTV/CAC: {res['ratio']:.2f} | Geri dönüş: {res['payback_m']:.1f} ay")
```""",
        tracks=[
            ("Kurumsal Strateji & Danışmanlık", "Rekabet analizi, birleşme-devralma ve dönüşüm yönetimi", "Yönetim kurulu strateji sunumu"),
            ("Uluslararası Ticaret & Lojistik", "Çok modlu taşımacılık, gümrük ve tedarik sözleşmeleri", "Uçtan uca ihracat/ithalat dosyası"),
            ("İnsan Kaynakları & Liderlik", "Yetenek mimarisi, ücretlendirme ve örgütsel gelişim", "İK politika ve OKR çerçevesi"),
            ("Girişimcilik & Yenilik Yönetimi", "Ürün-pazar uyumu, yatırım hazırlığı ve büyüme", "Yatırımcı sunumu (pitch deck)"),
        ],
        research_methods=[
            ("Çoklu Vaka Çalışması", "Farklı sektör performanslarının yapılandırılmış karşılaştırması."),
            ("Anket ve Örgütsel Ölçüm", "Güvenilirlik (Cronbach $\\alpha$) ve yapı geçerliliği analizleri."),
            ("Karar Matrisi & Senaryo Planlama", "Belirsizlik altında alternatif stratejilerin ağırlıklı puanlaması."),
        ],
        open_problems=[
            "Hibrit/uzaktan çalışma düzeninde verimlilik ve aidiyet dengesinin kurulması",
            "Küresel tedarik zinciri bölgeselleşmesinde (nearshoring) maliyet optimizasyonu",
            "Yapay zeka dönüşümünde iş modeli yenileme ve etik yönetişim",
        ],
        journals=[
            ("Strategic Management Journal", "Kurumsal strateji ve rekabet avantajı"),
            ("Academy of Management Journal / Review", "Yönetim ve örgütsel davranış"),
            ("Harvard Business Review", "Uygulamalı liderlik ve iş stratejisi"),
            ("Journal of Marketing / Journal of Supply Chain Mgmt", "Pazarlama ve tedarik zinciri"),
            ("MIT Sloan Management Review", "Teknoloji ve dönüşüm yönetimi"),
        ],
        standards=[
            ("Kalite & Süreç", "ISO 9001", "ISO", "Kurumsal kalite yönetim standardı."),
            ("Proje Yönetimi", "PMI PMP / Scrum Guide", "PMI / Scrum.org", "Klasik ve çevik proje yürütme çerçeveleri."),
            ("Dış Ticaret", "ICC Incoterms 2020 / UCP 600", "ICC", "Uluslararası teslim şekilleri ve akreditif kuralları."),
            ("Sürdürülebilirlik", "GRI / ESRS / ISO 14001", "GRI / EFRAG", "Kurumsal sürdürülebilirlik ve ESG raporlaması."),
            ("Bilgi Güvenliği & Etik", "ISO 27001 / ISO 37001", "ISO", "Veri güvenliği ve rüşvetle mücadele yönetimi."),
            ("İK Yönetimi", "ISO 30414", "ISO", "İnsan sermayesi raporlama kılavuzu."),
        ],
        career=[
            ("Giriş (L3–L4)", "İş Analisti / Uzman Yardımcısı", "Pazar araştırması, raporlama ve operasyonel takip."),
            ("Kıdemli (L5)", "Kıdemli Uzman / Proje Yöneticisi", "Süreç sahipliği, bütçe ve paydaş koordinasyonu."),
            ("Yönetici (L6)", "Departman Müdürü / Danışman", "Takım yönetimi, P&L sorumluluğu ve stratejik girişimler."),
            ("Üst Düzey (L7+)", "Direktör / Genel Müdür (CEO/COO)", "Uzun vadeli büyüme ve kurumsal dönüşüm."),
        ],
        textbooks=[
            ("P. Drucker", "The Effective Executive", "Yönetsel etkinlik ve öncelik yönetimi klasiği."),
            ("M. E. Porter", "Competitive Strategy", "Rekabet avantajı ve sektör analizi."),
            ("P. Kotler & K. L. Keller", "Marketing Management", "Modern pazarlama ve değer önerisi."),
            ("A. Osterwalder & Y. Pigneur", "Business Model Generation", "İş modeli tasarımı ve yenilik."),
        ],
        tools=[
            ("Analiz & Raporlama", "`Excel/Sheets`, `Power BI/Metabase`, `SQL`, `Python`"),
            ("Proje & İşbirliği", "`Notion`, `Jira/Linear`, `Miro`, `Trello`"),
            ("Süreç & Finans", "`BPMN/Draw.io`, `Odoo/ERPNext`, `Zotero`"),
        ],
        bridges=[
            ("iktisadi_ve_idari_bilimler_fakultesi", "iktisat", "Piyasa yapısı, teşvikler ve makro bağlam"),
            ("iktisadi_ve_idari_bilimler_fakultesi", "yonetim_bilisim_sistemleri", "Kurumsal veri, ERP ve karar destek"),
            ("sertifika_programlari", "pmp_proje_yonetimi", "Uluslararası proje yönetimi standardı"),
            ("ortak_dersler_ve_yetkinlikler", "liderlik_ve_ekip_yonetimi", "Takım dinamikleri ve yönetici yetkinlikleri"),
        ],
        prereqs=[
            ("Temel Matematik ve Tablo", "Yüzde, oran, büyüme hızı ve başabaş hesaplamaları."),
            ("İletişim ve Yazım", "Açık, ikna edici ve yapılandırılmış iş raporu yazımı."),
            ("Güncel İş Dünyası Okuması", "Sektör raporları ve finansal haber analizi."),
            ("Ekip Çalışması", "Rol dağılımı ve zaman yönetimi disiplini."),
        ],
        core_summary="Stratejik yönetim, pazarlama, finansal okuryazarlık, insan kaynakları, ticaret ve operasyon disiplinlerini vaka temelli sentezler.",
        exam_plan=[
            ("Strateji ve Örgüt (%25)", "SWOT/PESTEL, Porter 5 Güç ve yönetişim."),
            ("Finansal & Birim Ekonomi (%25)", "Başabaş, bütçe, LTV/CAC ve yatırım getirisi."),
            ("Pazarlama & Ticaret (%25)", "Segmentasyon, fiyatlandırma ve Incoterms."),
            ("Operasyon, İK ve Etik (%25)", "Proje yönetimi, KPI/OKR ve sürdürülebilirlik."),
        ],
        portfolio=[
            ("Stratejik Sektör Analizi", "Veriye dayalı rekabet ve değer zinciri raporu."),
            ("İş Modeli ve Finansal Plan", "Birim ekonomi ve başabaş hesaplı iş planı."),
            ("Operasyon / Ticaret Senaryosu", "Maliyet, risk ve teslimat takvimi içeren dosya."),
            ("Yönetici Sunumu (Executive Deck)", "10 sayfalık öz, karar odaklı sunum."),
        ],
    ),

    # ---------------- 14. LAW / POLITICS / IR / DEFENSE ----------------
    "soc_law_pol": _make_profile(
        emoji="⚖️",
        domain_label="Hukuk, Siyaset, Uluslararası İlişkiler ve Stratejik Güvenlik",
        quote="“Adalet ve stratejik öngörü, devletlerin ve medeniyetlerin kalıcılığını belirleyen iki temel sütundur.” — **İbn-i Haldun**",
        principles=[
            ("Normatif Çerçeve ve Hukuk Devleti", "Kararları pozitif hukuk normları, anayasal ilkeler ve uluslararası antlaşmalar ışığında temellendirmek."),
            ("Çok Aktörlü Güç ve Teşvik Analizi", "Devlet, kurum ve uluslararası aktörlerin çıkar, kısıt ve etkileşimlerini gerçekçi biçimde okumak."),
            ("Kaynak Doğrulama ve Nesnellik", "Birincil metinleri (mevzuat, mahkeme kararı, diplomatik belge) ikincil yorumlardan titizlikle ayırmak."),
        ],
        glossary=[
            ("Egemenlik", "Sovereignty", "Devletin kendi toprakları ve hukuk düzeni üzerinde nihai karar yetkisi."),
            ("Normlar Hiyerarşisi", "Hierarchy of Norms", "Anayasa, kanun, yönetmelik ve idari işlem arasındaki üstünlük sırası."),
            ("Orantılılık İlkesi", "Proportionality", "Müdahale aracının amaçla elverişli, gerekli ve ölçülü olma şartı."),
            ("Caydırıcılık", "Deterrence", "Maliyet algısını yükselterek istenmeyen eylemleri önleme stratejisi."),
            ("Ölçülü Kuvvet / Angajman", "Rules of Engagement", "Kriz veya operasyon ortamında yetki ve sınırları tanımlayan yönerge."),
            ("Çok Taraflılık", "Multilateralism", "Küresel sorunların uluslararası kurum ve rejimler üzerinden yönetimi."),
            ("Yumuşak Güç", "Soft Power", "Zorlama yerine kültür, diplomasi ve normatif çekicilikle etki üretme."),
            ("İçtihat", "Case Law", "Yüksek mahkeme kararlarının yorum ve uygulamaya yön veren birikimi."),
            ("OSINT", "Open-Source Intelligence", "Açık kaynaklardan doğrulanabilir bilgi toplama ve analiz süreci."),
            ("Jeopolitik Kırılganlık", "Chokepoint / Risk", "Enerji, boğaz, ticaret ve teknoloji hatlarındaki stratejik darboğazlar."),
            ("İstihbarat Çevrimi", "Intelligence Cycle", "Yönlendirme, toplama, işleme, analiz ve dağıtım döngüsü."),
            ("Hesap Verebilirlik", "Accountability", "Kamu gücünün şeffaflık ve yargısal/demokratik denetime tabi olması."),
        ],
        conventions=[
            ("Hukuki Atıf", "Mevzuat madde/fıkra numarası, resmi gazete tarihi ve mahkeme esas/karar numarasıyla anılır."),
            ("Akademik Yazım", "Siyaset/Uİ çalışmalarında Chicago veya APA 7; hukukta OSCOLA/geleneksel dipnot sistemi kullanılır."),
            ("Kanıt Derecelendirme", "Stratejik istihbaratta kaynak güvenilirliği ve bilgi doğruluğu (A1–F6 matrisi) belirtilir."),
            ("Kavramsal Kesinlik", "Tanımlayıcı analiz ile normatif politika önerisi metinde açıkça ayrılır."),
        ],
        axioms=[
            ("Nash Dengesi İlkesi", "Çok aktörlü stratejik ortamda tek taraflı sapmanın kâr getirmediği denge profili.", "$$u_i(s_i^*, s_{-i}^*) \\ge u_i(s_i, s_{-i}^*) \\quad \\forall i$$"),
            ("Güvenlik İkilemi", "Bir aktörün savunma artırımı diğerinde tehdit algısı ve karşı silahlanma doğurabilir."),
            ("Hukuki Kesinlik ve Öngörülebilirlik", "Kurallar açık, genel, erişilebilir ve geriye yürümez olmalıdır."),
        ],
        syllabus=[
            ("1–2", "Kuramsal ve Normatif Temeller", "Devlet teorisi, hukukun kaynakları ve analiz okuryazarlığı", "Birincil belge çözümlemesi"),
            ("3–4", "Kurumsal Yapı ve Anayasal Düzen", "Yasama-yürütme-yargı dengesi, idari yapı ve kamu politikası", "Kurumsal yetki matrisi"),
            ("5–6", "Uluslararası Hukuk ve Rejimler", "BM Şartı, deniz/hava/siber hukuk, antlaşmalar ve tahkim", "Antlaşma ve vaka özeti"),
            ("7–8", "Strateji, Güvenlik ve Caydırıcılık", "Realizm/liberalizm, oyun teorisi, kriz yönetimi ve harp doktrini", "Stratejik senaryo değerlendirmesi"),
            ("9–10", "Bilgi Toplama, OSINT ve Analiz", "Yapılandırılmış analiz teknikleri (ACH), teyit ve önyargı önleme", "Doğrulanmış açık kaynak brifingi"),
            ("11–12", "Ekonomi Politik ve Teknoloji Yönetişimi", "Yaptırımlar, enerji/hammadde güvenliği, AI/siber egemenlik", "Politika etki raporu"),
            ("13–14", "Müzakere, Kriz Simülasyonu ve Etik", "Diplomasi, çok aktörlü masa başı tatbikatı ve insan hakları", "Karar verici politika belgesi"),
        ],
        mermaid="""flowchart LR
    A["Stratejik / Hukuki Soru"] --> B["Birincil Mevzuat & Kaynak"]
    B --> C["Hipotez & Aktör Analizi (ACH)"]
    C --> D["Senaryo & Risk Değerlendirmesi"]
    D --> E["Politika / Hukuki Görüş"]
    E -->|"Geri Bildirim & Uygulama"| A""",
        lab_title="Uygulamalı Yapılandırılmış Analiz: Rakip Hipotezler Matrisi (ACH)",
        lab_body="""1. **Soru Tanımı:** Kriz veya uyuşmazlığın kapsamı, zaman ufku ve kilit karar vericileri netleştirilir.
2. **Hipotez Seti:** Birbirini dışlayan en az 3 alternatif açıklama/senaryo ($H_1, H_2, H_3$) yazılır.
3. **Kanıt ve Tutarlılık:** Doğrulanmış her birincil belge/veri, her hipotezle tutarlı (`+`), tutarsız (`-`) veya nötr (`0`) olarak işaretlenir.
4. **Teşhis Edicilik:** Tüm hipotezleri destekleyen kanıt değil, yalnızca hipotezleri birbirinden ayıran *tutarsız* (`-`) kanıtlar belirleyici kabul edilir.
5. **Önerilen Politika ve Tetikleyiciler:** En düşük tutarsızlığa sahip hipoteze göre eylem seçenekleri, hukuki sınırlar ve erken uyarı göstergeleri (indicators) raporlanır.""",
        tracks=[
            ("Uluslararası Hukuk & Tahkim", "Deniz hukuku (UNCLOS), sözleşmeler ve uyuşmazlık çözümü", "Hukuki mütalaa / vaka analizi"),
            ("Stratejik Güvenlik & Doktrin", "Caydırıcılık, bölgesel denge ve savunma planlaması", "Masa başı kriz simülasyonu"),
            ("İstihbarat & Açık Kaynak Analizi", "OSINT doğrulama, dezenformasyon tespiti ve tahmin", "Kaynak dereceli brifing dosyası"),
            ("Kamu Politikası & Diplomasi", "Düzenleyici etki analizi, müzakere ve kurumsal reform", "Bakanlık/kurum politika notu"),
        ],
        research_methods=[
            ("Süreç İzleme (Process Tracing)", "Tarihsel karar zincirlerinin nedensel halkalarını birincil kanıtlarla doğrulama."),
            ("Rakip Hipotezler Analizi (ACH)", "Doğrulama yanlılığını azaltan yapılandırılmış değerlendirme."),
            ("Karşılaştırmalı Hukuk / Politika", "Farklı ülke rejimlerinin ve yargı kararlarının sistematik kıyası."),
        ],
        open_problems=[
            "Otonom sistemler ve siber operasyonlarda uluslararası sorumluluk ve atıf (attribution)",
            "Yapay zeka ve yarıiletken tedarik zincirlerinin jeopolitik silahlandırılması",
            "Çok kutuplu düzende uluslararası kurumların reformu ve deniz/uzay yönetişimi",
        ],
        journals=[
            ("International Security / Foreign Affairs", "Güvenlik çalışmaları ve stratejik politika"),
            ("American Journal of International Law", "Uluslararası hukuk amiral yayını"),
            ("European Journal of International Relations", "Uluslararası ilişkiler kuramı"),
            ("Journal of Strategic Studies", "Harp doktrini ve caydırıcılık"),
            ("Intelligence and National Security", "İstihbarat analizi ve karar alma"),
        ],
        standards=[
            ("İnsancıl & Savaş Hukuku", "Cenevre Sözleşmeleri", "ICRC", "Silahlı çatışma hukuku ve sivillerin korunması."),
            ("Deniz Hukuku", "UNCLOS (1982)", "BM", "Deniz yetki alanları, geçiş ve kaynak hakları."),
            ("İnsan Hakları", "AİHS / BM Sözleşmeleri", "AK / BM", "Temel hak ve özgürlüklerin uluslararası koruması."),
            ("Analitik Standart", "ICD 203 (Analytic Tradecraft)", "ODNI", "İstihbarat/analiz nesnellik ve belirsizlik ölçütleri."),
            ("İyi Düzenleme", "OECD Regulatory Policy", "OECD", "Kamu politikası ve düzenleyici etki değerlendirmesi."),
            ("Veri & Siber Uyum", "KVKK / GDPR / Tallinn Manual", "AB / NATO CCDCOE", "Veri koruma ve siber alanda uluslararası hukuk."),
        ],
        career=[
            ("Giriş (L3–L4)", "Araştırmacı / Analist / Uzman Yrd.", "Mevzuat taraması, veri toplama ve brifing hazırlığı."),
            ("Kıdemli (L5)", "Politika / İstihbarat / Hukuk Uzmanı", "Bağımsız dosya yönetimi, risk değerlendirmesi ve raporlama."),
            ("Lider (L6)", "Daire / Program Direktörü", "Kurumlar arası müzakere, strateji ve kriz yönetimi."),
            ("Üst Düzey (L7+)", "Büyükelçi / Stratejik Danışman", "Ulusal ve uluslararası karar süreçlerine liderlik."),
        ],
        textbooks=[
            ("K. N. Waltz / J. J. Mearsheimer", "Theory of International Politics", "Yapısal realizm ve sistem teorisi."),
            ("M. Shaw", "International Law", "Uluslararası hukuk kanonu."),
            ("R. J. Heuer Jr.", "Psychology of Intelligence Analysis", "Bilişsel önyargılar ve ACH yöntemi."),
            ("C. von Clausewitz", "On War (Savaş Üzerine)", "Strateji ve siyaset ilişkisinin klasiği."),
        ],
        tools=[
            ("Araştırma & Atıf", "`Zotero`, `EUR-Lex`, `Resmi Gazete`, `ICJ/ECHR HUDOC`"),
            ("OSINT & Coğrafya", "`QGIS`, `Maltego/Gephi`, `Wayback Machine`, `Flightradar/AIS`"),
            ("Yazım & Görselleştirme", "`Obsidian/Markdown`, `Draw.io`, `Python (networkx)`"),
        ],
        bridges=[
            ("hukuk_fakultesi", "hukuk", "Anayasa, idare ve kamu hukuku temelleri"),
            ("iktisadi_ve_idari_bilimler_fakultesi", "uluslararasi_iliskiler", "Diplomatik tarih ve küresel rejimler"),
            ("savunma_ve_guvenlik_bilimleri", "siber_savunma_ve_elektronik_harp", "Siber savunma ve elektronik harp stratejisi"),
            ("disiplinlerarasi_alanlar", "hukuk_ve_yapay_zeka_etigi", "Algoritmik yönetişim ve yapay zeka hukuku"),
        ],
        prereqs=[
            ("Eleştirel Okuma", "Birincil belgeleri propaganda ve yorumdan ayırabilme."),
            ("Temel Dünya Tarihi ve Coğrafya", "Modern uluslararası düzenin tarihsel dönüm noktaları."),
            ("Açık ve Kesin Yazım", "Gerekçeli, ölçülü ve kaynaklı argüman kurabilme."),
            ("İngilizce Literatür", "Uluslararası antlaşma ve analiz raporlarını takip edebilme."),
        ],
        core_summary="Normatif hukuk çerçevesi, çok aktörlü strateji, yapılandırılmış istihbarat analizi ve kamu politikası tasarımını bütünleştirir.",
        exam_plan=[
            ("Kuram ve Normatif Temeller (%25)", "Hukuk kaynakları, devlet kuramları ve ilkeler."),
            ("Strateji ve Uluslararası Sistem (%25)", "Aktör analizi, oyun teorisi ve kriz yönetimi."),
            ("Analiz Metodolojisi ve OSINT (%25)", "ACH, kaynak doğrulama ve önyargı kontrolü."),
            ("Politika ve Müzakere (%25)", "Vaka çözümü, hukuki görüş ve iletişim."),
        ],
        portfolio=[
            ("Politika Brifingi (Policy Brief)", "1–2 sayfalık karar verici özeti ve seçenek analizi."),
            ("ACH Analiz Matrisi", "Hipotezler, kanıt ağırlıkları ve erken uyarı göstergeleri."),
            ("Hukuki / Antlaşma İncelemesi", "İçtihat ve normlar hiyerarşisi ışığında gerekçeli görüş."),
            ("Kriz Senaryosu Tatbikat Notu", "Çok aktörlü risk ve diplomasi stratejisi."),
        ],
    ),

    # ---------------- 15. SOCIAL: HUMANITIES / PSYCH / SOC / HISTORY / ARCH / GEO ----------------
    "soc_hum": _make_profile(
        emoji="🏛️",
        domain_label="İnsan, Toplum, Tarih, Arkeoloji ve Kültür Bilimleri",
        quote="“Kendini tanımak ve toplumu anlamak, geçmişin hafızasıyla geleceğin muhakemesini birleştirir.” — **İbn-i Haldun**",
        principles=[
            ("Birincil Kaynak ve Bağlamsallaştırma", "Metin, artefakt, saha verisi ve davranış olgusunu kendi tarihsel-toplumsal bağlamında okumak."),
            ("Yöntemsel Çoğulculuk", "Nitel derinlik (etnografi, arşiv, mülakat) ile nicel kanıtı (anket, istatistik, CBS) dengeli birleştirmek."),
            ("Etik ve Refleksivite", "Araştırmacının kendi varsayımlarını ve katılımcı haklarını şeffaf biçimde gözetmek."),
        ],
        glossary=[
            ("Birincil Kaynak", "Primary Source", "İncelenen dönem veya olguya doğrudan tanıklık eden belge, buluntu veya veri."),
            ("Etnografi", "Ethnography", "Katılımlı gözlem ve derin mülakatla kültürel pratikleri içeriden çözümleme."),
            ("Bilişsel Önyargı", "Cognitive Bias", "İnsan yargısında sistematik sapmalara yol açan zihinsel kısayollar."),
            ("Kuram Oluşturma", "Grounded Theory", "Saha verisinden tümevarımsal olarak kavram ve kuram geliştirme yöntemi."),
            ("Stratigrafi", "Stratigraphy", "Arkeolojik ve tarihsel katmanların göreceli kronolojik dizilimi."),
            ("Epistemoloji", "Epistemology", "Bilginin doğasını, kaynağını ve geçerlilik sınırlarını inceleyen dal."),
            ("Söylem Analizi", "Discourse Analysis", "Dil ve metinlerin anlam, iktidar ve kimlik kurucu rolünün incelenmesi."),
            ("Örneklem Geçerliliği", "Validity & Reliability", "Ölçüm aracının amaçlanan yapıyı doğru ve tutarlı ölçme derecesi."),
            ("Kültürel Miras", "Cultural Heritage", "Somut ve somut olmayan toplumsal belleğin korunması ve aktarımı."),
            ("Mekansal Analiz", "Spatial Analysis", "Coğrafi dağılım ve insan-mekan etkileşimlerinin incelenmesi."),
            ("Hermeneutik", "Hermeneutics", "Metin ve kültürel eserlerin bağlam odaklı yorumlama yöntemi."),
            ("Etik Onam", "Informed Consent", "İnsan katılımcılı araştırmalarda gönüllülük ve gizlilik güvencesi."),
        ],
        conventions=[
            ("Atıf ve Arşiv", "Beşeri bilimlerde Chicago/İSNAD; davranışsal ve sosyal bilimlerde APA 7 standardı uygulanır."),
            ("Katılımcı Gizliliği", "Görüşme ve anket verileri anonimleştirilerek etik kurul izniyle kullanılır."),
            ("Arşiv Referansı", "Tarih/müze/kütüphane belgeleri fon, dosya, gömlek ve tarih bilgileriyle tam verilir."),
            ("Dil ve Transkripsiyon", "Tarihi veya yerel terimler özgün yazılışlarıyla birlikte italik ve açıklamalı sunulur."),
        ],
        axioms=[
            ("Ölçüm Güvenilirliği (Cronbach $\\alpha$)", "Ölçek maddelerinin iç tutarlılık ölçütü.", "$$\\alpha = \\frac{k}{k-1}\\left(1 - \\frac{\\sum_{i=1}^k \\sigma_i^2}{\\sigma_T^2}\\right)$$"),
            ("Üçgenleme İlkesi", "Farklı veri kaynakları, yöntemler ve kuramlarla bulguyu çapraz doğrulama."),
            ("Dönemsel Bağlam İlkesi", "Geçmiş olguları günümüz değer yargılarıyla anakronik biçimde yargılamaktan kaçınma."),
        ],
        syllabus=[
            ("1–2", "Disiplinin Tarihi ve Temel Kavramlar", "Kurucu düşünürler, okullar ve epistemolojik yaklaşımlar", "Kavram haritası ve eleştirel özet"),
            ("3–4", "Araştırma Tasarımı ve Kaynak Eleştirisi", "Birincil/ikincil kaynak ayrımı, arşiv ve literatür taraması", "Açıklamalı bibliyografya"),
            ("5–6", "Nitel Yöntemler ve Saha Pratiği", "Mülakat, katılımlı gözlem, kodlama ve tematik analiz", "Kodlanmış saha/arşiv notu"),
            ("7–8", "Nicel Yöntemler ve Ölçüm", "Anket tasarımı, betimsel istatistik, güvenilirlik ve görselleştirme", "İstatistiksel bulgu özeti"),
            ("9–10", "Kuramsal Çözümleme ve Karşılaştırma", "Kültürel, tarihsel, mekansal veya davranışsal vaka analizi", "Karşılaştırmalı deneme"),
            ("11–12", "Dijital Beşeri Bilimler ve CBS", "Metin madenciliği, ağ analizi, dijital arşiv ve haritalama", "Dijital sergi/harita prototipi"),
            ("13–14", "Etik, Koruma ve Akademik Yazım", "Etik kurul ilkeleri, sunum ve araştırma raporu sentezi", "Hakem standartlarında makale taslağı"),
        ],
        mermaid="""flowchart LR
    A["Araştırma Sorusu & Kuram"] --> B["Kaynak / Saha / Katılımcı"]
    B --> C["Nitel & Nicel Veri Toplama"]
    C --> D["Kodlama, İstatistik & Üçgenleme"]
    D --> E["Bağlamsal Yorum & Sentez"]
    E -->|"Yeni Sorular"| A""",
        lab_title="Uygulamalı Araştırma Protokolü: Kaynak Eleştirisi ve Nitel Kodlama",
        lab_body="""1. **Dış Eleştiri (Otantiklik):** Belgenin/buluntunun yazarı, tarihi, üretim bağlamı ve orijinalliği teyit edilir.
2. **İç Eleştiri (Güvenilirlik):** Tanığın konumu, amacı, dönem içi diğer kaynaklarla uyumu ve olası yanlılıkları incelenir.
3. **Açık ve Eksenel Kodlama:** Görüşme veya metin birimleri tekrar eden kavramlara etiketlenir; temalar hiyerarşik olarak kümelenir.
4. **Çapraz Doğrulama:** Nitel temalar nicel göstergeler, haritalar veya bağımsız arşiv kayıtlarıyla karşılaştırılır.
5. **Etik Kontrol:** Hassas kişisel veriler maskelenir; alıntılar kaynak/katılımcı koduyla şeffaf biçimde sunulur.""",
        tracks=[
            ("Nitel / Arşiv ve Kültür Araştırmaları", "Derin saha çalışması, sözlü tarih ve arşiv çözümlemesi", "Yayınlanabilir araştırma makalesi"),
            ("Nicel / Deneysel Sosyal Bilim", "Anket, psikometri, davranışsal deney ve istatistik", "Veri seti ve analiz raporu"),
            ("Dijital Beşeri Bilimler & Miras", "3B belgeleme, metin/ağ analizi ve dijital kürasyon", "Etkileşimli dijital arşiv"),
            ("Kamu & Toplumsal Uygulama", "Sosyal politika, toplumsal müdahale ve eğitim tasarımı", "Uygulamalı değerlendirme dosyası"),
        ],
        research_methods=[
            ("Tematik ve Söylem Analizi", "Metin/mülakat kayıtlarının sistematik kodlanması."),
            ("Arşiv ve Belge İncelemesi", "Birincil metinlerin paleografik/tarihsel eleştirisi."),
            ("İlişkisel ve Deneysel Analiz", "SPSS/R/Jamovi ile korelasyon, regresyon ve faktör analizi."),
        ],
        open_problems=[
            "Dijital platformların toplumsal bellek, kimlik ve ruh sağlığı üzerindeki etkileri",
            "Büyük ölçekli arşivlerin yapay zeka ve doğal dil işlemeyle etik sayısallaştırılması",
            "Hızlı kentleşme ve iklim krizinde kültürel mirasın korunması",
        ],
        journals=[
            ("American Journal of Sociology / Psychological Bulletin", "Sosyoloji ve psikoloji amiral yayınları"),
            ("The American Historical Review", "Tarih yazımı ve karşılaştırmalı incelemeler"),
            ("Antiquity / Journal of Archaeological Science", "Arkeoloji ve dijital belgeleme"),
            ("Annals of the AAG", "Coğrafya ve mekansal analiz"),
            ("Digital Scholarship in the Humanities", "Dijital beşeri bilimler"),
        ],
        standards=[
            ("Araştırma Etiği", "Helsinki / Belmont İlkeleri", "UNESCO / APA", "Gönüllülük, yararlılık ve zarar vermeme ilkeleri."),
            ("Kültürel Miras", "UNESCO / ICOMOS / ICOM", "UNESCO", "Anıt, eser ve somut olmayan miras koruma standartları."),
            ("Arşiv ve Kütüphane", "ISAD(G) / Dublin Core / MARC21", "ICA / IFLA", "Uluslararası arşiv ve kataloglama metaverisi."),
            ("Psikometri / Test", "ITC Test Guidelines", "ITC", "Ölçek uyarlama, geçerlilik ve güvenilirlik."),
            ("Kaynakça", "APA 7 / Chicago / İSNAD", "APA / UÇP", "Akademik atıf ve dürüstlük standartları."),
            ("Veri Koruma", "KVKK / GDPR", "KVKK / AB", "Saha ve katılımcı verilerinin yasal güvenliği."),
        ],
        career=[
            ("Giriş (L3–L4)", "Araştırma Uzmanı / Küratör / Uzman Yrd.", "Veri/arşiv işleme, literatür tarama ve saha desteği."),
            ("Kıdemli (L5)", "Kıdemli Araştırmacı / Program Uzmanı", "Bağımsız proje yürütme, raporlama ve paydaş yönetimi."),
            ("Lider (L6)", "Arşiv/Müze/Araştırma Müdürü", "Kurumsal strateji, hibe/fon ve ekip liderliği."),
            ("Akademik (L7+)", "Öğretim Üyesi / Başdanışman", "Kuramsal katkı, monograf ve politika danışmanlığı."),
        ],
        textbooks=[
            ("J. W. Creswell & J. D. Creswell", "Research Design", "Nitel, nicel ve karma araştırma metodolojisi."),
            ("İbn-i Haldun", "Mukaddime", "Tarih, toplum ve medeniyet analizinin klasiği."),
            ("E. H. Carr", "What Is History?", "Tarih yazımı ve kaynak eleştirisi."),
            ("C. Geertz", "The Interpretation of Cultures", "Kültürel analiz ve yoğun betimleme."),
        ],
        tools=[
            ("Kaynakça & Bilgi", "`Zotero`, `Obsidian`, `Tropy` (arşiv fotoğrafı)"),
            ("Nitel & Nicel Analiz", "`Taguette/NVivo`, `Jamovi`, `R`, `Voyant Tools`"),
            ("Mekansal & Ağ", "`QGIS`, `Gephi`, `TimelineJS`, `Python`"),
        ],
        bridges=[
            ("edebiyat_fakultesi", "felsefe", "Bilim felsefesi, etik ve kavram analizi"),
            ("edebiyat_fakultesi", "sosyoloji", "Toplumsal yapı, kurumlar ve eşitsizlik"),
            ("edebiyat_fakultesi", "psikoloji", "Biliş, davranış ve karar süreçleri"),
            ("ortak_dersler_ve_yetkinlikler", "bilgi_ontolojisi", "Bilginin sınıflandırılması ve anlam mimarisi"),
        ],
        prereqs=[
            ("Analitik Okuma", "Uzun ve kuramsal metinlerin ana tezini çıkarabilme."),
            ("Akademik Yazım", "Alıntı, paraphrase ve intihal önleme disiplini."),
            ("Temel Veri Okuryazarlığı", "Tablo, oran ve dağılım grafiklerini yorumlama."),
            ("Araştırma Merakı", "Farklı perspektiflere açık ve kanıt temelli tutum."),
        ],
        core_summary="Birincil kaynak eleştirisi, nitel/nicel karma yöntemler, mekansal/dijital araçlar ve akademik raporlamayı birleştirir.",
        exam_plan=[
            ("Kuramsal Okullar ve Kavramlar (%30)", "Temel düşünürler, kavram tanımları ve tarihsel bağlam."),
            ("Araştırma Yöntemleri (%25)", "Kaynak eleştirisi, örneklem ve kodlama."),
            ("Analiz ve Yorumlama (%25)", "Vaka çözümlemesi ve eleştirel argümantasyon."),
            ("Etik ve Akademik Yazım (%20)", "Atıf standartları, gizlilik ve koruma."),
        ],
        portfolio=[
            ("Açıklamalı Bibliyografya", "En az 15 birincil/ikincil kaynağın eleştirel sentezi."),
            ("Saha / Arşiv Analiz Raporu", "Ham veri kodlama ve çapraz doğrulama çıktısı."),
            ("Dijital Harita veya Ağ Görselleştirmesi", "QGIS/Gephi/Voyant tabanlı etkileşimli çıktı."),
            ("Araştırma Makalesi Taslağı", "APA/Chicago/İSNAD uyumlu akademik metin."),
        ],
    ),

    # ---------------- 16. PHILOLOGY / LANGUAGES / TRANSLATION ----------------
    "lang_phil": _make_profile(
        emoji="📚",
        domain_label="Filoloji, Dilbilim, Edebiyat ve Çeviribilim",
        quote="“Bir dil öğrenmek, dünyayı görmek için yeni bir pencere açmaktır.” — **Johann Wolfgang von Goethe**",
        principles=[
            ("Metin Merkezli ve Filolojik Titizlik", "Birincil metni ses, biçim, sözdizim ve anlamsal katmanlarıyla özgün bağlamında çözümlemek."),
            ("Eşzamanlı ve Artzamanlı Bakış", "Dilin güncel yapısını (senkronik) tarihsel evrimiyle (diyakronik) birlikte okumak."),
            ("Kültürel Aktarım ve Çeviri Etiği", "Kelime eşleştirmesinin ötesinde üslup, pragmatik etki ve kültürel nüansı korumak."),
        ],
        glossary=[
            ("Sesbilim / Biçimbilim", "Phonology & Morphology", "Dil seslerinin ve anlamlı en küçük birimlerin (morfem) sistemi."),
            ("Sözdizim", "Syntax", "Sözcüklerin öbek ve cümle oluşturma kuralları."),
            ("Edimbilim", "Pragmatics", "Dil kullanımının bağlam, niyet ve kültürel kodlarla anlam kazanması."),
            ("Eşdeğerlik", "Equivalence", "Çeviride kaynak ve erek metin arasındaki anlamsal ve işlevsel uyum."),
            ("Metinlerarasılık", "Intertextuality", "Bir edebi metnin başka metinlerle kurduğu bilinçli/bilinçsiz diyalog."),
            ("Filolojik Tenkit", "Textual Criticism", "Yazma veya varyant nüshalar üzerinden özgün metnin inşası."),
            ("Derlem Dilbilimi", "Corpus Linguistics", "Geniş dijital metin koleksiyonları üzerinden ampirik dil analizi."),
            ("Üslupbilim", "Stylistics", "Yazar veya döneme özgü dilsel seçimlerin sistematik incelenmesi."),
            ("Sözcükbilim", "Lexicology", "Söz varlığı, etimoloji ve anlamsal alanların analizi."),
            ("Anlatıbilim", "Narratology", "Anlatıcı, zaman, odaklanma ve olay örgüsü yapılarının kuramı."),
            ("Yerelleştirme", "Localization", "Metnin hedef kültürün beklenti, biçim ve teknik kurallarına uyarlanması."),
            ("CEFR Düzeyi", "Common European Framework", "A1–C2 arası uluslararası dil yeterlilik ölçeği."),
        ],
        conventions=[
            ("Transliterasyon ve Çeviri", "Latin dışı alfabeler uluslararası romanizasyon standartlarına (Hepburn, Pinyin, ALA-LC vb.) göre aktarılır."),
            ("Akademik Atıf", "Edebiyat ve dilbilim çalışmalarında MLA 9, Chicago veya APA 7 kaynakça biçimi kullanılır."),
            ("Alıntı ve Metin İşaretleri", "Kısa alıntılar tırnak içinde, özgün terimler *italik*, fonetik gösterimler `/IPA/` içinde yazılır."),
            ("Sözlük ve Derlem", "Terminoloji doğrulamasında tek kaynak yerine en az iki yetkin sözlük ve derlem kontrol edilir."),
        ],
        axioms=[
            ("Saussure Gösterge İlkesi", "Dilsel gösterge, gösteren (ses/yazı) ile gösterilen (kavram) arasındaki uzlaşımsal bağdır."),
            ("Zipf Yasası", "Bir dil derleminde sözcük sıklığı, sıralamasının tersiyle orantılı azalır.", "$$f(r) \\propto \\frac{1}{r^s}$$"),
            ("Çeviri Skopos İlkesi", "Çeviri stratejisini erek metnin iletişim amacı (*skopos*) belirler."),
        ],
        syllabus=[
            ("1–2", "Sesbilim, Yazı Sistemi ve Temel Dilbilgisi", "IPA, telaffuz/yazım kuralları, temel söz varlığı", "Fonetik ve temel metin çalışması"),
            ("3–4", "Biçimbilim, Sözdizim ve İleri Okuma", "Cümle yapısı, zaman/kip sistemleri ve bağlaçlar", "Yapısal cümle çözümlemesi"),
            ("5–6", "Edebiyat Tarihi ve Kanonik Dönemler", "Kurucu eserler, edebi akımlar ve tür dönüşümleri", "Dönem karşılaştırma raporu"),
            ("7–8", "Yakın Okuma ve Metin Çözümlemesi", "Anlatıbilim, üslup, imgelem ve metinlerarasılık", "Yakın okuma (close reading) denemesi"),
            ("9–10", "Çeviri Kuramı ve Uygulamalı Çeviri", "Edebi, teknik ve hukuki/ticari metin çevirisi stratejileri", "Açıklamalı çeviri dosyası"),
            ("11–12", "Derlem Dilbilimi ve Dijital Filoloji", "Metin arama, frekans, kolokasyon ve terimce (glossary) yönetimi", "Küçük derlem ve terimce çalışması"),
            ("13–14", "Akademik Yazım, Araştırma ve Sözlü Sunum", "Tez cümlesi, eleştirel argüman ve kültürel arabuluculuk", "Bitirme makalesi veya çeviri projesi"),
        ],
        mermaid="""flowchart LR
    A["Birincil Metin / Yazılı-Sözlü Veri"] --> B["Dilsel Çözümleme (Ses/Biçim/Sözdizim)"]
    B --> C["Tarihsel & Kültürel Bağlam"]
    C --> D["Edebi Yorum / Çeviri Stratejisi"]
    D --> E["Derlem Kontrolü & Redaksiyon"]
    E -->|"Eleştirel Çıktı"| A""",
        lab_title="Uygulamalı Filoloji ve Çeviri Atölyesi Protokolü",
        lab_body="""1. **Kaynak Metin Profili:** Metin türü, dönemi, hedef kitlesi, üslup düzeyi ve temel terminoloji haritası çıkarılır.
2. **Dilsel ve Kültürel Zorluklar:** Deyimler, söz oyunları, tarihsel göndermeler ve sözdizimsel farklılıklar işaretlenir.
3. **Taslak Üretim ve Eşdeğerlik:** İşlevsel, anlamsal ve üslupsal eşdeğerlik stratejisi bilinçli olarak seçilir ve dipnotlarla gerekçelendirilir.
4. **Derlem ve Sözlük Teyidi:** Kritik kavramlar paralel metinler veya referans derlemlerde doğrulanır.
5. **Redaksiyon (Proofreading):** Akıcılık, tutarlılık, noktalama ve hedef dil doğallığı son kontrolden geçirilir.""",
        tracks=[
            ("Karşılaştırmalı Edebiyat & Eleştiri", "Tür, tema ve medeniyetler arası edebi etkileşimler", "Karşılaştırmalı analiz makalesi"),
            ("Teorik & Uygulamalı Dilbilim", "Sözdizim, anlambilim, edinim ve derlem çalışmaları", "Ampirik dilbilim raporu"),
            ("Çeviri, Redaksiyon & Yerelleştirme", "Edebi/teknik çeviri, yazılım yerelleştirme ve CAT araçları", "Açıklamalı çeviri & terimce"),
            ("Dijital Filoloji & Metin Madenciliği", "El yazması sayısallaştırma, NLP ve üslup ölçümü", "Derlem analiz defteri"),
        ],
        research_methods=[
            ("Yakın Okuma (Close Reading)", "Metnin sözcük, ritim ve yapı ayrıntılarından anlam inşası."),
            ("Derlem Tabanlı Nicel Analiz", "Sözcük dağılımı, eşdizimlilik (collocation) ve anahtarlık testi."),
            ("Karşılaştırmalı Çeviri Analizi", "Farklı dönem veya çevirmen tercihlerinin sistematik kıyası."),
        ],
        open_problems=[
            "Büyük dil modellerinin edebi nüans, kültürel bağlam ve az kaynaklı dillerdeki sınırları",
            "Tarihi arşiv ve el yazmalarının yüksek doğruluklu OCR ve sayısallaştırılması",
            "Çok dilli dijital kültürde dil çeşitliliğinin ve edebi mirasın korunması",
        ],
        journals=[
            ("PMLA / Modern Language Review", "Edebiyat ve karşılaştırmalı filoloji"),
            ("Language / Linguistic Inquiry", "Kuramsal dilbilim zirve yayınları"),
            ("Target / The Translator", "Çeviribilim ve kültürel aktarım"),
            ("International Journal of Corpus Linguistics", "Derlem ve nicel dil çalışmaları"),
            ("Journal of World Literature", "Küresel edebi dolaşım ve kanon"),
        ],
        standards=[
            ("Dil Yeterliliği", "CEFR (A1–C2)", "Avrupa Konseyi", "Uluslararası dinleme, okuma, konuşma ve yazma ölçeği."),
            ("Çeviri Hizmet Kalitesi", "ISO 17100", "ISO", "Çeviri, revizyon ve redaksiyon süreç standardı."),
            ("Terminoloji Yönetimi", "ISO 704 / TBX", "ISO / LISA", "Kavram ve terimce değişim formatı."),
            ("Makine Çevirisi Sonrası", "ISO 18587", "ISO", "MTPE (post-editing) kalite standartları."),
            ("Transliterasyon", "ISO 9 / Hepburn / Pinyin / ALA-LC", "ISO / LOC", "Standart alfabe dönüştürme sistemleri."),
            ("Akademik Atıf", "MLA 9 / Chicago 17", "MLA / UCP", "Edebiyat ve filoloji atıf düzeni."),
        ],
        career=[
            ("Giriş (L3–L4)", "Çevirmen / Editör / Dil Uzmanı", "Metin çevirisi, redaksiyon, alt yazı ve araştırma desteği."),
            ("Kıdemli (L5)", "Kıdemli Çevirmen / Terminolog / Yazar", "Uzmanlık alanı metinleri, kalite kontrol ve yerelleştirme."),
            ("Lider (L6)", "Dil Hizmetleri / Yayın Koordinatörü", "Çeviri bellekleri, çok dilli ekipler ve stil kılavuzu."),
            ("Akademik (L7+)", "Filolog / Dilbilimci / Profesör", "Eleştirel basımlar, sözlükler ve edebiyat kuramı."),
        ],
        textbooks=[
            ("T. Eagleton", "Literary Theory: An Introduction", "Modern edebiyat kuramlarına temel giriş."),
            ("F. de Saussure", "Course in General Linguistics", "Modern dilbilimin kurucu eseri."),
            ("L. Venuti", "The Translator's Invisibility", "Çeviride yerlileştirme ve yabancılaştırma."),
            ("M. Baker", "In Other Words", "Uygulamalı çeviribilim ve eşdeğerlik."),
        ],
        tools=[
            ("Çeviri & Terminoloji (CAT)", "`OmegaT`, `Smartcat`, `TBX/TermBase`, `TMX`"),
            ("Derlem & Dilbilim", "`AntConc`, `Sketch Engine`, `Python (NLTK/spaCy)`, `Praat`"),
            ("Araştırma & Yazım", "`Zotero`, `Obsidian`, `Anki (aralıklı tekrar)`"),
        ],
        bridges=[
            ("edebiyat_fakultesi", "turk_dili_ve_edebiyati", "Karşılaştırmalı edebiyat ve Türkoloji köprüsü"),
            ("edebiyat_fakultesi", "dilbilim", "Sesbilim, sözdizim ve edimbilim temelleri"),
            ("edebiyat_fakultesi", "mutercim_ve_tercumanlik", "Çeviri kuramı ve profesyonel yerelleştirme"),
            ("muhendislik_fakultesi", "yapay_zeka_ve_veri_muhendisligi", "Doğal dil işleme ve büyük dil modelleri"),
        ],
        prereqs=[
            ("Dilbilgisi ve Anadil Hakimiyeti", "Üst düzey okuma-yazma ve anlatım berraklığı."),
            ("Metin Disiplini", "Uzun metinleri sabırla not alarak çözümleyebilme."),
            ("Düzenli Kelime & Dinleme Rutini", "Aralıklı tekrar (SRS) ve günlük birincil metin teması."),
            ("Sözlük Kullanımı", "Tek dilli ve etimolojik sözlüklerden yararlanma becerisi."),
        ],
        core_summary="Ses/biçim/sözdizim çözümlemesi, kanonik edebiyat incelemesi, çeviribilim ve derlem araçlarını kültürel bağlamda birleştirir.",
        exam_plan=[
            ("Dilbilgisi ve Yapısal Analiz (%25)", "Biçim, sözdizim, yazım ve transliterasyon."),
            ("Okuma ve Metin Çözümleme (%25)", "Yakın okuma, anlam çıkarma ve dönem bilgisi."),
            ("Çeviri ve Eşdeğerlik (%25)", "Kaynak-erek aktarım, üslup ve terminoloji."),
            ("Edebiyat Tarihi ve Yazım (%25)", "Akımlar, eserler ve eleştirel deneme."),
        ],
        portfolio=[
            ("Yakın Okuma Makalesi", "Kanonik bir eser üzerine atıflı çözümleme."),
            ("Açıklamalı Çeviri Dosyası", "Kaynak-erek metin ve karar dipnotları."),
            ("İki Dilli Terimce (Glossary)", "En az 100 kavramlık tanımlı alan sözlüğü."),
            ("Derlem / Sıklık Analizi", "Dijital araçlarla hazırlanmış kısa rapor."),
        ],
    ),

    # ---------------- 17. EDUCATION / PEDAGOGY / TEACHING ----------------
    "edu_teach": _make_profile(
        emoji="🎓",
        domain_label="Eğitim Bilimleri, Öğretim Teknolojileri ve Pedagoji",
        quote="“Eğitim, bilgi aktarmaktan ibaret değil; öğrenenin düşünme kapasitesini özgürleştirmektir.” — **John Dewey**",
        principles=[
            ("Öğrenen Merkezli Yapılandırma", "Öğrenmeyi aktif katılım, ön bilgi aktivasyonu ve anlamlı görevlerle desteklemek."),
            ("Yapıcı Hizalama (Constructive Alignment)", "Öğrenme kazanımları, etkinlikler ve ölçme-değerlendirme araçlarını birbirine sıkı biçimde bağlamak."),
            ("Kapsayıcılık ve Farklılaştırma", "Her öğrencinin hız, gereksinim ve arka planına duyarlı evrensel tasarım (UDL) sunmak."),
        ],
        glossary=[
            ("Bloom Taksonomisi", "Bloom's Taxonomy", "Hatırlamadan yaratmaya bilişsel hedef düzeylerinin sınıflaması."),
            ("Biçimlendirici Değerlendirme", "Formative Assessment", "Öğrenme süreci devam ederken geri bildirim amaçlı ölçme."),
            ("Özetleyici Değerlendirme", "Summative Assessment", "Dönem/ünite sonunda yeterlilik düzeyini belirleyen ölçme."),
            ("İskele Kurma (Scaffolding)", "Scaffolding", "Öğrenci ustalaştıkça aşamalı azaltılan pedagojik destek."),
            ("Bilişsel Yük", "Cognitive Load", "Çalışma belleğinin sınırlı kapasitesini aşmadan öğretim tasarımı."),
            ("Farklılaştırılmış Öğretim", "Differentiation", "İçerik, süreç ve ürünü öğrenci çeşitliliğine göre uyarlama."),
            ("Rubrik", "Scoring Rubric", "Açık ölçüt ve düzey tanımlarına dayalı objektif puanlama aracı."),
            ("Evrensel Öğrenme Tasarımı", "UDL", "Çoklu temsil, ifade ve katılım yolları sunan kapsayıcı çerçeve."),
            ("Gelişimsel Uygunluk", "DAP", "Öğretimin yaş, biliş ve sosyo-duygusal düzeye uyarlanması."),
            ("Yansıtıcı Uygulama", "Reflective Practice", "Öğretmenin kendi dersini kanıtlarla gözden geçirip geliştirmesi."),
            ("Öz-Yeterlik", "Self-Efficacy", "Öğrenenin belirli bir görevi başarabileceğine dair inancı."),
            ("Öğrenme Analitiği", "Learning Analytics", "Eğitim verilerinin süreç iyileştirmek için çözümlenmesi."),
        ],
        conventions=[
            ("Kazanım Yazımı", "Hedefler ölçülebilir eylem fiilleriyle (Bloom) ve performans koşullarıyla tanımlanır."),
            ("Ölçme Kalitesi", "Her sınav/ölçek için kapsam geçerliliği, ayırt edicilik ve güvenilirlik raporlanır."),
            ("Atıf", "Eğitim bilimleri raporlarında APA 7 kaynakça formatı kullanılır."),
            ("Öğrenci Gizliliği", "Sınıf içi gözlem ve performans verileri anonimleştirilerek saklanır."),
        ],
        axioms=[
            ("Yakınsal Gelişim Alanı (Vygotsky)", "Öğrenen en hızlı, bağımsız düzeyi ile rehberli düzeyi arasındaki alanda ilerler."),
            ("Ebbinghaus Unutma Eğrisi", "Aralıklı tekrar ve geri çağırma pratiği kalıcılığı üstel artırır.", "$$R(t) = e^{-t / S}$$"),
            ("Geri Bildirim İlkesi", "Zamanında, özgül ve geliştirici geri bildirim notlamadan daha yüksek öğrenme etkisi yaratır."),
        ],
        syllabus=[
            ("1–2", "Eğitim Felsefesi ve Gelişim Psikolojisi", "Piaget, Vygotsky, motivasyon ve öğrenme kuramları", "Öğrenen profili analizi"),
            ("3–4", "Program Geliştirme ve Öğretim Tasarımı", "ADDIE, geri yönlü tasarım, kazanım ve Bloom hizalaması", "14 haftalık ünite planı"),
            ("5–6", "Alan Didaktiği ve Aktif Öğretim", "Sorgulama, proje tabanlı ve işbirlikli öğrenme yöntemleri", "Örnek ders planı (micro-lesson)"),
            ("7–8", "Ölçme ve Değerlendirme", "Rubrik, madde analizi, otantik ve portfolyo değerlendirme", "Rubrik ve sınav belirtke tablosu"),
            ("9–10", "Sınıf Yönetimi ve Kapsayıcılık", "UDL, farklılaştırma, özel gereksinim ve olumlu iklim", "Farklılaştırma eylem planı"),
            ("11–12", "Eğitim Teknolojileri ve Dijital Pedagoji", "ÖYS (LMS), etkileşimli içerik, AI okuryazarlığı", "Dijital öğrenme nesnesi"),
            ("13–14", "Öğretmenlik Uygulaması ve Eylem Araştırması", "Ders gözlemi, yansıtıcı günlük ve iyileştirme döngüsü", "Uygulama portfolyosu"),
        ],
        mermaid="""flowchart LR
    A["Kazanım & Öğrenen Analizi"] --> B["Ders Planı & Materyal (UDL)"]
    B --> C["Aktif Öğretim Uygulaması"]
    C --> D["Biçimlendirici Ölçme & Rubrik"]
    D --> E["Geri Bildirim & Yansıtma"]
    E -->|"Farklılaştırma"| B""",
        lab_title="Uygulamalı Mikro-Öğretim ve Ders Planı Protokolü",
        lab_body="""1. **Giriş ve Dikkat Çekme (5 dk):** Ön bilgileri harekete geçiren somut bir soru veya yaşam problemi sunulur.
2. **Hedef Paylaşımı (2 dk):** Ders sonunda öğrenenin *ne yapabileceği* açık, öğrenci dostu dille paylaşılır.
3. **Yapılandırılmış Keşif / Model Olma (15 dk):** Kavram görsel, sözel ve somut örneklerle (ikili kodlama) işlenir.
4. **Aktif Uygulama ve İskele Kurma (15 dk):** Eşli veya grup görevleriyle uygulama yapılır; anlık geri bildirim verilir.
5. **Kapanış ve Çıkış Kartı (3 dk):** 2 soruluk hızlı yoklama ile kavram yanılgıları saptanır ve sonraki ders uyarlanır.""",
        tracks=[
            ("Öğretim Tasarımı & EdTech", "Çevrimiçi öğrenme, oyunlaştırma ve adaptif sistemler", "SCORM/etkileşimli ders modülü"),
            ("Ölçme, Değerlendirme & Analitik", "Sınav geliştirme, psikometri ve öğrenme analitiği", "Belirtke ve madde analizi raporu"),
            ("Kapsayıcı Eğitim & Rehberlik", "UDL, bireyselleştirilmiş eğitim planı (BEP) ve destek", "Kapsayıcı müdahale dosyası"),
            ("Program Geliştirme & Liderlik", "Kurumsal müfredat değerlendirme ve öğretmen eğitimi", "Kurum gelişim yol haritası"),
        ],
        research_methods=[
            ("Eylem Araştırması", "Sınıf içi sorunu çözmeye yönelik planla-uygula-gözlemle-yansıt döngüsü."),
            ("Ön Test–Son Test Desenleri", "Öğretim müdahalesinin etki büyüklüğünün (Cohen's $d$) ölçümü."),
            ("Ders Gözlemi ve İçerik Analizi", "Yapılandırılmış gözlem formlarıyla öğretim niteliğinin incelenmesi."),
        ],
        open_problems=[
            "Üretken yapay zekanın akademik dürüstlük ve üst düzey düşünme ile sağlıklı bütünleştirilmesi",
            "Bireyselleştirilmiş öğrenme teknolojilerinin eşitlikçi ve erişilebilir kılınması",
            "Öğretmen tükenmişliğini azaltan etkili destek ve mesleki gelişim modelleri",
        ],
        journals=[
            ("Educational Researcher / Review of Educational Research", "Eğitim bilimleri amiral yayınları"),
            ("Computers & Education", "Eğitim teknolojileri zirve dergisi"),
            ("Journal of Educational Psychology", "Öğrenme ve bilişsel gelişim"),
            ("Teaching and Teacher Education", "Öğretmen eğitimi ve sınıf uygulaması"),
            ("Assessment & Evaluation in Higher Education", "Ölçme-değerlendirme yenilikleri"),
        ],
        standards=[
            ("Eğitim Teknolojisi", "ISTE / DigCompEdu", "ISTE / AB", "Eğitimci dijital yeterlilik çerçeveleri."),
            ("Öğretmen Yeterlikleri", "MEB ÖYGM / InTASC", "MEB / CCSSO", "Ulusal ve uluslararası mesleki yeterlilikler."),
            ("Erişilebilirlik", "WCAG 2.2 AA / UDL", "W3C / CAST", "Dijital içerik ve öğrenme erişilebilirliği."),
            ("Kalite Güvence", "EPDAD / YÖKAK", "EPDAD / YÖKAK", "Eğitim programı akreditasyon standartları."),
            ("Öğrenme Standartları", "xAPI / SCORM / LTI", "ADL / 1EdTech", "Dijital öğrenme nesnesi birlikte çalışabilirliği."),
            ("Veri ve Etik", "KVKK / APA 7", "KVKK / APA", "Öğrenci verisi gizliliği ve araştırma etiği."),
        ],
        career=[
            ("Giriş (L3–L4)", "Öğretmen / Eğitim Uzmanı", "Ders yürütme, materyal hazırlama ve sınıf değerlendirmesi."),
            ("Kıdemli (L5)", "Kıdemli Eğitimci / Öğretim Tasarımcısı", "Program geliştirme, mentorluk ve ölçme tasarımı."),
            ("Lider (L6)", "Bölüm Başkanı / Eğitim Koordinatörü", "Akreditasyon, zümre liderliği ve kalite güvencesi."),
            ("Üst Düzey (L7+)", "Okul/Akademi Müdürü / Akademisyen", "Kurumsal eğitim politikası ve araştırma liderliği."),
        ],
        textbooks=[
            ("J. Biggs & C. Tang", "Teaching for Quality Learning at University", "Yapıcı hizalama standardı."),
            ("R. E. Slavin", "Educational Psychology", "Gelişim, öğrenme ve sınıf uygulaması."),
            ("G. Wiggins & J. McTighe", "Understanding by Design", "Geri yönlü öğretim tasarımı."),
            ("C. A. Tomlinson", "The Differentiated Classroom", "Farklılaştırılmış öğretim pratiği."),
        ],
        tools=[
            ("İçerik & Etkileşim", "`H5P`, `Moodle/Canvas`, `Anki`, `GeoGebra`, `PhET`"),
            ("Değerlendirme", "`Google Forms`, `Quizizz`, `Rubistar`, `Jamovi`"),
            ("Tasarım & Araştırma", "`Canva/Excalidraw`, `Obsidian`, `Zotero`"),
        ],
        bridges=[
            ("egitim_fakultesi", "bilgisayar_ve_ogretim_teknolojileri_egitimi", "Dijital pedagoji ve öğrenme tasarımı"),
            ("edebiyat_fakultesi", "psikoloji", "Gelişim, bellek ve motivasyon psikolojisi"),
            ("ortak_dersler_ve_yetkinlikler", "zihin_mimarisi", "Kavram haritaları ve üst-bilişsel öğrenme"),
            ("ortak_dersler_ve_yetkinlikler", "hizli_ogrenme_teknikleri", "Aralıklı tekrar ve aktif geri çağırma"),
        ],
        prereqs=[
            ("Alan Bilgisi Temeli", "Öğretilecek disiplinin çekirdek kavramlarına hakimiyet."),
            ("İletişim ve Empati", "Farklı yaş ve öğrenme profilleriyle yapıcı etkileşim."),
            ("Temel Dijital Beceriler", "Sunum, belge ve çevrimiçi etkileşim araçlarını kullanma."),
            ("Gözlem ve Yansıtma", "Kendi uygulamasını objektif değerlendirebilme."),
        ],
        core_summary="Öğrenme kuramları, geri yönlü öğretim tasarımı, kapsayıcı sınıf yönetimi, ölçme-değerlendirme ve dijital pedagojiyi birleştirir.",
        exam_plan=[
            ("Gelişim ve Öğrenme Kuramları (%25)", "Bilişsel, sosyal ve motivasyon modelleri."),
            ("Program ve Alan Didaktiği (%30)", "Kazanım hizalama, aktif yöntemler ve ders planı."),
            ("Ölçme ve Değerlendirme (%25)", "Rubrik, geçerlilik-güvenilirlik ve geri bildirim."),
            ("Kapsayıcılık ve Eğitim Teknolojisi (%20)", "UDL, farklılaştırma ve dijital materyal."),
        ],
        portfolio=[
            ("Örnek Ünite ve Ders Planları", "En az 3 farklı yöntemle yapılandırılmış plan."),
            ("Rubrik ve Belirtke Tablosu", "Kazanımlarla eşleşmiş ölçme araçları."),
            ("Dijital Öğrenme Materyali", "Erişilebilir, etkileşimli içerik prototipi."),
            ("Mikro-Öğretim Yansıtma Raporu", "Öz-değerlendirme ve akran geri bildirimi."),
        ],
    ),

    # ---------------- 18. ARCHITECTURE / DESIGN / ARTS / COMMUNICATION ----------------
    "arch_design": _make_profile(
        emoji="🎨",
        domain_label="Mimarlık, Tasarım, Güzel Sanatlar ve Görsel Kültür",
        quote="“İyi tasarım olabildiğince az tasarımdır; biçim, işlev ve duygunun dürüst dengesidir.” — **Dieter Rams**",
        principles=[
            ("İşlev, Estetik ve Tektonik Bütünlük", "Biçimsel kararı ergonomi, malzeme dürüstlüğü, yapı ve kültürel anlamla birlikte kurmak."),
            ("İteratif Eskiz ve Eleştiri Döngüsü", "Fikirleri hızlı prototip, maket ve stüdyo kritiği (jury) yoluyla olgunlaştırmak."),
            ("Sürdürülebilirlik ve İnsan Ölçeği", "Işık, akustik, erişilebilirlik ve ekolojik ayak izini tasarımın başlangıcına yerleştirmek."),
        ],
        glossary=[
            ("Kompozisyon", "Composition", "Oran, ritim, denge, vurgu ve boşluk ilkeleriyle görsel/mekansal bütünlük."),
            ("Tipografi / Izgara", "Typography & Grid", "Okunabilirlik ve hiyerarşiyi yöneten modüler düzen sistemi."),
            ("Ergonomi", "Human Factors", "İnsan beden ölçüleri (antropometri) ve algısıyla tasarım uyumu."),
            ("Sürdürülebilir Malzeme", "Eco-Material", "Düşük gömülü enerjili, onarılabilir ve geri dönüştürülebilir malzeme."),
            ("Prototip / Maket", "Prototyping", "Tasarım kararlarını ölçekli fiziksel veya dijital modelle sınama."),
            ("Erişilebilirlik", "Universal Design", "Engelli ve yaşlı dahil tüm kullanıcıların eşit katılımını sağlayan tasarım."),
            ("Renk Kuramı", "Color Theory", "Kontrast, doygunluk, armoni ve algısal etki ilkeleri."),
            ("Anlatı ve Senaryo", "Visual Narrative", "İzleyici/kullanıcı deneyimini zaman ve mekan boyunca kurgulama."),
            ("Süreç Dosyası (Portfolyo)", "Design Portfolio", "Sorun tanımından nihai ürüne karar zincirini gösteren küratörlü seçki."),
            ("Koruma / Restorasyon", "Conservation", "Tarihi ve kültürel değerlerin özgünlüğünü koruyarak yaşatma."),
            ("İkonografi / Göstergebilim", "Semiotics", "Görsel işaretlerin kültürel ve simgesel anlam katmanları."),
            ("Stüdyo Kritiği", "Design Critique", "Tasarımın kavramsal ve teknik tutarlılığını sınayan açık değerlendirme."),
        ],
        conventions=[
            ("Ölçek ve Temsil", "Mekansal ve ürün çizimlerinde ölçek, kesit yönü, kuzey oku ve ölçü çizgileri eksiksiz verilir."),
            ("Renk Profili", "Baskı işlerinde CMYK/Pantone (300 DPI), dijital çıktılarda sRGB/Display P3 kullanılır."),
            ("Görsel Atıf ve Telif", "Referans görsel ve eserler sanatçı, yıl, teknik, boyut ve lisans bilgisiyle belgelenir."),
            ("Sunum Paftası", "Hiyerarşik başlık, diyagram, konsept metni ve görseller modüler ızgara üzerinde düzenlenir."),
        ],
        axioms=[
            ("Altın Oran ve Modüler Ölçek", "Uyumlu oran ve ölçek sistemlerinin geometrik temeli.", "$$\\varphi = \\frac{1 + \\sqrt{5}}{2} \\approx 1.618$$"),
            ("Vitruvius Üçlüsü", "Sağlamlık (*firmitas*), işlevsellik (*utilitas*) ve estetik (*venustas*) dengesi."),
            ("WCAG Kontrast İlkesi", "Metin ve arayüz okunabilirliğinde minimum parlaklık kontrast oranı (4.5:1)."),
        ],
        syllabus=[
            ("1–2", "Temel Tasarım ve Görme Disiplini", "Nokta, çizgi, leke, ritim, oran, perspektif ve eskiz", "Temel tasarım kompozisyon serisi"),
            ("3–4", "Sanat/Tasarım Tarihi ve Estetik", "Dönemler, akımlar, eleştirel kuram ve ikonografi", "Karşılaştırmalı eser analizi"),
            ("5–6", "Malzeme, Teknik ve Zanaat", "Yüzey, doku, ışık, renk ve üretim teknikleri", "Malzeme deneme kataloğu"),
            ("7–8", "Dijital Üretim ve Modelleme", "Vektör, raster, 3B modelleme, render ve kurgu", "Dijital prototip/eser"),
            ("9–10", "Stüdyo I: Kavramdan Forma", "Kullanıcı/mekan analizi, konsept geliştirme, kritik", "Ara jüri paftası / maket"),
            ("11–12", "Stüdyo II: Uygulama ve Detay", "İleri teknik detay, sürdürülebilirlik, akustik/erişilebilirlik", "Detay ve uygulama dosyası"),
            ("13–14", "Kürasyon, Telif ve Portfolyo", "Sergileme, sanat/tasarım hukuku ve profesyonel sunum", "Bütünleşik bitirme portfolyosu"),
        ],
        mermaid="""flowchart LR
    A["Araştırma, Bağlam & İlham"] --> B["Eskiz & Kavram Geliştirme"]
    B --> C["Prototip / Maket / Taslak"]
    C --> D["Stüdyo Kritiği (Jüri)"]
    D --> E["Detay, Malzeme & Uygulama"]
    E -->|"Sergi & Portfolyo"| A""",
        lab_title="Uygulamalı Stüdyo ve Eleştiri (Jüri) Protokolü",
        lab_body="""1. **Problem ve Bağlam Panosu:** Kullanıcı/izleyici, kültürel çevre, kısıtlar ve ilham kaynakları tek bakışta okunabilir biçimde özetlenir.
2. **En Az 3 Alternatif Konsept:** Tek fikre saplanmadan farklı biçim/anlatı/malzeme yaklaşımını test eden hızlı eskiz veya maketler üretilir.
3. **Teknik ve Ergonomik Doğrulama:** Ölçek, kontrast, erişilebilirlik, malzeme dayanımı veya sahne/ışık koşulları ölçülür.
4. **Yapılandırılmış Kritik:** Sunumda ne *yapıldığı* değil, hangi kararın *neden* verildiği savunulur; gelen geri bildirimler revizyon günlüğüne işlenir.
5. **Nihai Sunum ve Arşiv:** Yüksek çözünürlüklü belgeler, süreç fotoğrafları ve teknik açıklamalar portfolyo standardında arşivlenir.""",
        tracks=[
            ("Mekansal ve Çevresel Tasarım", "İç/dış mekan, ışık, sürdürülebilirlik ve kullanıcı akışı", "Uygulama paftası ve ölçekli maket"),
            ("Ürün, Malzeme ve Endüstriyel Tasarım", "İmalat uyumlu form, ergonomi ve prototipleme", "Üretilebilir ürün dosyası"),
            ("Görsel Kültür, Medya ve Dijital Sanat", "Tipografi, animasyon, etkileşimli sahne ve kürasyon", "Küratörlü dijital eser/film"),
            ("Koruma, Tarih ve Araştırma", "Kültürel miras belgeleme, eleştiri ve sergi tasarımı", "Araştırma ve sergi kataloğu"),
        ],
        research_methods=[
            ("Tasarım Tabanlı Araştırma", "Prototipleme ve yinelemeli değerlendirme yoluyla bilgi üretimi."),
            ("İkonografik ve Biçimsel Analiz", "Eserlerin kompozisyon, malzeme ve sembolik katmanlarının okunması."),
            ("Kullanıcı ve Mekan Gözlemi", "Davranış haritalama ve kullanılabilirlik testleri."),
        ],
        open_problems=[
            "Üretken yapay zeka araçlarında telif, özgünlük ve sanatçı emeğinin korunması",
            "Hızlı tüketime karşı onarılabilir, yerel ve düşük karbonlu tasarım ekosistemi",
            "Dijital koruma ile fiziksel özgünlük arasındaki küratöryel denge",
        ],
        journals=[
            ("Design Studies / Design Issues", "Tasarım kuramı ve araştırma metodolojisi"),
            ("Leonardo (MIT Press)", "Sanat, bilim ve teknoloji kesişimi"),
            ("Architectural Review / JAE", "Mimarlık ve mekansal eleştiri"),
            ("Oxford Art Journal / Art Bulletin", "Sanat tarihi ve görsel kültür"),
            ("Journal of Cultural Heritage", "Koruma ve restorasyon bilimi"),
        ],
        standards=[
            ("Erişilebilirlik", "TS 9111 / WCAG 2.2 AA", "TSE / W3C", "Fiziksel mekan ve dijital tasarım erişilebilirliği."),
            ("Baskı & Renk", "ISO 12647 / ICC Profil", "ISO / ICC", "Renk yönetimi ve baskı tutarlılığı."),
            ("Koruma İlkeleri", "Venedik Tüzüğü / Nara Belgesi", "ICOMOS", "Kültürel miras restorasyon ilkeleri."),
            ("Telif ve Lisans", "FSEK / Creative Commons", "TBMM / CC", "Sanat ve tasarım eserlerinin fikri mülkiyeti."),
            ("Sürdürülebilir Yapı", "LEED / BREEAM", "USGBC / BRE", "Yeşil ve sağlıklı çevre sertifikasyonları."),
            ("Görsel Temsil", "ISO 128", "ISO", "Teknik ve mimari çizim standardı."),
        ],
        career=[
            ("Giriş (L3–L4)", "Tasarımcı / Asistan / Sanatçı", "Konsept desteği, modelleme, görselleştirme ve üretim takibi."),
            ("Kıdemli (L5)", "Senior Designer / Küratör / Uzman", "Proje yürütücülüğü, müşteri iletişimi ve teknik detay."),
            ("Lider (L6)", "Tasarım / Sanat Direktörü", "Görsel kimlik, stüdyo yönetimi ve kalite standardı."),
            ("Üst Düzey (L7+)", "Kurucu Ortak / Başküratör / Profesör", "Disiplinde öncü üretim, sergi ve kültürel etki."),
        ],
        textbooks=[
            ("D. Norman", "The Design of Everyday Things", "İnsan merkezli tasarım ve ergonomi."),
            ("J. Albers", "Interaction of Color", "Renk algısı ve etkileşimi klasiği."),
            ("E. H. Gombrich", "The Story of Art", "Sanat tarihine bütüncül giriş."),
            ("F. D. K. Ching", "Architecture: Form, Space, and Order", "Biçim, mekan ve düzen ilkeleri."),
        ],
        tools=[
            ("2B & Tipografi", "`Inkscape`, `GIMP/Krita`, `Figma`, `Scribus`"),
            ("3B & Modelleme", "`Blender`, `FreeCAD`, `Rhino/Grasshopper`, `Godot`"),
            ("Video, Ses & Kürasyon", "`DaVinci Resolve`, `Audacity`, `OBS`, `Tropy`"),
        ],
        bridges=[
            ("mimarlik_fakultesi", "mimarlik", "Mekan, oran ve sürdürülebilir çevre tasarımı"),
            ("guzel_sanatlar_fakultesi", "fotograf", "Işık, kadraj ve görsel anlatı dili"),
            ("iletisim_fakultesi", "yeni_medya_ve_iletisim", "Dijital kültür, platform ve izleyici etkileşimi"),
            ("edebiyat_fakultesi", "sanat_tarihi", "Tarihsel dönemler ve ikonografi"),
        ],
        prereqs=[
            ("Gözlem ve Eskiz Alışkanlığı", "Günlük eskiz, fotoğraf veya not defteriyle görsel hafıza."),
            ("Temel Bilgisayar Kullanımı", "Dosya düzeni, çözünürlük ve katman kavramı."),
            ("Eleştiriye Açıklık", "Fikri kişilikten ayırarak yapıcı kritik alabilme."),
            ("Kültürel Merak", "Sergi, film, mekan ve kitap tüketimi rutini."),
        ],
        core_summary="Temel tasarım ilkeleri, malzeme/teknik ustalık, tarih-eleştiri, dijital üretim ve stüdyo kritiği sürecini portfolyoya dönüştürür.",
        exam_plan=[
            ("Temel Tasarım ve Estetik (%25)", "Kompozisyon, oran, renk ve tipografi."),
            ("Tarih, Kuram ve Eleştiri (%25)", "Akımlar, kavramlar ve eser çözümlemesi."),
            ("Malzeme, Teknik ve Uygulama (%25)", "Üretim yöntemleri, ölçek ve erişilebilirlik."),
            ("Portfolyo ve Kavram Savunusu (%25)", "Süreç belgelenmesi ve sunum tutarlılığı."),
        ],
        portfolio=[
            ("Küratörlü Süreç Portfolyosu", "Araştırmadan nihai ürüne 4–6 seçilmiş proje."),
            ("Malzeme ve Eskiz Defteri", "Fiziksel/dijital denemeler ve notlar."),
            ("Teknik Çizim / Üretim Dosyası", "Ölçek, ölçü veya renk/baskı spesifikasyonu."),
            ("Kavram ve Sanatçı Metni", "Kısa, tutarlı ve atıflı proje açıklaması."),
        ],
    ),

    # ---------------- 19. COMMUNICATION / JOURNALISM / CINEMA ----------------
    "comm_media": _make_profile(
        emoji="📡",
        domain_label="İletişim, Gazetecilik, Sinema ve Dijital Medya",
        quote="“Ortam, mesajın ta kendisidir; teknolojinin biçimi toplumsal algıyı yeniden kurar.” — **Marshall McLuhan**",
        principles=[
            ("Doğruluk, Teyit ve Editoryal Bağımsızlık", "Her iddiayı en az iki bağımsız kaynakla doğrulamak ve olguyu yorumdan ayırmak."),
            ("Anlatı Mimarisi ve Hedef Kitle", "Görsel, işitsel ve metinsel dili mecranın ritmine ve izleyici ihtiyacına göre tasarlamak."),
            ("Medya Etiği ve Toplumsal Sorumluluk", "Özel hayatın gizliliği, nefret söylemi yasağı ve telif/alıntı dürüstlüğüne uymak."),
        ],
        glossary=[
            ("Gündem Belirleme", "Agenda Setting", "Medyanın neyin *düşünüleceğini* önceliklendirme gücü."),
            ("Çerçeveleme", "Framing", "Bir olayın belirli bağlam ve vurgularla sunulması tekniği."),
            ("Teyitçilik (Fact-Checking)", "Verification", "Metin, görsel ve video içeriklerin açık kaynaklarla doğrulanması."),
            ("Sinematografi", "Cinematography", "Kamera açısı, hareketi, lens ve ışıkla görsel duygu kurma."),
            ("Kurgu (Montaj)", "Editing", "Ritim, süreklilik ve anlam üretmek için çekimlerin sıralanması."),
            ("Kriz İletişimi", "Crisis Comm", "İtibar veya güvenlik krizlerinde hızlı, şeffaf ve tutarlı bilgilendirme."),
            ("Anlatı Yayı", "Narrative Arc", "Serim, düğüm, doruk ve çözüm üzerinden dramatik ilerleme."),
            ("Erişim ve Etkileşim", "Reach & Engagement", "İçeriğin yayılımı ve izleyici aksiyon oranı."),
            ("Algoritmik Dağıtım", "Algorithmic Feed", "Platform öneri sistemlerinin içerik görünürlüğüne etkisi."),
            ("Kamusal Alan", "Public Sphere", "Yurttaşların rasyonel tartışma yürüttüğü ortak iletişim alanı."),
            ("Telif ve Adil Kullanım", "Copyright", "Eser kullanımında izin, atıf ve kaynak hakları."),
            ("Çoklu Mecra Anlatısı", "Transmedia", "Bir hikayenin farklı platformlarda birbirini tamamlayarak yayılması."),
        ],
        conventions=[
            ("Haber Dili", "5N1K ilkeleri ve ters piramit kurgusu nesnel, aktif ve kısa cümlelerle uygulanır."),
            ("Video / Ses Teknik", "Yayınlarda 24/25/30 fps tutarlılığı, -14 LUFS çevrimiçi ses standardı ve altyazı sağlanır."),
            ("Kaynak Atfı", "Tüm veri, görsel ve röportajlarda tarih, yer ve kaynak izni belirtilir."),
            ("Kriz ve Düzeltme", "Hatalı içerik silinmeden şeffaf düzeltme notuyla (errata) güncellenir."),
        ],
        axioms=[
            ("Shannon–Weaver İletişim Modeli", "Kaynak → Kodlayıcı → Kanal (+ Gürültü) → Çözücü → Alıcı zinciri."),
            ("5N1K Doğrulama Kuralı", "Ne, Nerede, Ne zaman, Nasıl, Neden ve Kim sorularının kanıtla yanıtlanması."),
            ("İki Bağımsız Kaynak İlkesi", "Hassas iddialar tek taraflı beyanla yayımlanmaz."),
        ],
        syllabus=[
            ("1–2", "İletişim Kuramları ve Medya Ekolojisi", "Kitle iletişimi, göstergebilim, gündem belirleme ve etik", "Medya çözümleme raporu"),
            ("3–4", "Metin Yazarlığı ve Anlatı", "Haber yazımı, senaryo yapısı, ikna ve editoryal dil", "Dosya haber veya kısa senaryo"),
            ("5–6", "Fotoğraf, Ses ve Işık Temelleri", "Pozlama, mikrofon seçimi, ses temizleme ve aydınlatma", "3 dakikalık ses/görsel etüt"),
            ("7–8", "Kamera, Çekim ve Kurgu", "Çekim ölçekleri, süreklilik, ritim ve renk düzeltme", "Kısa belgesel/video projesi"),
            ("9–10", "Teyitçilik ve Veri Gazeteciliği", "Tersine görsel arama, coğrafi konumlama, grafik anlatı", "Veri destekli araştırma dosyası"),
            ("11–12", "Dijital Strateji, PR ve Kriz", "Hedef kitle, kampanya planlama, medya ilişkileri, kriz kiti", "Kampanya & kriz iletişim planı"),
            ("13–14", "Yayın Hukuku ve Yapım Portfolyosu", "Telif, kişilik hakları, festival/yayın dağıtımı", "Yayın hazır bitirme yapımı"),
        ],
        mermaid="""flowchart LR
    A["Konu, Araştırma & Teyit"] --> B["Senaryo / Yayın Planı"]
    B --> C["Çekim, Ses & İçerik Üretimi"]
    C --> D["Kurgu, Grafik & Altyazı"]
    D --> E["Yayın, Dağıtım & Etik Kontrol"]
    E -->|"İzleyici Analitiği"| A""",
        lab_title="Uygulamalı Teyit ve Yayın Kontrol Protokolü",
        lab_body="""1. **Kaynak Kimliği:** Görsel, video veya beyanın ilk yayınlandığı hesap, tarih ve yer tersine arama/meta veriyle saptanır.
2. **Coğrafi ve Zamansal Doğrulama:** Görüntüdeki tabela, gölge açısı, hava durumu ve mimari uydu görüntüleriyle eşleştirilir.
3. **Çapraz Beyan:** Karşı tarafın görüşü ve bağımsız uzman yorumu dengeli biçimde dosyaya eklenir.
4. **Hukuk ve Etik Süzgeci:** Hakaret, nefret söylemi, özel hayat ihlali ve telif riski denetlenir.
5. **Erişilebilirlik:** Açık altyazı, ses seviyesi dengesi (-14 LUFS) ve mobil okunabilir grafikler eklenir.""",
        tracks=[
            ("Araştırmacı & Veri Gazeteciliği", "Açık veri, görselleştirme ve uzun soluklu dosya habercilik", "Etkileşimli veri haberi"),
            ("Sinema, Belgesel & Kurgu", "Görüntü yönetimi, ses tasarımı ve post-prodüksiyon", "Festival standardında kısa film"),
            ("Stratejik İletişim & Marka", "PR, kampanya yönetimi ve itibar/kriz iletişimi", "Bütünleşik iletişim stratejisi"),
            ("Dijital Platform & Podcast", "Çok kanallı anlatı, izleyici büyüme ve sesli yayıncılık", "Pilot seri ve analitik raporu"),
        ],
        research_methods=[
            ("İçerik ve Çerçeveleme Analizi", "Medya çıktılarında tema ve dil örüntülerinin nicel kodlanması."),
            ("İzleyici ve Alımlama Çalışması", "Odak grup, anket ve platform etkileşim analizi."),
            ("Açık Kaynak Doğrulama", "Dijital iz ve arşiv taramasıyla olgu teyidi."),
        ],
        open_problems=[
            "Sentetik medya (deepfake) çağında görsel doğrulama ve kamu güveni",
            "Dikkat ekonomisinde nitelikli, uzun soluklu haberciliğin sürdürülebilirliği",
            "Platform algoritmalarının kutuplaşma ve bilgi ekosistemi üzerindeki etkileri",
        ],
        journals=[
            ("Journal of Communication", "İletişim bilimi amiral yayını"),
            ("New Media & Society", "Dijital kültür ve platform çalışmaları"),
            ("Journalism Studies", "Habercilik, teyit ve etik"),
            ("Screen / Cinema Journal", "Film kuramı ve görsel anlatı"),
            ("Public Relations Review", "Stratejik iletişim ve kriz yönetimi"),
        ],
        standards=[
            ("Gazetecilik Etiği", "TGC Hak ve Sorumluluk Bildirgesi", "TGC / IFJ", "Doğruluk, bağımsızlık ve kişilik hakları."),
            ("Teyitçilik", "IFCN İlkeler Kılavuzu", "Poynter / IFCN", "Tarafsızlık, şeffaf kaynak ve düzeltme ilkeleri."),
            ("Yayın Ses/Görüntü", "EBU R128 / Rec.709", "EBU / ITU", "Yayın ses yüksekliği ve renk uzayı standardı."),
            ("Erişilebilirlik", "WCAG 2.2 / Altyazı Standartları", "W3C", "İşitme/görme erişilebilirliği."),
            ("Basın ve Telif Hukuku", "FSEK / Basın Kanunu", "TBMM", "İfade özgürlüğü, telif ve tekzip kuralları."),
            ("Ölçümleme", "Barcelona Principles 3.0", "AMEC", "İletişim ve PR etki ölçümü."),
        ],
        career=[
            ("Giriş (L3–L4)", "Muhabir / Editör / Yapım Asistanı", "Haber toplama, metin/video düzenleme ve saha desteği."),
            ("Kıdemli (L5)", "Kıdemli Editör / Yönetmen / PR Uzmanı", "Dosya yönetimi, prodüksiyon ve kampanya liderliği."),
            ("Lider (L6)", "Yayın Yönetmeni / İletişim Müdürü", "Editoryal çizgi, kriz yönetimi ve bütçe."),
            ("Üst Düzey (L7+)", "Genel Yayın Yönetmeni / CMO", "Medya kuruluşu veya marka iletişim stratejisi."),
        ],
        textbooks=[
            ("M. McLuhan", "Understanding Media", "Medya ekolojisi klasiği."),
            ("B. Kovach & T. Rosenstiel", "The Elements of Journalism", "Doğruluk ve gazetecilik etiği."),
            ("R. McKee", "Story", "Senaryo ve dramatik yapı rehberi."),
            ("B. Brown", "Cinematography: Theory and Practice", "Görsel dil ve kamera teknikleri."),
        ],
        tools=[
            ("Kurgu & Görsel", "`DaVinci Resolve`, `OBS Studio`, `GIMP/Inkscape`, `Blender`"),
            ("Ses & Podcast", "`Audacity`, `Reaper`, `ffmpeg`"),
            ("Teyit & Veri", "`InVID/WeVerify`, `Flourish/Datawrapper`, `Google Earth`, `Zotero`"),
        ],
        bridges=[
            ("iletisim_fakultesi", "yeni_medya_ve_iletisim", "Dijital platform ve ağ toplumu analizi"),
            ("guzel_sanatlar_fakultesi", "fotograf", "Işık, kompozisyon ve görsel dil"),
            ("edebiyat_fakultesi", "sosyoloji", "Kamusal alan, kültür ve kitle davranışı"),
            ("hukuk_fakultesi", "hukuk", "İfade özgürlüğü, telif ve medya hukuku"),
        ],
        prereqs=[
            ("Anadil Yazım Hakimiyeti", "Dilbilgisi, noktalama ve açık ifade gücü."),
            ("Genel Kültür ve Güncel Gündem", "Yerel ve küresel gelişmeleri çoklu kaynaktan izleme."),
            ("Temel Dijital Medya", "Dosya formatları, çözünürlük ve telif bilinci."),
            ("Araştırmacı Şüphecilik", "Her iddiayı kaynağından sorgulama alışkanlığı."),
        ],
        core_summary="İletişim kuramları, editoryal yazım, görsel-işitsel prodüksiyon, teyitçilik ve stratejik kriz iletişimini projelerle birleştirir.",
        exam_plan=[
            ("Kuram ve Medya Etiği (%25)", "İletişim modelleri, sorumluluk ve hukuk."),
            ("Yazım, Anlatı ve Senaryo (%25)", "5N1K, yapı ve editoryal doğruluk."),
            ("Prodüksiyon ve Teknik (%25)", "Kamera, ışık, ses ve kurgu ilkeleri."),
            ("Teyit ve Stratejik İletişim (%25)", "Doğrulama, kriz yönetimi ve ölçümleme."),
        ],
        portfolio=[
            ("Yayınlanmış/Hazır Dosya veya Belgesel", "Kurgu, kaynak ve erişilebilirlik onaylı içerik."),
            ("Teyit (Fact-Check) Raporu", "Adım adım doğrulama ve kaynak haritası."),
            ("Kampanya / Kriz İletişim Planı", "Hedef kitle, mesaj ve ölçüm KPI'ları."),
            ("Teknik Reel / Seçki", "2–3 dakikalık en iyi görsel-işitsel örnekler."),
        ],
    ),

    # ---------------- 20. AGRICULTURE / VETERINARY / FOOD / FOREST ----------------
    "agri_nature": _make_profile(
        emoji="🌱",
        domain_label="Tarım, Ziraat, Hayvancılık, Gıda ve Doğa Teknolojileri",
        quote="“Toprağın sağlığı, toplumun sağlığının ve medeniyetin sürekliliğinin ilk koşuludur.” — **Norman Borlaug**",
        principles=[
            ("Verim ve Ekosistem Dengesi", "Birim alandan yüksek kaliteyi toprak, su ve biyoçeşitliliği tüketmeden üretmek."),
            ("Entegre Zararlı ve Besin Yönetimi", "Kimyasal girdiyi en aza indiren biyolojik, kültürel ve hassas tarım yaklaşımları."),
            ("Tarladan Sofraya İzlenebilirlik", "Gıda güvenliği, hijyen (HACCP) ve soğuk zincir standartlarını her halkada korumak."),
        ],
        glossary=[
            ("Toprak pH / EC", "Soil Reaction & Salinity", "Besin alınabilirliği ve tuzluluk stresini gösteren temel parametreler."),
            ("Entegre Mücadele (IPM)", "Integrated Pest Mgmt", "Biyolojik, mekanik ve kontrollü kimyasal yöntemlerin bütüncül kullanımı."),
            ("Evapotranspirasyon", "ET", "Topraktan buharlaşma ve bitkiden terlemeyle toplam su kaybı."),
            ("Islah ve Seleksiyon", "Breeding", "Verim, dayanıklılık ve kalite için genetik seçilim süreci."),
            ("HACCP", "Food Safety System", "Tehlike analizi ve kritik kontrol noktalarıyla gıda güvenliği."),
            ("Hassas Tarım", "Precision Ag", "Uydu, İHA ve sensör verileriyle değişken oranlı girdi uygulaması."),
            ("Rasyon Formülasyonu", "Ration Formulation", "Hayvanın yaş ve verim ihtiyacına göre dengeli yem bileşimi."),
            ("Soğuk Zincir", "Cold Chain", "Hasat sonrası bozulmayı önleyen kesintisiz sıcaklık kontrolü."),
            ("NDVI", "Vegetation Index", "Uydu görüntülerinden bitki sağlığı ve biyokütle kestirim indeksi."),
            ("Organik Madde", "Organic Matter", "Toprağın su tutma, yapı ve mikrobiyal canlılık temeli."),
            ("Biyogüvenlik", "Biosecurity", "Sürü veya seraya hastalık girişini önleyen yalıtım protokolleri."),
            ("Sürdürülebilir Verim", "Sustainable Yield", "Doğal kaynağın yenilenme kapasitesini aşmayan hasat düzeyi."),
        ],
        conventions=[
            ("Arazi Deneme Düzeni", "Tarla ve sera denemelerinde tesadüf blokları (RCBD) ve en az 3 tekerrür uygulanır."),
            ("Birim Standardı", "Gübre/tohum/verim hesaplarında `kg/da` veya `t/ha` birimleri açıkça belirtilir."),
            ("Pestisit ve İlaç Kalıntısı", "Etken madde dozları, bekleme süreleri (PHI) ve MRL limitleri etiket standardıyla verilir."),
            ("Biyolojik Adlandırma", "Bitki, hayvan ve etmen türleri Latince binominal adlarıyla (*italik*) yazılır."),
        ],
        axioms=[
            ("Liebig Minimum Yasası", "Bitki gelişimini, miktarı en düşük olan sınırlayıcı besin elementi belirler."),
            ("NDVI Bitki Sağlığı İndeksi", "Yakın kızılötesi (NIR) ve kırmızı yansıma oranı.", "$$\\mathrm{NDVI} = \\frac{\\mathrm{NIR} - \\mathrm{RED}}{\\mathrm{NIR} + \\mathrm{RED}}$$"),
            ("Sulama Su İhtiyacı", "Kültür bitkisinin net sulama gereksinimi ($ET_c = K_c \\cdot ET_0$)."),
        ],
        syllabus=[
            ("1–2", "Biyoloji, Ekoloji ve Toprak Temelleri", "Toprak yapısı, su-hava dengesi, organik madde ve pH", "Toprak örnekleme ve analiz raporu"),
            ("3–4", "Bitki / Hayvan Fizyolojisi ve Yetiştirme", "Büyüme evreleri, iklim isteği, barınak ve bakım", "Dönemsel yetiştirme takvimi"),
            ("5–6", "Besleme, Gübreleme ve Rasyon", "Makro/mikro elementler, yem değerleri ve maliyet dengesi", "Besin/rasyon dengeleme tablosu"),
            ("7–8", "Sağlık, Hastalık ve Entegre Mücadele", "Teşhis, biyolojik mücadele, aşılama ve biyogüvenlik", "IPM / biyogüvenlik protokolü"),
            ("9–10", "Hasat, Depolama ve Gıda İşleme", "Olgunluk indeksleri, soğuk zincir, kalite ve HACCP", "Hasat sonrası kalite dosyası"),
            ("11–12", "Hassas Tarım, Sensörler ve CBS", "Damla sulama otomasyonu, NDVI ve verim haritalama", "QGIS NDVI analiz haritası"),
            ("13–14", "Mevzuat, Sertifikasyon ve İşletme", "İyi Tarım, organik belgelendirme, maliyet ve pazarlama", "Sürdürülebilir işletme planı"),
        ],
        mermaid="""flowchart LR
    A["Toprak / İklim / Gen Kaynağı"] --> B["Planlama & Yetiştirme / Üretim"]
    B --> C["Besleme, Sulama & Biyogüvenlik"]
    C --> D["Hasat & Soğuk Zincir"]
    D --> E["Kalite Kontrol & İzlenebilirlik"]
    E -->|"Sertifikasyon & Toprak Geri Dönüşü"| A""",
        lab_title="Çalıştırılabilir Python Laboratuvarı: NDVI Hesabı ve Sulama Suyu Bütçesi",
        lab_body="""```python
def ndvi(nir: float, red: float) -> float:
    return (nir - red) / (nir + red) if (nir + red) != 0 else 0.0

def net_irrigation_m3(area_da: float, et0_mm: float, kc: float, rain_eff_mm: float, eff: float = 0.88) -> float:
    need_mm = max(0.0, et0_mm * kc - rain_eff_mm)
    gross_mm = need_mm / eff
    return gross_mm * area_da  # 1 mm * 1 da (1000 m²) = 1 m³

if __name__ == "__main__":
    print(f"Sağlıklı kanopi NDVI (NIR=0.72, RED=0.12): {ndvi(0.72, 0.12):.2f}")
    print(f"15 da damla sulama ihtiyacı: {net_irrigation_m3(15, 6.2, 1.05, 1.0):.1f} m³/gün")
```""",
        tracks=[
            ("Hassas & Dijital Tarım", "İHA, uydu görüntüsü, sensör ve otomatik sulama", "NDVI/verim optimizasyon raporu"),
            ("Islah & Biyoteknoloji", "Kurağa/hastalığa dayanıklı çeşit ve verim artırma", "Deneme tasarımı ve analiz raporu"),
            ("Sürdürülebilir & Organik Üretim", "Onarıcı tarım, karbon tutulumu ve sertifikalı üretim", "Organik/İyi Tarım geçiş planı"),
            ("Gıda Güvenliği & Soğuk Zincir", "HACCP, raf ömrü, işleme teknolojisi ve kalite", "HACCP planı ve izlenebilirlik dosyası"),
        ],
        research_methods=[
            ("Bloklu Arazi/Sera Denemeleri", "RCBD ve ANOVA ile istatistiksel olarak anlamlı verim farkı testi."),
            ("Laboratuvar Kalite Analizi", "Toprak/yaprak, nem, protein, yağ, şeker (Brix) ve kalıntı testleri."),
            ("Uzaktan Algılama ve Haritalama", "Sentinel-2 ve termal sensörlerle stres tespiti."),
        ],
        open_problems=[
            "Kuraklık ve sıcaklık stresine dayanıklı çeşitlerin hızlı geliştirilmesi",
            "Toprak organik karbonunun korunması ve tarımsal emisyonların azaltılması",
            "Hasat sonrası gıda kayıplarının soğuk zincir ve sensörlerle düşürülmesi",
        ],
        journals=[
            ("Agronomy for Sustainable Development", "Sürdürülebilir tarım ve agroekoloji"),
            ("Field Crops Research / Plant Science", "Bitki yetiştirme ve fizyoloji"),
            ("Food Control / Food Chemistry", "Gıda güvenliği ve kalite bilimi"),
            ("Journal of Dairy Science / Animal", "Hayvan besleme ve zootekni"),
            ("Computers and Electronics in Agriculture", "Hassas tarım ve otomasyon"),
        ],
        standards=[
            ("İyi Tarım Uygulamaları", "GLOBALG.A.P. / İTU", "GLOBALG.A.P. / TOB", "İzlenebilir, güvenli ve sürdürülebilir üretim."),
            ("Gıda Güvenliği", "ISO 22000 / HACCP / BRCGS", "ISO / Codex", "Tehlike analizi ve hijyen yönetim sistemi."),
            ("Organik Tarım", "AB 2018/848 / TR Organik", "AB / TOB", "Sentetik girdisiz sertifikalı üretim."),
            ("Hayvan Refahı & Hijyen", "WOAH / OIE Standartları", "WOAH", "Sürü sağlığı ve biyogüvenlik ilkeleri."),
            ("Kalıntı ve Limitler", "Codex Alimentarius / Türk Gıda Kodeksi", "FAO/WHO / TOB", "MRL, katkı ve etiketleme limitleri."),
            ("Orman / Doğa Yönetimi", "FSC / PEFC", "FSC / PEFC", "Sürdürülebilir orman ve hammadde sertifikası."),
        ],
        career=[
            ("Giriş (L3–L4)", "Saha Mühendisi / Tekniker / Kalite Uzmanı", "Numune alma, üretim takibi ve hijyen kontrolü."),
            ("Kıdemli (L5)", "Kıdemli Üretim / QA / Islah Uzmanı", "Sezon planı, besleme/sulama programı ve sertifikasyon."),
            ("Lider (L6)", "İşletme / Fabrika / Teknik Müdür", "Verimlilik, tedarik sözleşmeleri ve bütçe yönetimi."),
            ("Üst Düzey (L7+)", "Ar-Ge Direktörü / Başdanışman", "Bölgesel tarım-gıda stratejisi ve sürdürülebilirlik."),
        ],
        textbooks=[
            ("R. R. Weil & N. C. Brady", "The Nature and Properties of Soils", "Toprak bilimi başyapıtı."),
            ("L. Taiz & E. Zeiger", "Plant Physiology and Development", "Bitki fizyolojisi kanonu."),
            ("J. M. Jay", "Modern Food Microbiology", "Gıda mikrobiyolojisi ve güvenliği."),
            ("D. H. Farm / NRC", "Nutrient Requirements & Ration Guides", "Hayvan besleme standartları."),
        ],
        tools=[
            ("Hassas Tarım & CBS", "`QGIS`, `ESA SNAP`, `Google Earth Engine`, `Arduino/LoRa`"),
            ("İstatistik & Veri", "`R (agricolae)`, `Jamovi`, `Python (pandas)`"),
            ("Yönetim & Kayıt", "`FarmOS`, `Excel/Sheets`, `Zotero`"),
        ],
        bridges=[
            ("ziraat_fakultesi", "biyolojik_islah_teknolojisi", "Islah, genetik ve dayanıklı çeşit geliştirme"),
            ("ziraat_fakultesi", "toprak_bilimi_ve_bitki_besleme", "Toprak sağlığı ve besin dengesi"),
            ("disiplinlerarasi_alanlar", "tarim_teknolojileri_ve_topraksiz_tarim", "Akıllı sera ve topraksız tarım teknolojileri"),
            ("fen_fakultesi", "biyoloji", "Bitki/hayvan fizyolojisi ve ekoloji temeli"),
        ],
        prereqs=[
            ("Temel Biyoloji ve Kimya", "Fotosentez, metabolizma, pH ve tuzluluk bilgisi."),
            ("Mevsim ve İklim Takibi", "Don, yağış ve sıcaklık verilerini okuyabilme."),
            ("Hijyen ve Güvenlik", "Kimyasal/biyolojik koruma ve güvenli uygulama kuralları."),
            ("Temel Kayıt Tutma", "Tarih, parsel, girdi ve verim günlüğü disiplini."),
        ],
        core_summary="Toprak/ekoloji temeli, yetiştirme-besleme teknikleri, entegre mücadele, gıda güvenliği (HACCP) ve hassas tarım araçlarını bütünleştirir.",
        exam_plan=[
            ("Ekoloji, Toprak ve Temel Bilim (%25)", "pH, besin döngüsü, su ve iklim ilişkisi."),
            ("Üretim, Yetiştirme ve Besleme (%30)", "Bakım takvimi, rasyon/gübreleme ve verim."),
            ("Hastalık, Hijyen ve HACCP (%25)", "IPM, biyogüvenlik ve gıda güvenliği."),
            ("Hassas Tarım ve Sertifikasyon (%20)", "CBS/NDVI, maliyet ve İyi Tarım/organik."),
        ],
        portfolio=[
            ("Yıllık Üretim / Bakım Takvimi", "Girdi, sulama, bakım ve hasat planı tablosu."),
            ("Toprak/Besleme veya Rasyon Hesabı", "Analiz verisine dayalı dengeli program."),
            ("HACCP / Biyogüvenlik Planı", "Kritik kontrol noktaları ve izleme formu."),
            ("CBS / NDVI Parsel Analizi", "Stres alanlarını ve öneriyi gösteren harita."),
        ],
    ),

    # ---------------- 21. SPORTS / TOURISM / GASTRONOMY ----------------
    "sport_tour": _make_profile(
        emoji="🏅",
        domain_label="Spor Bilimleri, Turizm, Konaklama ve Gastronomi",
        quote="“Mükemmellik tek seferlik bir eylem değil; ölçülü antrenman, misafirperverlik ve sürekli disiplinin alışkanlığıdır.” — **Aristoteles**",
        principles=[
            ("Fizyolojik Yük ve Toparlanma Dengesi", "Performansı sürdürülebilir kılmak için stres, beslenme, uyku ve dinlenmeyi nicel yönetmek."),
            ("Deneyim Tasarımı ve Hizmet Kalitesi", "Misafir memnuniyetini hijyen, kültürel özgünlük ve standart operasyonlarla (SOP) güvenceye almak."),
            ("Güvenlik, Etik ve Sürdürülebilirlik", "Sakatlık önleme, gıda/tesis güvenliği ve yerel ekosisteme saygılı operasyon kurmak."),
        ],
        glossary=[
            ("Periyodizasyon", "Periodization", "Antrenman yük ve yoğunluğunu hedef yarışma takvimine göre planlama."),
            ("VO2 Maks", "Maximal Oxygen Uptake", "Aerobik dayanıklılığın altın standart fizyolojik göstergesi."),
            ("Biyomekanik", "Biomechanics", "İnsan hareketinin kuvvet, tork ve kinematik açıdan analizi."),
            ("RPE / İç Yük", "Perceived Exertion", "Sporcunun algıladığı zorluk üzerinden antrenman yükü takibi."),
            ("RevPAR / ADR", "Hospitality KPIs", "Oda başına gelir ve ortalama günlük oda fiyatı metrikleri."),
            ("HACCP / Çapraz Bulaşma", "Food Hygiene", "Gıda üretim ve servisinde hijyen kritik kontrol noktaları."),
            ("Maliyet / Food Cost", "Cost Control", "Porsiyon maliyetinin satış fiyatına oranı ve reçete standardizasyonu."),
            ("Sürdürülebilir Turizm", "Eco-Tourism", "Taşıma kapasitesini koruyarak yerel kültürü ve doğayı yaşatma."),
            ("Reçete Standardizasyonu", "Standard Recipe", "Lezzet, gramaj, alerjen ve maliyet tutarlılığını sağlayan üretim kartı."),
            ("Misafir Yolculuğu", "Guest Journey", "Rezervasyondan çıkış sonrası geri bildirime deneyim haritası."),
            ("Alerjen Yönetimi", "Allergen Control", "14 temel gıda alerjeninin izlenmesi ve misafir bilgilendirmesi."),
            ("Rehabilitatif Egzersiz", "Return to Play", "Sakatlık sonrası kademeli ve güvenli spora dönüş protokolü."),
        ],
        conventions=[
            ("Metrik Standart", "Sporda yük/süre/kalp hızı bölgeleri; turizm/gastronomide RevPAR, doluluk ve gıda maliyet (%) raporlanır."),
            ("Hijyen ve Alerjen", "Mutfak ve servis kartlarında sıcaklık limitleri (soğuk ≤4°C, sıcak ≥65°C) ve alerjen kodları yer alır."),
            ("Etik ve Fair-Play", "Spor çalışmalarında WADA anti-doping kuralları ve katılımcı onamı esastır."),
            ("Kültürel Doğruluk", "Rehberlik ve gastronomi içeriklerinde coğrafi işaret ve tarihsel kaynaklar doğrulanır."),
        ],
        axioms=[
            ("Süperkompansasyon İlkesi", "Uygun antrenman uyarısı + yeterli toparlanma = önceki kapasitenin üzerinde adaptasyon."),
            ("RevPAR Denklemi", "Konaklama gelir yönetimi temel formülü.", "$$\\mathrm{RevPAR} = \\mathrm{ADR} \\times \\mathrm{Doluluk\\ Oran\\i}$$"),
            ("Gıda Maliyet Oranı", "Menü mühendisliği ve kârlılık denetimi.", "$$\\mathrm{Food\\ Cost\\ \\%} = \\frac{\\text{Reçete Maliyeti}}{\\text{Satış Fiyatı}} \\times 100$$"),
        ],
        syllabus=[
            ("1–2", "Alan Temelleri, Tarih ve Etik", "Fizyoloji/hizmet kültürü, hijyen, güvenlik ve iletişim", "Temel kavram ve etik özeti"),
            ("3–4", "Uygulamalı Bilim (Kinetik / Gıda / Destinasyon)", "Anatomi-enerji sistemleri veya kültür/ürün bilgisi", "Teknik değerlendirme formu"),
            ("5–6", "Planlama ve Programlama", "Antrenman periyodizasyonu, rota planı veya menü/reçete", "Standart program veya reçete kartı"),
            ("7–8", "Operasyon, Tesis ve Güvenlik", "İlk yardım, tesis/mutfak ergonomisi, HACCP ve risk", "Güvenlik & SOP kontrol listesi"),
            ("9–10", "Ölçüm, Analiz ve Maliyet", "Performans testleri, RevPAR, doluluk, bütçe ve fiyatlama", "KPI ve maliyet analizi raporu"),
            ("11–12", "Dijital Teknolojiler ve Deneyim", "Giyilebilir sensörler, rezervasyon/CRM ve anlatı", "Deneyim iyileştirme prototipi"),
            ("13–14", "Liderlik, Sürdürülebilirlik ve Saha", "Kriz yönetimi, yerel kalkınma ve bitirme projesi", "Bütünleşik operasyon portfolyosu"),
        ],
        mermaid="""flowchart LR
    A["Hedef / Misafir / Sporcu Profili"] --> B["Program / Menü / Rota Tasarımı"]
    B --> C["Uygulama & Güvenlik (SOP/HACCP)"]
    C --> D["Ölçüm (KPI / RPE / Memnuniyet)"]
    D --> E["Analiz, Toparlanma & Revizyon"]
    E -->|"Sürekli Gelişim"| B""",
        lab_title="Uygulamalı Saha Protokolü: Standart Plan, Maliyet ve Güvenlik Denetimi",
        lab_body="""1. **Profil ve Kısıt Analizi:** Katılımcı/misafir düzeyi, sağlık/alerjen kısıtları, sezon veya tesis kapasitesi kaydedilir.
2. **Standartlaştırma:** Her seans, tur veya ürün için süre, yoğunluk/gramaj, sorumlu rol ve ekipman listesi netleştirilir.
3. **Güvenlik ve Hijyen Kontrolü:** İlk yardım erişimi, sıcaklık zinciri, acil çıkış ve hava/saha koşulları kontrol edilir.
4. **Sayısal Ölçüm:** Performans (nabız, RPE, süre) veya operasyon (maliyet %, bekleme süresi, memnuniyet puanı) kaydedilir.
5. **Değerlendirme:** Sapmalar ve iyileştirme aksiyonları sonraki döngüye aktarılır.""",
        tracks=[
            ("Performans & Veri Analitiği", "Antrenman yükü, biyomekanik video analizi ve toparlanma", "Yıllık periyodizasyon planı"),
            ("Operasyon & Gelir Yönetimi", "Otel/tesis/restoran KPI'ları, fiyatlandırma ve kalite", "Gelir & bütçe optimizasyon raporu"),
            ("Kültürel Deneyim & Rehberlik", "Sürdürülebilir rota, miras anlatısı ve etkinlik yönetimi", "Çok günlük deneyim programı"),
            ("Hijyen, Güvenlik & Sağlık", "HACCP, alerjen kontrolü, spor beslenmesi ve ilk yardım", "Kapsamlı güvenlik/SOP dosyası"),
        ],
        research_methods=[
            ("Saha Performans ve Gözlem Testleri", "Standardize edilmiş test bataryaları ve video-hareket analizi."),
            ("Hizmet Kalitesi (SERVQUAL)", "Beklenti-algı boşluk analizi ve misafir geri bildirim kodlaması."),
            ("Maliyet ve Verimlilik Analizi", "Menü mühendisliği, başabaş ve sezonluk kapasite hesabı."),
        ],
        open_problems=[
            "Aşırı turizme (overtourism) karşı taşıma kapasitesi dengeli yerel kalkınma",
            "Giyilebilir sensör verilerinin aşırı antrenman ve sakatlığı önlemede doğru kullanımı",
            "Gastronomi ve konaklama sektöründe gıda israfının azaltılması ve sıfır atık mutfak",
        ],
        journals=[
            ("Journal of Sports Sciences / Sports Medicine", "Antrenman, fizyoloji ve performans"),
            ("Tourism Management", "Turizm stratejisi ve sürdürülebilirlik"),
            ("International Journal of Hospitality Management", "Konaklama ve operasyon yönetimi"),
            ("International Journal of Gastronomy and Food Science", "Gastronomi bilimi ve inovasyon"),
            ("Journal of Biomechanics", "Hareket ve kuvvet analizi"),
        ],
        standards=[
            ("Gıda Güvenliği", "ISO 22000 / HACCP", "ISO / Codex", "Mutfak ve servis hijyeni, soğuk zincir."),
            ("Otel & Hizmet Kalitesi", "ISO 9001 / Green Key / GSTC", "ISO / GSTC", "Sürdürülebilir turizm ve hizmet standardı."),
            ("Anti-Doping & Etik", "WADA Kodu", "WADA", "Temiz spor ve yasaklı maddeler listesi."),
            ("İlk Yardım & Güvenlik", "ERC / BLS / ISO 45001", "ERC / ISO", "Tesis ve saha acil durum hazırlığı."),
            ("Rehberlik / Mesleki", "TUREB / MYK Standartları", "TUREB / MYK", "Ulusal mesleki yeterlilik ve ruhsat."),
            ("Alerjen Bilgilendirme", "AB 1169/2011 / TGK", "AB / TOB", "Etiketleme ve alerjen şeffaflığı."),
        ],
        career=[
            ("Giriş (L3–L4)", "Antrenör Yrd. / Operasyon / Şef Yrd.", "Günlük program, servis, hijyen ve ekip desteği."),
            ("Kıdemli (L5)", "Kıdemli Uzman / Baş Antrenör / Sous Chef", "Planlama, maliyet/kalite kontrolü ve ekip yönetimi."),
            ("Yönetici (L6)", "Operasyon / Tesis / F&B Müdürü", "P&L, gelir yönetimi, standartlar ve müşteri deneyimi."),
            ("Üst Düzey (L7+)", "Genel Müdür / Performans Direktörü", "Marka/kulüp vizyonu ve uzun vadeli yatırım stratejisi."),
        ],
        textbooks=[
            ("T. O. Bompa & C. A. Buzzichelli", "Periodization: Theory and Methodology of Training", "Antrenman planlaması klasiği."),
            ("W. D. McArdle et al.", "Exercise Physiology", "Egzersiz fizyolojisi ve enerji sistemleri."),
            ("H. McGee", "On Food and Cooking", "Gastronomi bilimi ve kimyası."),
            ("P. Kotler, J. Bowen et al.", "Marketing for Hospitality and Tourism", "Turizm ve konaklama yönetimi."),
        ],
        tools=[
            ("Analiz & Tasarım", "`Kinovea` (hareket analizi), `Excel/Sheets`, `Canva`, `QGIS`"),
            ("Operasyon & Plan", "`Trello/Notion`, `Google Calendar`, `Hotel/PMS Demo`"),
            ("Hijyen & Kaynak", "`WHO HACCP rehberleri`, `Zotero`, `Anki`"),
        ],
        bridges=[
            ("spor_bilimleri_fakultesi", "futbol_bilimi", "Performans analizi, periyodizasyon ve veri"),
            ("turizm_fakultesi", "gastronomi_ve_mutfak_sanatlari", "Mutfak bilimi, gıda güvenliği ve lezzet tasarımı"),
            ("tip_ve_saglik_bilimleri", "beslenme_ve_diyetetik", "Performans ve sağlıklı beslenme ilkeleri"),
            ("iktisadi_ve_idari_bilimler_fakultesi", "isletme", "Gelir yönetimi, bütçe ve hizmet stratejisi"),
        ],
        prereqs=[
            ("Temel Hijyen ve Güvenlik", "Kişisel hijyen, sakatlık/kaza önleme ve ilk yardım farkındalığı."),
            ("İletişim ve Misafirperverlik", "Farklı kültürlere saygı ve çözüm odaklı yaklaşım."),
            ("Temel Sayısal Beceri", "Yüzde, oran, süre/mesafe ve maliyet hesaplamaları."),
            ("Süreklilik ve Disiplin", "Düzenli pratik, kayıt tutma ve ekip uyumu."),
        ],
        core_summary="Fizyolojik/operasyonel planlama, hijyen-güvenlik (HACCP), maliyet/KPI yönetimi ve sürdürülebilir deneyim tasarımını birleştirir.",
        exam_plan=[
            ("Temel Kuram ve Bilim (%25)", "Fizyoloji, ürün/destinasyon ve hizmet temelleri."),
            ("Program, Menü ve Rota Tasarımı (%25)", "Standardizasyon, yük ve deneyim planlaması."),
            ("Hijyen, Güvenlik ve Etik (%25)", "HACCP, alerjen, ilk yardım ve WADA/sürdürülebilirlik."),
            ("KPI, Maliyet ve Liderlik (%25)", "RevPAR/Food Cost, bütçe ve ekip yönetimi."),
        ],
        portfolio=[
            ("Standart Program / Reçete / Rota Kitapçığı", "Ölçülü, tekrarlanabilir uygulama dosyası."),
            ("Maliyet ve KPI Tablosu", "Başabaş, doluluk veya yük takibi çalışması."),
            ("Hijyen / Güvenlik Kontrol Listesi", "Saha ve acil durum denetim formu."),
            ("Deneyim İyileştirme Raporu", "Geri bildirim analizi ve aksiyon planı."),
        ],
    ),

    # ---------------- 22. MYO: HEALTH TECHNICIAN ----------------
    "myo_health": _make_profile(
        emoji="🏥",
        domain_label="Uygulamalı Sağlık Hizmetleri ve Klinik Teknikerlik (MYO)",
        quote="“Sağlıkta mükemmeliyet, her ölçümün, her kaydın ve her sterilizasyon adımının kusursuz tekrarındadır.” — **Florence Nightingale**",
        principles=[
            ("Protokol Sadakati ve Hasta Güvenliği", "Cihaz kalibrasyonu, doz/parametre doğruluğu ve kimlik teyidinde sıfır hata kültürü."),
            ("Asepsi, Sterilizasyon ve Biyogüvenlik", "Enfeksiyon zincirini kırmak için KKD, atık ayrıştırma ve steril alan disiplini."),
            ("Hekim ve Ekiple Eşgüdüm", "Hızlı, doğru kayıt ve klinik iletişimle kesintisiz hasta akışını desteklemek."),
        ],
        glossary=[
            ("Kalibrasyon", "Calibration", "Cihazın referans standartlara göre doğruluk kontrolü ve ayarı."),
            ("Sterilizasyon", "Sterilization", "Sporlar dahil tüm mikroorganizmaların tamamen yok edilmesi."),
            ("Vital İzlem", "Vital Monitoring", "Nabız, tansiyon, solunum, ısı ve oksijen satürasyonu takibi."),
            ("Tıbbi Atık Ayrıştırma", "Medical Waste", "Enfeksiyöz, kesici-delici ve evsel atıkların renk kodlu ayrımı."),
            ("ALARA İlkesi", "Radiation Safety", "Radyasyon dozunu makul düzeyde mümkün olan en düşük seviyede tutma."),
            ("Kalite Kontrol (IQC)", "Internal Quality Control", "Günlük ölçüm güvenilirliğini izleyen kontrol numunesi süreci."),
            ("Doğru Hasta/İşlem", "Patient Verification", "Çift kimlik doğrulama ile yanlış işlem riskini önleme."),
            ("Acil Çöküş (Mavi Kod)", "Code Blue", "Kardiyopulmoner arrest durumunda hızlı ekip aktivasyonu."),
            ("Ergonomi ve Transfer", "Safe Handling", "Hasta ve personel yaralanmasını önleyen güvenli taşıma tekniği."),
            ("Elektronik Kayıt (HBYS)", "Hospital Info System", "İşlem, doz, numune ve sonuçların izlenebilir dijital kaydı."),
            ("Düzeltici Faaliyet (DÖF)", "CAPA", "Uygunsuzluk veya arızanın kök nedenini bulup tekrarını önleme."),
            ("KVKK Mahremiyeti", "Patient Privacy", "Tıbbi bilgi ve görsellerin yetkisiz erişime karşı korunması."),
        ],
        conventions=[
            ("SOP Takibi", "Her cihaz hazırlığı, işlem ve kapanış kontrol listesi (checklist) ile imzalı yürütülür."),
            ("Renk Kodlu Atık", "Tıbbi atıklar kırmızı, kesici-delici sarı, evsel siyah/mavi kutularda toplanır."),
            ("Kayıt Doğruluğu", "Tarih, saat, cihaz seri/lot numarası ve tekniker imzası eksiksiz işlenir."),
            ("Güvenlik Uyarısı", "Arıza veya anormal vital/ölçüm değeri gecikmeden sorumlu hekime bildirilir."),
        ],
        axioms=[
            ("ALARA Güvenlik Kuralı", "Mesafe karesiyle azalan radyasyon şiddeti ve süre sınırlaması.", "$$I_2 = I_1 \\left(\\frac{d_1}{d_2}\\right)^2$$"),
            ("Beş Doğru Kuralı", "Doğru hasta, doğru işlem/ilaç, doğru doz/parametre, doğru zaman, doğru kayıt."),
            ("Enfeksiyon Zinciri", "Kaynak → Bulaş yolu → Konak halkalarından en az birini kesmek enfeksiyonu önler."),
        ],
        syllabus=[
            ("1–2", "Temel Anatomi, Fizyoloji ve Tıbbi Terminoloji", "Sistemlerin yapısı, kısaltmalar ve klinik iletişim", "Terminoloji kartları"),
            ("3–4", "Biyogüvenlik, Asepsi ve Tıbbi Atık", "El hijyeni, KKD, dezenfeksiyon/sterilizasyon ve atık", "Hijyen uygulama kontrolü"),
            ("5–6", "Cihaz Teknolojisi ve Kalibrasyon", "Çalışma prensibi, ön kontrol, sarf yönetimi ve bakım", "Günlük cihaz kontrol formu"),
            ("7–8", "Uygulamalı Teknikerlik Protokolleri I", "Hasta hazırlama, konumlandırma, temel işlem adımları", "Adım adım SOP uygulaması"),
            ("9–10", "Uygulamalı Teknikerlik Protokolleri II", "İleri prosedür, kalite kontrol ve sorun giderme", "Olgu ve arıza simülasyonu"),
            ("11–12", "İlk Yardım, Acil Durum ve HBYS", "Temel yaşam desteği, kod sistemleri ve dijital kayıt", "BLS & HBYS kayıt uygulaması"),
            ("13–14", "Klinik Staj, Etik ve Kalite Akreditasyonu", "Hasta hakları, KVKK, ekip çalışması ve denetim", "Staj yeterlilik dosyası"),
        ],
        mermaid="""flowchart LR
    A["Çift Kimlik & İstem Kontrolü"] --> B["Cihaz / Malzeme & Hijyen Hazırlığı"]
    B --> C["Protokole Uygun Uygulama"]
    C --> D["Kalite Kontrol & Vital İzlem"]
    D --> E["HBYS Kayıt & Güvenli Temizlik"]
    E -->|"Anormallik"| F["Hekime Anında Bildirim"]""",
        lab_title="Uygulamalı Teknikerlik Kontrol Listesi (SOP Şablonu)",
        lab_body="""- **İşlem Öncesi:** Hasta kimliği (ad-soyad + doğum tarihi/protokol no) doğrulandı mı? Onam, alerji ve açlık/kontrendikasyon sorgulandı mı?
- **Cihaz ve Alan:** Günlük kalibrasyon/test başarılı mı? Steril/tek kullanımlık sarf son kullanma tarihleri kontrol edildi mi?
- **Uygulama ve Güvenlik:** El hijyeni ve uygun KKD kullanıldı mı? Vital bulgular ve konfor sürekli gözlendi mi?
- **Kapanış ve Kayıt:** Ölçüm/çıktı HBYS'ye doğru hasta dosyasına yüklendi mi? Tıbbi/kesici-delici atık doğru kutuya ayrıldı mı?""",
        tracks=[
            ("Cihaz & Kalite Uzmanlığı", "Kalibrasyon, günlük IQC ve bakım koordinasyonu", "Cihaz kalite kontrol dosyası"),
            ("Klinik Süreç & Hasta Akışı", "Randevu, hazırlık, triyaj ve çoklu birim koordinasyonu", "Süreç iyileştirme kontrol listesi"),
            ("Enfeksiyon & İş Güvenliği", "Sterilizasyon denetimi, KKD ve radyasyon/biyolojik emniyet", "Biyogüvenlik denetim raporu"),
            ("DGS & Lisans Geçiş Hazırlığı", "İlgili lisans programına dikey geçiş akademik temeli", "DGS çalışma ve ders planı"),
        ],
        research_methods=[
            ("Vaka ve Hata Kök Neden Analizi", "Ramak kala olayların 5-Neden yöntemiyle incelenmesi."),
            ("Kalite Gösterge Takibi", "İşlem süresi, tekrar çekim/numune red oranı ve memnuniyet izlemi."),
            ("Protokol Karşılaştırması", "Ulusal ve uluslararası kılavuz güncellemelerinin saha uyarlaması."),
        ],
        open_problems=[
            "Artan hasta yoğunluğunda cihaz arızaları ve numune/işlem hatalarının sıfırlanması",
            "HBYS ve yapay zeka destekli triyaj/görüntüleme sistemlerinin tekniker iş akışına uyumu",
            "Tıbbi atık ve tek kullanımlık sarfların güvenli biçimde sürdürülebilir yönetimi",
        ],
        journals=[
            ("BMJ Quality & Safety", "Hasta güvenliği ve hata önleme"),
            ("Journal of Clinical Engineering / Healthcare", "Medikal cihaz ve bakım"),
            ("Turkish Journal of Medical Sciences", "Ulusal sağlık araştırmaları"),
            ("Infection Control & Hospital Epidemiology", "Enfeksiyon kontrol standartları"),
            ("Sağlıkta Kalite ve Akreditasyon Dergisi", "TÜSKA/SAS kalite uygulamaları"),
        ],
        standards=[
            ("Sağlıkta Akreditasyon", "TÜSKA / SAS / JCI", "TÜSKA / JCI", "Klinik güvenlik, cihaz ve hijyen standartları."),
            ("Temel Yaşam Desteği", "BLS / İlk Yardım Sertifikası", "Sağlık Bakanlığı / ERC", "Acil müdahale ve CPR yeterliliği."),
            ("Tıbbi Cihaz Güvenliği", "IEC 60601 / ISO 13485", "IEC / ISO", "Elektriksel güvenlik ve cihaz kalitesi."),
            ("Radyasyon / Biyogüvenlik", "NDK / WHO Biosafety", "NDK / WHO", "Doz sınırları ve laboratuvar emniyeti."),
            ("Tıbbi Atık", "Tıbbi Atıkların Kontrolü Yön.", "ÇŞİDB", "Renk kodlu toplama, taşıma ve bertaraf."),
            ("Hasta Gizliliği", "KVKK / Hasta Hakları Yön.", "KVKK / SB", "Kişisel sağlık verisi güvenliği."),
        ],
        career=[
            ("Giriş (0–2 yıl)", "Sağlık Teknikeri", "Protokole uygun uygulama, cihaz hazırlığı ve HBYS kaydı."),
            ("Deneyimli (2–5 yıl)", "Kıdemli Tekniker / Nöbet Sorumlusu", "Kalite kontrol, yeni personel oryantasyonu ve stok."),
            ("Sorumlu (5+ yıl)", "Birim Sorumlu Teknikeri", "Vardiya planlama, cihaz bakım takibi ve akreditasyon."),
            ("DGS / İleri Kariyer", "Lisans Mezunu / Klinik Uzman", "DGS ile lisans tamamlama veya eğitim koordinatörlüğü."),
        ],
        textbooks=[
            ("A. C. Guyton & J. E. Hall", "Tıbbi Fizyoloji (Özet/Giriş)", "Temel vücut sistemleri ve vital parametreler."),
            ("Sağlık Bakanlığı", "Sağlıkta Kalite Standartları (SKS)", "Hastane kalite ve güvenlik rehberi."),
            ("WHO", "Safe Injection & Hand Hygiene Guidelines", "Enfeksiyon önleme protokolleri."),
            ("Türk Kızılay / ERC", "Temel İlk Yardım ve Yaşam Desteği", "Acil durum ve CPR uygulaması."),
        ],
        tools=[
            ("Kayıt & Eğitim", "`Anki`, `WHO ICD-11 Tarayıcı`, `HBYS Eğitim Demoları`"),
            ("Güvenlik & Kalite", "`SKS Kontrol Listeleri`, `Excel/Sheets (IQC grafikleri)`"),
            ("Dokümantasyon", "`Google Docs/LibreOffice`, `Markdown`"),
        ],
        bridges=[
            ("tip_ve_saglik_bilimleri", "tip", "Klinik terminoloji ve hasta güvenliği omurgası"),
            ("tip_ve_saglik_bilimleri", "hemsirelik", "Bakım protokolleri ve asepsi ilkeleri"),
            ("tip_ve_saglik_bilimleri", "saglik_yonetimi", "Hastane işleyişi ve kalite akreditasyonu"),
            ("meslek_yuksekokullari", "ilk_ve_acil_yardim", "Acil müdahale ve triyaj standartları"),
        ],
        prereqs=[
            ("Sorumluluk ve Dikkat", "Kontrol listesi disiplini ve detay odaklılık."),
            ("Temel Biyoloji", "Hücre, doku, kan dolaşımı ve solunum kavramları."),
            ("İletişim ve Sabır", "Kaygılı hasta ve yakınlarıyla sakin iletişim."),
            ("Hijyen Bilinci", "Kişisel temizlik ve koruyucu ekipman alışkanlığı."),
        ],
        core_summary="Cihaz hazırlığı, asepsi, protokol sadakati, kalite kontrol, HBYS kaydı ve hasta güvenliği odaklı 2 yıllık uygulamalı müfredattır.",
        exam_plan=[
            ("Temel Anatomi ve Terminoloji (%25)", "Sistemler, vital bulgular ve tıbbi dil."),
            ("Asepsi, Hijyen ve Atık (%25)", "Enfeksiyon önleme, sterilizasyon ve renk kodları."),
            ("Uygulama ve Cihaz Kontrol (%30)", "Kalibrasyon, SOP adımları ve arıza bildirimi."),
            ("Acil Durum, Etik ve KVKK (%20)", "BLS, hasta hakları ve gizlilik."),
        ],
        portfolio=[
            ("Cihaz Günlük Kontrol Formu", "Örnek kalibrasyon, temizlik ve sarf kaydı."),
            ("Adım Adım SOP Kartları", "En sık uygulanan 5 işlem için hızlı başvuru kartı."),
            ("Staj Vaka Günlüğü", "Anonimleştirilmiş vaka ve öğrenim notları."),
            ("DGS / Mesleki Sertifika Planı", "İlk yardım, kalite ve lisans geçiş takvimi."),
        ],
    ),

    # ---------------- 23. MYO: TECHNICAL / RAIL / AVIATION / MARITIME / AGRO / SOCIAL ----------------
    "myo_tech": _make_profile(
        emoji="🔧",
        domain_label="Uygulamalı Teknik Bilimler, Otomasyon ve Endüstri Teknolojileri (MYO)",
        quote="“Uygulamaya dökülmeyen teori eksiktir; atölye ve saha ustalığı mühendisliğin can damarıdır.” — **El-Cezerî**",
        principles=[
            ("Güvenli Atölye ve İSG Kültürü", "Her ölçümden ve makine çalıştırmadan önce kilitleme-etiketleme (LOTO) ve KKD kullanımı."),
            ("Ölçüm, Arıza Teşhisi ve Bakım", "Multimetre, kumpas, osiloskop veya teknik çizimle sistematik kök neden bulma."),
            ("Standartlara Uygun Üretim", "TS/EN/ISO teknik resim, tolerans ve kalite kontrol formlarına bağlı çalışma."),
        ],
        glossary=[
            ("LOTO", "Lockout / Tagout", "Bakım sırasında enerji kaynaklarını kilitleyip etiketleme emniyet usulü."),
            ("Kumpas / Mikrometre", "Precision Measurement", "Milimetre ve mikron düzeyinde boyutsal ölçüm aletleri."),
            ("Arıza Giderme", "Troubleshooting", "Belirti → Hipotez → Ölçüm → Onarım → Doğrulama döngüsü."),
            ("CAD / CAM", "Design & Manufacturing", "Bilgisayar destekli teknik çizim ve takım yolu üretimi."),
            ("Önleyici Bakım", "Preventive Maintenance", "Arıza oluşmadan periyodik kontrol ve parça değişimi planı."),
            ("PLC", "Programmable Logic Controller", "Endüstriyel makineleri yöneten dayanıklı kontrol cihazı."),
            ("Tolerans", "Tolerance", "Üretim parçasında izin verilen alt ve üst boyut sapma sınırı."),
            ("Topraklama", "Grounding", "Kaçak akımı güvenli biçimde toprağa ileterek çarpılmayı önleme."),
            ("Hidrolik / Pnömatik", "Fluid Power", "Basınçlı yağ veya hava ile kuvvet ve hareket aktarımı."),
            ("Şematik / P&ID", "Technical Schematic", "Elektrik, tesisat veya mekanik bağlantıların standart diyagramı."),
            ("5S Düzeni", "Workplace Organization", "Ayıkla, düzenle, temizle, standartlaştır, sürdür atölye disiplini."),
            ("İş Emri", "Work Order", "Bakım/üretim görevini, süreyi ve kullanılan malzemeyi izleyen belge."),
        ],
        conventions=[
            ("Teknik Resim", "Çizimler ISO 128 izdüşüm ve TS EN standartlarına göre ölçülendirilir."),
            ("Ölçüm Kaydı", "Değerler birimi (`mm`, `V`, `A`, `bar`, `°C`) ve tolerans aralığıyla kaydedilir."),
            ("Bakım Raporu", "Arıza kodu, kök neden, değişen parça ve test sonucu iş emrine eksiksiz yazılır."),
            ("Güvenlik Etiketi", "Gerilim, basınç, yükseklik ve kimyasal risklerde standart uyarı işaretleri kullanılır."),
        ],
        axioms=[
            ("Ohm ve Güç Yasası", "Temel elektriksel arıza ve yük hesabı.", "$$V = I \\cdot R, \\quad P = V \\cdot I$$"),
            ("Pascal Basınç İlkesi", "Hidrolik sistemlerde kuvvet çoğaltma bağıntısı.", "$$\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$$"),
            ("5-Adım Arıza Teşhisi", "Güvenliği sağla → Belirtiyi gözle → Ölç → Onar → Yükte test et."),
        ],
        syllabus=[
            ("1–2", "Teknik Resim, Ölçme ve İSG", "İzdüşüm, kumpas/multimetre kullanımı, 5S ve LOTO", "Teknik resim ve ölçüm föyü"),
            ("3–4", "Temel Elektrik, Mekanik ve Malzeme", "DC/AC devreler, malzeme türleri, bağlantı elemanları", "Temel devre/montaj deneyi"),
            ("5–6", "CAD / Şematik Modelleme", "2B/3B çizim, kesit, elektrik/tesisat şema okuma", "CAD parça ve şema dosyası"),
            ("7–8", "Çekirdek Sistem ve Donanım", "Mekanizma, sensör, aktüatör, hidrolik/pnömatik veya yapı", "Alt sistem kurulumu"),
            ("9–10", "Kontrol, Otomasyon ve Operasyon", "PLC temel merdiven mantığı, devreye alma ve ayar", "Çalışır kontrol/test düzeneği"),
            ("11–12", "Arıza Teşhisi ve Önleyici Bakım", "Kök neden analizi, bakım planı, yedek parça ve test", "Bakım ve arıza giderme raporu"),
            ("13–14", "Kalite, Mevzuat ve Saha Uygulaması", "TS/EN/ISO uyumu, iş emri ve mesleki yeterlilik", "Uygulamalı staj portfolyosu"),
        ],
        mermaid="""flowchart LR
    A["İş Emri & İSG / LOTO"] --> B["Şematik & Görsel İnceleme"]
    B --> C["Ölçüm & Arıza Teşhisi"]
    C --> D["Onarım / Montaj / Kurulum"]
    D --> E["Fonksiyon Testi & Kayıt"]
    E -->|"5S & Teslim"| A""",
        lab_title="Uygulamalı Atölye ve Arıza Teşhis Protokolü",
        lab_body="""1. **İSG ve Enerji İzolasyonu:** KKD kontrol edilir; bakım öncesi elektrik/basınç kesilir ve LOTO etiketi takılır.
2. **Referans Şema ve Belirti:** Cihazın normal çalışma parametreleri ile arıza belirtisi karşılaştırılır.
3. **Bölerek Ölçüm:** Sistem giriş–orta–çıkış bloklarına ayrılır; gerilim, süreklilik, basınç veya boyut ölçülür.
4. **Müdahale ve Kalibrasyon:** Yalnızca doğrulanan arızalı bileşen değiştirilir; tork ve ayar değerleri standartta bırakılır.
5. **Test ve Raporlama:** Yük altında güvenli deneme yapılır; iş emrine süre, parça no ve önerilen önleyici bakım yazılır.""",
        tracks=[
            ("Bakım, Onarım & Arıza Uzmanı", "Kestirimci bakım, titreşim/termal izleme ve arıza giderme", "Periyodik bakım planı"),
            ("CAD / Üretim & Montaj", "Teknik resim, prototip, kalite kontrol ve tolerans", "Üretime hazır çizim paketi"),
            ("Otomasyon & Devreye Alma", "Sensör, PLC, sürücü ve saha montaj koordinasyonu", "Devreye alma test formu"),
            ("DGS & Lisans Tamamlama", "İlgili mühendislik lisansına geçiş hazırlığı", "Matematik/fizik/DGS planı"),
        ],
        research_methods=[
            ("Arıza Modu ve Etkileri (FMEA)", "Sık yaşanan arızaların şiddet, olasılık ve tespit puanlaması."),
            ("Ölçüm Sistem Analizi", "Tekrarlanabilir ölçüm ve kumpas/cihaz doğrulama."),
            ("Verim ve Duruş Analizi", "MTBF/MTTR metrikleriyle bakım etkinliği hesabı."),
        ],
        open_problems=[
            "Eski ekipmanlara düşük maliyetli IoT sensörleriyle kestirimci bakım eklenmesi",
            "Enerji verimliliğini artıracak sürücü ve yalıtım iyileştirmeleri",
            "Güvenlik kritik tesislerde dijital ikiz destekli personel eğitimi",
        ],
        journals=[
            ("Journal of Quality in Maintenance Engineering", "Bakım ve güvenilirlik uygulamaları"),
            ("MMO Mühendis ve Makina / EMO Dergileri", "Ulusal uygulamalı mühendislik yayınları"),
            ("International Journal of Vocational Education", "Mesleki eğitim ve atölye pratiği"),
            ("Safety Science", "İSG ve insan faktörleri"),
            ("Standard (TSE)", "Ulusal standart ve kalite güncellemeleri"),
        ],
        standards=[
            ("İş Sağlığı ve Güvenliği", "ISO 45001 / 6331 Sayılı Kanun", "ISO / ÇSGB", "Atölye ve saha İSG kuralları."),
            ("Kalite & Teknik Resim", "ISO 9001 / TS EN ISO 128", "ISO / TSE", "Üretim kalitesi ve çizim standardı."),
            ("Mesleki Yeterlilik", "MYK Ulusal Yeterlilikleri", "MYK", "Sektörel uygulamalı sınav ve belge."),
            ("Elektrik / Tesisat", "IEC 60364 / EN 60204-1", "IEC / CEN", "Makine elektrik güvenliği."),
            ("Basınç / Kaldırma / Seyir", "TS EN / IMO / EASA", "İlgili Otorite", "Sektöre özgü güvenlik ve bakım mevzuatı."),
            ("Çevre ve Atık", "ISO 14001", "ISO", "Yağ, akü, metal ve elektronik atık yönetimi."),
        ],
        career=[
            ("Giriş (0–2 yıl)", "Tekniker / Bakım Elemanı", "İş emri uygulama, temel ölçüm ve montaj desteği."),
            ("Deneyimli (2–5 yıl)", "Kıdemli Tekniker / Forman", "Arıza teşhisi, devreye alma ve kalite kontrol."),
            ("Lider (5+ yıl)", "Bakım Şefi / Saha Sorumlusu", "Ekip koordinasyonu, yedek parça ve İSG denetimi."),
            ("DGS / İleri Kariyer", "Mühendis / İşletme Yöneticisi", "DGS ile lisans tamamlama veya uzman danışmanlık."),
        ],
        textbooks=[
            ("R. L. Boylestad", "Introductory Circuit Analysis", "Temel elektrik ve devre uygulamaları."),
            ("TSE / MEB Modülleri", "Teknik Resim ve Ölçme Bilgisi", "Standart çizim ve atölye pratikleri."),
            ("M. Groover", "Automation, Production Systems", "Otomasyon ve üretim sistemleri."),
            ("T. R. Chandrupatla", "Introduction to Quality Control", "Kalite ve bakım iyileştirme."),
        ],
        tools=[
            ("Çizim & Şema", "`FreeCAD`, `LibreCAD`, `QElectroTech`, `KiCad`"),
            ("Simülasyon", "`LTspice`, `FluidSIM Demo`, `OpenPLC`"),
            ("Takip & Veri", "`Excel/Sheets`, `Trello/Notion`, `Markdown`"),
        ],
        bridges=[
            ("muhendislik_fakultesi", "makine_muhendisligi", "Mekanik tasarım ve bakım mühendisliği temeli"),
            ("muhendislik_fakultesi", "elektrik_elektronik_muhendisligi", "Elektrik, elektronik ve otomasyon köprüsü"),
            ("meslek_yuksekokullari", "bilgisayar_programciligi", "Yazılım, gömülü sistem ve dijital otomasyon"),
            ("meslek_yuksekokullari", "mekatronik", "Disiplinlerarası teknikerlik uygulamaları"),
        ],
        prereqs=[
            ("Temel Matematik ve Fizik", "Dört işlem, oran-orantı, birim dönüşümü ve temel kuvvet/elektrik."),
            ("El Becerisi ve Dikkat", "Ölçüm aletleriyle özenli ve düzenli çalışma."),
            ("Şema Okuma İsteği", "Sembol ve bağlantı şemalarını adım adım takip."),
            ("Güvenlik Disiplini", "Uyarı levhaları ve koruyucu ekipman kurallarına uyum."),
        ],
        core_summary="Teknik resim, ölçme, atölye güvenliği (İSG/LOTO), arıza teşhisi, önleyici bakım ve devreye alma becerilerini uygulamalı öğretir.",
        exam_plan=[
            ("Teknik Resim, Ölçme ve İSG (%25)", "Kumpas, tolerans, LOTO ve sembol okuma."),
            ("Temel Sistem ve Donanım (%30)", "Mekanik, elektrik, akışkan veya saha prensipleri."),
            ("Arıza Teşhisi ve Bakım (%25)", "Ölçüm, kök neden ve iş emri yönetimi."),
            ("Kalite ve Mevzuat (%20)", "TS/EN/ISO standartları ve kayıt tutma."),
        ],
        portfolio=[
            ("CAD / Şematik Çizim Seti", "Ölçülendirilmiş ve etiketlenmiş en az 3 çizim."),
            ("Arıza Giderme Vaka Föyü", "Belirti, ölçüm ve çözüm adımları içeren 5 rapor."),
            ("Önleyici Bakım Takvimi", "Günlük, haftalık ve aylık kontrol planı."),
            ("İSG & 5S Kontrol Listesi", "Çalışma alanı güvenlik doğrulama formu."),
        ],
    ),

    # ---------------- 24. MYO: SOCIAL / JUSTICE / BUSINESS / SECURITY / TOURISM ----------------
    "myo_social": _make_profile(
        emoji="📋",
        domain_label="Uygulamalı Sosyal, İdari, Adalet, Güvenlik ve Hizmet Programları (MYO)",
        quote="“Düzen, doğru kayıt ve adil uygulama; kurumların güvenilirliğini inşa eden sessiz güçtür.” — **Ahi Evran**",
        principles=[
            ("Mevzuata Uygunluk ve Şeffaflık", "Tüm belge, işlem, tahsilat ve bildirimleri güncel yasa ve yönetmelik çerçevesinde yürütmek."),
            ("Kayıt Düzeni ve Veri Gizliliği", "Fiziksel/dijital evrak akışını izlenebilir arşiv ve KVKK ilkeleriyle korumak."),
            ("Etkin İletişim ve Kriz Sakinliği", "Vatandaş, müşteri veya olay anındaki paydaşlarla ölçülü, çözüm odaklı etkileşim kurmak."),
        ],
        glossary=[
            ("Standart İşlem Usulü (SOP)", "SOP", "Tekrarlanan kurumsal görevlerin hatasız yürütülme kılavuzu."),
            ("Arşiv ve Evrak Akışı", "Document Flow", "Gelen/giden evrakın sayı, tarih, kayıt ve saklama düzeni."),
            ("Süre / Hak Düşürücü", "Statutory Deadline", "Yasal veya sözleşmesel başvuru ve itiraz süre takibi."),
            ("KVKK Uyum", "Data Protection", "Kişisel verilerin işlenmesi, saklanması ve imhasında yasal sınırlar."),
            ("Müşteri / Vatandaş İlişkisi", "Service Excellence", "Adil, hızlı ve şeffaf bilgilendirme süreci."),
            ("Kriz ve Tahliye Planı", "Emergency Plan", "Yangın, deprem veya güvenlik ihlalinde rol ve hareket sırası."),
            ("Mutabakat ve Defter", "Reconciliation", "Hesap, fatura, stok veya banka hareketlerinin çapraz kontrolü."),
            ("Raporlama ve Tutanak", "Official Reporting", "Olayın zaman, yer, kişi ve bulgularla tarafsız kaydı."),
            ("Gizlilik ve Meslek Etiği", "Ethics & NDA", "Tarafsızlık, çıkar çatışması önleme ve sır saklama."),
            ("Risk Değerlendirmesi", "Risk Assessment", "Tehlikenin olasılık ve etki derecesine göre önceliklendirilmesi."),
            ("Dijital Kurumsal Sistem", "ERP / UYAP / E-Belge", "Kuruma özgü resmi elektronik işlem ve takip yazılımları."),
            ("İtiraz ve Başvuru", "Appeal Procedure", "Karara karşı yetkili merciye süresinde yazılı başvuru."),
        ],
        conventions=[
            ("Resmi Yazışma", "Yazışmalarda Tarih, Sayı, Konu, İlgi, Metin, İmza ve Ek düzeni (Resmi Yazışma Kuralları) izlenir."),
            ("Tutanak Standardı", "Kim, ne, nerede, ne zaman soruları tarafsız, yorumsuz ve imzalı kaydedilir."),
            ("Hesap ve Süre Kontrolü", "Finansal ve yasal süreler ikinci bir göz (çift kontrol) ile teyit edilir."),
            ("Arşiv Kodlaması", "Dosyalar `YIL-KATEGORI-NO` düzeninde yedekli saklanır."),
        ],
        axioms=[
            ("Kayıt Yoksa İşlem Yoktur", "İzlenebilirlik ve denetim için her resmi adım belgelenmelidir."),
            ("Çift Kontrol İlkesi", "Kritik tutar, tarih ve kimlik bilgilerinde ikinci doğrulama hata oranını düşürür."),
            ("Orantılı ve Hukuka Uygun Müdahale", "Yetki sınırları dışına çıkılmadan en ölçülü çözüm uygulanır."),
        ],
        syllabus=[
            ("1–2", "Temel Mevzuat, Etik ve Kurumsal İletişim", "Anayasa/ilgili mevzuat, meslek etiği ve vatandaş iletişimi", "Etik ve iletişim vaka özeti"),
            ("3–4", "Ofis Teknolojileri ve Resmi Yazışma", "Kelime işlem, elektronik tablo, dilekçe ve resmi yazı", "Resmi yazışma seti"),
            ("5–6", "Çekirdek Alan Uygulamaları I", "Belge düzeni, kayıt, sınıflandırma ve işlem adımları", "Örnek işlem dosyası"),
            ("7–8", "Çekirdek Alan Uygulamaları II", "Raporlama, mutabakat, bütçe veya saha prosedürleri", "Tutanak ve analiz raporu"),
            ("9–10", "Risk, Güvenlik ve Kriz Yönetimi", "İSG, acil durum senaryoları, gizlilik ve KVKK", "Kriz & risk kontrol planı"),
            ("11–12", "Dijital Sistemler ve Veri Takibi", "Elektronik belge (EBYS), e-fatura veya sektör yazılımları", "Dijital süreç simülasyonu"),
            ("13–14", "Staj, Denetim ve Kariyer Hazırlığı", "Kalite kontrol, dosya kapatma ve mülakat/DGS hazırlığı", "Uygulama portfolyosu"),
        ],
        mermaid="""flowchart LR
    A["Talep / Olay / Evrak Girişi"] --> B["Yetki, Kimlik & Süre Kontrolü"]
    B --> C["Mevzuata Uygun İşlem"]
    C --> D["Tutanak / Kayıt / Mutabakat"]
    D --> E["Kontrol, Arşiv & KVKK"]
    E -->|"Geri Bildirim"| A""",
        lab_title="Uygulamalı Evrak, Tutanak ve Süre Kontrol Protokolü",
        lab_body="""1. **Giriş ve Kayıt:** Başvuru/olay/fatura tarih-saat ve benzersiz referans numarasıyla sisteme işlenir.
2. **Yetki ve Mevzuat Kontrolü:** İşlemin yasal dayanağı, görev yetkisi ve varsa son başvuru/ödeme tarihi teyit edilir.
3. **Tarafsız Uygulama:** Yorum katmadan gerekli işlem, hesaplama veya müdahale SOP sırasıyla yürütülür.
4. **Çift Kontrol ve İmza:** İsim, TC/vergi no, tutar, tarih ve ekler ikinci kez gözden geçirilir.
5. **Arşiv ve Gizlilik:** Dosya kodlanır, kişisel veriler yalnızca yetkili erişime açık biçimde yedeklenir.""",
        tracks=[
            ("Resmi Süreç & Dokümantasyon", "Arşiv, evrak yönetimi, dilekçe ve süre takibi", "Örnek yazışma ve arşiv seti"),
            ("Finansal & İdari İşlemler", "Muhasebe, vergi, banka mutabakatı ve raporlama", "Aylık kontrol ve bilanço özeti"),
            ("Saha Güvenliği & Acil Durum", "Müdahale planı, risk analizi ve koordinasyon", "Tesis güvenlik ve tatbikat dosyası"),
            ("DGS & Lisans Tamamlama", "İlgili lisans programına dikey geçiş hazırlığı", "DGS çalışma ve ders planı"),
        ],
        research_methods=[
            ("Dosya ve Mevzuat Taraması", "Güncel kanun, yönetmelik ve resmi genelgelerin karşılaştırılması."),
            ("Süreç Verimliliği İncelemesi", "Bekleme, işlem ve hata sürelerinin tablolarla ölçülmesi."),
            ("Vaka ve Olay Sonrası İnceleme", "Kriz veya uygunsuzluk sonrası iyileştirme raporu."),
        ],
        open_problems=[
            "Kağıt tabanlı süreçlerin güvenli e-dönüşümü ve siber farkındalık",
            "Yoğun hizmet ortamlarında tükenmişliği önleyen sağlıklı iş yükü planlaması",
            "Kişisel veri koruma (KVKK) uyumlu pratik arşivleme çözümleri",
        ],
        journals=[
            ("Resmi Gazete / Mevzuat Bilgi Sistemi", "Birincil yasal değişiklik takibi"),
            ("TSE Standard Dergisi", "Kurumsal kalite ve yönetim standartları"),
            ("Kamu Yönetimi / Hukuk / Maliye Bültenleri", "Uygulamalı idari güncellemeler"),
            ("Safety & Emergency Journal", "Güvenlik ve acil durum pratikleri"),
            ("Mesleki Eğitim Dergileri", "Sektörel yeterlilik ve vaka örnekleri"),
        ],
        standards=[
            ("Resmi Yazışma", "Resmi Yazışma Kuralları Yön.", "Cumhurbaşkanlığı", "Kamu ve kurum yazışma standardı."),
            ("Kişisel Veri Koruma", "6698 Sayılı KVKK", "KVKK", "Veri güvenliği ve aydınlatma yükümlülüğü."),
            ("Kalite Yönetimi", "ISO 9001", "ISO", "Süreç, kayıt ve iyileştirme standardı."),
            ("İş Sağlığı ve Güvenliği", "6331 Sayılı Kanun / ISO 45001", "ÇSGB / ISO", "Acil durum ve çalışan güvenliği."),
            ("Arşiv Yönetimi", "ISO 15489", "ISO", "Belge ve kurumsal kayıt yönetimi."),
            ("Mesleki Yeterlilik", "MYK / Sektörel Ruhsat", "MYK", "Göreve özgü sertifika ve yetkilendirme."),
        ],
        career=[
            ("Giriş (0–2 yıl)", "Uzman Yardımcısı / Katip / Memur", "Günlük kayıt, işlem desteği ve standart raporlama."),
            ("Deneyimli (2–5 yıl)", "Kıdemli Uzman / Büro / Vardiya Sorumlusu", "Karmaşık dosya, mutabakat ve yeni personel rehberliği."),
            ("Yönetici (5+ yıl)", "Birim / İdari İşler / Operasyon Şefi", "Takım yönetimi, denetim hazırlığı ve süreç tasarımı."),
            ("DGS / İleri Kariyer", "Lisans Mezunu / Yönetici", "DGS ile lisans tamamlama veya uzmanlık sınavları."),
        ],
        textbooks=[
            ("T.C. Mevzuat Sistemi", "İlgili Temel Kanun ve Yönetmelikler", "Birincil yasal başvuru kaynağı."),
            ("TÜBİSAD / MEB Modülleri", "Büro, Ofis ve İletişim Uygulamaları", "Uygulamalı mesleki rehberler."),
            ("K. Gözler", "Hukukun Temel Kavramları (Özet)", "Hukuk devleti ve norm bilgisi."),
            ("D. Carnegie", "İnsan İlişkileri ve Etkili İletişim", "Kurumsal ve vatandaşa yönelik iletişim."),
        ],
        tools=[
            ("Ofis & Tablo", "`LibreOffice Writer/Calc`, `Excel/Sheets`, `PDF Araçları`"),
            ("Takip & Arşiv", "`Notion`, `Google Calendar`, `Yerel Yedekleme`"),
            ("Mevzuat & Bilgi", "`mevzuat.gov.tr`, `Resmi Gazete`, `Anki`"),
        ],
        bridges=[
            ("hukuk_fakultesi", "hukuk", "Hukuk devleti ve temel mevzuat altyapısı"),
            ("iktisadi_ve_idari_bilimler_fakultesi", "isletme", "Yönetim, muhasebe ve organizasyon"),
            ("iktisadi_ve_idari_bilimler_fakultesi", "siyaset_bilimi_ve_kamu_yonetimi", "Kamu kurumları ve idari işleyiş"),
            ("tip_ve_saglik_bilimleri", "acil_yardim_ve_afet_yonetimi", "Acil durum ve afet koordinasyonu"),
        ],
        prereqs=[
            ("Türkçe Yazım ve Anlama", "Açık, hatasız ve resmi üslupla yazabilme."),
            ("Temel Bilgisayar Kullanımı", "Belge düzenleme, e-posta, klasörleme ve tablo."),
            ("Süre ve Detay Takibi", "Tarih, numara ve evrak eksiksizliği alışkanlığı."),
            ("İletişim ve Sakinlik", "Yoğun veya stresli durumlarda dengeli tutum."),
        ],
        core_summary="Mevzuata uyum, resmi yazışma, kayıt/arşiv disiplini, kriz/güvenlik prosedürleri ve dijital kurumsal sistemleri uygular.",
        exam_plan=[
            ("Temel Mevzuat ve Etik (%25)", "Görev yetkisi, KVKK ve sorumluluk sınırları."),
            ("Yazışma, Kayıt ve Arşiv (%25)", "Resmi format, tutanak ve süre takibi."),
            ("Alan Uygulamaları (%30)", "Süreç adımları, mutabakat ve vaka çözümü."),
            ("İletişim, İSG ve Kriz (%20)", "Hizmet dili, tahliye ve acil müdahale."),
        ],
        portfolio=[
            ("Örnek Resmi Yazışma & Tutanak Seti", "Formatı tam, örnek 5 belge."),
            ("Süre ve Evrak Takip Tablosu", "Alarm/durum sütunlu Excel/Calc şablonu."),
            ("Acil Durum / KVKK Kontrol Listesi", "Birim içi uygulama ve denetim formu."),
            ("Kariyer / DGS Yol Haritası", "Sertifika, KPSS/DGS ve hedef kurum planı."),
        ],
    ),

    # ---------------- 25. FRONTIER RESEARCH ----------------
    "frontier_ai": _make_profile(
        emoji="🔬",
        domain_label="Sınır Teknolojiler, Derin Hesaplama ve İleri Araştırma",
        quote="“Geleceği tahmin etmenin en güvenilir yolu, onu ilk ilkelerden başlayarak inşa etmektir.” — **Alan Kay**",
        principles=[
            ("İlk İlkelerden Modelleme", "Mevcut yaklaşımları taklit etmek yerine fiziksel, matematiksel ve hesaplamalı sınırlara inmek."),
            ("Tekrarlanabilir Prototipleme", "Her kuramsal iddiayı açık kod, sabit veri seti ve ölçülebilir metriklerle sınamak."),
            ("Güvenlik, Hizalama ve Yönetişim", "Yüksek kaldıraçlı teknolojilerin toplumsal risk, güvenlik ve etik boyutlarını baştan tasarlamak."),
        ],
        glossary=[
            ("Durum Uzayı / Manifold", "State Space", "Karmaşık sistemin tüm olası yapılandırmalarını temsil eden yüksek boyutlu uzay."),
            ("Bağlam Penceresi", "Context Window", "Bir modelin tek çıkarım adımında işleyebildiği bilgi kapsamı."),
            ("Ölçekleme Yasası", "Scaling Law", "Hesaplama, veri ve parametre artışının başarıma güç yasası etkisi."),
            ("Hizalama / Güvenlik", "Alignment & Safety", "Otonom sistem davranışlarının insan niyeti ve etik sınırlarla uyumu."),
            ("Gecikme–Doğruluk Ödünleşimi", "Pareto Frontier", "Hız, maliyet, enerji ve kalite arasındaki optimal sınır."),
            ("Geri Beslemeli Değerlendirme", "Eval Harness", "Yetenek, sağlamlık ve halüsinasyon ölçümü için otomatik test seti."),
            ("Sıfır Bilgi İspatı", "Zero-Knowledge Proof", "Bilgiyi açıklamadan doğruluğunu kriptografik olarak kanıtlama."),
            ("Siber-Fiziksel Entegrasyon", "CPS", "Algılama, hesaplama ve fiziksel eyleyicilerin gerçek zamanlı kapalı döngüsü."),
            ("Dolaşıklık / Süperpozisyon", "Quantum State", "Klasik bitlerin ötesinde bilgi kodlamasını sağlayan fiziksel özellikler."),
            ("Veri Kalitesi ve Sentez", "Data Curation", "Eğitim/analiz performansını belirleyen filtreleme ve dengeleme süreci."),
            ("Ablasyon Çalışması", "Ablation", "Her bileşenin toplam başarıma gerçek katkısını ölçen deney."),
            ("Çoklu Ajan Koordinasyonu", "Multi-Agent", "Uzmanlaşmış otonom bileşenlerin ortak hedefe yönlendirilmesi."),
        ],
        conventions=[
            ("Deney Takibi", "Her deney sürüm kontrollü konfigürasyon, rastgele tohum ve metrik günlüğüyle kaydedilir."),
            ("Değerlendirme Disiplini", "Eğitim ve test verisi sızıntısı (data leakage) kesinlikle önlenir; güven aralığı verilir."),
            ("Açık Kaynak ve Lisans", "Model ağırlıkları, veri ve kod lisansları açıkça belgelenir."),
            ("Risk Bildirimi", "Sınır araştırmalarda olası kötüye kullanım ve kısıtlar (limitations) açıkça yazılır."),
        ],
        axioms=[
            ("Bilgi Entropisi (Shannon)", "Bir olasılık dağılımının ortalama belirsizliği.", "$$H(X) = -\\sum_i p_i \\log_2 p_i$$"),
            ("Güç Yasası Ölçeklemesi", "Kayıp fonksiyonunun kaynaklara bağlı yaklaşık davranışı.", "$$L(C) \\approx \\left(\\frac{C_0}{C}\\right)^{\\alpha}$$"),
            ("Yarar–Risk Dengesi", "Yüksek etkili teknolojide yetenek artışı, doğrulama ve güvenlik yatırımıyla birlikte ilerlemelidir."),
        ],
        syllabus=[
            ("1–2", "Alan Ontolojisi ve İlk İlkeler", "Temel fizik/matematik sınırları ve literatür haritası", "Kavram ve sınır analizi"),
            ("3–4", "Çekirdek Kuram ve Modelleme", "Temsil uzayları, olasılıksal çıkarım veya mimari", "Matematiksel model özeti"),
            ("5–6", "Veri, Simülasyon ve Araç Zinciri", "Deney ortamı kurulumu, kıyaslama (benchmark) seçimi", "Tekrarlanabilir başlangıç (baseline)"),
            ("7–8", "İleri Uygulama ve Prototip", "Sistem inşası, entegrasyon ve darboğaz profilleme", "Çalışan çekirdek prototip"),
            ("9–10", "Değerlendirme, Ablasyon ve Sağlamlık", "Hata analizi, kenar durumlar ve adversarial test", "Eval ve ablasyon raporu"),
            ("11–12", "Güvenlik, Etik ve Mevzuat", "Risk modellemesi, yönetişim ve kötüye kullanım önleme", "Güvenlik/etik kartı"),
            ("13–14", "Sentez ve Açık Araştırma Önerisi", "Gelecek yönelimler, teknik rapor ve açık kaynak yayın", "Ön baskı (preprint) taslağı"),
        ],
        mermaid="""flowchart LR
    A["İlk İlkeler & Hipotez"] --> B["Baseline & Eval Harness"]
    B --> C["Prototip / Mimari Deney"]
    C --> D["Ablasyon & Stres Testi"]
    D --> E["Güvenlik, Etik & Yayın"]
    E -->|"Açık Kaynak Geri Bildirim"| A""",
        lab_title="Çalıştırılabilir Python Laboratuvarı: Shannon Entropisi ve Pareto Sınırı",
        lab_body="""```python
import math

def shannon_entropy(probs: list[float]) -> float:
    return -sum(p * math.log2(p) for p in probs if p > 0)

def pareto_front(points: list[tuple[str, float, float]]) -> list[str]:
    # (name, cost_min, score_max)
    front = []
    for name, c, s in points:
        dominated = any((c2 <= c and s2 >= s) and (c2 < c or s2 > s) for _, c2, s2 in points)
        if not dominated:
            front.append(name)
    return front

if __name__ == "__main__":
    print(f"Dengeli dağılım entropisi: {shannon_entropy([0.25, 0.25, 0.25, 0.25]):.2f} bit")
    candidates = [("A", 1.0, 0.72), ("B", 2.0, 0.85), ("C", 2.5, 0.80), ("D", 4.0, 0.91)]
    print("Pareto optimal adaylar:", pareto_front(candidates))
```""",
        tracks=[
            ("Çekirdek Kuram & Algoritma", "Yeni mimariler, verimlilik ve matematiksel sınırlar", "Kuramsal/deneysel makale taslağı"),
            ("Sistem & Uçtan Uca Prototip", "Donanım-yazılım eş-tasarımı ve ölçekleme", "Açık kaynak çalışan demo"),
            ("Ölçüm, Eval & Güvenilirlik", "Otomatik değerlendirme ve sağlamlık kıyaslaması", "Açık benchmark paketi"),
            ("Yönetişim, Politika & Strateji", "Standart, düzenleme ve toplumsal etki analizi", "Politika ve risk çerçevesi"),
        ],
        research_methods=[
            ("Sistematik Ablasyon Deneyleri", "Hipotezin hangi bileşenden kaynaklandığını izole etme."),
            ("Kırmızı Takım (Red-Teaming)", "Adversarial senaryolarla başarısızlık modlarını keşfetme."),
            ("Çoğaltma Çalışması (Replication)", "Önde gelen makalelerin bulgularını bağımsız kodla doğrulama."),
        ],
        open_problems=[
            "Düşük veri ve enerjiyle yüksek genelleme başarımı sağlayan verimli mimariler",
            "Karmaşık çoklu ajan sistemlerinde güvenilirlik ve hata birikiminin kontrolü",
            "Sınır teknolojilerin küresel erişim, etik ve güvenlik dengesi",
        ],
        journals=[
            ("Nature / Science / Nature Machine Intelligence", "Yüksek etkili sınır araştırmaları"),
            ("NeurIPS / ICML / ICLR", "Makine öğrenmesi ve temel modeller zirvesi"),
            ("arXiv (Disiplinlerarası Ön Baskılar)", "En güncel araştırma akışı"),
            ("ACM / IEEE Proceedings", "Uygulamalı sistem ve güvenlik yayınları"),
            ("MIT Technology Review / Distill", "Anlaşılır görsel sentez yayınları"),
        ],
        standards=[
            ("AI Risk Yönetimi", "NIST AI RMF / ISO 42001", "NIST / ISO", "Yapay zeka risk, şeffaflık ve yönetişim."),
            ("Düzenleme", "AB Yapay Zeka Yasası (EU AI Act)", "AB", "Risk sınıflandırması ve uyumluluk yükümlülüğü."),
            ("Tekrarlanabilirlik", "ACM Artifact Badging", "ACM", "Kod, veri ve deney doğrulama rozeti."),
            ("Güvenlik / Gizlilik", "ISO 27001 / OWASP Top 10 LLM", "ISO / OWASP", "Yeni nesil tehdit ve sertleştirme."),
            ("Model Dokümantasyonu", "Model Cards / Datasheets", "Araştırma Standardı", "Sınırlar, veri ve yanlılık bildirimi."),
            ("Açık Lisans", "MIT / Apache 2.0 / CC BY 4.0", "OSI / CC", "Yeniden kullanım ve atıf koşulları."),
        ],
        career=[
            ("Araştırma Başlangıç", "Research Engineer / Analyst", "Baseline kurma, veri hazırlama ve değerlendirme betikleri."),
            ("Kıdemli", "Senior Research / Applied Scientist", "Yeni hipotez, mimari tasarım ve yayın/ürün aktarımı."),
            ("Lider", "Tech Lead / Lab Director", "Araştırma gündemi, güvenlik ve ekip yönetimi."),
            ("Öncü", "Principal Scientist / Founder", "Alan dönüştüren platform ve bilimsel atılım."),
        ],
        textbooks=[
            ("I. Goodfellow, Y. Bengio, A. Courville", "Deep Learning", "Modern derin öğrenme temelleri."),
            ("D. MacKay", "Information Theory, Inference, and Learning Algorithms", "Bilgi kuramı ve olasılık."),
            ("S. Russell & P. Norvig", "Artificial Intelligence: A Modern Approach", "Klasik ve modern YZ ansiklopedisi."),
            ("N. Bostrom / B. Christian", "AI Alignment & Safety Readings", "Risk ve hizalama perspektifleri."),
        ],
        tools=[
            ("Hesaplama & ML", "`Python`, `PyTorch`, `JAX`, `Jupyter`, `Git`"),
            ("Eval & Takip", "`Weights & Biases/MLflow`, `pytest`, `Docker`, `DVC`"),
            ("Literatür", "`arXiv`, `Semantic Scholar`, `Zotero`, `LaTeX`"),
        ],
        bridges=[
            ("disiplinlerarasi_alanlar", "kuantum_muhendisligi", "Kuantum hesaplama ve fiziksel sınırlar"),
            ("muhendislik_fakultesi", "yapay_zeka_ve_veri_muhendisligi", "Modelleme, veri ve sistem mühendisliği"),
            ("ortak_dersler_ve_yetkinlikler", "zihin_mimarisi", "İlk ilkeler düşüncesi ve bilgi grafikleri"),
            ("disiplinlerarasi_alanlar", "hukuk_ve_yapay_zeka_etigi", "Yönetişim, sorumluluk ve etik çerçeve"),
        ],
        prereqs=[
            ("Matematiksel Olgunluk", "Lineer cebir, olasılık ve temel kalkülüs."),
            ("Programlama", "Python ile deneysel kod geliştirme ve sürüm kontrolü."),
            ("Birincil Makale Okuma", "arXiv ve hakemli bildirileri eleştirel değerlendirme."),
            ("Bilimsel Dürüstlük", "Olumsuz sonuçları da şeffaf raporlama disiplini."),
        ],
        core_summary="İlk ilkeler modellemesi, tekrarlanabilir prototipleme, otomatik değerlendirme (eval) ve güvenlik/yönetişim boyutlarını bütünleştirir.",
        exam_plan=[
            ("Kuramsal Temeller (%30)", "Matematiksel/fiziksel sınırlar ve bilgi kuramı."),
            ("Prototip ve Deney Tasarımı (%25)", "Baseline, veri kalitesi ve ablasyon."),
            ("Değerlendirme ve Sağlamlık (%25)", "Metrikler, kenar durumlar ve hata analizi."),
            ("Güvenlik, Etik ve Yönetişim (%20)", "Risk, lisans, şeffaflık ve politika."),
        ],
        portfolio=[
            ("Tekrarlanabilir Baseline Deposu", "README, sabit tohum ve otomatik test içeren kod."),
            ("Eval & Ablasyon Raporu", "Karşılaştırmalı grafikler ve sınırlılık bölümü."),
            ("Teknik Ön Baskı / Blog Yazısı", "Bulguları açık, görsel dille anlatan rapor."),
            ("Güvenlik ve Risk Kartı", "Potansiyel riskler ve azaltım stratejileri."),
        ],
    ),

    # ---------------- 26. CERTIFICATIONS: IT / CLOUD / CYBER / MGMT / LANG ----------------
    "cert_tech": _make_profile(
        emoji="🏆",
        domain_label="Uluslararası Mesleki Sertifikasyon ve Endüstri Standardı Hazırlığı",
        quote="“Ustalık, sınav günü değil; laboratuvarda defalarca kırıp onardığınız sistemlerin toplamıdır.” — **W. Edwards Deming**",
        principles=[
            ("Sınav Ağırlığına Göre Stratejik Hazırlık", "Resmi sınav kılavuzu (blueprint) yüzdelerini çalışma takvimine doğrudan yansıtmak."),
            ("Ezber Yerine Hands-On Laboratuvar", "Her kavramı sanal laboratuvar, yapılandırma dosyası veya vaka senaryosuyla bizzat doğrulamak."),
            ("Gerçek Dünya Mimari Muhakemesi", "Soruları en ucuz, en güvenli, en dayanıklı ve standarda en uygun çözüm mantığıyla okumak."),
        ],
        glossary=[
            ("Sınav Mavi Kopyası", "Exam Blueprint", "Resmi kurumun yayınladığı konu başlıkları ve ağırlık yüzdeleri."),
            ("Yüksek Erişilebilirlik", "High Availability", "Tek bileşen arızasında hizmetin kesintisiz sürme mimarisi."),
            ("En Az Yetki", "Least Privilege", "Kullanıcı veya servise yalnızca gereken minimum erişimi tanıma."),
            ("RTO / RPO", "Disaster Recovery", "Kurtarma süresi hedefi ve kabul edilebilir maksimum veri kaybı."),
            ("Savunmada Derinlik", "Defense in Depth", "Birbirinden bağımsız çok katmanlı güvenlik kontrolü."),
            ("Hizmet Seviyesi (SLA/SLO)", "Service Level", "Taahhüt edilen ve ölçülen performans/erişilebilirlik hedefleri."),
            ("Süreç Olgunluğu", "Capability Maturity", "Kurumun standart, ölçülebilir ve sürekli iyileşen süreç düzeyi."),
            ("Risk Matrisi", "Risk Assessment", "Olasılık × etki puanlaması ve azaltım/transfer stratejileri."),
            ("Konfigürasyon Yönetimi", "CMDB / IaC", "Altyapı ve varlık durumlarının sürüm kontrollü izlenmesi."),
            ("Kök Neden Analizi", "RCA", "Semptom yerine olayın asıl kaynağını ortadan kaldıran inceleme."),
            ("Uyumluluk Denetimi", "Compliance Audit", "Sistemlerin politika ve düzenleyici kurallarla doğrulanması."),
            ("Performans Tabanlı Soru", "PBQ / Lab", "Teorik şık yerine canlı senaryo yapılandırması isteyen sınav bölümü."),
        ],
        conventions=[
            ("Resmi Kaynak Önceliği", "Çalışmada her zaman ilgili kurumun güncel resmi dokümanı ve blueprint sürümü esas alınır."),
            ("Deneme Takibi", "Deneme sınavlarında sadece doğru/yanlış değil, yanlış gerekçesinin kök konusu kaydedilir."),
            ("Yenileme (CEU/CPE)", "Sertifika geçerlilik süresi ve sürekli eğitim kredi (CPE/PDU) takvimi tutulur."),
            ("Etik Kod", "Sınav kuralları, gizlilik anlaşması (NDA) ve mesleki etik koduna kesin bağlılık."),
        ],
        axioms=[
            ("Erişilebilirlik Matematiği", "Paralel bağımsız bileşenlerle toplam sistem erişilebilirliği.", "$$A_{\\text{paralel}} = 1 - \\prod_i (1 - A_i)$$"),
            ("80/20 Hazırlık İlkesi", "Blueprint'teki en yüksek ağırlıklı alanlar ve zayıf konular toplam puanın büyük bölümünü belirler."),
            ("Aktif Geri Çağırma", "Pasif video izlemek yerine aralıklı tekrar ve süreli senaryo çözümü kalıcılığı artırır."),
        ],
        syllabus=[
            ("1–2", "Sınav Blueprint Analizi ve Temeller", "Hedef alanlar, önkoşullar, laboratuvar ortamı kurulumu", "Kişisel çalışma takvimi"),
            ("3–4", "Çekirdek Mimari / Çerçeve Alanı I", "En yüksek ağırlıklı kavramların derinlemesine incelemesi", "Kavram ve özet kartları"),
            ("5–6", "Çekirdek Mimari / Çerçeve Alanı II", "İkinci yüksek ağırlıklı alan ve uygulamalı konfigürasyon", "Laboratuvar uygulama defteri"),
            ("7–8", "Güvenlik, Yönetişim ve Risk", "Erişim kontrolü, uyum, felaket kurtarma veya kalite", "Risk & kontrol matrisi"),
            ("9–10", "Uygulama, Operasyon ve Sorun Giderme", "Gerçek dünya vaka senaryoları ve arıza çözüm akışları", "Senaryo çözüm günlüğü"),
            ("11–12", "Tam Süreli Denemeler ve Hata Analizi", "Zaman yönetimi, PBQ pratikleri ve zayıf alan kapatma", "Hata analizi ve skor grafiği"),
            ("13–14", "Son Tekrar ve Sertifika Sonrası Portföy", "Hızlı referans notları, sınav günü ve proje kanıtı", "Doğrulanmış portfolyo projesi"),
        ],
        mermaid="""flowchart LR
    A["Resmi Blueprint & Hedef"] --> B["Çekirdek Teori & Özet"]
    B --> C["Hands-On Lab / Vaka Pratiği"]
    C --> D["Süreli Deneme Sınavı"]
    D --> E["Zayıf Alan Kök Neden Tekrarı"]
    E -->|"Hedef Skor %85+"| F["Sınav & Portfolyo"]""",
        lab_title="Uygulamalı Hazırlık ve Yanlış Analizi Protokolü",
        lab_body="""1. **Blueprint Eşleştirme:** Tüm çalışma notları resmi sınav alt başlık kodlarıyla (ör. `Domain 1.2`) etiketlenir.
2. **Haftalık Uygulama:** Haftada en az 1 uçtan uca laboratuvar veya zamanlı vaka sorusu kaynaktan bağımsız kurulur.
3. **3 Sütunlu Hata Günlüğü:** Her yanlış soruda *(a) Doğru kavram nedir? (b) Neden çeldiriciye gittim? (c) Hangi anahtar kelime ayırt eder?* doldurulur.
4. **Sınav Hazırlık Eşiği:** Farklı kaynaklardan üst üste 3 denemede en az **%82–85** tutarlılık sağlanmadan sınava girilmez.
5. **Sertifika Sonrası Kanıt:** Öğrenilen mimari GitHub'da belgelenmiş örnek bir proje veya vaka özeti olarak yayınlanır.""",
        tracks=[
            ("Hızlı Sınav Pisti (6–8 Hafta)", "Önceden deneyimli adaylar için yoğun blueprint ve deneme", "Geçmiş skor ve özet kartları"),
            ("Kapsamlı Ustalık Pisti (12–16 Hafta)", "Sıfırdan derin uygulama ve portfolyo odaklı ilerleyiş", "Laboratuvar reposu ve sertifika"),
            ("İleri / Profesyonel Seviye", "Associate/Foundation sonrası mimari/uzman seviye geçiş", "Gerçek dünya vaka dokümanı"),
            ("Sürekli Eğitim & Yenileme", "PDU/CPE kredileri ve güncel sürüm takibi", "Yıllık güncelleme notları"),
        ],
        research_methods=[
            ("Senaryo Tabanlı Karşılaştırma", "Aynı iş gereksiniminde 2–3 mimari seçeneğin maliyet/risk kıyası."),
            ("Arıza Enjeksiyonu ve Kurtarma", "Planlı kesintiyle yedeklilik ve sorun giderme süresini ölçme."),
            ("Resmi Sürüm Takibi", "Değişiklik günlükleri (changelog) ve yeni hedef güncellemeleri."),
        ],
        open_problems=[
            "Teorik sınav başarısının gerçek üretim ortamı tecrübesiyle dengelenmesi",
            "Hızla değişen bulut/güvenlik/AI servislerinde güncel kalma maliyeti",
            "Otomasyon çağında çoklu sertifikasyon yerine derin pratik uzmanlığın önemi",
        ],
        journals=[
            ("Resmi Sınav Kılavuzları & Dokümantasyon", "Birincil ve bağlayıcı teknik kaynak"),
            ("Kurumsal Mimari Blogları (AWS/Azure/GCP/Cisco)", "Gerçek üretim referans mimarileri"),
            ("IEEE / ACM / PMI / CFA Uygulama Yayınları", "Endüstri standartları ve en iyi pratikler"),
            ("NIST Special Publications (SP 800 serisi)", "Güvenlik ve risk kılavuzları"),
            ("HBR / InfoQ / Martin Fowler", "Sistem ve proje yönetimi deneyimleri"),
        ],
        standards=[
            ("Uluslararası Akreditasyon", "ISO/IEC 17024", "ISO/IEC", "Personel belgelendirme kuruluşları standardı."),
            ("Süreç & Hizmet", "ITIL v4 / ISO 20000", "Axelos / ISO", "BT hizmet yönetimi ve değer sistemi."),
            ("Güvenlik & Risk", "ISO/IEC 27001 / NIST CSF", "ISO / NIST", "Bilgi güvenliği ve risk kontrolleri."),
            ("Kalite & İyileştirme", "ISO 9001 / Six Sigma", "ISO / ASQ", "Varyasyon azaltma ve kalite yönetimi."),
            ("Proje Yönetimi", "PMBOK / PRINCE2", "PMI / Axelos", "Proje yaşam döngüsü ve yönetişim."),
            ("Dil Yeterliliği", "CEFR (A1–C2)", "Avrupa Konseyi", "Uluslararası dil sınav eşdeğerliği."),
        ],
        career=[
            ("Giriş / Foundation", "Associate / Junior Specialist", "Temel kavramlara hakimiyet ve rehberli uygulama."),
            ("Profesyonel", "Certified Practitioner / Engineer", "Bağımsız kurulum, operasyon ve sorun giderme."),
            ("Uzman / Architect", "Solutions Architect / Lead", "Karmaşık sistem tasarımı, risk ve maliyet optimizasyonu."),
            ("Üst Düzey", "Principal / Consultant / Trainer", "Kurumsal dönüşüm stratejisi ve ekip yetkilendirme."),
        ],
        textbooks=[
            ("İlgili Kurum", "Official Cert Guide / Study Guide", "Güncel sınav hedeflerinin resmi referansı."),
            ("J. Allspaw / Google SRE", "Site Reliability Engineering", "Üretim güvenilirliği ve operasyon."),
            ("R. C. Martin / M. Kleppmann", "Mimari ve Veri Kaynakları", "Uzun ömürlü temel ilkeler."),
            ("A. B. Badiru / P. L. M.", "Project & Quality Management", "Süreç ve risk yönetimi."),
        ],
        tools=[
            ("Pratik & Lab", "`Docker`, `Terraform`, `Packet Tracer/GNS3`, `VirtualBox/WSL`"),
            ("Hafıza & Not", "`Anki`, `Obsidian`, `Markdown`"),
            ("Takip & Zaman", "`Pomodoro`, `Excel/Sheets (skor analizi)`"),
        ],
        bridges=[
            ("sertifika_programlari", "aws_certified_architect", "Bulut mimarisi ve yüksek erişilebilirlik"),
            ("muhendislik_fakultesi", "siber_guvenlik_muhendisligi", "Savunma, güvenlik ve risk ilkeleri"),
            ("ortak_dersler_ve_yetkinlikler", "hizli_ogrenme_teknikleri", "Aralıklı tekrar ve aktif sınav hazırlığı"),
            ("ortak_dersler_ve_yetkinlikler", "zaman_yonetimi_ve_uretkenlik", "Çalışma blokları ve disiplinli program"),
        ],
        prereqs=[
            ("Hedef Blueprint İndirme", "Güncel sınav kılavuzu ve yüzdelerinin incelenmesi."),
            ("Temel İngilizce", "Resmi doküman ve soru köklerini doğru yorumlama."),
            ("Düzenli Çalışma Bloğu", "Haftalık en az 8–12 saat kesintisiz odak."),
            ("Laboratuvar Disiplini", "Okunan her başlığı uygulamada deneme alışkanlığı."),
        ],
        core_summary="Güncel sınav blueprint'ine dayalı sistematik tekrar, hands-on laboratuvar, süreli deneme analizi ve portfolyo üretimini birleştirir.",
        exam_plan=[
            ("Yüksek Ağırlıklı Çekirdek Alanlar (%40)", "Resmi blueprint'teki birincil kavram ve tasarım."),
            ("Güvenlik, Risk ve Uyum (%25)", "Politikalar, yetkilendirme ve standartlar."),
            ("Uygulama ve Operasyon (%20)", "Pratik konfigürasyon ve vaka senaryoları."),
            ("Sorun Giderme ve Deneme (%15)", "Zaman yönetimi, PBQ ve hata kök neden analizi."),
        ],
        portfolio=[
            ("Blueprint Uyumlu Özet Defteri", "Her sınav alt başlığı için tek sayfalık referans."),
            ("Laboratuvar / Uygulama Kanıtları", "Ekran görüntüleri, şemalar ve yapılandırma dosyaları."),
            ("Deneme Skor & Hata Günlüğü", "İlerleme grafiği ve çözümlenen zayıf noktalar."),
            ("Kariyer / Yenileme Takvimi", "Sertifika geçerlilik ve PDU/CPE planı."),
        ],
    ),

    # ---------------- 27. META-SKILLS / EPISTEMIC / GENERAL ----------------
    "meta_skill": _make_profile(
        emoji="🧠",
        domain_label="Meta-Yetkinlikler, Bilişsel Disiplin ve Epistemik Sistemler",
        quote="“Kendi zihnini ve alışkanlıklarını yöneten insan, dış dünyanın dalgalanmaları karşısında sarsılmaz.” — **Marcus Aurelius**",
        principles=[
            ("İlk İlkeler ve Sistem Düşüncesi", "Yüzeysel taktikler yerine davranış, karar ve öğrenme mekanizmalarının kök yapısını kurmak."),
            ("Ölçülebilir Uygulama ve Geri Bildirim", "Teoriyi günlük rutin, zaman bloğu, metrik ve haftalık değerlendirmeyle hayata geçirmek."),
            ("Bileşik Etki ve Sürdürülebilirlik", "Kısa süreli aşırılık yerine yıllarca sürdürülebilen yüksek kaldıraçlı alışkanlıklar inşa etmek."),
        ],
        glossary=[
            ("Derin Çalışma", "Deep Work", "Bilişsel olarak zorlayıcı işe dikkati dağıtmadan yoğun odaklanma."),
            ("Aralıklı Tekrar (SRS)", "Spaced Repetition", "Unutma eğrisine karşı bilginin artan aralıklarla geri çağrılması."),
            ("Feynman Tekniği", "Active Explanation", "Karmaşık kavramı sade dille açıklayarak bilgi boşluklarını bulma."),
            ("Dikotomi (Kontrol Alanı)", "Dichotomy of Control", "Enerjiyi yalnızca kontrol edilebilen düşünce ve eylemlere yöneltme."),
            ("İkinci Beyin (PKM)", "Personal Knowledge Mgmt", "Notları atomik ve bağlantılı bilgi ağı olarak organize etme."),
            ("Fırsat Maliyeti", "Opportunity Cost", "Bir aktiviteye 'evet' derken vazgeçilen diğer hedeflerin değeri."),
            ("Bilişsel Yük", "Cognitive Load", "Çalışma belleğinin sınırlı kapasitesini koruma ilkesi."),
            ("Bileşik Getiri", "Compounding", "Küçük düzenli kazanımların zaman içinde üstel büyüme etkisi."),
            ("Ön-Ölüm (Pre-Mortem)", "Pre-Mortem", "Proje başlamadan başarısızlık nedenlerini hayal ederek risk azaltma."),
            ("İkinci Derece Etki", "Second-Order Thinking", "Bir kararın anlık sonucunun ötesindeki zincirleme etkilerini sorgulama."),
            ("Haftalık Gözden Geçirme", "Weekly Review", "Tamamlananlar, sapmalar ve gelecek hafta önceliklerinin rutin denetimi."),
            ("Yetkinlik Çemberi", "Circle of Competence", "Gerçekten bilinen ile tahmin edilen arasındaki sınırı dürüstçe çizme."),
        ],
        conventions=[
            ("Günlük/Haftalık Kayıt", "Alışkanlık, enerji, odak süresi ve ana çıktılar kısa, ölçülebilir biçimde tutulur."),
            ("Atomik Not", "Her bilgi notu tek bir ana fikri kendi cümlelerinle ve en az 2 bağlantıyla içerir."),
            ("SMART / Sonuç Odaklı Hedef", "Hedefler belirsiz temenni yerine tarihli, ölçülebilir çıktı olarak tanımlanır."),
            ("Kaynak Dürüstlüğü", "Fikir ve alıntılar özgün yazar ve eser bilgisiyle arşivlenir."),
        ],
        axioms=[
            ("Bileşik Gelişim Denklemi", "Küçük günlük tutarlı gelişimin yıllık etkisi.", "$$(1.01)^{365} \\approx 37.78$$"),
            ("Pareto İlkesi (80/20)", "Çıktıların büyük bölümü genellikle az sayıdaki yüksek kaldıraçlı girdiden gelir."),
            ("Kontrol İlkesi", "Sonucu değil süreci ve günlük standardı optimize et."),
        ],
        syllabus=[
            ("1–2", "Kavramsal Çerçeve ve Öz-Teşhis", "Mevcut alışkanlık, dikkat, enerji ve kaynak denetimi", "Kişisel başlangıç raporu"),
            ("3–4", "İlk İlkeler ve Zihinsel Modeller", "Karar ağaçları, ikinci derece düşünme ve önyargı kontrolü", "Karar günlüğü şablonu"),
            ("5–6", "Derin Odak ve Enerji Mimarisi", "Dikkat hijyeni, uyku/ritim ve kesintisiz çalışma blokları", "Haftalık odak takvimi"),
            ("7–8", "Bilgi Mimarisi (PKM) ve Hızlı Öğrenme", "Atomik notlar, geri çağırma, Feynman ve sentez", "Bağlantılı not defteri"),
            ("9–10", "Uygulama Sistemleri ve İletişim", "Müzakere, liderlik, risk/sermaye yönetimi veya strateji", "Vaka ve uygulama senaryosu"),
            ("11–12", "Dayanıklılık, Stres ve Kriz Yönetimi", "Negatif görselleştirme, pre-mortem ve toparlanma", "Kişisel dayanıklılık protokolü"),
            ("13–14", "Sentez, Ölçüm ve Uzun Vadeli Sistem", "90 günlük döngü, haftalık review ve iyileştirme", "Kişisel işletim sistemi (POS)"),
        ],
        mermaid="""flowchart LR
    A["Öz-Teşhis & Hedef Netliği"] --> B["Sistem & Rutin Tasarımı"]
    B --> C["Günlük Derin Uygulama"]
    C --> D["Ölçüm & Karar Günlüğü"]
    D --> E["Haftalık Review & Sadeleştirme"]
    E -->|"Bileşik İyileştirme"| B""",
        lab_title="Uygulamalı 7 Günlük Deney ve Haftalık Gözden Geçirme Protokolü",
        lab_body="""1. **Tek Ana Çıktı:** Her sabah güne başlamadan en yüksek kaldıraçlı 1 odak görevi (MIT) belirlenir.
2. **Kesintisiz Blok:** Telefon/bildirimler dışarıda bırakılarak 90 dakikalık tek görevli çalışma bloğu uygulanır.
3. **Gün Sonu 3 Satır:** *(a) Tamamlanan somut çıktı? (b) Dikkati dağıtan kök sebep? (c) Yarın için tek iyileştirme?*
4. **Haftalık Review (Pazar 30 dk):** Tüm notlar ayıklanır, 90 günlük hedefle uyum kontrol edilir ve gelecek haftanın takvimi kilitlenir.
5. **Ölçüm:** İrade gücüne değil, çevre tasarımına ve tekrarlanabilir ritme yatırım yapılır.""",
        tracks=[
            ("Bilişsel Performans & Öğrenme", "Odak, bellek, aktif geri çağırma ve hızlı okuma", "30 günlük öğrenme sprint raporu"),
            ("Karar, Strateji & Finans", "Risk-getiri, müzakere, olasılıksal karar ve bütçe", "Karar ve portfolyo günlüğü"),
            ("İrade, Disiplin & Dayanıklılık", "Stoik pratik, alışkanlık döngüsü ve enerji yönetimi", "Kişisel protokol el kitabı"),
            ("Bilgi Yönetimi & Üretkenlik", "Zettelkasten/PKM, otomasyon ve yayın akışı", "Kişisel bilgi ağı (vault)"),
        ],
        research_methods=[
            ("N=1 Öz-Deney (Self-Experiment)", "Bir değişkeni (uyku, blok süresi, not yöntemi) 14 gün ölçerek test etme."),
            ("Karar Günlüğü Analizi", "Tahmin edilen ve gerçekleşen sonuçların kalibrasyon kıyası."),
            ("Klasik ve Modern Literatür Sentezi", "Felsefi birincil metinlerle güncel bilişsel bilimi eşleştirme."),
        ],
        open_problems=[
            "Sürekli bildirim ve algoritmik dikkat ekonomisinde derin tefekkür kapasitesini koruma",
            "Bilgi tüketimi (input) ile somut üretim (output) arasındaki sağlıklı denge",
            "Yapay zeka araçlarıyla bilişsel tembelliğe düşmeden zihinsel kaldıraç kurma",
        ],
        journals=[
            ("Psychological Science / Cognitive Science", "Dikkat, karar ve öğrenme bilimi"),
            ("Behavioral & Brain Sciences", "Bilişsel mimari ve insan davranışı"),
            ("Harvard Business Review", "Uygulamalı verimlilik, müzakere ve liderlik"),
            ("Journal of Behavioral Decision Making", "Önyargılar ve risk algısı"),
            ("Episteme / Synthese", "Bilgi felsefesi ve metodoloji"),
        ],
        standards=[
            ("Bilgi Yönetimi", "Zettelkasten / PARA / ISO 30401", "PKM / ISO", "Düzenli ve aranabilir bilgi saklama."),
            ("Hedef & İcra", "OKR / GTD / 12-Week Year", "Uygulama Çerçevesi", "Net önceliklendirme ve haftalık ritim."),
            ("Veri ve Gizlilik", "Yerel-Öncelikli (Local-First)", "Açık Standart", "Kişisel not ve finansal verilerin egemenliği."),
            ("Karar Kalitesi", "Pre-Mortem & Steelmanning", "Epistemik Standart", "Kendi argümanını karşıt en güçlü haliyle sınama."),
            ("Sürdürülebilir Tempo", "Uyku / Enerji Bütçesi", "Sağlık Standardı", "Tükenmişlikten koruyan çalışma sınırı."),
            ("Finansal Güvenlik", "Acil Fon & Çeşitlendirme", "Kişisel Finans", "Kırılganlığı azaltan temel tamponlar."),
        ],
        career=[
            ("Temel Seviye", "Öz-Yönetim", "Rutinlerini, zamanını ve temel öğrenme akışını kontrol eder."),
            ("İleri Seviye", "Yüksek Kaldıraçlı Üretici", "Derin çalışma, PKM ve sistem tasarımıyla yüksek çıktı üretir."),
            ("Liderlik", "Stratejist / Mentor", "Karmaşık kararları yönetir, ekip kültürünü ve öncelikleri kurar."),
            ("Polimatik Ustalık", "Bağımsız Sistem Mimarı", "Farklı disiplinleri özgün değer üretiminde sentezler."),
        ],
        textbooks=[
            ("Marcus Aurelius", "Kendime Düşünceler (Meditations)", "Öz-disiplin ve stoik denge klasiği."),
            ("C. Newport", "Deep Work", "Dikkat ekonomisinde derin odaklanma."),
            ("D. Kahneman", "Thinking, Fast and Slow", "Karar alma ve bilişsel önyargılar."),
            ("S. Ahrens", "How to Take Smart Notes", "Zettelkasten ve atomik bilgi yönetimi."),
        ],
        tools=[
            ("Bilgi & Not", "`Obsidian`, `Logseq`, `Markdown`, `Anki`"),
            ("Takvim & Görev", "`Time-Blocking`, `Todoist/Linear`, `Pomodoro`"),
            ("İzleme & Veri", "`Excel/Sheets`, `Git`, `Zotero`"),
        ],
        bridges=[
            ("ortak_dersler_ve_yetkinlikler", "zihin_mimarisi", "Bilişsel mimari ve ikinci beyin (PKM)"),
            ("ortak_dersler_ve_yetkinlikler", "stoisizm_ve_mental_dayaniklilik", "İrade, sükunet ve kontrol dikotomisi"),
            ("ortak_dersler_ve_yetkinlikler", "hizli_ogrenme_teknikleri", "Aralıklı tekrar ve Feynman pratiği"),
            ("edebiyat_fakultesi", "felsefe", "Mantık, etik ve epistemolojik temel"),
        ],
        prereqs=[
            ("Dürüst Öz-Değerlendirme", "Zaman ve dikkat kullanımını yargılamadan gözlemleme."),
            ("Basit Not Aracı", "Kalem-kağıt veya düz metin Markdown dosyası."),
            ("Küçük Başlangıç İlkesi", "Büyük sıçrama yerine günlük 20 dakikalık tutarlı uygulama."),
            ("Eleştirel Merak", "Popüler tavsiyeleri deneyim ve kanıtla sınama."),
        ],
        core_summary="İlk ilkeler düşüncesi, odak/enerji yönetimi, ikinci beyin (PKM), karar kalitesi ve sürdürülebilir öz-disiplini sistemleştirir.",
        exam_plan=[
            ("Temel Kavram ve Modeller (%25)", "Bilişsel önyargılar, kontrol alanı ve kaldıraç."),
            ("Uygulama ve Rutin Tasarımı (%30)", "Zaman blokları, SRS ve çevre tasarımı."),
            ("Karar ve Strateji (%25)", "Pre-mortem, fırsat maliyeti ve ikinci derece düşünme."),
            ("Ölçüm ve Sürdürülebilirlik (%20)", "Haftalık review, N=1 deney ve toparlanma."),
        ],
        portfolio=[
            ("Kişisel İşletim Sistemi (POS)", "Günlük/haftalık/90 günlük ritim belgesi."),
            ("Karar Günlüğü (10 Örnek)", "Varsayım, olasılık ve gerçekleşen sonuç analizi."),
            ("Bağlantılı Bilgi Not Ağı", "En az 25 atomik ve çapraz bağlantılı not."),
            ("14 Günlük N=1 Deney Raporu", "Öncesi/sonrası ölçümlü alışkanlık testi."),
        ],
    ),
}

# ---------------------------------------------------------------------------
# Department-specific overrides for prominent / distinct disciplines
# ---------------------------------------------------------------------------
DEPT_OVERRIDES: dict[str, dict] = {
    # Languages
    "alman_dili_ve_edebiyati": {"emoji": "🇩🇪", "domain_label": "Alman Filolojisi, Dilbilim ve Edebiyatı (Germanistik)", "quote": "“İki dil bilen iki ruha sahiptir.” — **Johann Wolfgang von Goethe**", "extra_books": [("H. Dreyer & R. Schmitt", "Lehr- und Übungsbuch der deutschen Grammatik", "Alman dilbilgisi referansı.")]},
    "arap_dili_ve_edebiyati": {"emoji": "📜", "domain_label": "Arap Dili, Belağat, Klasik ve Modern Edebiyat", "quote": "“Dil, düşüncenin kalıbı ve medeniyetin taşıyıcı damarıdır.” — **El-Câhiz**", "extra_books": [("W. Wright", "A Grammar of the Arabic Language", "Klasik Arapça sarf-nahiv standardı.")]},
    "cin_dili_ve_edebiyati": {"emoji": "🏮", "domain_label": "Sinoloji, Mandarin Çincesi ve Çin Edebiyatı", "quote": "“Bin millik bir yolculuk tek bir adımla başlar.” — **Laozi**", "extra_books": [("Y. R. Chao", "A Grammar of Spoken Chinese", "Mandarin sözdizim ve tonlama temeli.")]},
    "cin_klasik_calismalari": {"emoji": "📜", "domain_label": "Klasik Çince (Wenyanwen) ve Kadim Felsefe Metinleri", "quote": "“Öğrenip de düşünmeyen kaybolur; düşünüp de öğrenmeyen tehlikededir.” — **Konfüçyüs**"},
    "japon_dili_ve_edebiyati": {"emoji": "🗾", "domain_label": "Japonoloji, Japon Dilbilimi (Nihongogaku) ve Edebiyatı", "quote": "“Sözcükler sessizliğin içindeki anlamı uyandıran kıvılcımlardır.” — **Matsuo Bashō**", "extra_books": [("S. Makino & M. Tsutsui", "A Dictionary of Basic/Intermediate Japanese Grammar", "Japonca dilbilgisi ve bağlam referansı.")]},
    "kore_dili_ve_edebiyati": {"emoji": "🇰🇷", "domain_label": "Koreoloji, Hangul Dilbilimi ve Kore Edebiyatı", "quote": "“Bir milletin sesi kendi yazısıyla ölümsüzleşir.” — **Kral Sejong**"},
    "rus_dili_ve_edebiyati": {"emoji": "📖", "domain_label": "Rus Filolojisi, Slav Dilbilimi ve Edebiyatı", "quote": "“Güzellik dünyayı kurtaracaktır.” — **Fyodor Dostoyevski**"},
    "ingiliz_dili_ve_edebiyati": {"emoji": "🇬🇧", "domain_label": "İngiliz Edebiyatı, Eleştirel Kuram ve Anglofon Çalışmalar", "quote": "“Bütün dünya bir sahnedir.” — **William Shakespeare**"},
    "fransiz_dili_ve_edebiyati": {"emoji": "🇫🇷", "domain_label": "Fransız Filolojisi, Edebiyat ve Kültür Kuramı", "quote": "“İyi düşünmek iyi yazmanın, iyi okumak iyi düşünmenin temelidir.” — **René Descartes**"},
    "ispanyol_dili_ve_edebiyati": {"emoji": "🇪🇸", "domain_label": "Hispanik Filoloji, İspanyol ve Latin Amerika Edebiyatı", "quote": "“Çok okuyan ve çok gezen, çok görür ve çok bilir.” — **Miguel de Cervantes**"},
    "italyan_dili_ve_edebiyati": {"emoji": "🇮🇹", "domain_label": "İtalyan Filolojisi, Rönesans Metinleri ve Modern Edebiyat", "quote": "“Ruhun yükselmesi, hakikati ve güzelliği birlikte aramasıdır.” — **Dante Alighieri**"},
    "fars_dili_ve_edebiyati": {"emoji": "🌹", "domain_label": "Fars Dili, Klasik Şiir Geleneği ve İraniyat", "quote": "“Aşk ve hikmet bir araya geldiğinde söz ölümsüz olur.” — **Mevlana Celaleddin-i Rumi**"},
    "hititoloji": {"emoji": "🏺", "domain_label": "Hititoloji, Çivi Yazısı ve Anadolu Eskiçağ Filolojisi", "quote": "“Yazıya geçen antlaşma ve yasa, binlerce yıl sonra bile konuşur.” — **Anadolu Arşiv Geleneği**"},
    "sumeroloji": {"emoji": "𒀀", "domain_label": "Sümeroloji, Mezopotamya Çivi Yazısı ve İlk Yazılı Kültür", "quote": "“Tarih Sümer'de başlar.” — **Samuel Noah Kramer**"},
    "mutercim_ve_tercumanlik": {"emoji": "🌐", "domain_label": "Yazılı/Sözlü Çeviribilim, Terminoloji ve Yerelleştirme", "quote": "“Çevirmenler medeniyetlerin arasındaki canlı köprülerdir.” — **Jorge Luis Borges**"},
    # Core engineering overrides
    "nukleer_enerji_muhendisligi": {"emoji": "☢️", "domain_label": "Nükleer Enerji, Reaktör Fiziği ve Radyasyon Güvenliği", "quote": "“Doğadaki hiçbir şeyden korkulmaz; yalnızca anlaşılması gerekir.” — **Marie Curie**"},
    "biyomedikal_muhendisligi": {"emoji": "🫀", "domain_label": "Biyomedikal Mühendisliği, Medikal Cihaz ve Biyosinyal", "quote": "“Mühendislik, tıbbın gözünü ve elini hassasiyetle güçlendirmektir.” — **Willem Einthoven**"},
    "mekatronik_muhendisligi": {"emoji": "🤖", "domain_label": "Mekatronik, Robotik, Sensör Füzyonu ve Gömülü Kontrol", "quote": "“Mekanik, elektronik ve yazılımın uyumu otonom sistemin ruhudur.” — **El-Cezerî**"},
    "finans_muhendisligi": {"emoji": "📉", "domain_label": "Finans Mühendisliği, Stokastik Kalkülüs ve Kantitatif Risk", "quote": "“Risk, ne yaptığınızı bilmemekten doğar.” — **Warren Buffett**"},
    # Core certifications
    "cisco_ccna_ccnp": {"emoji": "🌐", "domain_label": "Cisco CCNA / CCNP Ağ Yönlendirme, Anahtarlama ve Güvenlik", "extra_books": [("W. Odom", "CCNA 200-301 Official Cert Guide", "Ağ temelleri ve IOS yapılandırma.")]},
    "comptia_a_plus_sec_plus": {"emoji": "🛡️", "domain_label": "CompTIA A+ & Security+ Donanım, Sistem ve Siber Savunma", "extra_books": [("D. Gibson / M. Meyers", "CompTIA Security+ & A+ Study Guides", "Temel güvenlik ve sistem desteği.")]},
    "microsoft_azure_solutions": {"emoji": "☁️", "domain_label": "Microsoft Azure Solutions Architect (AZ-104 / AZ-305)", "extra_books": [("Microsoft Learn", "Azure Architecture Center", "Referans bulut mimarileri.")]},
    "google_cloud_professional": {"emoji": "☁️", "domain_label": "Google Cloud Professional Cloud Architect (PCA)", "extra_books": [("Google Cloud", "Cloud Architecture Framework", "Güvenilirlik, güvenlik ve maliyet ilkeleri.")]},
    "pmp_proje_yonetimi": {"emoji": "🗂️", "domain_label": "PMI PMP Proje Yönetimi, PMBOK 7 ve Hibrit/Çevik Teslimat", "extra_books": [("PMI", "PMBOK Guide (7th Ed.) & Agile Practice Guide", "Küresel proje yönetimi standardı.")]},
    "six_sigma_green_black_belt": {"emoji": "📈", "domain_label": "Lean Six Sigma (Green / Black Belt) — DMAIC ve İstatistiksel Kalite", "extra_books": [("T. Pyzdek & P. Keller", "The Six Sigma Handbook", "DMAIC ve SPC başyapıtı.")]},
    "cfa_chartered_financial_analyst": {"emoji": "💼", "domain_label": "CFA (Chartered Financial Analyst) Level I–III Yatırım ve Etik", "extra_books": [("CFA Institute", "CFA Program Curriculum", "Değerleme, sabit getiri ve etik.")]},
    "toefl_ielts_ingilizce": {"emoji": "🇬🇧", "domain_label": "TOEFL iBT & IELTS Academic İngilizce Yeterlilik Hazırlığı"},
    "goethe_zertifikat_almanca": {"emoji": "🇩🇪", "domain_label": "Goethe-Zertifikat Almanca (A1–C2) Yeterlilik Hazırlığı"},
    "delf_dalf_fransizca": {"emoji": "🇫🇷", "domain_label": "DELF / DALF Fransızca (A1–C2) Yeterlilik Hazırlığı"},
    "itil_v4_foundation": {"emoji": "🧭", "domain_label": "ITIL v4 Foundation — BT Hizmet Yönetimi ve Değer Sistemi"},
    # Core clinical overrides
    "dis_hekimligi": {"emoji": "🦷", "domain_label": "Diş Hekimliği, Oral Biyoloji ve Restoratif/Cerrahi Klinik"},
    "veterinerlik": {"emoji": "🐾", "domain_label": "Veteriner Hekimliği, Tek Sağlık ve Hayvan Sağlığı Bilimleri"},
    "anestezi_ve_reanimasyon": {"emoji": "🫁", "domain_label": "Anesteziyoloji, Reanimasyon ve Perioperatif Yaşam Desteği"},
    "hemsirelik": {"emoji": "🩺", "domain_label": "Hemşirelik, Klinik Bakım ve Hasta Güvenliği Bilimleri"},
    "beslenme_ve_diyetetik": {"emoji": "🥗", "domain_label": "Beslenme, Klinik Diyetetik ve Metabolik Sağlık"},
    "fizyoterapi_ve_rehabilitasyon": {"emoji": "🦴", "domain_label": "Fizyoterapi, Kineziyoloji ve Nöro-Ortopedik Rehabilitasyon"},
}


# ---------------------------------------------------------------------------
# Classifier: map every (container, dept_slug) -> fine-grained profile key
# ---------------------------------------------------------------------------
_SOCIAL_HUMANITIES_SLUGS = {
    "tarih", "sosyoloji", "psikoloji", "felsefe", "antropoloji", "arkeoloji", "cografya", "sanat_tarihi",
    "dilbilim", "halkbilimi", "bolgesel_ve_ulke_arastirmalari", "bilgi_ve_belge_yonetimi", "muzecilik",
}


def select_profile_key(container: str, dept_slug: str) -> str:
    s = dept_slug.lower()
    if container == "muhendislik_fakultesi":
        if any(k in s for k in ("bilgisayar", "yazilim", "yapay_zeka", "siber", "adli_bilisim", "bilisim_sistemleri", "modelleme", "uzay_zaman", "bci")):
            return "eng_cs"
        if any(k in s for k in ("elektrik", "elektronik", "akilli_sebeke", "akilli_gorsel", "yariiletken", "mems", "kontrol", "mikro_nano", "enerji_sistemleri", "nukleer")):
            return "eng_eee"
        if any(k in s for k in ("havacilik", "ucak", "iha", "dusuk_irtifa")):
            return "eng_aero"
        if any(k in s for k in ("insaat", "cevre", "geomatik", "harita", "jeoloji", "jeofizik", "ulasim", "karbon_notr")):
            return "eng_civil"
        if any(k in s for k in ("kimya", "metalurji", "malzeme", "tekstil", "deri", "kagit", "seramik", "ambalaj", "basim", "ipek", "biyokimya", "molekuler", "nanoteknoloji", "gida")):
            return "eng_chem"
        if any(k in s for k in ("endustri", "isletme_muh", "matematik_muh", "finans_muh")):
            return "eng_ind"
        if any(k in s for k in ("biyomedikal",)):
            return "health_bio"
        if any(k in s for k in ("orman", "ziraat", "tarim_makineleri", "biyosistem", "su_urunleri")):
            return "agri_nature"
        return "eng_mech"

    if container == "tip_ve_saglik_bilimleri":
        if any(k in s for k in ("eczacilik", "molekuler", "medikal_cihaz", "nukleer_eczacilik", "tibbi_laboratuvar")):
            return "health_bio"
        return "health_clinical"

    if container == "fen_fakultesi":
        if any(k in s for k in ("matematik", "istatistik", "biyoistatistik")):
            return "sci_math"
        return "sci_nat"

    if container == "iktisadi_ve_idari_bilimler_fakultesi" or (container == "edebiyat_fakultesi" and s in _SOCIAL_HUMANITIES_SLUGS):
        if any(k in s for k in ("iktisat", "ekonomi", "ekonometri", "maliye", "muhasebe", "finans", "aktuarya", "sigortacilik", "stratejik_hammadde", "su_sektoru")):
            return "soc_econ"
        if any(k in s for k in ("isletme", "yonetim_bilisim", "girisimcilik", "insan_kaynaklari", "lojistik", "dis_ticaret", "uluslararasi_ticaret", "havacilik_yonetimi", "enerji_yonetimi", "yenilik_yonetimi", "calisma_ekonomisi", "sanat_yonetimi", "muze_yonetimi")):
            return "soc_mgmt"
        if any(k in s for k in ("siyaset", "kamu_yonetimi", "uluslararasi_iliskiler", "bolgesel")):
            return "soc_law_pol"
        if "dilbilim" in s:
            return "lang_phil"
        return "soc_hum"

    if container in ("hukuk_fakultesi", "savunma_ve_guvenlik_bilimleri"):
        return "soc_law_pol"

    if container == "edebiyat_fakultesi":
        return "lang_phil"

    if container == "egitim_fakultesi":
        return "edu_teach"

    if container in ("mimarlik_fakultesi", "guzel_sanatlar_fakultesi"):
        return "arch_design"

    if container == "iletisim_fakultesi":
        return "comm_media"

    if container == "ziraat_fakultesi":
        return "agri_nature"

    if container in ("spor_bilimleri_fakultesi", "turizm_fakultesi"):
        return "sport_tour"

    if container == "ilahiyat_fakultesi":
        return "soc_hum"

    if container == "meslek_yuksekokullari":
        if any(k in s for k in ("agiz_ve_dis", "diyaliz", "eczane", "elektronorofizyoloji", "evde_hasta", "ilk_ve_acil", "nukleer_tip", "optisyen", "ortopedik", "patoloji", "perfuzyon", "podoloji", "radyoterapi", "tibbi_dokumantasyon", "tibbi_tanitim", "yasli_bakimi", "is_ve_ugrasi")):
            return "myo_health"
        if any(k in s for k in ("aricilik", "avcilik", "bagcilik", "buyukbas", "cay_tarimi", "fidan", "organik_tarim", "seracilik", "su_urunleri", "sut_ve_besi", "tibbi_ve_aromatik", "un_ve_unlu")):
            return "agri_nature"
        if any(k in s for k in ("adalet", "bankacilik", "buro_yonetimi", "dis_ticaret", "halkla_iliskiler", "muhasebe", "polis", "ozel_guvenlik", "sosyal_hizmetler", "yerel_yonetimler", "saglik_kurumlari")):
            return "myo_social"
        if any(k in s for k in ("turizm", "ascilik", "kabin")):
            return "sport_tour"
        return "myo_tech"

    if container == "disiplinlerarasi_alanlar":
        if any(k in s for k in ("hukuk", "guvenlik", "ulusal", "osint", "psikolojik", "yurtdisi", "savunma", "algorithmic_governance", "kamu_guvenligi")):
            return "soc_law_pol"
        if any(k in s for k in ("bio_hacking", "longevity", "regenerative", "biyoinformatik", "biyoteknik")):
            return "health_bio"
        if any(k in s for k in ("agro_tek", "climate_tech")):
            return "agri_nature"
        if any(k in s for k in ("fintek", "merkeziyetsiz")):
            return "soc_econ"
        return "frontier_ai"

    if container == "sertifika_programlari":
        if any(k in s for k in ("toefl", "goethe", "delf")):
            return "lang_phil"
        if "cfa" in s:
            return "soc_econ"
        return "cert_tech"

    if container == "ortak_dersler_ve_yetkinlikler":
        return "meta_skill"

    return "meta_skill"


def _get_effective_profile(container: str, dept_slug: str) -> dict:
    base = dict(PROFILES[select_profile_key(container, dept_slug)])
    ov = DEPT_OVERRIDES.get(dept_slug, {})
    if ov:
        for k, v in ov.items():
            if k == "extra_books":
                base["textbooks"] = list(v) + list(base["textbooks"])
            else:
                base[k] = v
    return base


def _existing_tier_dir(dept_path: str, tier_code: str) -> str:
    for entry in sorted(os.listdir(dept_path)):
        if entry.startswith(f"{tier_code}_") and os.path.isdir(os.path.join(dept_path, entry)):
            return entry
    fallback = DEFAULT_TIER_DIRS[tier_code]
    os.makedirs(os.path.join(dept_path, fallback), exist_ok=True)
    return fallback


def _discover_existing_monograph(dept_path: str, dept_name: str) -> tuple[str, str, str] | None:
    """Return (rel_path_from_dept, title, focus) if an arastirma_*.md exists in Tier 04."""
    t04 = _existing_tier_dir(dept_path, "04")
    t04_path = os.path.join(dept_path, t04)
    for fname in sorted(os.listdir(t04_path)):
        if fname.startswith("arastirma_") and fname.endswith(".md"):
            full = os.path.join(t04_path, fname)
            meta = extract_monograph_metadata(full)
            title = meta.get("title") or fname.replace("arastirma_", "").replace(".md", "").replace("_", " ").title()
            focus = meta.get("focus") or f"{dept_name} ileri araştırma monografı"
            return (f"./{t04}/{fname}", title, focus)
    return None


def _validated_bridges(root_dir: str, container: str, dept_slug: str, candidates: list[tuple[str, str, str]]) -> list[tuple[str, str, str]]:
    """Filter candidate bridges strictly to existing department README.md targets, excluding self."""
    result: list[tuple[str, str, str]] = []
    seen = set()
    for c_key, d_slug, desc in candidates:
        if (c_key, d_slug) == (container, dept_slug) or (c_key, d_slug) in seen:
            continue
        target_readme = os.path.join(root_dir, c_key, d_slug, "README.md")
        if os.path.isfile(target_readme):
            seen.add((c_key, d_slug))
            result.append((c_key, d_slug, desc))
    return result


# ---------------------------------------------------------------------------
# Deterministic Markdown Renderers (Department README + Tiers 00–06)
# ---------------------------------------------------------------------------
def _render_dept_readme(
    dept_name: str,
    dept_slug: str,
    container: str,
    p: dict,
    tier_dirs: dict[str, str],
    monograph_info: tuple[str, str, str] | None,
    bridges: list[tuple[str, str, str]],
) -> str:
    c_meta = CONTAINER_META.get(container, {})
    c_title = re.sub(r"^[^\wÇĞİÖŞÜçğıöşü]+", "", c_meta.get("title", container)).strip()

    lines: list[str] = [
        "[← Fakülte Ana Sayfası](../README.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md) · [🗂️ Müfredat İndeksi](../../SUMMARY.md)",
        "",
        f"# {p['emoji']} {dept_name}",
        "",
        f"> *{p['quote']}*",
        "",
        f"**{dept_name}**, **{c_title}** çatısı altında **{p['domain_label']}** odağında yapılandırılmış 7 kademeli (`00–06`) ZEHRA disiplinidir. Bu bölüm; terminoloji ve hazırlık aşamasından çekirdek kurama, ileri uzmanlık projelerinden lisansüstü araştırma metodolojisine ve uluslararası endüstriyel standartlara kadar kesintisiz bir öğrenme omurgası sunar.",
        "",
        "---",
        "",
        "## 🏛️ Epistemik Çekirdek ve Tasarım İlkeleri",
        "",
    ]
    for title, desc in p["principles"]:
        lines.append(f"- **{title}:** {desc}")

    lines.extend([
        "",
        "---",
        "",
        "## 📂 7 Katmanlı Çekirdek Müfredat Mimarisi",
        "",
        "| Katman | Çekirdek Modül | Hedeflenen Yetkinlik | Çıktı / Teslimat |",
        "| :--- | :--- | :--- | :--- |",
        f"| [00 — Akademik Hazırlık ve Dil]({tier_dirs['00']}/) | TR/EN terminoloji, notasyon, okuma stratejisi ve önkoşullar | Birincil literatürü okuma ve ortam kurulumu | Terminoloji sözlüğü & hazırlık listesi |",
        f"| [01 — Temel Bilimler ve Giriş]({tier_dirs['01']}/) | Aksiyomatik çerçeve, temel ilkeler ve giriş problemleri | Kavramsal ve nicel temelin sağlamlaştırılması | İlke analizi & başlangıç uygulaması |",
        f"| [02 — Alan Dersleri]({tier_dirs['02']}/) | 14 haftalık çekirdek müfredat, akış diyagramı ve vaka/lab | Ana araç setiyle bağımsız problem çözümü | Laboratuvar / klinik / saha çıktısı |",
        f"| [03 — Seçmeli ve İleri Uygulama]({tier_dirs['03']}/) | Uzmanlaşma hatları, mimari/proje tasarımı ve ödünleşim | Karmaşık senaryolarda ileri sentez | Proje tasarım ve doğrulama dosyası |",
        f"| [04 — Araştırma ve Bitirme]({tier_dirs['04']}/) | Araştırma metodolojisi, açık problemler ve bitirme tezi | Bilimsel/uygulamalı soru üretimi ve kanıt sentezi | {'Araştırma monografı' if monograph_info else 'Bitirme projesi & araştırma raporu'} |",
        f"| [05 — Lisansüstü ve Akademik Kariyer]({tier_dirs['05']}/) | Amiral dergiler, literatür okuma ve yayın metodolojisi | Hakemli değerlendirme ve akademik proje yazımı | Literatür sentezi & araştırma önerisi |",
        f"| [06 — Sertifikasyon ve Endüstriyel Standartlar]({tier_dirs['06']}/) | Küresel standartlar, sertifikalar, kariyer ve portfolyo | Mesleki yetkinlik ve üretim/kalite uyumu | Standart uyumlu portfolyo dosyası |",
        "",
        "---",
        "",
        "## 🧭 Kademeli Yetkinlik Yol Haritası",
        "",
        f"1. **Aşama 1 — Temel & Hazırlık (`00–01`):** {dept_name} terminolojisine, gösterim standartlarına ve temel aksiyomlara tam hakimiyet.",
        "2. **Aşama 2 — Çekirdek Uygulama (`02`):** 14 haftalık ana müfredatın kavram, diyagram ve uygulamalı laboratuvar/vaka çıktılarıyla tamamlanması.",
        "3. **Aşama 3 — İleri Uzmanlık & Araştırma (`03–04`):** Seçilen odak alanında uçtan uca tasarım, doğrulama ve bitirme çalışması.",
        "4. **Aşama 4 — Akademik & Endüstriyel Ustalık (`05–06`):** Güncel literatür sentezi, küresel standart uyumu ve doğrulanabilir kariyer portfolyosu.",
        "",
    ])

    if monograph_info:
        rel_mono, m_title, m_focus = monograph_info
        lines.extend([
            "---",
            "",
            "## 🔬 Öne Çıkan Araştırma Monografı",
            "",
            "> [!IMPORTANT]",
            f"> **Ana Araştırma Raporu:** [{m_title}]({rel_mono})",
            ">",
            f"> {m_focus}",
            "",
        ])

    lines.extend([
        "---",
        "",
        "## 📚 Kanonik Kaynaklar ve Araç Seti",
        "",
        "### Temel Ders Kitapları ve Başvuru Eserleri",
    ])
    for author, title, note in p["textbooks"]:
        lines.append(f"- **{author}** — *{title}*: {note}")

    lines.extend(["", "### Açık Kaynak ve Sektörel Araç Yığını"])
    for cat, items in p["tools"]:
        lines.append(f"- **{cat}:** {items}")

    lines.extend([
        "",
        "---",
        "",
        "## 🎯 İleri Uzmanlaşma Odakları (Specialization Tracks)",
        "",
        "| Odak Alanı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |",
        "| :--- | :--- | :--- |",
    ])
    for t_name, t_space, t_out in p["tracks"]:
        lines.append(f"| **{t_name}** | {t_space} | {t_out} |")

    if bridges:
        lines.extend([
            "",
            "---",
            "",
            "## 🌉 Disiplinlerarası ZEHRA Köprüleri",
            "",
        ])
        for c_key, d_slug, desc in bridges:
            b_name = format_dept_name(d_slug)
            lines.append(f"- [{b_name}](../../{c_key}/{d_slug}/README.md) — {desc}")

    lines.extend([
        "",
        "---",
        "",
        "> [!TIP]",
        "> Bu bölüm altına yeni bir ders veya çalışma notu eklerken kök dizindeki [templates/COURSE_TEMPLATE.md](../../templates/COURSE_TEMPLATE.md) şablonunu kopyalayıp ilgili katman klasörüne yerleştirin.",
        "",
    ])
    return "\n".join(lines)


def _render_tier_00(dept_name: str, p: dict) -> str:
    lines = [
        "[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)",
        "",
        f"# {p['emoji']} {dept_name} Terminolojisi ve Akademik Hazırlık Modülü",
        f"### *{dept_name} · Kademe 00 Ders ve Uygulama Modülü*",
        "",
        f"> *{p['quote']}*",
        "",
        f"Bu modül, **{dept_name}** ({p['domain_label']}) müfredatına giriş yapan öğrencinin temel TR/EN terminolojiye hakim olması, alan notasyonlarını doğru kullanması, birincil kaynakları eleştirel okuyabilmesi ve tekrarlanabilir bir çalışma ortamı kurması için hazırlanmıştır.",
        "",
        "---",
        "",
        "## 1. Çekirdek TR / EN Terminoloji Sözlüğü",
        "",
        "| Türkçe Terim | İngilizce Karşılık | Teknik ve Kavramsal Tanım |",
        "| :--- | :--- | :--- |",
    ]
    for tr, en, desc in p["glossary"]:
        lines.append(f"| **{tr}** | {en} | {desc} |")

    lines.extend([
        "",
        "---",
        "",
        "## 2. Notasyonel, Biçimsel ve Kaynakça Konvansiyonları",
        "",
    ])
    for c_title, c_desc in p["conventions"]:
        lines.append(f"- **{c_title}:** {c_desc}")

    lines.extend([
        "",
        "---",
        "",
        "## 3. Teknik ve Akademik Okuma Stratejisi (Üç Geçişli Yöntem)",
        "",
        f"1. **Birinci Geçiş (5–10 dk — Kuşbakışı):** Başlık, özet, giriş, bölüm başlıkları ve sonuç taranarak *{dept_name}* bağlamındaki ana problem, yöntem ve katkı belirlenir.",
        "2. **İkinci Geçiş (30–60 dk — Yapısal Kavrama):** Şekiller, tablolar, diyagramlar ve temel bulgular dikkatle incelenir; ana argümanların ispat veya veri zinciri kenar notlarıyla özetlenir.",
        "3. **Üçüncü Geçiş (2–4 saat — Eleştirel Yeniden İnşa):** Varsayımlar, sınırlılıklar ve örneklem/sınır koşulları sorgulanır; bulgu küçük bir özet, hesap veya vaka üzerinde yeniden test edilir.",
        "",
        "---",
        "",
        "## 4. Kademe 00 Önkoşul ve Ortam Hazırlık Kontrol Listesi",
        "",
    ])
    for pr_title, pr_desc in p["prereqs"]:
        lines.append(f"- [ ] **{pr_title}:** {pr_desc}")

    lines.extend([
        "",
        "---",
        "",
        "## 5. Kademe 00 Başlangıç Araç Seti",
        "",
    ])
    for cat, items in p["tools"]:
        lines.append(f"- **{cat}:** {items}")
    lines.append("")
    return "\n".join(lines)


def _render_tier_01(dept_name: str, p: dict) -> str:
    lines = [
        "[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)",
        "",
        f"# 📐 {dept_name}: Temel Aksiyomlar ve Kuramsal Giriş",
        f"### *{dept_name} · Kademe 01 Ders ve Uygulama Modülü*",
        "",
        f"> *{p['quote']}*",
        "",
        f"Bu modül, **{dept_name}** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.",
        "",
        "---",
        "",
        "## 1. Epistemik Çekirdek İlkeler",
        "",
    ]
    for title, desc in p["principles"]:
        lines.append(f"- **{title}:** {desc}")

    lines.extend([
        "",
        "---",
        "",
        "## 2. Temel Yasalar, Modeller ve Aksiyomlar",
        "",
    ])
    for ax in p["axioms"]:
        if len(ax) == 3:
            ax_title, ax_desc, ax_eq = ax
            lines.append(f"### {ax_title}")
            lines.append(f"{ax_desc}")
            lines.append("")
            lines.append(ax_eq)
            lines.append("")
        else:
            ax_title, ax_desc = ax
            lines.append(f"### {ax_title}")
            lines.append(f"{ax_desc}")
            lines.append("")

    lines.extend([
        "---",
        "",
        "## 3. Kavramsal Başlangıç Akışı",
        "",
        "```mermaid",
        p["mermaid"],
        "```",
        "",
        "---",
        "",
        "## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri",
        "",
        f"1. **Kavram Haritası:** *{dept_name}* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.",
        "2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.",
        "3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.",
        "4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.",
        "",
        "---",
        "",
        "## 5. Kanonik Giriş Kaynakları",
        "",
    ])
    for author, title, note in p["textbooks"]:
        lines.append(f"- **{author}** — *{title}*: {note}")
    lines.append("")
    return "\n".join(lines)


def _render_tier_02(dept_name: str, p: dict) -> str:
    lines = [
        "[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)",
        "",
        f"# ⚙️ {dept_name}: Çekirdek Kuram ve Uygulama",
        f"### *{dept_name} · Kademe 02 Ders ve Uygulama Modülü*",
        "",
        f"> *{p['quote']}*",
        "",
        f"{p['core_summary']} Bu modül, **{dept_name}** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.",
        "",
        "---",
        "",
        "## 1. 14 Haftalık Çekirdek Müfredat Planı",
        "",
        "| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |",
        "| :---: | :--- | :--- | :--- |",
    ]
    for wk, topic, concepts, output in p["syllabus"]:
        lines.append(f"| {wk} | {topic} | {concepts} | {output} |")

    lines.extend([
        "",
        "---",
        "",
        "## 2. Çekirdek Süreç ve Sistem Mimarisi",
        "",
        "```mermaid",
        p["mermaid"],
        "```",
        "",
        "---",
        "",
        f"## 3. {p['lab_title']}",
        "",
        p["lab_body"],
        "",
        "---",
        "",
        "## 4. Çekirdek Değerlendirme Ağırlıkları",
        "",
        "| Bileşen | Ağırlık | Beklenen Kanıt |",
        "| :--- | :---: | :--- |",
    ])
    for area, desc in p["exam_plan"]:
        lines.append(f"| **{area}** | — | {desc} |")

    lines.extend([
        "",
        "---",
        "",
        "## 5. Kanonik Ders Kitapları",
        "",
    ])
    for author, title, note in p["textbooks"]:
        lines.append(f"- **{author}** — *{title}*: {note}")
    lines.append("")
    return "\n".join(lines)


def _render_tier_03(dept_name: str, p: dict) -> str:
    lines = [
        "[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)",
        "",
        f"# 🚀 {dept_name}: İleri Uzmanlık ve Proje Tasarımı",
        f"### *{dept_name} · Kademe 03 Ders ve Uygulama Modülü*",
        "",
        f"> *{p['quote']}*",
        "",
        f"Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **{dept_name}** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.",
        "",
        "---",
        "",
        "## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)",
        "",
        "| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |",
        "| :--- | :--- | :--- |",
    ]
    for t_name, t_space, t_out in p["tracks"]:
        lines.append(f"| **{t_name}** | {t_space} | {t_out} |")

    lines.extend([
        "",
        "---",
        "",
        "## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi",
        "",
        f"İleri düzey **{dept_name}** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:",
        "",
        "| Boyut | Temel Soru | Doğrulama Yöntemi |",
        "| :--- | :--- | :--- |",
        "| **Performans / Etki** | Hedeflenen ölçüt ölçülebilir düzeyde karşılanıyor mu? | Kıyaslama, test verisi veya pilot uygulama |",
        "| **Güvenilirlik / Risk** | Kenar durumlar ve olası arıza modları yönetiliyor mu? | Stres testi, FMEA veya duyarlılık analizi |",
        "| **Maliyet / Kaynak** | Zaman, bütçe, enerji veya iş gücü sınırı korunuyor mu? | Bütçe/maliyet tablosu ve alternatif analizi |",
        "| **Etik / Sürdürülebilirlik** | Yasal, çevresel ve toplumsal etki kabul edilebilir mi? | Mevzuat, gizlilik ve yaşam döngüsü kontrolü |",
        "",
        "---",
        "",
        "## 3. Uygulamalı Proje Geliştirme Aşamaları",
        "",
        "1. **Kapsam ve Kısıt Belgesi (Hafta 1–2):** Problem tanımı, ölçülebilir başarı kriterleri ve kapsam dışı maddeler netleştirilir.",
        "2. **Alternatif Tasarım İncelemesi (Hafta 3–5):** En az iki yaklaşım avantaj/dezavantaj matrisiyle karşılaştırılır ve gerekçeli seçim yapılır.",
        "3. **Prototip ve Doğrulama (Hafta 6–11):** Çalışan model, analiz, vaka dosyası veya tasarım iterasyonlarla test edilerek revize edilir.",
        "4. **Final Teslim ve Savunma (Hafta 12–14):** Rapor, yeniden üretilebilir dosyalar ve yönetici özeti akran/jüri değerlendirmesine sunulur.",
        "",
        "---",
        "",
        "## 4. Önerilen İleri Araç Yığını",
        "",
    ])
    for cat, items in p["tools"]:
        lines.append(f"- **{cat}:** {items}")
    lines.append("")
    return "\n".join(lines)


def _render_tier_04(dept_name: str, p: dict) -> str:
    lines = [
        "[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)",
        "",
        f"# 🔬 {dept_name}: Araştırma Metodolojisi ve Bitirme Projesi",
        f"### *{dept_name} · Kademe 04 Ders ve Uygulama Modülü*",
        "",
        f"> *{p['quote']}*",
        "",
        f"Bu modül, **{dept_name}** alanında lisans bitirme projesi veya uygulamalı araştırma çalışması yürütecek öğrenciye soru formülasyonu, metodoloji seçimi, doğrulama, etik uyum ve tez savunması için uçtan uca bir yol haritası sunar.",
        "",
        "---",
        "",
        "## 1. Bitirme Araştırma Tasarımı ve Yöntemler",
        "",
        "| Yöntem / Yaklaşım | Kapsam ve Uygulama Amacı |",
        "| :--- | :--- |",
    ]
    for m_title, m_desc in p["research_methods"]:
        lines.append(f"| **{m_title}** | {m_desc} |")

    lines.extend([
        "",
        "---",
        "",
        "## 2. Güncel Açık Problemler ve Bitirme Konu Havuzu",
        "",
    ])
    for idx, prob in enumerate(p["open_problems"], 1):
        lines.append(f"{idx}. **{prob}**")

    lines.extend([
        "",
        "---",
        "",
        "## 3. 14 Haftalık Bitirme Projesi Takvimi",
        "",
        "| Faz | Hafta | Ana Kilometre Taşı | Teslimat |",
        "| :--- | :---: | :--- | :--- |",
        "| **I. Keşif & Soru** | 1–3 | Literatür taraması, araştırma boşluğu ve hipotez tanımı | Öneri formu (Proposal) |",
        "| **II. Tasarım & Etik** | 4–5 | Veri/örneklem/araç seçimi ve etik/güvenlik onayı | Yöntem bölümü taslağı |",
        "| **III. Uygulama** | 6–10 | Deney, saha, simülasyon, analiz veya vaka yürütme | Ara rapor ve ham bulgular |",
        "| **IV. Doğrulama** | 11–12 | Hata/duyarlılık analizi, sınırlılıklar ve karşılaştırma | Bulgular & tartışma bölümü |",
        "| **V. Yazım & Savunma** | 13–14 | Redaksiyon, kaynakça denetimi ve jüri sunumu | Nihai tez/rapor & savunma |",
        "",
        "---",
        "",
        "## 4. Kalite, Tekrarlanabilirlik ve Savunma Kontrol Listesi",
        "",
        "- [ ] **Açık Araştırma Sorusu:** Ölçülebilir, daraltılmış ve literatürdeki bir boşluğa bağlanmış soru.",
        "- [ ] **Kanıt ve Veri Bütünlüğü:** Ham veriler, kaynaklar veya hesap adımları bağımsız doğrulamaya hazır.",
        "- [ ] **Sınırlılıkların Bildirimi:** Çalışmanın geçerli olduğu sınırlar ve olası yanlılıklar şeffafça tartışıldı.",
        "- [ ] **Etik ve Atıf Uyumu:** İntihal taraması, gizlilik/KVKK kontrolü ve tutarlı kaynakça biçimi tamamlandı.",
        "- [ ] **Temiz Sunum:** 10–15 dakikalık akıcı savunma sunumu ve olası jüri sorularına yedek ekler hazır.",
        "",
        "---",
        "",
        "## 5. Temel Referanslar ve Yazım Araçları",
        "",
    ])
    for author, title, note in p["textbooks"][:3]:
        lines.append(f"- **{author}** — *{title}*: {note}")
    lines.append("- **Araçlar:** `Zotero`, `LaTeX / Markdown`, `Git`, `Python / R / Jamovi`")
    lines.append("")
    return "\n".join(lines)


def _render_tier_05(dept_name: str, p: dict) -> str:
    lines = [
        "[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)",
        "",
        f"# 🎓 {dept_name}: Lisansüstü Literatür ve Araştırma Metodolojisi",
        f"### *{dept_name} · Kademe 05 Ders ve Uygulama Modülü*",
        "",
        f"> *{p['quote']}*",
        "",
        f"Bu modül, **{dept_name}** alanında yüksek lisans, doktora veya bağımsız ileri araştırma hedefleyen araştırmacının birincil hakemli literatürü sistematik izlemesi, eleştirel değerlendirme yapması ve fonlanabilir araştırma önerisi geliştirmesi için tasarlanmıştır.",
        "",
        "---",
        "",
        "## 1. Amiral Hakemli Dergiler ve Yayın Platformları",
        "",
        "| Yayın / Konferans | Odak ve Bilimsel Konum |",
        "| :--- | :--- |",
    ]
    for j_name, j_desc in p["journals"]:
        lines.append(f"| **{j_name}** | {j_desc} |")

    lines.extend([
        "",
        "---",
        "",
        "## 2. İleri Araştırma ve Doğrulama Yöntemleri",
        "",
    ])
    for m_title, m_desc in p["research_methods"]:
        lines.append(f"- **{m_title}:** {m_desc}")

    lines.extend([
        "",
        "---",
        "",
        "## 3. Açık Problemler ve Doktora Araştırma Gündemi",
        "",
    ])
    for prob in p["open_problems"]:
        lines.append(f"- {prob}")

    lines.extend([
        "",
        "---",
        "",
        "## 4. Hakemli Makale Değerlendirme ve Tez Önerisi Çerçevesi",
        "",
        "1. **Özgünlük ve Katkı:** Önerilen çalışma mevcut bilgi sınırını tam olarak hangi eksende genişletiyor?",
        "2. **Yöntemsel Geçerlilik:** Kontrol grupları, örneklem büyüklüğü, varsayımlar ve kıyaslama ölçütleri yeterli mi?",
        "3. **Tekrarlanabilirlik:** Ek veri, kod, protokol veya arşiv referansları bağımsız bir ekipçe yeniden yürütülebilir mi?",
        "4. **Proje / Hibe Planı:** İş paketleri (WP), kilometre taşları, risk-B planı ve etik onay takvimi gerçekçi mi?",
        "",
        "---",
        "",
        "## 5. Lisansüstü Başvuru ve Akademik Yol Haritası",
        "",
        "- [ ] **Araştırma Portfolyosu:** Öne çıkan en az 2 derin rapor, kod/veri deposu veya yayın taslağı.",
        "- [ ] **Referans ve Niyet Mektubu (SoP):** Belirli bir laboratuvar/danışman hattıyla eşleşen somut araştırma hedefi.",
        "- [ ] **Dil ve Standart Sınavlar:** Hedef program için güncel yabancı dil ve akademik yeterlilik belgeleri.",
        "- [ ] **Haftalık Literatür Rutini:** Her hafta en az 1 güncel makalenin yapılandırılmış özet kartının (Zotero/Obsidian) oluşturulması.",
        "",
    ])
    return "\n".join(lines)


def _render_tier_06(dept_name: str, p: dict) -> str:
    lines = [
        "[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)",
        "",
        f"# 🏆 {dept_name}: Endüstriyel Standartlar ve Sertifikasyon Rehberi",
        f"### *{dept_name} · Kademe 06 Ders ve Uygulama Modülü*",
        "",
        f"> *{p['quote']}*",
        "",
        f"Bu modül, **{dept_name}** akademik birikimini küresel ölçekte geçerli standartlara, akreditasyonlara, mesleki sertifikasyonlara ve doğrulanabilir bir kariyer portfolyosuna dönüştürmek için hazırlanmıştır.",
        "",
        "---",
        "",
        "## 1. Küresel Standartlar ve Sertifikasyon Matrisi",
        "",
        "| Kategori | Standart / Sertifikasyon | Kurum | Kapsam ve Endüstriyel Değer |",
        "| :--- | :--- | :--- | :--- |",
    ]
    for cat, std, org, desc in p["standards"]:
        lines.append(f"| **{cat}** | **{std}** | {org} | {desc} |")

    lines.extend([
        "",
        "---",
        "",
        "## 2. Örnek Sertifikasyon ve Sınav Hazırlık Planı",
        "",
    ])
    for idx, (e_title, e_desc) in enumerate(p["exam_plan"], 1):
        lines.append(f"{idx}. **{e_title}:** {e_desc}")

    lines.extend([
        "",
        "---",
        "",
        "## 3. Profesyonel Portfolyo Kontrol Listesi",
        "",
    ])
    for pf_title, pf_desc in p["portfolio"]:
        lines.append(f"- [ ] **{pf_title}:** {pf_desc}")

    lines.extend([
        "",
        "---",
        "",
        f"## 4. {dept_name} Kariyer Merdiveni",
        "",
        "| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Etki Alanı |",
        "| :--- | :--- | :--- |",
    ])
    for lvl, title, resp in p["career"]:
        lines.append(f"| **{lvl}** | {title} | {resp} |")
    lines.append("")
    return "\n".join(lines)


def _write_lf(path: str, content: str) -> None:
    with open(path, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(content)


def expand_all_departments(root_dir: str = ROOT_DIR) -> dict:
    stats = {
        "depts_scanned": 0,
        "readmes_updated": 0,
        "readmes_skipped": 0,
        "modules_created": 0,
        "modules_skipped": 0,
        "tier04_skipped_for_monograph": 0,
    }

    renderers = {
        "00": _render_tier_00,
        "01": _render_tier_01,
        "02": _render_tier_02,
        "03": _render_tier_03,
        "04": _render_tier_04,
        "05": _render_tier_05,
        "06": _render_tier_06,
    }

    for container in CANONICAL_CONTAINERS:
        c_path = os.path.join(root_dir, container)
        if not os.path.isdir(c_path):
            continue

        depts = sorted(
            d for d in os.listdir(c_path)
            if os.path.isdir(os.path.join(c_path, d)) and not d.startswith(".")
        )
        for dept_slug in depts:
            dept_path = os.path.join(c_path, dept_slug)
            dept_name = format_dept_name(dept_slug)
            stats["depts_scanned"] += 1

            profile = _get_effective_profile(container, dept_slug)
            tier_dirs = {code: _existing_tier_dir(dept_path, code) for code in sorted(TIER_NAMES.keys())}
            monograph_info = _discover_existing_monograph(dept_path, dept_name)
            bridges = _validated_bridges(root_dir, container, dept_slug, profile["bridges"])

            # 1. Enrich department README only if <= 1500 bytes (preserve all custom/flagship READMEs)
            readme_path = os.path.join(dept_path, "README.md")
            readme_size = os.path.getsize(readme_path) if os.path.isfile(readme_path) else 0
            if readme_size <= 1500:
                readme_md = _render_dept_readme(
                    dept_name=dept_name,
                    dept_slug=dept_slug,
                    container=container,
                    p=profile,
                    tier_dirs=tier_dirs,
                    monograph_info=monograph_info,
                    bridges=bridges,
                )
                _write_lf(readme_path, readme_md)
                stats["readmes_updated"] += 1
            else:
                stats["readmes_skipped"] += 1

            # 2. Populate each tier 00-06 only if no non-README .md file exists in that tier
            for code in sorted(TIER_NAMES.keys()):
                t_path = os.path.join(dept_path, tier_dirs[code])
                existing_md = [
                    f for f in os.listdir(t_path)
                    if f.endswith(".md") and f.lower() != "readme.md" and os.path.isfile(os.path.join(t_path, f))
                ]
                if existing_md:
                    stats["modules_skipped"] += 1
                    if code == "04" and any(f.startswith("arastirma_") for f in existing_md):
                        stats["tier04_skipped_for_monograph"] += 1
                    continue

                out_file = os.path.join(t_path, TIER_MODULE_FILES[code])
                content = renderers[code](dept_name, profile)
                _write_lf(out_file, content)
                stats["modules_created"] += 1

    print("[OK] Department sub-content expansion complete:")
    for k, v in stats.items():
        print(f"  - {k}: {v}")
    return stats


if __name__ == "__main__":
    expand_all_departments()
