import type { Step } from '../components/ScrollStory';
import type { Screen } from '../components/Prototype';

// TODO: verify the listing URL opens the right app
export const playStore = 'https://play.google.com/store/apps/details?id=com.bits.bee.bpmc';

// Recordings go in public/media/retail-pos/ and get referenced via `media` on each step.
export const retailPos = {
  en: {
    eyebrow: 'Case study · Android',
    title: 'Retail POS',
    intro: 'A point-of-sale app for retail stores, part of a cloud ERP suite. Cashiers ring up sales in seconds while the app quietly handles promos, taxes and licensing behind every tap.',
    facts: [
      { label: 'Role', value: 'Mobile Developer' },
      { label: 'Platform', value: 'Android' },
      { label: 'Status', value: 'Live on Play Store' },
    ],
    storyTitle: 'What it handles',
    steps: [
      { media: '/media/retail-pos/proto/cart.webp', title: 'Checkout', body: 'One screen to ring up a sale: items, quantities and savings, recalculated with every tap.' },
      { media: '/media/retail-pos/proto/order-promo.webp', title: 'Promos & tax, handled reliably', body: 'Promos apply automatically when a sale qualifies, and tax is calculated inclusive or exclusive with rounding, so the cashier never does the math.' },
      { media: '/media/retail-pos/proto/payment.webp', title: 'Payment', body: 'Quick cash amounts, cash or non-cash, and loyalty points. Checkout in a few taps.' },
      { media: '/media/retail-pos/proto/detail.webp', title: 'Product detail', body: 'Per-item price, stacked discounts like "5+10", multiple units and notes.' },
    ] as Step[],
    demoTitle: 'Tap through a sale',
    demoText: 'An interactive prototype built from real app screens with demo data. Ring up a sale from product list to receipt.',
    archTitle: 'Under the hood',
    arch: [
      { layer: 'UI', detail: 'XML views with ViewBinding, Navigation Component with Safe Args, and Paging. Every screen has its own state class; ViewModels expose it as StateFlow plus one-shot events.' },
      { layer: 'Domain', detail: 'Clean Architecture with ~290 use cases. Calculation engines in plain Kotlin: sale totals with inclusive/exclusive tax and rounding, a promo engine built on the Strategy pattern (discount, bonus, buy X get Y, minimum spend), and loyalty points.' },
      { layer: 'Data', detail: 'Room for local data, Retrofit + OkHttp across two backend API generations, DataStore for settings, WorkManager for background jobs, and a WebSocket for real-time cashier approval.' },
      { layer: 'Device', detail: 'CameraX + ML Kit barcode scanning, Bluetooth and WiFi receipt printers, session and license validation.' },
      { layer: 'Quality', detail: 'Hilt for dependency injection, Firebase Crashlytics, Analytics and Performance Monitoring, Fastlane releases to Play Store.' },
    ],
    playStore: 'Get it on Google Play',
    back: 'All work',
  },
  id: {
    eyebrow: 'Studi kasus · Android',
    title: 'Retail POS',
    intro: 'Aplikasi point-of-sale untuk toko retail, bagian dari suite ERP cloud. Kasir memproses penjualan dalam hitungan detik, sementara aplikasi menangani promo, pajak, dan lisensi di balik setiap ketukan.',
    facts: [
      { label: 'Peran', value: 'Mobile Developer' },
      { label: 'Platform', value: 'Android' },
      { label: 'Status', value: 'Tersedia di Play Store' },
    ],
    storyTitle: 'Yang ditangani',
    steps: [
      { media: '/media/retail-pos/proto/cart.webp', title: 'Checkout', body: 'Satu layar untuk memproses penjualan: produk, jumlah, dan potongan harga, dihitung ulang di setiap ketukan.' },
      { media: '/media/retail-pos/proto/order-promo.webp', title: 'Promo & pajak, andal', body: 'Promo otomatis berlaku saat transaksi memenuhi syarat, dan pajak dihitung termasuk atau belum termasuk harga lengkap dengan pembulatan, jadi kasir tidak perlu menghitung.' },
      { media: '/media/retail-pos/proto/payment.webp', title: 'Pembayaran', body: 'Nominal tunai cepat, tunai atau non-tunai, dan poin member. Selesai dalam beberapa ketukan.' },
      { media: '/media/retail-pos/proto/detail.webp', title: 'Detail produk', body: 'Harga per produk, diskon bertingkat seperti "5+10", banyak satuan, dan catatan.' },
    ] as Step[],
    demoTitle: 'Coba alur penjualan',
    demoText: 'Prototype interaktif dari layar aplikasi asli dengan data contoh. Proses penjualan dari daftar produk sampai struk.',
    archTitle: 'Di balik layar',
    arch: [
      { layer: 'UI', detail: 'XML view dengan ViewBinding, Navigation Component dengan Safe Args, dan Paging. Setiap layar punya class state sendiri; ViewModel mengeksposnya lewat StateFlow plus event sekali jalan.' },
      { layer: 'Domain', detail: 'Clean Architecture dengan ~290 use case. Mesin perhitungan di Kotlin murni: total penjualan dengan pajak inklusif/eksklusif dan pembulatan, promo engine berbasis Strategy pattern (diskon, bonus, beli X gratis Y, minimum belanja), dan poin member.' },
      { layer: 'Data', detail: 'Room untuk data lokal, Retrofit + OkHttp untuk dua generasi API backend, DataStore untuk pengaturan, WorkManager untuk proses latar, dan WebSocket untuk approval kasir secara real-time.' },
      { layer: 'Perangkat', detail: 'Scan barcode dengan CameraX + ML Kit, printer struk Bluetooth dan WiFi, validasi sesi dan lisensi.' },
      { layer: 'Kualitas', detail: 'Hilt untuk dependency injection, Firebase Crashlytics, Analytics, dan Performance Monitoring, rilis ke Play Store lewat Fastlane.' },
    ],
    playStore: 'Dapatkan di Google Play',
    back: 'Semua karya',
  },
};

