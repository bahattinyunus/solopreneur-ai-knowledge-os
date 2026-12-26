# Bilgisayar Ağlarına Giriş

Bu ders, yerel ve geniş alan bilgisayar ağlarının katmanlı protokol mimarisini, veri iletimi prensiplerini, güvenilir taşıma mekanizmalarını, yönlendirme algoritmalarını ve modern internet uygulamalarını yukarıdan aşağıya (top-down) mühendislik yaklaşımıyla ele alır.

## 1. Dersin Amacı, Önkoşullar ve Öğrenme Çıktıları

**Dersin Amacı:** Öğrencilerin OSI ve TCP/IP protokol yığınlarını uçtan uca analiz etmelerini, paket anahtarlamalı ağlarda gecikme ve verim hesapları yapmalarını, alt ağ (subnetting/CIDR) ve yönlendirme (OSPF, BGP) tasarlamalarını ve TCP/UDP tabanlı soket uygulamaları geliştirmelerini sağlamaktır.

**Önkoşullar:** Veri Yapıları ve Algoritmalar, İşletim Sistemleri (tercihen), temel olasılık bilgisi.

**Öğrenme Çıktıları:**
1. İletim, yayılma, kuyruklanma ve işleme gecikmelerini hesaplar; paket kaybı ve uçtan uca verim (throughput) darboğazlarını belirler.
2. HTTP/1.1–3, DNS, SMTP ve TLS gibi uygulama katmanı protokollerinin mesaj akışlarını Wireshark üzerinde inceler.
3. TCP'nin üçlü el sıkışma, güvenilir veri iletimi (ARQ), akış kontrolü ve tıkanıklık kontrolü (AIMD, Slow Start, Fast Recovery) durum makinelerini çözer.
4. IPv4/IPv6 başlık yapılarını, CIDR alt ağ bölümlemeyi, NAT ve ICMP işleyişini uygular; Dijkstra ve Bellman-Ford yönlendirme algoritmalarını yürütür.
5. Veri bağlantı katmanında CRC hata algılama, CSMA/CD–CSMA/CA erişim kontrolü ve Ethernet anahtarlama/ARP süreçlerini analiz eder.

## 2. 14 Haftalık Müfredat Planı

| Hafta | Konu Başlığı | Kuramsal İçerik ve Anahtar Kavramlar |
| :---: | :--- | :--- |
| 1 | Ağlara Giriş ve Katmanlı Mimari | Uç sistemler, paket/devre anahtarlama, OSI ve TCP/IP yığınları, gecikme bileşenleri |
| 2 | Uygulama Katmanı Protokolleri | İstemci-sunucu/P2P, HTTP, kalıcı bağlantılar, çerezler, CDN, SMTP |
| 3 | DNS ve Soket Programlama | Hiyerarşik DNS, önbellekleme, TCP/UDP soket yaşam döngüsü |
| 4 | Taşıma Katmanı ve UDP | Çoklama/ayrıştırma (multiplexing), port numaraları, sağlama toplamı (checksum) |
| 5 | Güvenilir Veri İletimi İlkeleri | rdt 1.0–3.0, Go-Back-N (GBN), Selective Repeat (SR) pencere protokolleri |
| 6 | TCP Bağlantı ve Akış Kontrolü | Sıra/ACK numaraları, RTT kestirimi (EWMA), `rwnd`, 3-yollu el sıkışma |
| 7 | TCP Tıkanıklık Kontrolü | Slow Start, Congestion Avoidance (AIMD), Fast Retransmit/Recovery, CUBIC |
| 8 | Ara Sınav Değerlendirmesi | Gecikme analizi, uygulama ve taşıma katmanı protokolleri |
| 9 | Ağ Katmanı: Veri Düzlemi | Yönlendirici mimarisi, IPv4/IPv6, parçalanma, CIDR, DHCP, NAT |
| 10 | Ağ Katmanı: Kontrol Düzlemi | Bağlantı durumu (Dijkstra/OSPF), uzaklık vektörü (Bellman-Ford/RIP), BGP |
| 11 | SDN ve Çoklu Yayın | OpenFlow eşleştirme-eylem tabloları, yazılım tanımlı ağlar |
| 12 | Veri Bağlantı Katmanı | Eşlik, CRC polinom bölmesi, ALOHA, CSMA/CD, CSMA/CA (Wi-Fi) |
| 13 | Yerel Alan Ağları ve Anahtarlama | MAC adresleme, ARP, Ethernet çerçeve yapısı, VLAN, Spanning Tree (STP) |
| 14 | Ağ Güvenliği Temelleri | Simetrik/asimetrik şifreleme, TLS el sıkışma, güvenlik duvarları, DDoS temelleri |

## 3. Çekirdek Kuram, Matematiksel Modeller ve Diyagramlar

### 3.1 Düğümsel Gecikme Modeli

Uzunluğu $L$ bit olan bir paketin $R$ bit/sn kapasiteli ve $d$ metre mesafeli ($s$ yayılma hızlı) bir bağlantıdaki toplam düğüm gecikmesi:

$$d_{\text{düğüm}} = d_{\text{işlem}} + d_{\text{kuyruk}} + \underbrace{\frac{L}{R}}_{d_{\text{iletim}}} + \underbrace{\frac{d}{s}}_{d_{\text{yayılma}}}$$

Ortalama paket geliş hızı $a$ paket/sn için trafik yoğunluğu $I = \frac{La}{R}$ olarak tanımlanır; $I \to 1^-$ iken ortalama kuyruklanma gecikmesi asimptotik olarak sonsuza yaklaşır.

### 3.2 TCP Tahmini RTT ve Zaman Aşımı Aralığı

