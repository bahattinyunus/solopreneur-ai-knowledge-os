# Otonom Sistemler (Autonomous Systems)

*Yapay Zeka ve Veri Mühendisliği Bölümü · Çekirdek Alan Dersi*

## 1. Dersin Kapsamı, Önkoşulları ve Öğrenme Çıktıları

Otonom Sistemler dersi; algılama (perception), durum kestirimi (state estimation), eşzamanlı konumlandırma ve haritalama (SLAM), yörünge planlama ve geri beslemeli kontrol halkalarının tek bir kapalı çevrim mimaride bütünleştirilmesini öğretir. Ders, kara araçları, insansız hava araçları (İHA) ve mobil robotlar üzerinden gerçek zamanlı kısıtlar, sensör belirsizliği ve güvenlik doğrulamasını (safety-critical engineering) merkeze alır.

- **Önkoşullar:** Doğrusal Cebir, Olasılık ve İstatistik, Diferansiyel Denklemler, Bilgisayarla Görü veya Makine Öğrenmesi.
- **Öğrenme Çıktıları:**
  1. Kinematik/dinamik hareket modellerini kurup Kalman, Genişletilmiş Kalman (EKF) ve Parçacık Filtresi tasarlayabilir.
  2. Çoklu sensör füzyonu (IMU, LiDAR, kamera, GNSS) ile gürültülü ortamlarda durum kestirimi yapabilir.
  3. Çizge tabanlı ($A^*$, D* Lite) ve örnekleme tabanlı (RRT*, PRM) planlayıcılar ile yerel dinamik pencere yöntemlerini uygulayabilir.
  4. PID, LQR ve Model Öngörülü Kontrol (MPC) denetleyicilerini kararlılık ve kısıt tatmini açısından kıyaslayabilir.

---

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Kuramsal Odak | Uygulama / Lab |
| :---: | :--- | :--- | :--- |
| 1 | Otonomi Mimarisi ve Koordinat Çerçeveleri | $SE(2)/SE(3)$, homojen dönüşümler, kuaterniyon | Çerçeve dönüşüm ağacı (TF) simülasyonu |
| 2 | Mobil Robot Kinematiği ve Dinamiği | Diferansiyel sürüş, bisiklet modeli, holonomik kısıtlar | Kinematik entegrasyon ve sürüklenme analizi |
| 3 | Sensör Modelleri ve Belirsizlik | IMU gürültü/bias, LiDAR, kamera, GNSS çok-yollu hata | Sentetik sensör veri üretici ve kalibrasyon |
| 4 | Bayes Filtreleme ve Kalman Filtresi (KF) | Tahmin-güncelleme döngüsü, kovaryans yayılımı | 1B/2B sabit hızlı izleyici |
| 5 | Doğrusal Olmayan Kestirim: EKF ve UKF | Jakobiyen doğrusallaştırma, sigma noktaları | Bisiklet modeli + menzil/açı EKF füzyonu |
| 6 | Parçacık Filtresi (Monte Carlo Yerelleştirme) | Önem ağırlıklama, yeniden örnekleme, dejenereleşme | 2B doluluk ızgarasında küresel yerelleştirme |
| 7 | SLAM Temelleri ve Faktör Çizgeleri | Döngü kapatma (loop closure), EKF-SLAM, GraphSLAM | Pose-graph optimizasyon prototipi |
| 8 | Ara Sınav ve Mimari Tasarım Değerlendirmesi | Kestirim, dönüşüm ve kararlılık analizi | Sensör füzyon hata bütçesi sunumu |
| 9 | Küresel Yol Planlama | Dijkstra, $A^*$, tutarlı buluşsallar, D* Lite | Maliyet haritasında engel kaçınma |
| 10 | Örnekleme Tabanlı Planlama | PRM, RRT, RRT*, kinodinamik planlama | Dar koridorda RRT* yakınsama testi |
| 11 | Yörünge Üretimi ve Kontrol: PID & LQR | Durum uzayı, Riccati denklemi, izleme hatası | Şerit takip denetleyicisi simülasyonu |
| 12 | Model Öngörülü Kontrol (MPC) | Kayar ufuk optimizasyonu, kısıtlı QP | Engel kısıtlı ivme/direksiyon MPC |
| 13 | Karar Verme ve Çok Ajanlı Koordinasyon | FSM, Davranış Ağaçları, POMDP, CBS | Çarpışma-önleyici çoklu robot senaryosu |
| 14 | Güvenlik, Doğrulama ve Proje Sunumu | SOTIF (ISO 21448), HİÇ (CBF), sim-to-real | Kapalı çevrim otonomi gösterimi |

