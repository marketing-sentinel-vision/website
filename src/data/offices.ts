/** Offices, shown on About (“Where are we?”) and Contacts. Copy from sentinel-vision.com/contacts/. */
export interface Office {
  name: string;
  role: string;
  company?: string;
  address: string[];
  phone: { display: string; tel: string; note?: string };
  emails: { label: string; address: string }[];
  map: string;
}

export const offices: Office[] = [
  {
    name: 'Portugal',
    role: 'Technical Center',
    company: 'Sentinelconcept, Lda',
    address: ['Edifício Fábrica Asa, Estrada Nacional 105, nº247', 'Rua de Covas, Piso 1, Sala J1.3', '4835-164 Guimarães'],
    phone: { display: '+351 253 412 219', tel: '+351253412219', note: '(National Landline Call)' },
    emails: [
      { label: 'General Contact', address: 'sentinel@sentinel-vision.com' },
      { label: 'Sales Dept.', address: 'sales@sentinel-vision.com' },
      { label: 'Technical Dept.', address: 'support@sentinel-vision.com' },
    ],
    map: 'https://maps.app.goo.gl/HM8YoEDAtpDLcUiU7',
  },
  {
    name: 'Spain',
    role: 'Main Headquarters',
    company: 'Sentinel Concept Group, SL',
    address: ['Avenida Electricitat 19, 5è 2a', 'Rubí, Barcelona 08191, España'],
    phone: { display: '+34 931 659 400', tel: '+34931659400' },
    emails: [
      { label: 'General Contact', address: 'sentinel.es@sentinel-vision.com' },
      { label: 'Sales Dept.', address: 'sales.es@sentinel-vision.com' },
    ],
    map: 'https://maps.app.goo.gl/j1ttn3X6f2VWQF3Q9',
  },
  {
    name: 'Euskadi',
    role: 'Sales & Technical Office',
    address: ['Polígono Industrial, Arriaga Kalea, 2', '20870 Elgoibar, Guipúzcoa, España'],
    phone: { display: '+34 617 465 464', tel: '+34617465464' },
    emails: [
      { label: 'General Contact', address: 'sentinel.es@sentinel-vision.com' },
      { label: 'Sales Dept.', address: 'sales.es@sentinel-vision.com' },
    ],
    map: 'https://maps.app.goo.gl/51DTfj2ZtcokfgEn9',
  },
];
