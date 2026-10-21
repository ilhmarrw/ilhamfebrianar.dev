import type { Step } from '../components/ScrollStory';
import type { Screen } from '../components/Prototype';

// TODO: verify the listing URL opens the right app
export const playStore = 'https://play.google.com/store/apps/details?id=com.bits.bee.cloud.dashboard';

const m = (id: string) => `/media/business-dashboard/proto/${id}.webp`;

export const businessDashboard = {
  en: {
    eyebrow: 'Case study · React Native',
    title: 'Business Dashboard',
    intro: 'A mobile dashboard for business owners on top of a cloud ERP. Sales, stock and finances in one scroll, and approvals for cashier requests right from the phone.',
    facts: [
      { label: 'Role', value: 'Mobile Developer' },
      { label: 'Platform', value: 'React Native' },
      { label: 'Status', value: 'Live on Play Store' },
    ],
    storyTitle: 'What it handles',
    steps: [
      { media: m('stats'), title: 'Business at a glance', body: 'Revenue, transaction count, average ticket and active customers for any branch and period, with best sellers, receivables and stock right below.' },
      { media: m('monthly'), title: 'Charts for every angle', body: 'Revenue per month against last year, per branch, per channel and per salesman. Each chart opens full screen.' },
      { media: m('settings'), title: 'A dashboard you arrange', body: 'Drag widgets into your own order, hide the ones you do not need, and filter each one by period and branch.' },
      { media: m('pending'), title: 'Approvals from your pocket', body: 'When a cashier needs permission, the owner gets a push notification and approves or rejects it in one tap.' },
    ] as Step[],
    demoTitle: 'Tap through the dashboard',
    demoText: 'An interactive prototype built from real app screens with demo data. Browse the widgets, then approve a cashier request.',
    archTitle: 'Under the hood',
    arch: [
      { layer: 'UI', detail: 'React Native with TypeScript, React Navigation, Reanimated and bottom sheets.' },
      { layer: 'Charts', detail: 'Custom chart widgets built with D3 and Victory Native on react-native-svg.' },
      { layer: 'State', detail: 'Zustand stores, with Realm caching widgets, profiles and approvals offline.' },
      { layer: 'Network', detail: 'Axios clients for two backend API generations, with JWT refresh that queues and retries requests on 401.' },
      { layer: 'Notifications', detail: 'Firebase Cloud Messaging + Notifee, deep-linking into the approval whether the app is open, in the background or closed.' },
      { layer: 'Quality', detail: 'Firebase Crashlytics with a global JS error handler, and Firebase Analytics.' },
    ],
    playStore: 'Get it on Google Play',
    back: 'All work',
  },
  id: {
    eyebrow: 'Studi kasus · React Native',
    title: 'Business Dashboard',
    intro: 'Dashboard mobile untuk pemilik usaha di atas ERP cloud. Penjualan, stok, dan keuangan dalam satu layar, plus approval permintaan kasir langsung dari ponsel.',
    facts: [
      { label: 'Peran', value: 'Mobile Developer' },
      { label: 'Platform', value: 'React Native' },
      { label: 'Status', value: 'Tersedia di Play Store' },
    ],
    storyTitle: 'Yang ditangani',
    steps: [
      { media: m('stats'), title: 'Bisnis dalam sekilas', body: 'Omzet, jumlah transaksi, rata-rata transaksi, dan customer aktif untuk cabang dan periode apa pun, dengan produk terlaris, piutang, dan stok tepat di bawahnya.' },
      { media: m('monthly'), title: 'Grafik dari segala sisi', body: 'Omzet per bulan dibanding tahun lalu, per cabang, per channel, dan per salesman. Setiap grafik bisa dibuka layar penuh.' },
      { media: m('settings'), title: 'Dashboard sesuai keinginan', body: 'Geser widget sesuai urutan sendiri, sembunyikan yang tidak perlu, dan filter masing-masing per periode dan cabang.' },
      { media: m('pending'), title: 'Approval dari genggaman', body: 'Saat kasir butuh izin, pemilik menerima push notification lalu menyetujui atau menolak dengan satu ketukan.' },
    ] as Step[],
    demoTitle: 'Coba dashboard-nya',
    demoText: 'Prototype interaktif dari layar aplikasi asli dengan data contoh. Jelajahi widget, lalu setujui permintaan kasir.',
    archTitle: 'Di balik layar',
    arch: [
      { layer: 'UI', detail: 'React Native dengan TypeScript, React Navigation, Reanimated, dan bottom sheet.' },
      { layer: 'Grafik', detail: 'Widget grafik custom dengan D3 dan Victory Native di atas react-native-svg.' },
      { layer: 'State', detail: 'Store Zustand, dengan Realm sebagai cache offline untuk widget, profil, dan approval.' },
      { layer: 'Jaringan', detail: 'Client Axios untuk dua generasi API backend, dengan refresh JWT yang mengantrekan dan mengulang request saat 401.' },
      { layer: 'Notifikasi', detail: 'Firebase Cloud Messaging + Notifee, langsung membuka approval baik saat aplikasi terbuka, di latar, maupun tertutup.' },
      { layer: 'Kualitas', detail: 'Firebase Crashlytics dengan handler error JS global, dan Firebase Analytics.' },
    ],
    playStore: 'Dapatkan di Google Play',
    back: 'Semua karya',
  },
};

