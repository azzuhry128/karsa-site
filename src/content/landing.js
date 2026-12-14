export const hero = {
  eyebrow: 'Ruang Kreasi Nusantara',
  heading: 'Ideas Make Real',
  body: 'Dari cita rasa Nusantara hingga kreasi custom 3D dan teknologi produksi, KARSA menghadirkan ruang untuk menikmati, menciptakan, dan mewujudkan ide dalam satu ekosistem terpadu.',
  ctas: ['explore', 'startProject'],
  image: {
    src: '/images/hero-latte-lamp.jpg',
    alt: 'Segelas kopi susu di atas meja kayu berdampingan dengan lampu geometris hasil cetak 3D',
    width: 523,
    height: 523,
  },
  watermark: '/brand/watermark-lotus.svg',
};

export const ecosystem = {
  eyebrow: 'Tiga Unit Bisnis',
  heading: 'Ekosistem Kreasi KARSA',
  headingSize: 'md',
  lede: 'Menghubungkan kuliner lokal, manufaktur kustom, dan penyediaan mesin produksi untuk mendukung kreator serta pelaku usaha.',
  cards: [
    {
      id: 'kedai',
      title: 'Kedai TST Nusantara',
      body: 'Rasa lokal dan cerita hangat. Nikmati sajian Teh Susu Telur serta kudapan tradisional dalam suasana kedai yang modern dan nyaman.',
      cta: 'menu',
      image: {
        src: '/images/kedai-tea-bar.jpg',
        alt: 'Lima gelas Teh Susu Telur berjajar di meja bar kayu kedai',
        width: 328,
        height: 280,
      },
    },
    {
      id: 'studio',
      title: 'Karsa 3D Studio',
      body: 'Ubah gagasan menjadi objek fisik. Kami melayani cetak 3D kustom, pembuatan prototipe presisi, merchandise, dan pelatihan teknis.',
      cta: 'studio3d',
      image: {
        src: '/images/studio-cnc-part.jpg',
        alt: 'Mata bor mesin CNC mengerjakan bagian berwarna krem',
        width: 328,
        height: 280,
      },
    },
    {
      id: 'mesin',
      title: 'Mesin & perlengkapan',
      body: 'Dukungan perangkat keras bagi bisnis kreatif. Menyediakan printer 3D, mesin laser, UV DTF, suku cadang, dan bahan berkualitas.',
      cta: 'machines',
      image: {
        src: '/images/mesin-printer.jpg',
        alt: 'Printer 3D industri hijau dengan rak gulungan filamen di belakangnya',
        width: 328,
        height: 280,
      },
    },
  ],
};

export const features = {
  eyebrow: 'Interaksi Terpadu',
  heading: 'Satu Tempat Banyak Kemungkinan',
  rows: [
    {
      id: 'kedai',
      label: 'Dari kedai ke Studio',
      heading: 'Diskusi Santai Sambil Menikmati TST',
      body: 'Pengunjung dapat menikmati segelas Teh Susu Telur hangat sembari mendiskusikan sketsa awal produk atau kebutuhan cetak kustom bersama tim ahli kami di area kedai.',
      cta: 'visitCafe',
      image: {
        src: '/images/kedai-diskusi.jpg',
        alt: 'Dua orang berdiskusi di meja kayu dengan sketsa produk dan teh',
        width: 568,
        height: 476,
      },
    },
    {
      id: 'studio',
      label: 'Edukasi & Produksi',
      heading: 'Pembelajaran Hingga Pengadaan Mesin',
      body: 'Pelajari teknik cetak melalui workshop interaktif, lalu kembangkan kapasitas produksi mandiri usaha Anda dengan dukungan mesin skala industri yang andal.',
      cta: 'consult',
      image: {
        src: '/images/workshop-printers.jpg',
        alt: 'Peserta workshop mengamati printer 3D yang sedang mencetak',
        width: 568,
        height: 476,
      },
    },
  ],
};

const portfolioSource = {
  tea: {
    src: '/images/kedai-tea-bar.jpg',
    alt: 'Lima gelas Teh Susu Telur berjajar di meja bar kayu kedai',
    width: 328,
    height: 280,
  },
  cnc: {
    src: '/images/studio-cnc-part.jpg',
    alt: 'Mata bor mesin CNC mengerjakan bagian berwarna krem',
    width: 328,
    height: 280,
  },
  printer: {
    src: '/images/mesin-printer.jpg',
    alt: 'Printer 3D industri hijau dengan rak gulungan filamen di belakangnya',
    width: 328,
    height: 280,
  },
};

export const portfolio = {
  eyebrow: 'Portofolio',
  heading: 'Dibuat di Karsa',
  lede: 'Ragam produk custom, merchandise korporat, dan prototipe presisi yang diwujudkan melalui fasilitas studio kami.',
  tiles: [
    portfolioSource.tea,
    portfolioSource.cnc,
    portfolioSource.printer,
    portfolioSource.tea,
    portfolioSource.cnc,
    portfolioSource.printer,
  ],
};

export const cta = {
  segments: [
    { text: 'Wujudkan Ide ', tone: 'light' },
    { text: 'Anda', tone: 'accent' },
    { text: ' Bersama ', tone: 'light' },
    { text: 'KARSA', tone: 'accent' },
  ],
  ctas: ['contact'],
  socials: ['whatsapp', 'instagram', 'tiktok'],
};

export const marquee = {
  text: 'IDEAS MADE REAL',
  repeat: 6,
};
