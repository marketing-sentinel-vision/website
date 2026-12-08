/**
 * Co-financed R&D projects (/projectos-id/). Titles from sentinel-vision.com/projectos-id/.
 * `href` points at the project's post, which moves over with the blog; null when the post
 * no longer exists on the live site.
 */
import norte2030 from '@/assets/images/rd/norte2030-rhaq.webp';
import greenauto from '@/assets/images/rd/greenauto.webp';
import hiRev from '@/assets/images/rd/hi-rev.webp';
import vouchers from '@/assets/images/rd/vouchers-verdes-digitais.webp';
import co3so from '@/assets/images/rd/co3so.webp';

export const rdPage = {
  title: 'R&D and Innovation Projects',
  seo: {
    title: 'R&D and Innovation Projects | Sentinel Vision',
    description: 'Co-financed research, development and innovation projects from Sentinel Vision.',
  },
};

export const rdProjects = [
  {
    programme: 'Norte 2030',
    title: 'NORTE2030-FSE+-00952100 – Contratação de RHAQ da Sentinel',
    description: 'Conheça o projeto NORTE2030 RHAQ da Sentinel Vision, focado na contratação de talento e inovação em visão artificial industrial.',
    image: norte2030,
    href: '/pt/projeto-norte2030-rhaq-pt/',
  },
  {
    programme: 'Agenda Green Auto',
    title: 'Agenda GreenAuto – Green Innovation for the Automotive Industry',
    description: 'Discover GreenAuto Schedule, an innovation project driving sustainability and advanced technologies for the automotive industry.',
    image: greenauto,
    href: '/schedule-greenauto/',
  },
  {
    programme: 'Hi Rev Ficha de Projeto',
    title: 'Hi-rEV – Recovery of the Automotive Components Sector',
    description: 'Learn about the Hi-rEV project supporting the recovery and innovation of the automotive components sector through advanced industrial technologies.',
    image: hiRev,
    href: '/hi-rev-automotive-recovery/',
  },
  {
    programme: 'Vouchers Verdes e Digitais',
    title: 'Novo serviço digital de separação de resíduos urbanos, com visão e inteligência artificiais',
    description: null,
    image: vouchers,
    href: null,
  },
  {
    programme: '+CO3SO',
    title: '+CO3SO Emprego Interior (GAL)',
    description: 'Conheça o projeto +CO3SO Inland Employment, dedicado à inovação, emprego e desenvolvimento sustentável do interior.',
    image: co3so,
    href: '/pt/co3so-emprego-interior-gal/',
  },
];
