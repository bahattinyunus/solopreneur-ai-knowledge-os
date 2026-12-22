[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 UAOS Ana Sayfa](../../../readme.md)

# 📐 İnşaat Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş
### *İnşaat Mühendisliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Sağlam bir yapı yalnızca yükü taşımaz; zamanı, depremi ve doğanın dengesini saygıyla karşılar.” — **Mimar Sinan***

Bu modül, **İnşaat Mühendisliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Yapısal Güvenlik ve Süneklik:** Deprem ve ekstrem yüklerde göçmeden enerji sönümleyen dayanım–süneklik dengesi kurmak.
- **Sürdürülebilir Altyapı ve Yaşam Döngüsü:** Karbon ayak izi, su dengesi ve işletme maliyetlerini tasarım anında optimize etmek.
- **Saha Doğruluğu ve Jeodezik Hassasiyet:** Zemin etüdü, konumsal veri ve ölçüm belirsizliğini mühendislik kararlarına entegre etmek.

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Terzaghi Efektif Gerilme
Zeminin mekanik davranışı toplam gerilme ile boşluk suyu basıncı farkına bağlıdır.

$$\sigma' = \sigma - u$$

### Euler–Bernoulli Kiriş Denklemi
Eğilme momenti ve çökme arasındaki dördüncü mertebe diferansiyel bağıntı.

$$\frac{d^2}{dx^2}\left(EI \frac{d^2 w}{dx^2}\right) = q(x)$$

### Manning Açık Kanal Akışı
Akarsu ve drenaj kanallarında ortalama hız ve debi tahmini.

$$V = \frac{1}{n} R_h^{2/3} S_0^{1/2}$$

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Jeodezik / Zemin & Çevre Etüdü"] --> B["Kavramsal & Hidrolik Tasarım"]
    B --> C["Yapısal / Deprem Analizi"]
    C --> D["BIM, Metraj & İş Programı"]
    D --> E["Saha Uygulama & Kalite Kontrol"]
    E -->|"İzleme & Bakım"| A
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *İnşaat Mühendisliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **R. C. Hibbeler** — *Structural Analysis*: Yapı statiği ve çözüm yöntemleri.
- **Braja M. Das** — *Principles of Geotechnical Engineering*: Zemin mekaniği ve temel mühendisliği.
- **Metcalf & Eddy** — *Wastewater Engineering: Treatment and Resource Recovery*: Su ve atıksu mühendisliği kanonu.
- **Paul R. Wolf & Charles D. Ghilani** — *Elementary Surveying*: Geomatik ve ölçme temelleri.

---

## 6. Çözümlü Örnek: Denge, Eğilme ve Sehim

Basit mesnetli, L=6 m açıklıklı kiriş düzgün yayılı q=20 kN/m yük taşır. Kesit 300×500 mm, E=30 GPa; doğrusal elastik, çatlamamış kesit varsayılıyor.

$$R_A=R_B=qL/2=60\ \text{kN},\qquad M_{max}=qL^2/8=90\ \text{kNm}$$

$$I=bh^3/12=0{,}003125\ \text{m}^4,\qquad \sigma_{max}=My/I=7{,}2\ \text{MPa}$$

$$\delta_{max}=\frac{5qL^4}{384EI}=0{,}0036\ \text{m}=3{,}6\ \text{mm}$$

**Yorum:** çekme gerilmesi betonun yaklaşık 2–3 MPa'lık çekme dayanımını aşar. Dolayısıyla çatlamamış kesit hesabı son tasarım değildir: çekmeyi donatı taşımalıdır ve çatlamış kesitin rijitliği dikkate alınmalıdır.

**Duyarlılık:** yüksekliği 500'den 600 mm'ye çıkarmak I'yi (600/500)³=1,728 kat artırır; aynı yük altında sehim yaklaşık %42 azalır. Genişliği artırmak yalnızca doğrusal kazanç sağlar.

**Görevler:** yük tekil P=120 kN olsaydı moment ve sehimi yeniden bulun; konsol için aynı hesabı tekrarlayın. Kiriş hesabını bütün bir yapıya doğrudan genellemeyin; mesnet koşulları her sonucu değiştirir.

**Kaynak:** R. C. Hibbeler, *Mechanics of Materials*, kiriş eğilmesi ve elastik eğri bölümleri.
