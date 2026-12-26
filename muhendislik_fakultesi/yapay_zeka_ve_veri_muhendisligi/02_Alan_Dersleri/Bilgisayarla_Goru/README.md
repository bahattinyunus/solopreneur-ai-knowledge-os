# Bilgisayarla Görü (Computer Vision)

*Yapay Zeka ve Veri Mühendisliği Bölümü · Çekirdek Alan Dersi*

## 1. Dersin Kapsamı, Önkoşulları ve Öğrenme Çıktıları

Bilgisayarla Görü dersi, dijital görüntü ve video sinyallerinden anlamlı geometrik ve semantik bilgi çıkarımının hem klasik (ışık/geometri/filtreleme) hem modern (CNN, Vision Transformer, algılama, segmentasyon ve 3B sahne yeniden kurma) temellerini öğretir. Ders, kameranın iğne deliği (pinhole) izdüşüm geometrisinden başlayarak derin görsel temsillerin eğitimine, çoklu nesne takibine ve uç cihazlarda gerçek zamanlı çıkarım optimizasyonuna uzanır.

- **Önkoşullar:** Doğrusal Cebir, Çok Değişkenli Analiz, Olasılık ve İstatistik, Derin Öğrenme, Python.
- **Öğrenme Çıktıları:**
  1. Uzamsal ve frekans alanında görüntü filtreleme, kenar/köşe algılama ve ölçek-değişmez özellik çıkarma işlemlerini uygulayabilir.
  2. Kamera kalibrasyonu, homografi ve epipolar geometri kullanarak 2B görüntülerden 3B derinlik ve poz kestirimi yapabilir.
  3. Sınıflandırma, nesne tespiti (YOLO/DETR), anlamsal/örnek segmentasyonu (U-Net/SAM) mimarilerini mAP ve IoU metrikleriyle değerlendirebilir.
  4. Görsel-dil modelleri (CLIP/VLM) ve 3B sahne temsilleri (NeRF/3D Gaussian Splatting) üzerine araştırma prototipi kurabilir.

---

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Kuramsal Odak | Uygulama / Lab |
| :---: | :--- | :--- | :--- |
| 1 | Görüntü Oluşumu ve Renk Uzayları | Örnekleme, kuantizasyon, RGB/HSV/Lab | Histogram eşitleme ve gama düzeltme |
| 2 | Uzamsal Filtreleme ve Gradyanlar | 2B evrişim, Gauss, Sobel, Canny kenar bulma | Ayrılabilir filtre hız analizi |
| 3 | Frekans Alanı ve Ölçek Uzayı | 2B FFT, Gauss/Laplacian piramitleri | Görüntü harmanlama ve bant geçiren filtre |
| 4 | Yerel Özellikler ve Eşleştirme | Harris köşe, SIFT, ORB, RANSAC | Panorama birleştirme (homografi) |
| 5 | Kamera Geometrisi ve Kalibrasyon | Pinhole model, iç/dış matrisler, distorsiyon | Dama tahtası ile kamera kalibrasyonu |
| 6 | Stereo ve Epipolar Geometri | Temel/esas matris ($F/E$), üçgenleme, disparite | Stereo derinlik haritası üretimi |
| 7 | Görsel Sınıflandırma Omurgaları | ResNet, ConvNeXt, ViT (yama gömme) | Veri artırma ve transfer öğrenme ablasyonu |
| 8 | Ara Sınav ve Geometrik/Derin Analiz | Projektif geometri, IoU/mAP hesabı | Ara proje değerlendirmesi |
| 9 | Nesne Tespiti Mimarileri | Çapalı/çapasız (YOLO, FCOS), DETR, NMS | Özel veri setinde tespit ve mAP analizi |
| 10 | Segmentasyon | U-Net, Mask R-CNN, panoptik, SAM | Tıbbi/uydu görüntüsünde Dice/IoU deneyi |
| 11 | Video, Optik Akış ve Takip | Lucas-Kanade, Farnebäck, ByteTrack | Gerçek zamanlı çoklu nesne takibi |
| 12 | Çok Kipli Modeller (VLM) | CLIP kontrastif hizalama, sıfır-örnek tespit | Metin sorgulu görsel arama motoru |
| 13 | 3B Görü ve Sinirsel Sahne Temsili | Nokta bulutu, NeRF, 3D Gaussian Splatting | Hacimsel ışın izleme demosu |
| 14 | Dağıtım, Sağlamlık ve Proje Sunumu | ONNX/TensorRT, alan kayması, hasım yamalar | Uçtan uca görsel sistem sunumu |

