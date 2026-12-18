/**
 * Main navigation tree. Paths mirror the current sentinel-vision.com URLs so that
 * pages can be migrated one by one without breaking links.
 */
export interface NavItem {
  label: string;
  href?: string;
  badge?: 'new';
  children?: NavItem[];
}

export const mainNav: NavItem[] = [
  {
    label: 'Solutions',
    href: '/solutions/',
    children: [
      {
        label: 'Products',
        href: '/solutions/products/',
        children: [
          { label: 'EyePick3D', href: '/project/eyepick3d/' },
          { label: '3D Laser Scan', href: '/project/3d-laser-scan/' },
          { label: 'Poka Yoke', href: '/project/poka-yoke/' },
          { label: 'Smart Line', href: '/project/smart-line/' },
          { label: 'Bead Inspection', href: '/project/bead-inspection/' },
        ],
      },
      {
        label: 'Applications',
        href: '/solutions/applications/',
        children: [
          { label: 'OCR & Datamatrix', href: '/project/ocr-datamatrix/' },
          { label: 'Bin Picking', href: '/project/bin-picking/' },
          { label: '360º View Inspection', href: '/project/360-view-inspection/' },
          { label: 'Robot Guidance', href: '/project/robot-guidance/' },
          { label: 'Connector Inspection', href: '/project/connector-inspection/' },
        ],
      },
      {
        label: 'Technology',
        href: '/solutions/technology/',
        children: [
          { label: 'Presence & Absence', href: '/project/presence-absence/' },
          { label: 'Deflectometry', href: '/project/deflectometry/' },
        ],
      },
      {
        label: 'Equipments',
        href: '/solutions/equipamentos/',
        children: [{ label: 'Vision Edge', href: '/project/vision-edge/' }],
      },
      {
        label: 'Cognex',
        href: '/solutions/cognex-equipments/',
        badge: 'new',
        children: [
          { label: 'In-Sight 2800 Series', href: '/project/in-sight-2800-series-2/' },
          { label: 'In-Sight 3800 Series', href: '/project/in-sight-3800-series/' },
          { label: 'In-Sight 7000 Series', href: '/project/in-sight-7000-series-2/' },
          { label: 'In-Sight 8900 Series', href: '/project/in-sight-8900-series-3/' },
          { label: 'In-Sight 9000 Series', href: '/project/in-sight-9000-series/' },
          { label: 'In-Sight 3D L38', href: '/project/in-sight-3d-l38/' },
          { label: '3D Area Scanning', href: '/project/3d-area-scanning/' },
          { label: 'DataMan 380', href: '/project/dataman-380/' },
          { label: 'DataMan 8700 Series', href: '/project/dataman-8700-series/' },
          { label: 'Dummy Cameras', href: '/project/dummy-cameras/' },
        ],
      },
      {
        label: 'Humanoids',
        href: '/solutions/humanoids/',
        badge: 'new',
        children: [
          { label: 'Mobile Humanoids', href: '/solutions/humanoids/mobile-humanoids/' },
          { label: 'Fixed Humanoids', href: '/solutions/humanoids/fixed-humanoids/' },
        ],
      },
    ],
  },
  {
    label: 'Software',
    href: '/software/',
    children: [
      { label: 'Vision Core', href: '/project/vision-core/' },
      { label: 'KAI Maker', href: '/project/kai-maker/' },
      { label: 'GUI Builder', href: '/project/gui-builder/' },
      { label: 'HMI Statistics', href: '/project/hmi-statistics/' },
    ],
  },
  {
    label: 'Projects',
    children: [{ label: 'EyePick3D', href: '/project/eyepick3d/', badge: 'new' }],
  },
  {
    label: 'Industry',
    href: '/industries/',
    children: [
      { label: 'Automotive', href: '/project/automotive/' },
      { label: 'Industrial Machinery', href: '/project/industrial-machinery/' },
      { label: 'Plastics', href: '/project/plastics/' },
      { label: 'Metalworking', href: '/project/metalworking/' },
      { label: 'Cork', href: '/project/cork/' },
      { label: 'Pharmaceutical & Medical Devices', href: '/project/pharmaceutical-medical-devices/' },
      { label: 'Food and Beverages', href: '/project/food-beverages/' },
      { label: 'Ceramics', href: '/project/ceramics/' },
      { label: 'Cosmetics & Personal Care', href: '/project/cosmetics-personal-care/' },
      { label: 'Electronics', href: '/project/electronics/' },
    ],
  },
  {
    label: 'About',
    children: [
      { label: 'Company', href: '/about-sentinel-vision/' },
      { label: 'Blog', href: '/blog-artificial-vision/' },
      { label: 'Projects & ID', href: '/projectos-id/' },
    ],
  },
  { label: 'Contacts', href: '/contacts/' },
];

export const contact = {
  phones: [
    { country: 'Portugal', display: '+351 253 412 219', tel: '+351253412219', landlineNote: true },
    { country: 'Spain', display: '+34 931 659 400', tel: '+34931659400', landlineNote: false },
  ],
  social: [
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/sentinelvision' },
    { name: 'YouTube', href: 'https://www.youtube.com/channel/UCWFCPNcdoeCemEqJaHKRufQ' },
    { name: 'WhatsApp', href: 'https://wa.me/351969442302' },
  ],
} as const;

export const legalLinks = [
  { key: 'footer.privacy', href: '/privacy-policy/' },
  { key: 'footer.cookies', href: '/cookies-policy/' },
  { key: 'footer.complaints', href: 'https://www.livroreclamacoes.pt/INICIO/', external: true },
  { key: 'footer.quality', href: '/docs/quality-policy.pdf', external: true },
  { key: 'footer.suppliers', href: '/suppliers/' },
] as const;
