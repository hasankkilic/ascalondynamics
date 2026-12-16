// İnsansız Araçlar sayfasındaki filo kataloğu — kontrol panelinin veri kaynağı.
//
// `status`: geliştirme aşaması etiketi (ör. "Aktif Prototip", "Saha
// Doğrulaması", "Geliştirme Aşamasında", "Konsept Çalışması"). Bilinmeyen/
// doğrulanmamış bir durumu icat etmemek için bilinçli olarak `null`
// bırakılmıştır — gerçek durum netleşince buraya girilmesi yeterlidir.
// `status: null` iken arayüzde herhangi bir etiket gösterilmez.
export const vehicles = [
  // Teknik özellikler ürün föylerinden alınmıştır (Kasım 2026):
  // ATMACA ← 05B VTOL 3800, ARGUS ← 05F, ŞAHİN ← 05I Elden Atmalı Sabit Kanat.
  // Fiyatlar bilinçli olarak sitede yok.
  {
    id: 'atmaca',
    codeName: 'ATMACA',
    model: 'VTOL 3800 · Dikey Kalkışlı Sabit Kanat',
    mission:
      'Dikey kalkış-iniş yeteneğini sabit kanat verimliliğiyle birleştirir: pist gerektirmeden kalkar, görevini sabit kanat konfigürasyonunda uçarak tamamlar. Keşif, gözetleme ve EO/IR ile canlı görüntü aktarımı için.',
    features: ['Pistsiz VTOL Kalkış', 'EO/IR ve Nesne Tespiti', 'Otonom Görev'],
    specs: [
      { label: 'Havada Kalış', value: '2 saat' },
      { label: 'Faydalı Yük', value: '5 kg' },
      { label: 'Kanat Açıklığı', value: '3,8 m' },
      { label: 'Azami Kalkış Ağırlığı', value: '25 kg' },
      { label: 'Seyir Hızı', value: '100 km/sa' },
      { label: 'Menzil', value: '100 km' },
      { label: 'İtki', value: 'Elektrikli, 4 rotor + itici pervane' },
      { label: 'Otopilot', value: 'Otonom görev, otomatik kalkış/iniş, RTL' },
    ],
    image: '/images/uav/atmaca.png',
    thumb: '/images/uav/atmaca-card.jpg',
    status: null,
  },
  {
    id: 'argus',
    codeName: 'ARGUS',
    model: 'Silahlı Destek Dronu',
    mission:
      'Sahadaki unsurlara havadan destek vermek üzere tasarlanan, yük taşıma kapasiteli çok rotorlu platform. Gövde altı modüler bağlantıyla farklı görev yüklerini taşır.',
    features: ['Gövde Altı Modüler Yük', 'Dikey Kalkış', 'Sürü Mimarisi Uyumu'],
    specs: [
      { label: 'Faydalı Yük', value: '6 kg' },
      { label: 'Havada Kalış', value: '25 dk' },
      { label: 'Menzil', value: '10 km' },
      { label: 'Gövde', value: 'Karbon şasi, 6 rotor' },
      { label: 'Kalkış', value: 'Dikey, pist gerektirmez' },
      { label: 'Yer Kontrol', value: 'Ascalon GCS' },
    ],
    image: '/images/uav/argus.png',
    thumb: '/images/uav/argus-card.jpg',
    status: null,
  },
  {
    id: 'sahin',
    codeName: 'ŞAHİN',
    model: 'Elden Atmalı Sabit Kanat',
    mission:
      'Tek operatörün elle fırlatarak dakikalar içinde göreve başlatabildiği hafif, taşınabilir sabit kanat İHA. Yakın bölgenin havadan izlenmesi ve canlı görüntü aktarımı için.',
    features: ['Elden Atma', 'Hızlı Konuşlanma', 'Değiştirilebilir Görev Yükü'],
    specs: [
      { label: 'Azami Kalkış Ağırlığı', value: '5 kg' },
      { label: 'Faydalı Yük', value: '2 kg' },
      { label: 'Kanat Açıklığı', value: '1,8 m' },
      { label: 'Havada Kalış', value: '40 dk' },
      { label: 'Seyir Hızı', value: '58 km/sa' },
      { label: 'Azami Hız', value: '108 km/sa' },
    ],
    image: '/images/uav/şahin.png',
    thumb: '/images/uav/sahin-card.jpg',
    status: null,
  },
  // Aşağıdaki iki ürünün kod adları henüz belirlenmedi; geçici olarak ürün
  // tipiyle anılıyor. Fiyatlar bilinçli olarak sitede yok.
  // `image: null` olursa arayüz "Görsel hazırlanıyor" alanı gösterir.
  // `thumb`: ana sayfadaki İHA şeridi için hafif (≤720px) kart görseli.
  {
    id: 'interceptor',
    codeName: 'INTERCEPTOR',
    model: 'Önleyici (Interceptor) İHA',
    mission: "Korunan bölgeye yaklaşan izinsiz İHA'lara karşı hızlı tepki: kısa sürede kalkar, hedefe yönelir ve tehdidi havada önler.",
    features: ['Dikey Kalkış', 'Yüksek Hız', 'Katmanlı Savunma'],
    specs: [
      { label: 'Azami Hız', value: '300 km/sa' },
      { label: 'Seyir Hızı', value: '100 km/sa' },
      { label: 'Havada Kalış', value: '10 dk' },
      { label: 'Kalkış', value: 'Dikey, pist gerektirmez' },
      { label: 'Hedef Takip', value: 'Pilot kontrollü' },
      { label: 'Yer Kontrol', value: 'Ascalon GCS' },
    ],
    image: '/images/uav/interceptor-web.jpg',
    thumb: '/images/uav/interceptor-card.jpg',
    status: null,
  },
  {
    id: 'catapult-fixed-wing',
    codeName: 'SABİT KANAT',
    model: 'Katapult Fırlatmalı Sabit Kanat',
    mission: 'Pist gerektirmeden katapultla fırlatılan, uzun süreli keşif ve gözetleme için 40 kg sınıfı sabit kanat İHA.',
    features: ['Pistsiz Konuşlanma', 'Uzun Uçuş Süresi', 'UMAY Entegrasyonu'],
    specs: [
      { label: 'Azami Kalkış Ağırlığı', value: '40 kg' },
      { label: 'Havada Kalış', value: '1,5 – 2 saat' },
      { label: 'Faydalı Yük', value: '8 kg' },
      { label: 'Kanat Açıklığı', value: '2,40 m' },
      { label: 'Seyir Hızı', value: '160 km/sa' },
      { label: 'Menzil', value: '100 km' },
    ],
    image: '/images/uav/katapult-web.jpg',
    thumb: '/images/uav/katapult-card.jpg',
    status: null,
  },
];
