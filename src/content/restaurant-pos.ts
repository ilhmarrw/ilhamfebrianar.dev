import type { Step } from '../components/ScrollStory';
import type { Screen } from '../components/Prototype';

// TODO: verify the listing URL opens the right app
export const playStore = 'https://play.google.com/store/apps/details?id=com.bits.bee.bpmc.resto';

const m = (id: string) => `/media/restaurant-pos/proto/${id}.webp`;

export const restaurantPos = {
  en: {
    eyebrow: 'Case study · Android tablet',
    title: 'Restaurant POS',
    intro: 'A tablet point-of-sale for restaurants, part of a cloud ERP suite. Staff seat guests, take orders at the table and settle the bill, while the app keeps every table and its open bill in sync.',
    facts: [
      { label: 'Role', value: 'Mobile Developer' },
      { label: 'Platform', value: 'Android tablet' },
      { label: 'Status', value: 'Live on Play Store' },
    ],
    storyTitle: 'What it handles',
    steps: [
      { media: m('tables'), title: 'Live table map', body: 'Tables grouped by area, color-coded by status, with a running timer on every occupied table so staff see the floor at a glance.' },
      { media: m('menu-order'), title: 'Ordering with tax built in', body: 'A photo menu by category. Every tap updates subtotal, discount, tax and rounding, so the total is always right.' },
      { media: m('table-bill'), title: 'Open bills per table', body: 'The bill stays attached to its table. Add more orders anytime, print the bill, move guests to another table or cancel.' },
      { media: m('payment'), title: 'Flexible payment', body: 'Quick cash amounts, non-cash via QRIS and loyalty points, always showing the remaining balance.' },
    ] as Step[],
    demoTitle: 'Tap through a table',
    demoText: 'An interactive prototype built from real app screens with demo data. Seat a table, order, and head to payment.',
    archTitle: 'Under the hood',
    arch: [
      { layer: 'UI', detail: 'XML views with ViewBinding and Navigation Component. ViewModels expose state as StateFlow plus one-shot events.' },
      { layer: 'Domain', detail: 'Clean Architecture with 300+ use cases. Calculation engines in plain Kotlin: bill totals with two tax layers and rounding, a promo engine built on the Strategy pattern (discount, bonus, buy X get Y, minimum spend), and loyalty points.' },
      { layer: 'Data', detail: 'Room with Paging for local data, Retrofit + OkHttp for backend APIs, repositories that coordinate both. WorkManager for background jobs and a WebSocket for real-time cashier approval.' },
      { layer: 'Hardware', detail: 'Separate printer module for Bluetooth, USB and WiFi receipt printers.' },
      { layer: 'Quality', detail: 'Hilt for dependency injection, Firebase Crashlytics, Analytics and Performance Monitoring, Fastlane releases to Play Store.' },
    ],
    playStore: 'Get it on Google Play',
    back: 'All work',
  },
  id: {
    eyebrow: 'Studi kasus · Tablet Android',
    title: 'Restaurant POS',
    intro: 'Point-of-sale tablet untuk restoran, bagian dari suite ERP cloud. Staf menempatkan tamu, mencatat pesanan di meja, dan menyelesaikan tagihan, sementara aplikasi menjaga setiap meja dan tagihannya tetap sinkron.',
    facts: [
      { label: 'Peran', value: 'Mobile Developer' },
      { label: 'Platform', value: 'Tablet Android' },
      { label: 'Status', value: 'Tersedia di Play Store' },
    ],
    storyTitle: 'Yang ditangani',
    steps: [
      { media: m('tables'), title: 'Peta meja langsung', body: 'Meja dikelompokkan per area, diberi warna sesuai status, dengan timer di setiap meja terisi sehingga staf bisa melihat kondisi ruangan sekilas.' },
      { media: m('menu-order'), title: 'Pesanan dengan pajak otomatis', body: 'Menu bergambar per kategori. Setiap ketukan memperbarui subtotal, diskon, pajak, dan pembulatan, jadi total selalu tepat.' },
      { media: m('table-bill'), title: 'Tagihan terbuka per meja', body: 'Tagihan menempel di mejanya. Tambah pesanan kapan saja, cetak tagihan, pindah meja, atau batalkan.' },
      { media: m('payment'), title: 'Pembayaran fleksibel', body: 'Nominal tunai cepat, non-tunai lewat QRIS, dan poin member, dengan sisa tagihan selalu terlihat.' },
    ] as Step[],
    demoTitle: 'Coba alur meja',
    demoText: 'Prototype interaktif dari layar aplikasi asli dengan data contoh. Pilih meja, pesan, lalu lanjut ke pembayaran.',
    archTitle: 'Di balik layar',
    arch: [
      { layer: 'UI', detail: 'XML view dengan ViewBinding dan Navigation Component. ViewModel mengekspos state lewat StateFlow plus event sekali jalan.' },
      { layer: 'Domain', detail: 'Clean Architecture dengan 300+ use case. Mesin perhitungan di Kotlin murni: total tagihan dengan dua lapis pajak dan pembulatan, promo engine berbasis Strategy pattern (diskon, bonus, beli X gratis Y, minimum belanja), dan poin member.' },
      { layer: 'Data', detail: 'Room dengan Paging untuk data lokal, Retrofit + OkHttp untuk API backend, repository yang mengoordinasikan keduanya. WorkManager untuk proses latar dan WebSocket untuk approval kasir secara real-time.' },
      { layer: 'Perangkat keras', detail: 'Modul printer terpisah untuk printer struk Bluetooth, USB, dan WiFi.' },
      { layer: 'Kualitas', detail: 'Hilt untuk dependency injection, Firebase Crashlytics, Analytics, dan Performance Monitoring, rilis ke Play Store lewat Fastlane.' },
    ],
    playStore: 'Dapatkan di Google Play',
    back: 'Semua karya',
  },
};

