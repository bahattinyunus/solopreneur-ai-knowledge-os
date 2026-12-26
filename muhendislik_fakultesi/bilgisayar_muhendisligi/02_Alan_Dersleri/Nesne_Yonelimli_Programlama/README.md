# Nesne Yönelimli Programlama

Bu ders, karmaşık yazılım sistemlerinin soyutlama, kapsülleme, kalıtım, çok biçimlilik ve tasarım ilkeleri kullanılarak sürdürülebilir, genişletilebilir ve test edilebilir biçimde modellenmesini öğretir.

## 1. Dersin Amacı, Önkoşullar ve Öğrenme Çıktıları

**Dersin Amacı:** Öğrencilerin prosedürel düşünce biçiminden nesne yönelimli tasarıma geçmelerini; UML sınıf diyagramlarıyla alan modellemelerini, SOLID ilkelerini ve temel GoF tasarım desenlerini (Factory, Strategy, Observer, Decorator, Adapter) kullanarak düşük bağlı (low coupling) ve yüksek uyumlu (high cohesion) mimariler kurmalarını sağlamaktır.

**Önkoşullar:** Programlamaya Giriş / Yapısal Programlama (C, Java, Python veya C#).

**Öğrenme Çıktıları:**
1. Sınıf, nesne, kurucu/yıkıcı, erişim belirleyicileri ve değişmezlik (immutability) kavramlarıyla veri güvenliğini sağlar.
2. Kalıtım ("is-a") ile bileşim ("has-a") arasındaki mühendislik ödünleşimini analiz ederek uygun ilişkiyi seçer.
3. Çalışma zamanı çok biçimliliği (dinamik bağlama / sanal fonksiyon tablosu) ve derleme zamanı çok biçimliliğini (jenerikler, aşırı yükleme) uygular.
4. SOLID ilkelerini ihlal eden kodları tespit eder ve yeniden düzenleme (refactoring) ile iyileştirir.
5. Hata yönetimi (exceptions), birim testleri ve nesne yaşam döngüsünü (bellek yönetimi / RAII / garbage collection) güvenli biçimde yönetir.

## 2. 14 Haftalık Müfredat Planı

| Hafta | Konu Başlığı | Kuramsal İçerik ve Anahtar Kavramlar |
| :---: | :--- | :--- |
| 1 | OOP Paradigmasına Giriş | Soyutlama, nesne kimliği/durumu/davranışı, prosedürel vs. nesne yönelimli yaklaşım |
| 2 | Sınıflar, Nesneler ve Kapsülleme | Yapıcı metotlar, `this`/`self`, erişim düzeyleri, değişmez nesneler (immutable) |
| 3 | İlişkiler ve UML Sınıf Diyagramları | Bağımlılık, ilişkilendirme, toplama (aggregation), bileşim (composition) |
| 4 | Kalıtım ve Kod Yeniden Kullanımı | Süper/alt sınıf, `super`, metot ezme (override), kırılgan taban sınıf sorunu |
| 5 | Çok Biçimlilik ve Dinamik Bağlama | Soyut sınıflar, arayüzler (interface), vtable mekanizması, Liskov İkame İlkesi |
| 6 | Jenerikler ve Koleksiyonlar | Parametrik polimorfizm, kovaryans/kontravaryans, sözleşmeler (`equals`/`hashCode`) |
| 7 | İstisna Yönetimi ve Kaynak Güvenliği | İstisna hiyerarşisi, `try-catch-finally`, RAII, `try-with-resources` |
| 8 | Ara Sınav Değerlendirmesi | UML modelleme, kalıtım-bileşim tasarımı ve polimorfizm uygulamaları |
| 9 | SOLID İlkeleri I (SRP, OCP, LSP) | Tek sorumluluk, açık/kapalı, alt tip ikame koşulları |
| 10 | SOLID İlkeleri II (ISP, DIP) | Arayüz ayrıştırma, bağımlılığın tersine çevrilmesi, bağımlılık enjeksiyonu (DI) |
| 11 | Oluşturucu Tasarım Desenleri | Singleton (riskleriyle), Factory Method, Abstract Factory, Builder |
| 12 | Yapısal Tasarım Desenleri | Adapter, Decorator, Facade, Composite, Proxy |
| 13 | Davranışsal Tasarım Desenleri | Strategy, Observer, Command, Template Method, State |
| 14 | Birim Testi ve Refactoring | JUnit/pytest, test edilebilir tasarım, mocking, kod kokuları (code smells) |

## 3. Çekirdek Kuram, Matematiksel Modeller ve Diyagramlar

### 3.1 UML Sınıf İlişkisi ve Strategy Deseni

```mermaid
classDiagram
    class OdemeBaglami {
        -OdemeStratejisi strateji
        +odemeYap(tutar: float) bool
        +stratejiAyarla(s: OdemeStratejisi)
    }
    class OdemeStratejisi {
        <<interface>>
        +ode(tutar: float) bool
    }
    class KrediKartiOdeme {
        +ode(tutar: float) bool
    }
    class HavaleOdeme {
        +ode(tutar: float) bool
    }
    OdemeBaglami o-- OdemeStratejisi
    OdemeStratejisi <|.. KrediKartiOdeme
    OdemeStratejisi <|.. HavaleOdeme
```

### 3.2 Liskov İkame İlkesi (LSP) Biçimsel Çerçevesi

$S$ tipi $T$'nin bir alt tipi ($S <: T$) ise $T$ tipindeki her nesnenin geçtiği program bağlamında $S$ tipindeki bir nesne doğruluk bozulmadan kullanılabilmelidir. Alt tip metotları için davranışsal alt tipleme koşulları:

$$\text{Önkoşul}_T(x) \implies \text{Önkoşul}_S(x) \qquad (\text{güçlendirilemez})$$

$$\text{Sonkoşul}_S(x, y) \implies \text{Sonkoşul}_T(x, y) \qquad (\text{zayıflatılamaz})$$

### 3.3 Dinamik Bağlama ve Sanal Tablo (vtable) Düzeni

```text
Nesne (Heap)                   Sınıf vtable
+----------------+             +-----------------------+
| vptr ----------+------------>| [0] Sekil::alan()     | -> Daire::alan()
| yaricap = 5.0  |             | [1] Sekil::cevre()    | -> Daire::cevre()
+----------------+             +-----------------------+
```

Çalışma zamanında `sekil->alan()` çağrısı, derleyici tarafından `*(sekil->vptr)[0](sekil)` biçiminde dolaylı çağrıya dönüştürülerek gerçek türe ait uygulama seçilir.

## 4. Çözümlü Mühendislik Problemi ve Uygulama

### 4.1 Çözümlü Problem: Kare–Dikdörtgen LSP İhlali ve Refactoring

**Soru:** `class Kare extends Dikdortgen` şeklinde tasarlanan hiyerarşide `setGenislik(w)` ve `setYukseklik(h)` metotları bulunduğunda neden LSP ihlali oluşur? Doğru tasarımı belirtiniz.

**Çözüm:**
1. `Dikdortgen` için istemcinin beklentisi şu değişmezi sağlar: `d.setGenislik(4); d.setYukseklik(5); assert(d.alan() == 20)`.
2. `Kare` sınıfı `genislik == yukseklik` değişmezini korumak için `setYukseklik(5)` çağrısında genişliği de `5` yaparsa `alan()` sonucu `25` olur ve üst sınıfın sonkoşulu bozulur.
3. **Çözüm:** Kalıtım yerine değişmez (immutable) bir `Sekil` arayüzü (`alan()`, `cevre()`) tanımlanır; `Dikdortgen` ve `Kare` bu arayüzü bağımsız olarak gerçekleştirir.

### 4.2 Doğrulanmış Kısa Python Örneği: Strategy Deseni

```python
from abc import ABC, abstractmethod

class DiscountStrategy(ABC):
    @abstractmethod
    def apply(self, amount: float) -> float:
        pass

class PercentageDiscount(DiscountStrategy):
    def __init__(self, rate: float):
        if not 0 <= rate <= 1:
            raise ValueError("Oran 0 ile 1 arasında olmalı")
        self._rate = rate

    def apply(self, amount: float) -> float:
        return amount * (1.0 - self._rate)

class CheckoutService:
    def __init__(self, strategy: DiscountStrategy):
        self._strategy = strategy

    def total(self, subtotal: float) -> float:
        return self._strategy.apply(subtotal)

print(CheckoutService(PercentageDiscount(0.15)).total(200.0))
```

Çıktı `170.0` olur ve yeni bir indirim kuralı eklemek `CheckoutService` sınıfını değiştirmeyi gerektirmez (Açık/Kapalı İlkesi).

### 4.3 Laboratuvar Senaryosu: Kütüphane Yönetim Sistemi Mimarisi

Öğrenciler üye yönetimi, ödünç alma, ceza hesaplama (Strategy), bildirim servisi (Observer) ve kitap arama (Repository arayüzü) modüllerini içeren bir uygulamayı UML sınıf diyagramı ile tasarlar. Tüm iş kuralları en az %80 dal kapsamalı birim testlerle doğrulanır.

## 5. Temel Ders Kitapları ve Akademik Kaynakça

- Gamma, E., Helm, R., Johnson, R., & Vlissides, J. (1994). *Design Patterns: Elements of Reusable Object-Oriented Software*. Addison-Wesley.
- Martin, R. C. (2017). *Clean Architecture*. Prentice Hall.
- Bloch, J. (2018). *Effective Java* (3. Baskı). Addison-Wesley.
- Fowler, M. (2018). *Refactoring: Improving the Design of Existing Code* (2. Baskı). Addison-Wesley.
- Freeman, E., & Robson, E. (2020). *Head First Design Patterns* (2. Baskı). O'Reilly.

## 6. Öz-Değerlendirme ve Sınav Hazırlık Soruları

1. Kalıtım yerine bileşimi tercih etme ("favor composition over inheritance") ilkesini somut bir tasarım problemi üzerinden gerekçelendiriniz.
2. Soyut sınıf ile arayüz arasındaki farkları çoklu kalıtım, durum (state) tutma ve evrimsel API uyumluluğu açısından karşılaştırınız.
3. Bağımlılığın Tersine Çevrilmesi İlkesi (DIP) ile Bağımlılık Enjeksiyonu (DI) arasındaki ilişkiyi açıklayınız.
4. Decorator ve Proxy tasarım desenlerinin UML yapıları neredeyse özdeş olmasına rağmen niyet (intent) açısından farkları nelerdir?
5. Bir nesnenin `equals` metodu ezildiğinde `hashCode` sözleşmesi neden aynı anda korunmalıdır? İhlali halinde `HashMap` üzerinde ne yaşanır?
