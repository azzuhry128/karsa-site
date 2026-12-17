export const links = {
  linktree: 'https://linktr.ee/karyarasainovasi',
  driveMenu: 'https://drive.google.com/drive/folders/1wGgPaH8Zihro-6TpB_uq_cUdyk3szbbu?usp=sharing',
  // 0.1.5: intentionally the same folder as driveMenu — a temporary test link until separate
  // menu and pricelist documents are supplied.
  drivePricelist:
    'https://drive.google.com/drive/folders/1wGgPaH8Zihro-6TpB_uq_cUdyk3szbbu?usp=sharing',
};

export const nav = [
  {
    id: 'studio',
    label: 'Karsa 3D studio',
    icon: 'cube',
    href: links.drivePricelist,
    external: true,
  },
  {
    id: 'kedai',
    label: 'Karsa Cafe',
    icon: 'cup',
    href: links.driveMenu,
    external: true,
  },
  {
    id: 'kontak',
    label: 'Kontak Kami',
    icon: 'phone',
    href: links.linktree,
    external: true,
  },
  {
    id: 'store',
    label: 'Store',
    icon: 'cart',
    href: '/store',
  },
];

export const ctas = {
  contact: { label: 'Hubungi Kami', href: links.linktree, external: true },
};
