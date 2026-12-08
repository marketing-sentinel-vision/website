/** About page (/about-sentinel-vision/). Copy taken verbatim from sentinel-vision.com. */
import team from '@/assets/images/about/team.webp';
import whatWeDo from '@/assets/images/about/what-we-do.webp';
import rd1 from '@/assets/images/about/rd-icon-1.png';
import rd2 from '@/assets/images/about/rd-icon-2.png';
import rd3 from '@/assets/images/about/rd-icon-3.png';

export const about = {
  seo: {
    title: 'About Sentinel Vision | Industrial Machine Vision Company',
    description:
      'Learn about Sentinel Vision, an industrial machine vision company specializing in AI inspection systems and industrial automation solutions.',
  },
  hero: {
    title: 'About Sentinel Vision',
    subtitle: 'Machine Vision Systems for a Smarter Industry',
    intro:
      'We develop machine vision, artificial intelligence, and industrial automation solutions that help companies improve product quality, increase process efficiency, and gain greater control over production.',
  },
  stats: [
    { value: '15', label: 'Years of experience' },
    { value: '+100 K', label: 'Images Processed Daily' },
    { value: '+300', label: 'Cameras' },
    { value: '+50', label: 'Plants' },
  ],
  whoWeAre: { title: 'Who We Are', image: team, imageAlt: 'The Sentinel Vision team' },
  whatWeDo: {
    title: 'What We Do',
    subtitle: 'Technology Developed for Industrial Production',
    image: whatWeDo,
    items: [
      {
        title: 'Artificial Vision',
        text: 'We develop 2D and 3D inspection systems capable of detecting defects, validating dimensions, verifying assemblies, and ensuring product consistency throughout the entire production process.',
      },
      {
        title: 'Artificial intelligence',
        text: 'We apply machine learning and deep learning algorithms to identify complex patterns, detect anomalies, and automate decision-making processes with high precision.',
      },
      {
        title: 'Industrial Automation',
        text: 'We integrate vision systems with PLCs, robots, sensors, and industrial platforms, allowing technology to be an efficient and integrated part of the production process.',
      },
    ],
  },
  whereAreWe: {
    title: 'Where are we?',
    text: 'Sentinel Vision Products can be found all over the world, discover where:',
    officesTitle: 'Headquarters',
  },
  rd: {
    title: 'Research, Development and Innovation',
    text: 'At Sentinel, innovation is our guiding principle. We believe that innovation is the engine that drives progress, and therefore we continuously invest in Research and Development (R&D) projects to bring new solutions to the market.',
    commitmentTitle: 'Our commitment to innovation',
    commitment:
      'Our commitment to excellence demands a constant pursuit of technological evolution. We believe that growth comes from the ability to adapt and constantly evolve. We want to shape the future with solutions that inspire and transform.',
    pillars: [
      { title: 'Persistent Investigation and Constant Dedication', icon: rd1 },
      { title: 'Strategic Partnerships', icon: rd2 },
      { title: 'Focus on Solution Design', icon: rd3 },
    ],
    projectsTitle: 'Co-financed Projects',
  },
  mission: {
    title: 'Mission, Vision and Values',
    mission: {
      title: 'Our Mission',
      text: 'To develop advanced technology that solves real industry challenges, helping our customers increase quality, reduce waste, and improve productivity.',
    },
    vision: {
      title: 'Our Vision',
      text: 'To be a benchmark in machine vision and Industry 4.0, contributing to the digital transformation of companies through innovative, reliable, and sustainable solutions.',
    },
    valuesTitle: 'Our Values',
    values: [
      { title: 'Innovation', text: 'We continuously seek new ways to solve challenges and create value through technology.' },
      { title: 'Resilience', text: 'We see every challenge as an opportunity to develop more effective solutions.' },
      { title: 'Pragmatism', text: 'We believe in simple, efficient processes focused on delivering results.' },
      { title: 'Transparency', text: 'We build trusted relationships based on proximity, commitment, and professionalism.' },
      { title: 'Passion', text: 'Our dedication to what we do enables us to achieve the highest standards of excellence.' },
    ],
  },
  why: {
    title: 'Why Choose Sentinel Vision?',
    subtitle: 'Solutions Designed to Deliver Results',
    points: [
      'Extensive experience across a wide range of industries, including automotive, metalworking, plastics, pharmaceutical, and food manufacturing.',
      'Fully tailored solutions for each product, process, or production line.',
      'Integration with Industry 4.0 technologies, IoT, and industrial management platforms.',
      'Robust and reliable systems designed for demanding industrial environments.',
      'Reduced waste, increased productivity, and improved product quality.',
      'End-to-end support, from feasibility studies to final implementation.',
    ],
  },
  services: {
    title: 'Services',
    groups: [
      {
        title: 'Project development',
        items: ['Software Development', 'Hardware Development', 'Automation Integration', 'Database Management', 'Machine Vision Tools', 'Reporting and Data Analysis'],
      },
      {
        title: 'Products',
        items: ['Machine Vision Inspection Equipment', 'Artificial Intelligence Systems', '2D and 3D Inspection', 'Measurement and Control Systems'],
      },
      {
        title: 'Specialized Services',
        items: ['Feasibility Studies', 'Project Management', 'Equipment Retrofit', 'Prototyping', 'Technical Training', 'Equipment Supply'],
      },
    ],
  },
  cta: {
    title: "Let's Build the Industry of the Future",
    text: 'Whether you are looking to automate inspection processes, improve quality control, or integrate intelligent systems into your production, Sentinel Vision is ready to help. Contact us and discover how we can transform your industrial challenges into opportunities for growth.',
  },
};
