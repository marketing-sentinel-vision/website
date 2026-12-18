/**
 * Humanoid integration landing (/solutions/humanoids/). Copy translated from
 * "02 Humanoides/Sentinel – Propuesta web Humanoides.pdf" and its mockup.
 *
 * Editorial rule from the proposal: describe what the platform "enables" or "is designed
 * for" — no invented references, figures or certifications.
 *
 * The orchestration platform has no public name yet (options under discussion), so it is
 * referred to generically. Once named, set `platform.name` and it shows up everywhere.
 */
import heroImage from '@/assets/images/home/humanoids.png';
import fixedImage from '@/assets/solutions/fixed-humanoids/block-1.webp';
import mobileImage from '@/assets/solutions/mobile-humanoids/block-1.webp';

export const humanoids = {
  path: '/solutions/humanoids/',
  seo: {
    title: 'Turnkey Humanoid Robot Integration | Sentinel Vision',
    description:
      'Sentinel integrates humanoid robots from any manufacturer into your production line, with machine vision, its own orchestration platform and turnkey commissioning.',
  },
  hero: {
    eyebrow: 'Humanoid integration',
    title: 'Turnkey humanoid integration',
    intro:
      'We turn an off-the-shelf humanoid into a productive operator on your shop floor. Any manufacturer, your process, a single point of responsibility.',
    image: heroImage,
    imageAlt: 'Humanoid robots working at production stations, guided by Sentinel machine vision',
    trust: ['Manufacturer-independent', 'Vision and AI proven in production', 'Own commissioning teams in Spain and Portugal'],
  },

  challenge: {
    eyebrow: 'The challenge',
    title: 'Buying a humanoid is easy. Making it produce is not.',
    intro:
      'A humanoid arrives from the factory without knowing which part to pick, where it is or what to do with it. That is our job.',
    items: [
      { title: 'It arrives not knowing what to do', text: 'It doesn’t recognise your parts or know your process. Everything has to be taught.' },
      { title: 'Each brand, its own software', text: 'There is no standard: every manufacturer has its own tools, language and limits.' },
      { title: 'Nobody answers for the whole', text: 'The manufacturer sells the robot, but doesn’t take responsibility for it working on your line.' },
    ],
  },

  answer: {
    eyebrow: 'Our answer',
    title: 'Everything a humanoid needs to produce, from a single supplier',
    pillars: [
      { title: 'Orchestration platform', text: 'We define, run and supervise the humanoid’s tasks without programming.', link: { label: 'See the platform', href: '#platform' } },
      { title: 'Vision and artificial intelligence', text: 'The humanoid sees, recognises and locates every part with the technology we already use in production.' },
      { title: 'Custom process and hardware', text: 'Grippers, fixtures and accessories designed for your part and your workstation.' },
      { title: 'Integration and service', text: 'Connection to PLC, MES and ERP, commissioning by our own teams and ongoing support.' },
    ],
  },

  platform: {
    name: null as string | null,
    eyebrow: 'The platform',
    title: 'The operating brain of your humanoids',
    subtitle:
      'A low-code platform that sits above any humanoid to tell it what to do, where and when. Without programming.',
    text: 'Humanoids come with legs, arms and hands. Our platform gives them everything else: eyes to see the part, a map to move around the plant, the logic to carry out the task and the connection to your systems.',
    builtOn: 'Built on Vision Core and KAI Maker, our vision and AI tools already proven in production.',
    systems: ['PLC', 'MES', 'ERP', 'Operators'],
    capabilities: [
      { title: 'Perceives', text: 'Detects parts and boxes in 2D and 3D, calculates their exact position and learns to recognise new references with AI.' },
      { title: 'Finds its way', text: 'Builds a map of the plant and moves autonomously between workstations.' },
      { title: 'Acts', text: 'Plans every movement without collisions and chooses the best way to grip each part.' },
      { title: 'Learns', text: 'New tasks are taught by demonstration and tested in simulation before reaching the line.' },
      { title: 'Integrates', text: 'Recipes per reference, operator screens, performance indicators and connection to PLC, MES and ERP.' },
    ],
    robots: ['Fixed', 'Wheeled', 'Bipedal'],
    closing: [
      { title: 'Open to any manufacturer', text: 'Based on ROS 2, the open robotics standard, it connects to each manufacturer’s software. Your investment doesn’t depend on a brand.' },
      { title: 'Safe by design', text: 'Safe zones, motion limits, error recovery and integration with the cell’s safety system.' },
    ],
    beyond: ['Humanoids', 'Dual-arm robots', 'Mobile manipulators', 'AGVs'],
    tools: [
      { title: 'Vision Core', text: 'The eyes: detects and locates every part.', href: '/project/vision-core/' },
      { title: 'KAI Maker', text: 'The AI: learns your references from real production data.', href: '/project/kai-maker/' },
      { title: 'GUI Builder', text: 'Operator screens, tailored to each workstation.', href: '/project/gui-builder/' },
      { title: 'HMI Statistics', text: 'Performance and quality indicators.', href: '/project/hmi-statistics/' },
    ],
  },

  applications: {
    eyebrow: 'Applications',
    title: 'What a humanoid can do with Sentinel',
    items: [
      { title: 'Handling and transfer', text: 'Boxes and components between workstations.' },
      { title: 'Machine loading and unloading', text: 'Injection moulding, machining or presses, without rebuilding the cell.' },
      { title: 'Line feeding', text: 'From pallets or AGVs to lines and hoppers.' },
      { title: 'Kitting and assembly', text: 'Kit preparation and assistance with sub-assemblies.' },
      { title: 'Bin picking', text: 'Randomly placed parts in a container, located with 3D vision.', href: '/project/bin-picking/' },
      { title: 'Inspection while handling', text: 'Quality control with vision while the humanoid moves the part.', featured: true },
    ],
  },

  configurations: {
    eyebrow: 'Configurations',
    title: 'The humanoid your workstation needs',
    intro: 'Not every task needs legs. We help you choose the most cost-effective configuration for each workstation: fixed, wheeled or bipedal.',
    items: [
      {
        title: 'Fixed humanoids',
        text: 'Two arms, one workstation, maximum precision. The fastest way to automate repetitive manual tasks without redesigning the line.',
        href: '/solutions/humanoids/fixed-humanoids/',
        image: fixedImage,
        imageAlt: 'Fixed humanoid robot working at an assembly station',
      },
      {
        title: 'Mobile humanoids',
        text: 'When the task moves around the plant: serves several workstations, moves material and feeds lines with no fixed installations.',
        href: '/solutions/humanoids/mobile-humanoids/',
        image: mobileImage,
        imageAlt: 'Mobile humanoid robot moving boxes between workstations',
      },
    ],
  },

  process: {
    eyebrow: 'How we work',
    title: 'A step-by-step path, with no leaps in the dark',
    steps: [
      { title: 'Feasibility study', text: 'We analyse the task, the environment and the return, and recommend the platform.' },
      { title: 'Proof of concept', text: 'We validate the task in our lab before touching your line.' },
      { title: 'On-site pilot', text: 'The humanoid works under real production conditions.' },
      { title: 'Deployment', text: 'We scale to more units, shifts or plants.' },
      { title: 'Service and evolution', text: 'The platform grows and your humanoid learns new tasks with every update.' },
    ],
  },

  why: {
    eyebrow: 'Why Sentinel',
    title: 'We solve the hardest part: making the humanoid see and understand the part',
    points: [
      { strong: 'Manufacturer independence.', text: 'We choose the best humanoid for each case.' },
      { strong: 'Vision and AI proven in production', text: 'in automotive, plastics, electronics and other sectors.' },
      { strong: 'Our own platform', text: 'that improves with every project.' },
      { strong: 'Our own commissioning teams', text: 'in Spain and Portugal.' },
      { strong: 'Backed by the Mondragon group', text: 'and its technology ecosystem.' },
    ],
  },

  cta: {
    title: 'Do you have a candidate workstation for a humanoid?',
    text: 'Tell us about the task and we’ll tell you whether it’s feasible, with which humanoid and in what timeframe.',
    button: 'Request a feasibility study',
  },
};