$$\text{EstimatedRTT} = (1 - \alpha)\,\text{EstimatedRTT} + \alpha\,\text{SampleRTT} \quad (\alpha = 0.125)$$

$$\text{DevRTT} = (1 - \beta)\,\text{DevRTT} + \beta\,|\text{SampleRTT} - \text{EstimatedRTT}| \quad (\beta = 0.25)$$

$$\text{TimeoutInterval} = \text{EstimatedRTT} + 4\,\text{DevRTT}$$

### 3.3 TCP/IP Kapsülleme (Encapsulation) ve Katman Akışı

```mermaid
flowchart LR
    A["Uygulama: Mesaj"] --> B["Taşıma (TCP/UDP): Segment"]
    B --> C["Ağ (IP): Datagram"]
    C --> D["Bağlantı (Ethernet): Çerçeve"]
    D --> E["Fiziksel: Bit Akışı"]
```

### 3.4 TCP Tıkanıklık Penceresi (AIMD) Davranışı

```text
cwnd (MSS)
  ^
  |        /\         /\
  |       /  \       /  \     3-Dup ACK: cwnd -> cwnd/2
  |      /    \/\   /    \
  |     /        \ /      \
  |  _/           v        v
  | /   Slow Start          Timeout: cwnd -> 1 MSS
  +---------------------------------> Zaman (RTT)
```

## 4. Çözümlü Mühendislik Problemi ve Uygulama

### 4.1 Çözümlü Problem: CIDR Alt Ağ Bölümleme ve İletim Verimliliği

**Soru:** Bir kuruma `192.168.40.0/22` IPv4 bloğu tahsis edilmiştir. Sırasıyla 250, 120 ve 50 ana bilgisayar barındıracak üç departman için VLSM (Değişken Uzunluklu Alt Ağ Maskesi) planı oluşturunuz ve kalan kullanılabilir adres sayısını hesaplayınız.

**Çözüm:**
1. `/22` bloğu $2^{32-22} = 1024$ toplam adres içerir (`192.168.40.0` – `192.168.43.255`).
2. **Dept A (250 cihaz):** $2^h - 2 \ge 250 \implies h = 8$ (`/24`, 254 kullanılabilir).
   - Alt ağ: `192.168.40.0/24` (Aralık: `.40.1` – `.40.254`, Broadcast: `.40.255`).
3. **Dept B (120 cihaz):** $2^h - 2 \ge 120 \implies h = 7$ (`/25`, 126 kullanılabilir).
   - Alt ağ: `192.168.41.0/25` (Aralık: `.41.1` – `.41.126`, Broadcast: `.41.127`).
4. **Dept C (50 cihaz):** $2^h - 2 \ge 50 \implies h = 6$ (`/26`, 62 kullanılabilir).
   - Alt ağ: `192.168.41.128/26` (Aralık: `.41.129` – `.41.190`, Broadcast: `.41.191`).
5. **Kullanılan toplam:** $256 + 128 + 64 = 448$ IP. **Kalan blok:** $1024 - 448 = 576$ IP (`192.168.41.192/26` ve `192.168.42.0/23`).

### 4.2 Doğrulanmış Kısa Python Örneği: TCP Yankı Sunucusu

```python
import socket

def run_echo_server(host="127.0.0.1", port=9000):
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as srv:
        srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        srv.bind((host, port))
        srv.listen(5)
        while True:
            conn, addr = srv.accept()
            with conn:
                while data := conn.recv(4096):
                    conn.sendall(data)
```

### 4.3 Laboratuvar Senaryosu: Wireshark Paket Analizi ve Topoloji Simülasyonu

Öğrenciler Wireshark ile bir HTTPS oturumu yakalayarak DNS sorgusunu, TCP 3-yollu el sıkışmasını, TLS ClientHello/ServerHello mesajlarını ve MSS/pencere ölçekleme (window scaling) alanlarını inceler. Ardından Packet Tracer veya Mininet üzerinde üç yönlendiricili OSPF topolojisi kurup bağlantı kopması sonrası yakınsama süresini ölçer.

## 5. Temel Ders Kitapları ve Akademik Kaynakça

- Kurose, J. F., & Ross, K. W. (2021). *Computer Networking: A Top-Down Approach* (8. Baskı). Pearson.
- Tanenbaum, A. S., Feamster, N., & Wetherall, D. (2021). *Computer Networks* (6. Baskı). Pearson.
- Peterson, L. L., & Davie, B. S. (2021). *Computer Networks: A Systems Approach* (6. Baskı). Morgan Kaufmann.
- Stevens, W. R., & Fall, K. R. (2011). *TCP/IP Illustrated, Volume 1* (2. Baskı). Addison-Wesley.

## 6. Öz-Değerlendirme ve Sınav Hazırlık Soruları

1. 1500 baytlık bir paketin 100 Mbps bağlantı ve 200 km fiber hat ($s = 2 \times 10^8\,\text{m/s}$) üzerindeki iletim ve yayılma gecikmelerini karşılaştırınız.
2. Go-Back-N ve Selective Repeat protokollerinde $k$-bit sıra numarası kullanıldığında maksimum gönderici pencere boyutu neden sırasıyla $2^k - 1$ ve $2^{k-1}$'dir?
3. TCP'de üç kopya ACK alınması ile zaman aşımı (timeout) oluşması arasındaki ağ tıkanıklığı yorumu farkı nedir? `cwnd` ve `ssthresh` nasıl güncellenir?
4. Üreteç polinomu $G(x) = x^3 + x + 1$ için `1011001` veri bitlerinin CRC artık bitlerini hesaplayınız.
5. Aynı alt ağ içindeki bir cihaza IP paketi gönderilirken ARP tablosunun ve Ethernet çerçevesindeki hedef MAC adresinin nasıl kullanıldığını adım adım anlatınız.
