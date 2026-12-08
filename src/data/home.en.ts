/**
 * Homepage content (English). Copy is taken verbatim from sentinel-vision.com.
 * To translate, duplicate this file as home.pt.ts / home.es.ts with the same shape.
 */
import type { ImageMetadata } from 'astro';

import hero from '@/assets/images/home/hero.png';
import visionCoreScreens from '@/assets/images/home/vision-core-screens.png';
import kaiMakerScreens from '@/assets/images/home/kai-maker-screens.png';
import visionCoreLogo from '@/assets/images/home/vision-core-logo.png';
import kaiMakerLogo from '@/assets/images/home/kai-maker-logo.png';
import aiPoster from '@/assets/images/home/kai-maker-vision-core-poster.jpg';
import customSolutions from '@/assets/images/home/custom-solutions.png';
import customProjects from '@/assets/images/home/custom-projects.png';
import humanoids from '@/assets/images/home/humanoids.png';

import coficab from '@/assets/images/customers/coficab.png';
import forvia from '@/assets/images/customers/forvia.png';
import hfa from '@/assets/images/customers/hfa.png';
import amorim from '@/assets/images/customers/amorim.png';
import continental from '@/assets/images/customers/continental.png';
import simoldes from '@/assets/images/customers/simoldes.png';
import borgwarner from '@/assets/images/customers/borgwarner.png';
import autajon from '@/assets/images/customers/autajon.png';
import forminsa from '@/assets/images/customers/forminsa.png';
import hilbo from '@/assets/images/customers/hilbo.png';
import capsussol from '@/assets/images/customers/capsussol.jpg';
import aumovio from '@/assets/images/customers/aumovio.png';
import amkor from '@/assets/images/customers/amkor.png';
import snop from '@/assets/images/customers/snop.jpg';
import exide from '@/assets/images/customers/exide.png';

import app3dLaser from '@/assets/images/applications/3d-laser-scan.png';
import appOcr from '@/assets/images/applications/ocr-codes.png';
import appBead from '@/assets/images/applications/bead-inspection.png';
import appBottle from '@/assets/images/applications/bottle-inspection.png';
import appSurface from '@/assets/images/applications/surface-inspection.png';
import appAi from '@/assets/images/applications/ai-classification.png';

import tech2d from '@/assets/images/technologies/area-linear-2d.png';
import techLinear3d from '@/assets/images/technologies/linear-3d.png';
import techSnapshot from '@/assets/images/technologies/snapshot-3d.png';
import techThermal from '@/assets/images/technologies/thermal.png';
import techHyper from '@/assets/images/technologies/hyperspectral.png';
import techTof from '@/assets/images/technologies/3d-tof.png';

import indAutomotive from '@/assets/images/industries/automotive.png';
import indMachinery from '@/assets/images/industries/industrial-machinery.png';
import indPlastics from '@/assets/images/industries/plastics.png';
import indMetal from '@/assets/images/industries/metalworking.png';
import indCork from '@/assets/images/industries/cork.png';
import indPharma from '@/assets/images/industries/pharma-medical.png';
import indFood from '@/assets/images/industries/food-beverage.png';
import indCeramics from '@/assets/images/industries/ceramics.png';
import indCosmetics from '@/assets/images/industries/cosmetics.png';
import indElectronics from '@/assets/images/industries/electronics.png';

import cognex from '@/assets/images/partners/cognex.jpg';
import mvtec from '@/assets/images/partners/mvtec.png';
import stemmer from '@/assets/images/partners/stemmer.png';

export interface Tile {
  title: string;
  image: ImageMetadata;
  href?: string;
}

export type Point = [number, number];

export interface Hotspot {
  label: string;
  href: string;
  marker: Point;
  areas: Point[][];
}

export interface SplitSection {
  title: string;
  paragraphs: string[];
  cta: { label: string; href: string };
  image: ImageMetadata;
  imageAlt: string;
}

