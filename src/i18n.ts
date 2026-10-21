export type Lang = 'en' | 'id';

// TODO: fill before launch
export const contact = {
  email: 'hello@ilhamfebrianar.dev',
  linkedin: 'https://www.linkedin.com/in/ilhamfebrianar',
  whatsapp: '62881026054906', // international format, no "+" or spaces
};

export const t = {
  en: {
    meta: {
      title: 'Ilham Febrian Arwansyah, Software Engineer',
      description: 'Software engineer building production POS and business apps across mobile, web and backend.',
    },
    nav: { work: 'Work', about: 'About', contact: 'Contact' },
    hero: {
      role: 'Software Engineer',
      hello: 'Hello',
      iam: "I'm ",
      tagline: "I don't stop at one platform. I ship the whole product.",
      cta: 'See my work',
      secondary: 'Get in touch',
    },
    work: {
      title: 'Selected work',
      sub: 'Products I shipped to production.',
      soon: 'Case study coming soon',
      view: 'View case study',
      also: 'Also worked on',
    },
    about: {
      title: 'About',
      bio: [
        "I'm a software engineer with 4+ years building production business software at Bits Miliartha.",
        "I've shipped five Android POS, ordering and inventory apps to the Play Store, plus a React Native dashboard.",
        "I'm open to software engineering roles and freelance projects, across mobile, web or backend.",
      ],
      badge: 'Open to full-time & freelance',
      experience: 'Experience',
      education: 'Education',
      stack: 'Stack',
      daily: 'Daily',
      comfortable: 'Comfortable',
      jobs: [
        {
          role: 'Mobile Developer',
          org: 'Bits Miliartha',
          period: 'Jun 2022 — Present',
          note: 'Shipped 5 Android POS & business apps on Play Store and a React Native dashboard.',
        },
      ],
      schools: [
        { degree: 'Bachelor of Computer Science (S.Kom), Informatics', org: 'BINUS University · Extension program', period: '2026 — Present' },
        { degree: 'Associate Degree (A.Md.Kom), Informatics Management', org: 'Politeknik Negeri Malang', period: '2018 — 2021' },
      ],
    },
    contact: {
      title: "Let's build something.",
      text: 'Hiring, or have a project in mind? I usually reply within a day.',
      email: 'Email',
      linkedin: 'LinkedIn',
      whatsapp: 'WhatsApp',
      waMessage: 'Hi Ilham, I saw your portfolio and would like to talk.',
    },
    footer: '© {year} Ilham Febrian Arwansyah',
    switchLang: 'Bahasa Indonesia',
  },
  id: {
    meta: {
      title: 'Ilham Febrian Arwansyah, Software Engineer',
      description: 'Software engineer yang membangun aplikasi POS dan bisnis produksi di mobile, web, dan backend.',
    },
    nav: { work: 'Karya', about: 'Tentang', contact: 'Kontak' },
    hero: {
      role: 'Software Engineer',
      hello: 'Hello',
      iam: "I'm ",
      tagline: "I don't stop at one platform. I ship the whole product.",
      cta: 'Lihat karya saya',
      secondary: 'Hubungi saya',
    },
    work: {
      title: 'Karya pilihan',
      sub: 'Produk yang saya rilis ke produksi.',
      soon: 'Studi kasus segera hadir',
      view: 'Lihat studi kasus',
      also: 'Juga mengerjakan',
    },
    about: {
      title: 'Tentang',
      bio: [
        'Saya software engineer dengan pengalaman 4+ tahun membangun software bisnis produksi di Bits Miliartha.',
        'Saya sudah merilis lima aplikasi Android untuk POS, pemesanan, dan inventori di Play Store, plus dashboard React Native.',
        'Saya terbuka untuk posisi software engineering dan proyek freelance, baik mobile, web, maupun backend.',
      ],
      badge: 'Terbuka untuk full-time & freelance',
      experience: 'Pengalaman',
      education: 'Pendidikan',
      stack: 'Stack',
      daily: 'Harian',
      comfortable: 'Familiar',
      jobs: [
        {
          role: 'Mobile Developer',
          org: 'Bits Miliartha',
          period: 'Jun 2022 — Sekarang',
          note: 'Merilis 5 aplikasi Android POS & bisnis di Play Store dan dashboard React Native.',
        },
      ],
      schools: [
        { degree: 'S1 Teknik Informatika (S.Kom)', org: 'BINUS University · Program Ekstensi', period: '2026 — Sekarang' },
        { degree: 'D3 Manajemen Informatika (A.Md.)', org: 'Politeknik Negeri Malang', period: '2018 — 2021' },
      ],
    },
    contact: {
      title: 'Ayo bangun sesuatu.',
      text: 'Sedang merekrut, atau punya proyek? Biasanya saya membalas dalam sehari.',
      email: 'Email',
      linkedin: 'LinkedIn',
      whatsapp: 'WhatsApp',
      waMessage: 'Halo Ilham, saya melihat portofolio Anda dan ingin berdiskusi.',
    },
    footer: '© {year} Ilham Febrian Arwansyah',
    switchLang: 'English',
  },
} as const;

export const stack = {
  daily: ['Kotlin', 'Android Jetpack', 'React Native'],
  comfortable: ['React', 'Node.js', 'Express', 'Astro', 'Tailwind'],
};