---

## 3. Çekirdek Matematiksel Temeller

### 3.1 İğne Deliği (Pinhole) Kamera İzdüşümü

3B dünya noktası $X = [X_w, Y_w, Z_w, 1]^\top$ ile 2B piksel koordinatı $x = [u, v, 1]^\top$ arasındaki homojen dönüşüm:

$$s \begin{bmatrix} u \\ v \\ 1 \end{bmatrix} = K \begin{bmatrix} R & t \end{bmatrix} \begin{bmatrix} X_w \\ Y_w \\ Z_w \\ 1 \end{bmatrix}, \qquad K = \begin{bmatrix} f_x & 0 & c_x \\ 0 & f_y & c_y \\ 0 & 0 & 1 \end{bmatrix}$$

Burada $K$ kamera iç parametre matrisini (odak uzaklığı ve asal nokta), $[R \mid t] \in SE(3)$ ise dış parametreleri (dönme ve öteleme) ifade eder. Stereo sistemde taban çizgisi $B$ ve disparite $d = x_L - x_R$ bilindiğinde derinlik $Z = \frac{f B}{d}$ ile hesaplanır.

### 3.2 Kesişim/Birleşim (IoU), Dice ve Odak Kaybı (Focal Loss)

Nesne tespiti ve segmentasyonda örtüşme ölçütleri:

$$\mathrm{IoU}(A, B) = \frac{|A \cap B|}{|A \cup B|}, \qquad \mathrm{Dice}(A, B) = \frac{2|A \cap B|}{|A| + |B|}$$

Yoğun arka plan dengesizliğinde tek aşamalı tespit ediciler için Focal Loss ($p_t$: doğru sınıfa atanan olasılık):

$$\mathrm{FL}(p_t) = -\alpha_t (1 - p_t)^{\gamma} \log(p_t)$$

### 3.3 2B Evrişim ve Gradyan Büyüklüğü

$$I_x = G_x * I, \qquad I_y = G_y * I, \qquad |\nabla I| = \sqrt{I_x^2 + I_y^2}, \qquad \theta = \operatorname{atan2}(I_y, I_x)$$

---

## 4. Görsel Görevler ve Değerlendirme Metrikleri

| Görev | Çıktı Türü | Birincil Metrik | Kritik Tasarım Zorluğu |
| :--- | :--- | :--- | :--- |
| Sınıflandırma | Görüntü etiketi | Top-1 / Top-5 doğruluk | Dağılım dışı (OOD) dayanıklılık |
| Nesne Tespiti | Sınırlayıcı kutu + sınıf | mAP@0.5, mAP@[0.5:0.95] | Küçük nesne ve örtülme (occlusion) |
| Anlamsal Segmentasyon | Piksel sınıf haritası | mIoU, Dice | İnce sınır ve sınıf dengesizliği |
| Çoklu Nesne Takibi | Kimlikli yörüngeler | MOTA, IDF1, HOTA | Kimlik değişimi (ID switch) |
| Derinlik Kestirimi | Metrik/göreli $Z(u,v)$ | AbsRel, RMSE, $\delta < 1.25$ | Ölçek belirsizliği, parlak yüzeyler |

---

## 5. Çözümlü Problem ve Uygulama Kodu

**Problem:** Bir nesne tespit modeli, gerçek kutu $A = [10, 20, 50, 60]$ ($x_{\min}, y_{\min}, x_{\max}, y_{\max}$) için tahmin kutusu $B = [30, 20, 70, 60]$ üretmiştir. (a) IoU ve Dice değerlerini bulun. (b) Değerlendirme eşiği $\tau = 0.50$ ise bu tahmin doğru pozitif (TP) sayılır mı?