---

## 3. Çekirdek Matematiksel Temeller

### 3.1 Ayrık Zamanlı Kalman Filtresi

Doğrusal durum geçiş ve ölçüm modeli:

$$x_k = F_k x_{k-1} + B_k u_k + w_k, \qquad z_k = H_k x_k + v_k, \qquad w_k \sim \mathcal{N}(0, Q_k), \; v_k \sim \mathcal{N}(0, R_k)$$

Tahmin ve ölçüm güncelleme denklemleri:

$$\hat{x}_{k|k-1} = F_k \hat{x}_{k-1|k-1} + B_k u_k, \qquad P_{k|k-1} = F_k P_{k-1|k-1} F_k^\top + Q_k$$

$$K_k = P_{k|k-1} H_k^\top \left(H_k P_{k|k-1} H_k^\top + R_k\right)^{-1}$$

$$\hat{x}_{k|k} = \hat{x}_{k|k-1} + K_k \left(z_k - H_k \hat{x}_{k|k-1}\right), \qquad P_{k|k} = (I - K_k H_k) P_{k|k-1}$$

EKF'de doğrusal olmayan $f(x,u)$ ve $h(x)$ fonksiyonları sırasıyla $F_k = \left.\frac{\partial f}{\partial x}\right|_{\hat{x}_{k-1|k-1}}$ ve $H_k = \left.\frac{\partial h}{\partial x}\right|_{\hat{x}_{k|k-1}}$ Jakobiyenleriyle yer değiştirir.

### 3.2 $A^*$ Arama ve Doğrusal-Kuadratik Düzenleyici (LQR)

$A^*$ algoritması $f(n) = g(n) + h(n)$ önceliğiyle düğüm genişletir; $h(n) \le h^*(n)$ (kabul edilebilir) ve $h(n) \le c(n, n') + h(n')$ (tutarlı) ise en kısa yol garantilidir. Kontrol tarafında LQR, şu kuadratik maliyeti en aza indiren geri besleme kazancı $K$'yi üretir:

$$J = \sum_{k=0}^{\infty} \left(x_k^\top Q x_k + u_k^\top R u_k\right), \qquad u_k^* = -K x_k$$

---

## 4. Kapalı Çevrim Otonomi Yığını ve Güvenlik İlkeleri

| Katman | Temel Görev | Gecikme Bütçesi (Tipik) | Başlıca Arıza Modu |
| :--- | :--- | :--- | :--- |
| Algılama & Füzyon | Nesne tespiti, odometri, lokalizasyon | 20–50 ms | Sensör körlüğü, zaman eşzamanlama kayması |
| Haritalama / SLAM | Engel ve semantik harita güncelleme | 50–200 ms | Yanlış döngü kapatma (perceptual aliasing) |
| Planlama | Küresel rota ve yerel çarpışmasız yörünge | 50–100 ms | Yerel minimum, dinamik engel öngörü hatası |
| Kontrol | Direksiyon, gaz, fren veya itki komutları | 5–20 ms | Aktüatör doygunluğu, gecikme kaynaklı salınım |

**Emniyet Mimarisi:** Otonom sistemlerde yapay zeka tabanlı algılayıcıların çıktıları doğrudan eyleyiciye bağlanmaz; kontrol bariyer fonksiyonları (CBF) ve deterministik acil durum katmanları (minimum risk manevrası) her komutu fiziksel hız/ivme/mesafe kısıtlarına göre süzgeçler.

---

## 5. Çözümlü Problem ve Uygulama Kodu