export const home = {
  meta: {
    title: 'Industrial Machine Vision Solutions | Sentinel Vision',
    description:
      'Discover industrial machine vision solutions from Sentinel Vision for AI inspection, automation, robotics and smart manufacturing.',
  },

  hero: {
    eyebrow: 'Vision Solutions for the Industrial System',
    title: '2D, 3D and AI inspection systems designed, integrated and deployed for real production environments.',
    cta: { label: 'Learn More', href: '/contacts/' },
    image: hero,
    imageAlt: 'Sentinel Vision inspection cell with a humanoid robot, vision cameras and operator HMI',
    /**
     * Clickable regions on the hero image. Coordinates are pixels of the
     * source image (1672×941); the component converts them to percentages.
     */
    hotspots: [
      {
        label: 'Vision Edge',
        href: '/project/vision-edge/',
        marker: [128, 268],
        areas: [[[18, 195], [238, 195], [238, 805], [18, 805]]],
      },
      {
        label: 'Smart Line',
        href: '/project/smart-line/',
        marker: [600, 590],
        areas: [
          [[338, 100], [842, 100], [842, 298], [742, 312], [742, 425], [866, 425], [866, 740], [212, 740], [212, 425], [338, 405]],
          [[996, 378], [1250, 378], [1250, 695], [996, 695]],
        ],
      },
      {
        label: 'Humanoids',
        href: '/contacts/',
        marker: [938, 245],
        areas: [[[842, 128], [996, 128], [996, 735], [866, 735], [866, 425], [742, 425], [742, 312], [842, 298]]],
      },
      {
        label: '3D Laser Scan',
        href: '/project/3d-laser-scan/',
        marker: [1478, 395],
        areas: [[[1252, 88], [1545, 88], [1545, 290], [1655, 460], [1655, 785], [1236, 785], [1236, 470]]],
      },
    ] satisfies Hotspot[],
  },

  software: {
    title: 'Our Software Tools',
    products: [
      {
        name: 'Vision Core',
        logo: visionCoreLogo,
        image: visionCoreScreens,
        imageAlt: 'Vision Core software interface with 3D inspection view',
        description:
          'Sentinel software is a high-performance tool for artificial vision solutions, with a strong focus on solving problems in production processes. Save time implementing new processes and raise the quality level of your products.',
        cta: { label: 'Learn More', href: '/project/vision-core/' },
      },
      {
        name: 'KAI Maker',
        logo: kaiMakerLogo,
        image: kaiMakerScreens,
        imageAlt: 'KAI Maker interface showing AI model heatmaps and image datasets',
        description:
          'KAI Maker is SENTINEL Vision’s AI platform for creating and improving machine vision models using real production data. It helps manage images, train models and adapt inspections to new products or defects, making industrial quality control faster, more flexible and more reliable.',
        cta: { label: 'Learn More', href: '/project/kai-maker/' },
      },
    ],
  },

  ai: {
    title: 'Artificial Intelligence Solutions',
    cta: { label: 'Learn More', href: '/project/kai-maker/' },
    video: '/videos/kai-maker-vision-core.mp4',
    poster: aiPoster,
  },

  customers: {
    title: 'Customers',
    logos: [
      { name: 'Coficab', image: coficab },
      { name: 'Forvia', image: forvia },
      { name: 'HFA', image: hfa },
      { name: 'Amorim', image: amorim },
      { name: 'Continental', image: continental },
      { name: 'Simoldes', image: simoldes },
      { name: 'BorgWarner', image: borgwarner },
      { name: 'Autajon', image: autajon },
      { name: 'Forminsa', image: forminsa },
      { name: 'Hilbo', image: hilbo },
      { name: 'Capsussol', image: capsussol },
      { name: 'Aumovio', image: aumovio },
      { name: 'Amkor', image: amkor },
      { name: 'SNOP', image: snop },
      { name: 'Exide', image: exide },
    ],
  },

  applications: {
    title: 'Applications',
    items: [
      { title: '3D Laser Scan', image: app3dLaser },
      { title: 'OCR & 1D/2D Codes', image: appOcr },
      { title: 'Bead Inspection', image: appBead },
      { title: 'Bottle Inspection', image: appBottle },
      { title: 'Surface Inspection', image: appSurface },
      { title: 'AI Classification', image: appAi },
    ] satisfies Tile[],
  },

  technologies: {
    title: 'Technologies',
    items: [
      { title: 'Area/Linear 2D', image: tech2d },
      { title: 'Linear 3D', image: techLinear3d },
      { title: 'Snapshot 3D', image: techSnapshot },
      { title: 'Thermal', image: techThermal },
      { title: 'Hyperspectral', image: techHyper },
      { title: '3D Time of Light', image: techTof },
    ] satisfies Tile[],
  },

  customSolutions: {
    title: 'Custom Machine Vision Solutions',
    paragraphs: [
      'Sentinel develops standardized, robust, and configurable machine vision solutions, prepared to meet the most common industrial challenges with precision and reliability.',
      "We combine quality hardware with software tested in a production environment, creating open systems that can be integrated with other factory peripherals and instructed by the customer's maintenance teams.",
      'The result is industrial solutions that are faster to implement, faster to evolve, and capable of collecting relevant data for fact-based decisions.',
    ],
    cta: { label: 'Learn More', href: '/contacts/' },
    image: customSolutions,
    imageAlt: 'Sentinel custom inspection machine',
  } satisfies SplitSection,

  customProjects: {
    title: 'Custom-Made Projects',
    paragraphs: [
      'Sentinel develops customized machine vision projects to meet industrial challenges with defined technical requirements, terms of reference, or specific inspection, measurement, validation, and guidance needs.',
      "We integrate vision systems into new or existing production lines, adapting to the client's technical standards and ensuring communication with robots, PLCs, MES, and other industrial equipment from different brands.",
      'Each project is developed to integrate into the production process and meet the technical, operational, and quality requirements of each factory.',
    ],
    cta: { label: 'Learn More', href: '/contacts/' },
    image: customProjects,
    imageAlt: 'Machine vision inspecting pharmaceutical blister packs with pass and fail results',
  } satisfies SplitSection,

  future: {
    title: 'The Future Starts Here',
    paragraphs: [
      'Sentinel is betting on future solutions that complement its current offering in artificial vision, automation, and industrial quality control.',
      'Humanoids allow for the automation of existing processes without profound mechanical changes to production lines, adapting to industrial environments designed for people.',
      'Sentinel positions itself at the last mile of humanoid implementation on the factory floor, integrating external vision systems to guide tasks, increase accuracy, and control product or process quality.',
    ],
    cta: { label: 'Learn More', href: '/contacts/' },
    image: humanoids,
    imageAlt: 'Humanoid robots working on a factory floor with Sentinel vision systems',
  } satisfies SplitSection,

  industries: {
    title: 'Industries',
    items: [
      { title: 'Automotive', text: 'Smart inspection for automotive manufacturing.', icon: indAutomotive, href: '/project/automotive/' },
      { title: 'Industrial Machinery', text: 'Precision monitoring for industrial systems.', icon: indMachinery, href: '/project/industrial-machinery/' },
      { title: 'Plastics', text: 'Advanced quality control for plastics.', icon: indPlastics, href: '/project/plastics/' },
      { title: 'Metalworking', text: 'Accurate inspection of metal parts.', icon: indMetal, href: '/project/metalworking/' },
      { title: 'Cork', text: 'Automated quality control for cork.', icon: indCork, href: '/project/cork/' },
      { title: 'Pharmaceutical & Medical Devices', text: 'Precision inspection for regulated industries.', icon: indPharma, href: '/project/pharmaceutical-medical-devices/' },
      { title: 'Food & Beverage', text: 'Reliable inspection for food production.', icon: indFood, href: '/project/food-beverages/' },
      { title: 'Ceramics', text: 'Quality control for ceramic manufacturing.', icon: indCeramics, href: '/project/ceramics/' },
      { title: 'Cosmetics & Personal Care', text: 'Inspection systems for consumer products.', icon: indCosmetics, href: '/project/cosmetics-personal-care/' },
      { title: 'Electronics', text: 'High-precision control for electronics.', icon: indElectronics, href: '/project/electronics/' },
    ],
  },

  contact: {
    title: 'Contact Us',
    countries: ['Portugal', 'Spain', 'China', 'France', 'Germany', 'United Kingdom', 'United States', 'Other'],
  },

  testimonials: [
    { quote: "Sentinel's Bead Inspection solution ensures high quality control during dispensing, without extra time.", author: 'Project Manager, Visteon' },
    { quote: 'Sentinel has done tireless work and guarantees the quality of the product, which would not have been possible with any other solution.', author: 'Project Manager, Borgwarner' },
    { quote: 'Sentinel offers reliability, skill, and quality in its services and products.', author: 'Project Manager, Continental' },
    { quote: 'The application is well designed and the technical support from Sentinel was impeccable.', author: 'Project Manager, Microplásticos' },
    { quote: 'A robust and well-built machine, with effective detection and intuitive software that allows for the collection of useful and flexible information.', author: 'Project Manager, Simoldes' },
    { quote: "It's a privilege to work with Sentinel, a talented, dedicated, and focused team. Congratulations on the excellent work.", author: 'Project Manager, Simoldes' },
  ],

  partners: {
    title: 'Partners',
    logos: [
      { name: 'Cognex', image: cognex },
      { name: 'MVTec', image: mvtec },
      { name: 'Stemmer Imaging', image: stemmer },
    ],
  },
};

export type HomeContent = typeof home;