// Prototype flow from real screens (demo account). Hotspots are % of the screen;
// in `npm run dev`, tapping a dead area logs x/y to the console for remapping.
const img = (id: string) => `/media/retail-pos/proto/${id}.webp`;
const bottomBar = { x: 3.9, y: 86.9, w: 92.2, h: 6.1 };
const menu = { x: 90, y: 4, w: 9, h: 4 };
const back = { x: 2, y: 4, w: 10, h: 4 };

const label = {
  en: {
    start: 'New sale', search: 'Find a product', detail: 'Set quantity & discount', cart: 'Cart',
    promo: 'Active promos', order: 'Review order', payment: 'Take payment', success: 'Sale complete',
    add: 'Add new', pick: 'Pick Indomie', addToCart: 'Add to cart', checkout: 'Checkout', promos: 'See promos',
    backToCart: 'Back', pay: 'Pay', cash: 'Pay cash', again: 'New sale',
  },
  id: {
    start: 'Penjualan baru', search: 'Cari produk', detail: 'Atur jumlah & diskon', cart: 'Keranjang',
    promo: 'Promo aktif', order: 'Cek pesanan', payment: 'Terima pembayaran', success: 'Transaksi selesai',
    add: 'Tambah baru', pick: 'Pilih Indomie', addToCart: 'Tambah ke keranjang', checkout: 'Checkout', promos: 'Lihat promo',
    backToCart: 'Kembali', pay: 'Bayar', cash: 'Bayar tunai', again: 'Penjualan baru',
  },
};

export const protoScreens = (lang: 'en' | 'id'): Screen[] => {
  const l = label[lang];
  return [
    { id: 'start', title: l.start, img: img('start'), hotspots: [
      { x: 22.7, y: 62.7, w: 54.7, h: 5.3, to: 'search', label: l.add },
      { ...menu, to: 'promo', label: l.promos },
    ] },
    { id: 'search', title: l.search, img: img('search'), hotspots: [{ x: 0, y: 71.1, w: 100, h: 5.6, to: 'detail', label: l.pick }] },
    { id: 'detail', title: l.detail, img: img('detail'), hotspots: [{ ...bottomBar, to: 'cart', label: l.addToCart }] },
    { id: 'cart', title: l.cart, img: img('cart'), hotspots: [
      { ...bottomBar, to: 'order', label: l.checkout },
      { ...menu, to: 'promo', label: l.promos },
    ] },
    { id: 'promo', title: l.promo, img: img('promo'), hotspots: [{ ...back, to: 'cart', label: l.backToCart }] },
    { id: 'order', title: l.order, img: img('order'), hotspots: [{ x: 51.3, y: 87.6, w: 44.8, h: 5.5, to: 'payment', label: l.pay }] },
    { id: 'payment', title: l.payment, img: img('payment'), hotspots: [{ x: 52, y: 87.8, w: 44.1, h: 5.2, to: 'success', label: l.cash }] },
    { id: 'success', title: l.success, img: img('success'), hotspots: [{ x: 3.9, y: 87.8, w: 92.2, h: 5.2, to: 'start', label: l.again }] },
  ];
};