**Problem:** 1B hareket eden bir robotun konumu için tahmin $\hat{x}_{k|k-1} = 10.0\text{ m}$ ve tahmin varyansı $P_{k|k-1} = 4.0\text{ m}^2$'dir. Sensör $z_k = 11.5\text{ m}$ ölçümünü $R = 1.0\text{ m}^2$ gürültü varyansıyla ($H = 1$) raporlamaktadır. Kalman kazancını, güncellenmiş konumu ve yeni belirsizliği bulun.

**Çözüm:**
- Yenilik kovaryansı: $S = H P H^\top + R = 4.0 + 1.0 = 5.0\text{ m}^2$.
- Kalman kazancı: $K = P H^\top / S = 4.0 / 5.0 = 0.80$.
- Güncellenmiş konum: $\hat{x}_{k|k} = 10.0 + 0.80 \times (11.5 - 10.0) = 11.20\text{ m}$.
- Güncellenmiş varyans: $P_{k|k} = (1 - 0.80) \times 4.0 = 0.80\text{ m}^2$. (Dikkat: Füzyon sonrası belirsizlik hem tahminden hem tekil ölçümden kesin olarak küçüktür.)

```python
import numpy as np

def kalman_step_1d(x: float, p: float, u: float, q: float, z: float, r: float) -> tuple[float, float, float]:
    x_pred = x + u
    p_pred = p + q
    k = p_pred / (p_pred + r)
    x_upd = x_pred + k * (z - x_pred)
    p_upd = (1.0 - k) * p_pred
    return x_upd, p_upd, k

def main() -> None:
    x_post, p_post, gain = kalman_step_1d(x=10.0, p=4.0, u=0.0, q=0.0, z=11.5, r=1.0)
    print(f"K={gain:.2f} | x_post={x_post:.2f} m | P_post={p_post:.2f} m^2")

    rng = np.random.default_rng(7)
    true_x, est_x, est_p = 0.0, 0.0, 2.0
    errors = []
    for _ in range(30):
        true_x += 1.0 + rng.normal(0.0, 0.1)
        z = true_x + rng.normal(0.0, 0.5)
        est_x, est_p, _ = kalman_step_1d(est_x, est_p, u=1.0, q=0.04, z=z, r=0.25)
        errors.append(abs(true_x - est_x))
    print(f"30 adim ortalama mutlak kestirim hatasi: {np.mean(errors):.3f} m")

if __name__ == "__main__":
    main()
```

---

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Thrun, S., Burgard, W., & Fox, D. (2005). *Probabilistic Robotics*. MIT Press.
- LaValle, S. M. (2006). *Planning Algorithms*. Cambridge University Press.
- Barfoot, T. D. (2017). *State Estimation for Robotics*. Cambridge University Press.
- Siegwart, R., Nourbakhsh, I. R., & Scaramuzza, D. (2011). *Introduction to Autonomous Mobile Robots*. MIT Press.
- Karaman, S., & Frazzoli, E. (2011). Sampling-based algorithms for optimal motion planning. *IJRR*, 30(7), 846–894.

---

## 7. Öz-Değerlendirme Soruları

1. Kalman filtresinde süreç gürültüsü $Q$ gerçek değerinden çok küçük seçilirse filtre uzun vadede nasıl bir davranış (filter divergence) sergiler?
2. Doğrusal olmayan yüksek eğrilikli dönüşlerde EKF yerine neden UKF veya parçacık filtresi daha doğru kovaryans yayılımı sağlar?
3. $A^*$ algoritmasında kullanılan Öklid buluşsalı $1.5$ ile çarpılırsa (ağırlıklı $A^*$) çözüm kalitesi ve arama hızı nasıl değişir?
4. GraphSLAM'de tek bir hatalı döngü kapatma kenarının tüm haritayı bozmasını önlemek için hangi gürbüz optimizasyon teknikleri (ör. Huber/Tukey kaybı) kullanılır?
5. LQR ile MPC karşılaştırıldığında fiziksel direksiyon açısı ve engel kaçınma kısıtları hangi yöntemde doğrudan formüle edilebilir?