// Prototype flow from real screens (demo account), 1080×2400. Hotspots are % of the screen;
// in `npm run dev`, tapping a dead area logs x/y to the console for remapping.
const label = {
  en: {
    stats: 'Business stats', monthly: 'Revenue per month', branch: 'Per branch & channel', salesman: 'Per salesman',
    expand: 'Full-screen widget', filter: 'Filter', settings: 'Arrange widgets', approvals: 'Approvals', pending: 'Cashier request', approved: 'Approved',
    open: 'Open full screen', openFilter: 'Filter', arrange: 'Arrange widgets', approvalTab: 'Approval', home: 'Home', scroll: 'Scroll down',
    top: 'Back to top', back: 'Back', apply: 'Apply', request: 'Open request', approve: 'Approve', reject: 'Reject',
  },
  id: {
    stats: 'Statistik bisnis', monthly: 'Omzet per bulan', branch: 'Per cabang & channel', salesman: 'Per salesman',
    expand: 'Widget layar penuh', filter: 'Filter', settings: 'Atur widget', approvals: 'Approval', pending: 'Permintaan kasir', approved: 'Disetujui',
    open: 'Buka layar penuh', openFilter: 'Filter', arrange: 'Atur widget', approvalTab: 'Approval', home: 'Beranda', scroll: 'Gulir ke bawah',
    top: 'Kembali ke atas', back: 'Kembali', apply: 'Terapkan', request: 'Buka permintaan', approve: 'Setujui', reject: 'Tolak',
  },
};

const homeTab = { x: 0, y: 89.5, w: 50, h: 5.5 };
const approvalTab = { x: 50, y: 89.5, w: 50, h: 5.5 };
const back = { x: 0, y: 3, w: 12, h: 5 };
const apply = { x: 4, y: 87.6, w: 92, h: 5 };

export const protoScreens = (lang: 'en' | 'id'): Screen[] => {
  const l = label[lang];
  return [
    { id: 'stats', title: l.stats, img: m('stats'), hotspots: [
      { x: 77.5, y: 51, w: 6, h: 4, to: 'expand', label: l.open },
      { x: 83.5, y: 51, w: 6, h: 4, to: 'filter', label: l.openFilter },
      { x: 83.5, y: 78, w: 11, h: 5.5, to: 'settings', label: l.arrange },
      { x: 0, y: 58, w: 80, h: 25, to: 'monthly', label: l.scroll },
      { ...approvalTab, to: 'approvals', label: l.approvalTab },
    ] },
    { id: 'monthly', title: l.monthly, img: m('monthly'), hotspots: [
      { x: 0, y: 15, w: 80, h: 70, to: 'branch', label: l.scroll },
      { ...approvalTab, to: 'approvals', label: l.approvalTab },
    ] },
    { id: 'branch', title: l.branch, img: m('branch'), hotspots: [
      { x: 0, y: 15, w: 80, h: 70, to: 'salesman', label: l.scroll },
      { ...approvalTab, to: 'approvals', label: l.approvalTab },
    ] },
    { id: 'salesman', title: l.salesman, img: m('salesman'), hotspots: [
      { x: 0, y: 15, w: 80, h: 70, to: 'stats', label: l.top },
      { ...approvalTab, to: 'approvals', label: l.approvalTab },
    ] },
    { id: 'expand', title: l.expand, img: m('expand'), hotspots: [{ ...back, to: 'stats', label: l.back }] },
    { id: 'filter', title: l.filter, img: m('filter'), hotspots: [{ ...apply, to: 'stats', label: l.apply }] },
    { id: 'settings', title: l.settings, img: m('settings'), hotspots: [
      { ...apply, y: 87.8, to: 'stats', label: l.apply },
      { ...back, to: 'stats', label: l.back },
    ] },
    { id: 'approvals', title: l.approvals, img: m('approvals'), hotspots: [
      { x: 0, y: 16, w: 100, h: 6.5, to: 'pending', label: l.request },
      { ...homeTab, to: 'stats', label: l.home },
    ] },
    { id: 'pending', title: l.pending, img: m('pending'), hotspots: [
      { x: 52, y: 89.3, w: 42, h: 5, to: 'approved', label: l.approve },
      { x: 6, y: 89.3, w: 42, h: 5, to: 'approvals', label: l.reject },
    ] },
    { id: 'approved', title: l.approved, img: m('approved'), hotspots: [{ ...homeTab, to: 'stats', label: l.home }] },
  ];
};
