/**
 * Solutions hub and category pages. Copy taken from sentinel-vision.com/solutions/.
 * Detail pages live in src/content/solutions/*.json.
 */
export type CategoryKey = 'products' | 'applications' | 'technology' | 'equipments' | 'cognex' | 'humanoids';

export interface Category {
  key: CategoryKey;
  /** URL path, kept identical to the current site. */
  path: string;
  title: string;
  badge?: 'new';
  /** One-liner for cards on the hub page. */
  summary: string;
  intro: string[];
  seo: { title: string; description: string };
  /** Long-form SEO copy shown below the grid. */
  sections?: { title: string; paragraphs: string[] }[];
  /** Order of sub-groups, if the category groups its items. */
  groups?: string[];
  /** Hand-built pages (not in the solutions collection) listed first in the grid. */
  extras?: { title: string; text: string; href: string; image: ImageMetadata }[];
}

import { humanoids } from '@/data/humanoids';
import eyepick3dImage from '@/assets/solutions/eyepick3d/cell-iso.webp';

export const solutionsHub = {
  title: 'Solutions',
  seo: {
    title: 'Machine Vision Solutions | Sentinel Vision',
    description:
      'Discover machine vision solutions for AI inspection, quality control, industrial automation and smart manufacturing.',
  },
  intro: [
    "Choosing the right Artificial Vision solution involves combining the appropriate technologies, equipment, software, and industrial expertise to meet each application's requirements. Every manufacturing process presents unique challenges, making tailored solutions essential for achieving reliable inspection and automation.",
    "This section provides a complete overview of Artificial Vision solutions, including applications, technologies, equipment, cameras, lighting systems, optics, software, and integrated inspection systems. You'll also find expert articles explaining how different components work together to deliver efficient quality control and intelligent automation.",
    "Whether you're starting a new project or looking to optimize an existing production line, these resources will help you better understand the possibilities offered by modern machine vision systems and industrial imaging technologies.",
  ],
  sections: [
    {
      title: 'Automated Quality Control with Machine Vision',
      paragraphs: [
        'Machine vision enables automated inspections directly on the production line, analysing products and components quickly, consistently and without contact. Depending on the application, the system can verify dimensions, surfaces, the presence or absence of components, positioning, assembly, codes, characters and other criteria essential for quality control.',
        'When a non-conformity is detected, the system can automatically communicate with other equipment on the production line to reject the part, generate an alert or record the inspection result. This capability helps reduce dependence on manual inspection while maintaining consistent quality criteria throughout production.',
      ],
    },
    {
      title: 'Integration with Industrial Processes and Systems',
      paragraphs: [
        'A machine vision solution does not operate in isolation. It can be integrated with PLCs, robots, automation systems and other equipment already installed on the production line, allowing inspection results to be used immediately within the production process.',
        'The data collected can also contribute to production traceability and analysis, helping teams identify patterns, monitor quality and detect opportunities for improvement. In this way, machine vision becomes not only an inspection tool, but also a valuable source of information for more efficient and controlled industrial processes.',
      ],
    },
  ],
};