// Prototype flow from real tablet screens (demo account), 1280×800. Hotspots are % of the screen;
// in `npm run dev`, tapping a dead area logs x/y to the console for remapping.
const label = {
  en: {
    home: 'Cashier home', ordertype: 'Dine in or take away', tables: 'Table map', selected: 'Pick a table', confirm: 'Confirm order',
    menu: 'Menu', order: 'Order with tax', bill: 'Open bill', manage: 'Manage table', payment: 'Payment', qris: 'Non-cash (QRIS)',
    newOrder: 'New order', save: 'Save', table3: 'Table 3', checkin: 'Check in', placeOrder: 'Order', addItem: 'Add Americano',
    saveBill: 'Save to table', pay: 'Pay', addMore: 'Add more', manageBtn: 'Manage table', close: 'Close', nonCash: 'Non-cash', cash: 'Cash', back: 'Back',
  },
  id: {
    home: 'Beranda kasir', ordertype: 'Dine in atau take away', tables: 'Peta meja', selected: 'Pilih meja', confirm: 'Konfirmasi order',
    menu: 'Menu', order: 'Pesanan dengan pajak', bill: 'Tagihan terbuka', manage: 'Kelola meja', payment: 'Pembayaran', qris: 'Non-tunai (QRIS)',
    newOrder: 'Order baru', save: 'Simpan', table3: 'Meja 3', checkin: 'Checkin', placeOrder: 'Order', addItem: 'Tambah Americano',
    saveBill: 'Simpan ke meja', pay: 'Bayar', addMore: 'Tambah pesanan', manageBtn: 'Kelola meja', close: 'Tutup', nonCash: 'Non tunai', cash: 'Tunai', back: 'Kembali',
  },
};

const sideButton = { x: 71.9, y: 85, w: 26.2, h: 6 };
const dialogButton = { x: 28.8, w: 42.5, h: 6 };
const back = { x: 1.5, y: 4.5, w: 4.5, h: 5 };

export const protoScreens = (lang: 'en' | 'id'): Screen[] => {
  const l = label[lang];
  return [
    { id: 'home', title: l.home, img: m('home'), hotspots: [{ x: 47.5, y: 81, w: 5, h: 8, to: 'ordertype', label: l.newOrder }] },
    { id: 'ordertype', title: l.ordertype, img: m('ordertype'), hotspots: [{ ...dialogButton, y: 59, to: 'tables', label: l.save }] },
    { id: 'tables', title: l.tables, img: m('tables'), hotspots: [{ x: 29.4, y: 33, w: 11.5, h: 8, to: 'selected', label: l.table3 }] },
    { id: 'selected', title: l.selected, img: m('table-selected'), hotspots: [{ ...sideButton, to: 'confirm', label: l.checkin }] },
    { id: 'confirm', title: l.confirm, img: m('confirm'), hotspots: [{ ...dialogButton, y: 67.4, to: 'menu', label: l.placeOrder }] },
    { id: 'menu', title: l.menu, img: m('menu-empty'), hotspots: [{ x: 37.3, y: 12.8, w: 15.4, h: 24.6, to: 'order', label: l.addItem }] },
    { id: 'order', title: l.order, img: m('menu-order'), hotspots: [
      { x: 85.3, y: 85.8, w: 13.4, h: 6.2, to: 'bill', label: l.saveBill },
      { x: 71.3, y: 85.8, w: 13.4, h: 6.2, to: 'payment', label: l.pay },
    ] },
    { id: 'bill', title: l.bill, img: m('table-bill'), hotspots: [
      { x: 91, y: 13, w: 8.5, h: 4.5, to: 'manage', label: l.manageBtn },
      { ...sideButton, to: 'order', label: l.addMore },
    ] },
    { id: 'manage', title: l.manage, img: m('manage'), hotspots: [{ x: 91, y: 13, w: 8.5, h: 4.5, to: 'bill', label: l.close }] },
    { id: 'payment', title: l.payment, img: m('payment'), hotspots: [
      { x: 0, y: 31.2, w: 23, h: 9.6, to: 'qris', label: l.nonCash },
      { ...back, to: 'order', label: l.back },
    ] },
    { id: 'qris', title: l.qris, img: m('qris'), hotspots: [
      { x: 0, y: 21.4, w: 23, h: 9.6, to: 'payment', label: l.cash },
      { ...back, to: 'order', label: l.back },
    ] },
  ];
};
