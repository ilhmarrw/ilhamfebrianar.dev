// Generic names on purpose; the real app name only shows up on its Google Play listing.
export const work = [
  {
    slug: 'retail-pos',
    cover: '/media/retail-pos/proto/order-promo.webp',
    device: 'phone',
    live: true,
    name: 'Retail POS',
    platform: 'Android',
    summary: {
      en: 'Point-of-sale for retail stores: promo engine, multi-tax checkout, barcode scanning and license management.',
      id: 'Point-of-sale untuk toko retail: promo engine, checkout multi-pajak, scan barcode, dan manajemen lisensi.',
    },
    tags: ['Kotlin', 'Hilt', 'Room', 'Retrofit', 'Coroutines', 'CameraX', 'WorkManager', 'Firebase'],
  },
  {
    slug: 'restaurant-pos',
    cover: '/media/restaurant-pos/proto/tables.webp',
    device: 'tablet',
    live: true,
    name: 'Restaurant POS',
    platform: 'Android',
    summary: {
      en: 'Restaurant point-of-sale: live table map, open bills per table and flexible payment.',
      id: 'Point-of-sale restoran: peta meja langsung, tagihan terbuka per meja, dan pembayaran fleksibel.',
    },
    tags: ['Kotlin', 'Hilt', 'Room', 'Retrofit', 'Paging', 'WorkManager', 'Firebase'],
  },
  {
    slug: 'business-dashboard',
    cover: '/media/business-dashboard/proto/stats.webp',
    device: 'phone',
    live: true,
    name: 'Business Dashboard',
    platform: 'React Native',
    summary: {
      en: 'Business dashboard for owners: sales widgets, charts and approvals for cashier requests.',
      id: 'Dashboard bisnis untuk pemilik usaha: widget penjualan, grafik, dan approval permintaan kasir.',
    },
    tags: ['React Native', 'TypeScript', 'Realm', 'Zustand', 'D3', 'Reanimated', 'Firebase'],
  },
] as const;

export const alsoWorkedOn = { en: ['Free-tier POS', 'Sales order app', 'Stock-take app'], id: ['POS versi gratis', 'Aplikasi sales order', 'Aplikasi stok opname'] };