**Çözüm:**
- Kutu alanları: $|A| = (50-10)(60-20) = 40 \times 40 = 1600$, $|B| = (70-30)(60-20) = 1600$.
- Kesişim kutusu: $[30, 20, 50, 60] \implies |A \cap B| = 20 \times 40 = 800$.
- Birleşim alanı: $|A \cup B| = 1600 + 1600 - 800 = 2400$.
- $\mathrm{IoU} = 800 / 2400 = 1/3 \approx 0.3333$; $\mathrm{Dice} = 1600 / 3200 = 0.5000$.
- $\mathrm{IoU} = 0.3333 < 0.50$ olduğundan bu tespit **TP değil, yanlış pozitif (FP)** sayılır ve gerçek nesne kaçırılmış (FN) kabul edilir.

```python
import numpy as np

def box_iou(box_a: np.ndarray, box_b: np.ndarray) -> float:
    x1 = max(box_a[0], box_b[0])
    y1 = max(box_a[1], box_b[1])
    x2 = min(box_a[2], box_b[2])
    y2 = min(box_a[3], box_b[3])
    inter = max(0.0, x2 - x1) * max(0.0, y2 - y1)
    area_a = max(0.0, box_a[2] - box_a[0]) * max(0.0, box_a[3] - box_a[1])
    area_b = max(0.0, box_b[2] - box_b[0]) * max(0.0, box_b[3] - box_b[1])
    union = area_a + area_b - inter
    return float(inter / union) if union > 0.0 else 0.0

def nms(boxes: np.ndarray, scores: np.ndarray, iou_thresh: float = 0.5) -> list[int]:
    order = np.argsort(scores)[::-1]
    keep: list[int] = []
    while order.size > 0:
        idx = int(order[0])
        keep.append(idx)
        rest = order[1:]
        suppressed = [j for j in rest if box_iou(boxes[idx], boxes[j]) <= iou_thresh]
        order = np.array(suppressed, dtype=int)
    return keep

def main() -> None:
    a = np.array([10.0, 20.0, 50.0, 60.0])
    b = np.array([30.0, 20.0, 70.0, 60.0])
    print(f"IoU(A, B) = {box_iou(a, b):.4f}")

    boxes = np.array([a, b, [12.0, 22.0, 52.0, 62.0]])
    scores = np.array([0.92, 0.78, 0.85])
    print("NMS sonrasi kalan indeksler:", nms(boxes, scores, iou_thresh=0.5))

if __name__ == "__main__":
    main()
```

---

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Szeliski, R. (2022). *Computer Vision: Algorithms and Applications* (2nd ed.). Springer.
- Hartley, R., & Zisserman, A. (2004). *Multiple View Geometry in Computer Vision* (2nd ed.). Cambridge University Press.
- Dosovitskiy, A., et al. (2021). An image is worth 16x16 words: Transformers for image recognition at scale. *ICLR*.
- Ronneberger, O., Fischer, P., & Brox, T. (2015). U-Net: Convolutional networks for biomedical image segmentation. *MICCAI*.
- Radford, A., et al. (2021). Learning transferable visual models from natural language supervision (CLIP). *ICML*.

---

## 7. Öz-Değerlendirme Soruları

1. Stereo kamera sisteminde nesne mesafesi $Z$ iki katına çıktığında disparite hatasından kaynaklanan derinlik belirsizliği neden mesafenin karesiyle ($\Delta Z \propto Z^2$) büyür?
2. Vision Transformer (ViT) mimarisi CNN'lere kıyasla neden küçük veri setlerinde sıfırdan eğitildiğinde daha zayıf, büyük ölçekte ön-eğitildiğinde daha güçlü performans gösterir?
3. Non-Maximum Suppression (NMS) neden kalabalık ve birbiriyle örtülen nesnelerin bulunduğu sahnelerde geri çağırma (recall) kaybına yol açar? DETR bu ihtiyacı nasıl ortadan kaldırır?
4. Tıbbi segmentasyonda çapraz entropi yerine neden sıklıkla Dice kaybı veya hibrit (CE + Dice) kayıp tercih edilir?
5. Bir modelin `mAP@0.5` skoru çok yüksek (%88) fakat `mAP@[0.5:0.95]` skoru düşük (%42) ise bu durum hata karakteristiği hakkında ne söyler?
