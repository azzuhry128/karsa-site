const PLACEHOLDER = 'PLACEHOLDER';

const resolve = (key, value) => {
  if (value.includes(PLACEHOLDER)) {
    console.warn(`[links] "${key}" still holds a placeholder URL: ${value}`);
  }
  return value;
};

export const links = {
  store: resolve('store', 'https://store.karsa.id/PLACEHOLDER'),
  whatsapp: resolve('whatsapp', 'https://wa.me/62PLACEHOLDER'),
  instagram: resolve('instagram', 'https://instagram.com/PLACEHOLDER'),
  tiktok: resolve('tiktok', 'https://tiktok.com/@PLACEHOLDER'),
};

export const nav = [
  {
    id: 'studio',
    label: 'Karsa 3D studio',
    icon: 'cube',
    href: '#studio',
    intent: '/studio',
    fallback: '#studio',
  },
  {
    id: 'kedai',
    label: 'TST Nusantara',
    icon: 'cup',
    href: '#kedai',
    intent: '/kedai',
    fallback: '#kedai',
  },
  {
    id: 'kontak',
    label: 'Kontak Kami',
    icon: 'phone',
    href: '#kontak',
    intent: '/kontak',
    fallback: '#kontak',
  },
  {
    id: 'store',
    label: 'Store',
    icon: 'cart',
    href: links.store,
    external: true,
  },
];

export const ctas = {
  explore: { label: 'Jelajahi Karsa', href: '#ekosistem' },
  startProject: { label: 'Mulai Projek', href: '#kontak' },
  menu: { label: 'Jelajahi Menu', href: '#kedai', intent: '/kedai/menu' },
  studio3d: { label: 'Mulai Projek 3D', href: '#studio', intent: '/studio/proyek' },
  machines: { label: 'Lihat Mesin', href: '#studio', intent: '/mesin' },
  visitCafe: { label: 'Kunjungi Kedai', href: '#kedai', intent: '/kedai' },
  consult: { label: 'Konsultasi Mesin', href: '#kontak', intent: '/mesin/konsultasi' },
  contact: { label: 'Hubungi Kami', href: links.whatsapp, external: true },
};

export const socials = [
  { id: 'whatsapp', label: 'WhatsApp', icon: 'whatsapp', href: links.whatsapp },
  { id: 'instagram', label: 'Instagram', icon: 'instagram', href: links.instagram },
  { id: 'tiktok', label: 'TikTok', icon: 'tiktok', href: links.tiktok },
];
