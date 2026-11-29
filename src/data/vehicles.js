// İnsansız Araçlar sayfasındaki filo kataloğu — kontrol panelinin veri kaynağı.
//
// `status`: geliştirme aşaması etiketi (ör. "Aktif Prototip", "Saha
// Doğrulaması", "Geliştirme Aşamasında", "Konsept Çalışması"). Bilinmeyen/
// doğrulanmamış bir durumu icat etmemek için bilinçli olarak `null`
// bırakılmıştır — gerçek durum netleşince buraya girilmesi yeterlidir.
// `status: null` iken arayüzde herhangi bir etiket gösterilmez.
export const vehicles = [
  {
    id: 'atmaca',
    codeName: 'ATMACA',
    model: 'VTOL',
    mission: 'Keşif, gözetleme ve görev tipine göre yapılandırılabilir saha desteği.',
    features: ['Modüler Faydalı Yük', 'VTOL Görev Profili', 'Ekosistem Entegrasyonu'],
    image: '/images/uav/atmaca.png',
    status: null,
  },
  {
    id: 'argus',
    codeName: 'ARGUS',
    model: 'Çok Amaçlı Drone',
    mission: 'Yakın saha keşfi, canlı görüntü aktarımı ve görev destek operasyonları.',
    features: ['Gerçek Zamanlı Görüntüleme', 'Görev Modülü Uyumu', 'Canlı Telemetri'],
    image: '/images/uav/argus.png',
    status: null,
  },
  {
    id: 'sahin',
    codeName: 'ŞAHİN',
    model: 'Sabit Kanat',
    mission: 'Geniş alan keşfi, tespit ve uzun süreli gözetleme görevleri.',
    features: ['Detaylı Görüntüleme', 'Uzun Uçuş Süresi', 'Göreve Göre Yapılandırma'],
    image: '/images/uav/şahin.png',
    status: null,
  },
  // Aşağıdaki iki ürünün kod adları henüz belirlenmedi; geçici olarak ürün
  // tipiyle anılıyor. Fiyatlar bilinçli olarak sitede yok.
  // `photo: true` → görsel şeffaf PNG değil tam kare fotoğraf; çerçeveyi doldurur.
  // `image: null` olursa arayüz "Görsel hazırlanıyor" alanı gösterir.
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
    photo: true,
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
    photo: true,
    status: null,
  },
];