export const categories: Category[] = [
  {
    key: 'products',
    path: '/solutions/products/',
    title: 'Products',
    summary: 'Complete systems: EyePick3D flexible 3D picking, 3D Laser Scan, Poka Yoke, Smart Line and Bead Inspection.',
    intro: solutionsHub.intro,
    extras: [
      {
        title: 'EyePick3D',
        text: 'Flexible 3D picking: any part, any pose, no code. A turnkey cell or a software licence for integrators.',
        href: '/project/eyepick3d/',
        image: eyepick3dImage,
      },
    ],
    seo: {
      title: 'Machine Vision Products | Sentinel Vision',
      description:
        'Discover machine vision products for AI inspection, quality control, industrial automation and smart manufacturing.',
    },
  },
  {
    key: 'applications',
    path: '/solutions/applications/',
    title: 'Applications',
    summary: 'OCR & Datamatrix, bin picking, 360º inspection, robot guidance and connector inspection.',
    intro: [
      "From OCR and datamatrix reading to bin picking, robot guidance and connector inspection — see how Sentinel Vision's applications solve real inspection challenges across industries.",
    ],
    seo: {
      title: 'Machine Vision Applications | Sentinel Vision',
      description:
        'Explore machine vision applications for quality inspection, AI automation and industrial manufacturing.',
    },
    sections: [
      {
        title: 'Machine Vision Applications for Smarter Industrial Processes',
        paragraphs: [
          'Machine vision applications bring automated visual analysis directly into industrial production, allowing manufacturers to perform inspection, identification, positioning and handling tasks with speed and consistency. By combining industrial cameras, optics, lighting, image processing and artificial intelligence, these systems can analyse components in real time and provide reliable information for quality control and automation.',
          'The technology can be adapted to very different production challenges. OCR and Datamatrix systems support automatic identification and traceability, while 360° inspection provides broader visual coverage of components with complex geometries. Vision can also determine the position and orientation of parts, providing robots with the information required for applications such as Bin Picking and Robot Guidance. For assembly processes, dedicated inspection systems can verify connectors, components and other critical features before products continue through production.',
          'These applications can operate as independent inspection stations or be integrated directly into automated production lines. Communication with robots, PLCs and other industrial systems allows inspection results to trigger immediate actions, such as rejecting a defective component, guiding a robot or recording production data. By applying machine vision to specific manufacturing tasks, companies can strengthen quality control, improve traceability, reduce repetitive manual inspections and create more efficient and reliable production processes.',
        ],
      },
    ],
  },
  {
    key: 'technology',
    path: '/solutions/technology/',
    title: 'Technology',
    summary: 'Deflectometry and presence & absence verification for what standard inspection misses.',
    intro: [
      "Advanced machine vision technologies from Sentinel Vision, including deflectometry and automated presence & absence verification, built to detect what standard inspection can't.",
    ],
    seo: {
      title: 'Machine Vision Technology | Sentinel Vision',
      description:
        'Discover machine vision technology for AI inspection, quality control, industrial automation and smart manufacturing.',
    },
  },
  {
    key: 'equipments',
    path: '/solutions/equipamentos/',
    title: 'Equipments',
    summary: 'Vision Edge: a compact, standard vision cabinet ready for the production line.',
    intro: [
      "Discover Sentinel Vision's machine vision equipment, Smart Camera and Vision Edge, designed for reliable, real-time quality inspection on the production line.",
    ],
    seo: {
      title: 'Artificial Vision Equipments | Sentinel Vision',
      description:
        'Discover machine vision equipment for AI-powered inspection, quality control, and industrial automation.',
    },
  },
  {
    key: 'cognex',
    path: '/solutions/cognex-equipments/',
    title: 'Cognex',
    badge: 'new',
    summary: 'In-Sight smart cameras, 3D vision and DataMan readers from our technology collaborator.',
    intro: [
      'Discover Cognex machine vision solutions, our technology collaborator for Smart Cameras, designed for reliable, real-time quality inspection directly on the production line.',
    ],
    seo: {
      title: 'Cognex Artificial Vision Equipments | Sentinel Vision',
      description:
        'Discover machine vision solutions for AI-powered inspection, quality control and industrial automation.',
    },
    groups: ['2D Vision', '3D Vision', 'Readers', 'Accessories'],
  },
  {
    key: 'humanoids',
    path: '/solutions/humanoids/',
    title: 'Humanoids',
    badge: 'new',
    summary: 'Turnkey humanoid integration: any manufacturer, your process, a single point of responsibility.',
    // The page itself is src/pages/solutions/humanoids.astro (copy in src/data/humanoids.ts).
    intro: [humanoids.hero.intro],
    seo: humanoids.seo,
  },
];

export const categoryByKey = Object.fromEntries(categories.map((c) => [c.key, c])) as Record<CategoryKey, Category>;
