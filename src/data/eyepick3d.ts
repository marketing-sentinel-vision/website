/**
 * EyePick3D page (/project/eyepick3d/). Copy adapted from the two customer-facing decks
 * in "01 EyePick3D/" (manufacturers and integrators). The internal value-proposition deck
 * (pricing, roadmap, limits, competition) is deliberately NOT published.
 */
import cellIso from '@/assets/solutions/eyepick3d/cell-iso.webp';
import cellFront from '@/assets/solutions/eyepick3d/cell-front.webp';
import cellInterior from '@/assets/solutions/eyepick3d/cell-interior.webp';
import cellSide from '@/assets/solutions/eyepick3d/cell-side.webp';
import poseDetection from '@/assets/solutions/eyepick3d/pose-detection.webp';

export const eyepick3d = {
  path: '/project/eyepick3d/',
  title: 'EyePick3D',
  seo: {
    title: 'EyePick3D – 3D Flexible Picking, No Code | Sentinel Vision',
    description:
      'EyePick3D picks rigid parts in any pose using 3D vision with standard 2D cameras. A turnkey cell or software licence, configured step by step without programming.',
  },
  hero: {
    eyebrow: 'Flexible 3D picking',
    tagline: 'Any part. Any pose. No code.',
    intro:
      'The platform that makes flexible 3D picking accessible. EyePick3D picks your parts in any position, and your own team sets up each new part without programming.',
    image: cellIso,
    imageAlt: 'EyePick3D cell: delta robot above a flexible feeder, with operator screen and parts hopper',
  },

  challenge: {
    eyebrow: 'The challenge',
    title: 'Flexible feeding stops being flexible',
    items: [
      {
        title: 'Every new part is a project',
        text: 'PLC, robot and vision specialists have to be coordinated, and commissioning drags on for weeks.',
      },
      {
        title: '2D vision only sees flat',
        text: 'If a part lands tilted or overlapping, you machine a custom plate for it or wait for it to separate.',
      },
      {
        title: 'Traditional 3D is costly and complex',
        text: 'High-cost 3D sensors and applications that need specialists to run them.',
      },
    ],
  },

  pillars: [
    { label: 'Any part', text: 'One platform for very different rigid parts: you change the part, not the machine.' },
    { label: 'Any pose', text: '3D vision with 2D cameras: we pick the part as it lands, tilted or overlapping.' },
    { label: 'No code', text: 'A step-by-step wizard drives feeding, vision and robot. No programming.' },
  ],

  platform: {
    eyebrow: 'One platform, three disciplines',
    title: 'Feeding, 3D vision and robot from a single wizard',
    disciplines: [
      { title: 'Feeding', text: 'FlexiBowl, Asyril or conveyor.' },
      { title: '3D vision', text: '3D pose and coordinates of every part.' },
      { title: 'Robot', text: 'Configured from the same interface.' },
    ],
    notes: [
      { title: 'Step-by-step wizard', text: 'Visual, guided and without a single line of code. Built on Vision Core, Sentinel’s own vision software.' },
      { title: 'Run by your team', text: 'Your maintenance technician creates and adjusts recipes, without depending on PLC, robot or vision specialists.' },
    ],
  },

  steps: {
    eyebrow: 'From new part to production',
    title: 'A new part, up and running in an afternoon',
    items: [
      { title: 'Send the CAD', text: 'The 3D model of the part is the starting point.' },
      { title: 'Sentinel trains the model', text: 'AI trained on thousands of simulated scenes: poses, lighting and textures.' },
      { title: 'Your technician creates the recipe', text: 'With the wizard, in an afternoon: feeding, vision and robot.' },
      { title: 'Into production', text: 'And for the next part, the same path.' },
    ],
    note: 'No specialists on the shop floor: each new part is commissioned by your own maintenance technician.',
  },

  vision: {
    eyebrow: 'Any pose',
    title: '3D vision with 2D cameras',
    intro: 'Multi-camera 3D pose detection: the capability of 3D, for a fraction of the cost of a 3D sensor.',
    image: poseDetection,
    imageAlt: 'Vision Core screens showing parts detected from several camera views and their 3D pose',
    items: [
      { title: 'Standard industrial cameras', text: 'Two or more conventional 2D cameras working together.' },
      { title: 'Custom-trained AI', text: 'Each part is learned from its CAD, across thousands of simulated scenes.' },
      { title: 'Real 3D pose', text: 'Tenth-of-a-millimetre accuracy, which an optional correction camera can improve further.' },
    ],
  },

  poses: {
    title: 'We pick the part as it lands',
    items: [
      { title: 'Tilted', text: 'The robot orients the tool and picks the part in its real pose.' },
      { title: 'Overlapping, in two layers', text: 'It detects the part on top and picks it without waiting for parts to separate.' },
      { title: 'And flat, too', text: 'All the 2D picking you already do, on the same platform.' },
    ],
    note: 'No machined plates per part. 3D adds to 2D rather than replacing it: everything 2D already solves, plus the parts it couldn’t.',
  },

  difference: {
    eyebrow: 'Any part',
    title: 'Where 3D makes the difference',
    items: [
      { title: 'Parts that never lie flat', text: 'Clips, bent sheet metal, valves or connectors, picked in their natural pose.' },
      { title: 'Parts that overlap', text: 'Thin sheet or elongated parts: the one on top is picked, without waiting.' },
      { title: 'Parts that need a plate today', text: 'Terminals, pins or conical parts, with no perforated plate to stand them up.' },
      { title: 'Large parts for the area', text: 'With little room to spread them out, picking overlapping parts multiplies your options.' },
      { title: 'Angled grips', text: 'The gripper approaches at the right angle, with no re-gripping: faster.' },
      { title: 'And every flat part', text: 'What you already do in 2D, too. One platform for everything.' },
    ],
  },

  applications: {
    title: 'Applications and sectors',
    applications: [
      'Feeding assembly stations',
      'Kitting and set preparation',
      'Machine loading',
      'Feeding inspection and quality control',
      'Ordered delivery to trays and pallets',
    ],
    sectors: [
      { label: 'Automotive', href: '/project/automotive/' },
      { label: 'Electronics', href: '/project/electronics/' },
      { label: 'Injection-moulded plastics', href: '/project/plastics/' },
      { label: 'Metalworking', href: '/project/metalworking/' },
      { label: 'Pharma & medical devices', href: '/project/pharmaceutical-medical-devices/' },
      { label: 'Cosmetics & personal care', href: '/project/cosmetics-personal-care/' },
    ],
    range: 'Rigid parts up to 80 × 80 × 80 mm and 500 g.',
  },

  comparison: {
    title: 'What you gain',
    rows: [
      { label: 'Commissioning a new part', today: 'Weeks, coordinating specialists', with: 'One afternoon*' },
      { label: 'Who does it', today: 'PLC + robot + vision', with: 'Your maintenance technician' },
      { label: 'Tilted parts', today: 'Custom machined plate', with: 'Picked as they are' },
      { label: 'Overlapping parts', today: 'Wait for them to separate', with: 'The top one is picked' },
      { label: '3D vision', today: 'High-cost 3D sensor', with: 'Standard industrial cameras' },
    ],
    footnote: '* Once Sentinel has trained the 3D model of the part.',
  },

  cell: {
    eyebrow: 'The EyePick3D cell',
    title: 'Turnkey: feeding, 3D vision and robot',
    image: cellFront,
    imageAlt: 'Front view of the EyePick3D cell',
    figures: [
      { value: '80×80×80', unit: 'mm · maximum part size' },
      { value: '500 g', unit: 'maximum part weight' },
      { value: '50 ppm', unit: 'up to, depending on the part' },
      { value: 'Tenths', unit: 'of a millimetre accuracy' },
    ],
    specs: [
      { label: 'Feeder', value: 'FlexiBowl Ø 800 mm with pre-load hopper' },
      { label: 'Robot', value: 'Codian Robotics 5-axis delta' },
      { label: 'Vision', value: '3 industrial 2D cameras + AI' },
      { label: 'Picking', value: 'Static and dynamic, without stopping the line' },
      { label: 'Delivery area', value: 'Up to 400 × 320 mm' },
      { label: 'Interface', value: 'Built-in HMI with step-by-step wizard' },
    ],
  },

  factory: {
    title: 'Designed for the factory',
    image: cellInterior,
    imageAlt: 'Inside the EyePick3D cell: flexible feeder and delivery area',
    items: [
      { title: 'Minimal footprint', text: 'The robot works above the feeder, so the cell takes up very little space.' },
      { title: 'Easy to move', text: 'Fits in a truck without dismantling and moves with a pallet jack.' },
      { title: 'Working height', text: '1,000 mm, adjustable ±50 mm.' },
      { title: 'Clean rooms', text: 'Suitable for ISO 8 and ISO 9 clean rooms.' },
      { title: 'Frame', text: 'Painted steel as standard; AISI 304 stainless steel as an option.' },
      { title: 'Fast changeover', text: 'Quick emptying, quick gripper change and automatic pressure/vacuum switching.' },
      { title: 'Continuous production', text: 'Dynamic picking, without stopping the line.' },
      { title: 'Options', text: 'Pre-feeder for more autonomy and a high-accuracy correction camera.' },
    ],
  },

  inspection: {
    eyebrow: 'Beyond picking',
    title: '360° inspection',
    intro:
      'To inspect a part in 360°, the first step is feeding it automatically. The cell solves that, and Sentinel brings the vision for metrology and defect detection.',
    image: cellSide,
    imageAlt: 'Side view of the EyePick3D cell',
    modes: [
      {
        title: 'Low rate',
        rate: '≈10–20 ppm',
        steps: ['The robot picks the part', 'Presents it to the cameras without releasing it', 'Places it as good or reject'],
      },
      {
        title: 'High rate',
        rate: '≈30–50 ppm',
        steps: ['Hands it to a turntable or fixture', 'It is inspected while the robot picks the next one', 'Evacuated as good or reject'],
      },
    ],
    note: 'One turnkey solution, from a vision specialist: feeding, handling and inspection.',
  },

  offers: {
    eyebrow: 'Two ways to work with us',
    title: 'A turnkey cell, or the software for your own stations',
    items: [
      {
        audience: 'For manufacturers',
        title: 'EyePick3D cell',
        text: 'A complete flexible picking cell, ready to produce: several part references on one machine, set up by your own team.',
        bullets: ['Turnkey: feeding, 3D vision and robot', 'Several references on the same machine', 'EyePick3D software inside'],
      },
      {
        audience: 'For integrators',
        title: 'EyePick3D licence',
        text: 'Turn the flexible feeding stations you already build into 3D picking, configurable without programming. Your customers create their own recipes.',
        bullets: [
          'Software: wizard, flexible feeding and 3D vision',
          'Vision hardware supplied by Sentinel: cameras, lighting and industrial PC',
          'Unlimited part references for your customer',
          'Sentinel services: 3D model training per part, training and support',
          'Works with FlexiBowl, Asyril or conveyor; 3D coordinates sent to the robot over TCP/IP',
        ],
      },
    ],
  },

  trial: {
    eyebrow: 'Free feasibility test',
    title: 'Start with a free test',
    intro: 'No commitment. Real results with your own parts.',
    steps: [
      { title: 'Send us your parts', text: 'A bag of samples and the CAD of each reference.' },
      { title: 'We test them on our demo cell', text: 'We validate real picking of your parts.' },
      { title: 'We quote with a guarantee', text: 'A proposal based on the rate measured in the test, not an estimate.' },
    ],
  },

  why: {
    title: 'Why Sentinel?',
    stats: [
      { value: '15', label: 'years of experience' },
      { value: '+300', label: 'cameras in operation' },
      { value: '+50', label: 'production plants' },
      { value: '+100K', label: 'images a day' },
      { value: '+250', label: 'vision tools developed' },
    ],
    points: [
      { title: 'Mondragon Group', text: 'We are part of the world’s largest cooperative group.' },
      { title: 'Our own software', text: 'Vision Core and KAI Maker. EyePick3D is built on Vision Core.', href: '/project/vision-core/' },
      { title: 'Close to you', text: 'Rubí (headquarters), Guimarães (technical centre) and Elgoibar (sales and technical office).' },
    ],
  },

  cta: {
    title: 'Any part. Any pose. No code.',
    text: 'Send us your parts and see EyePick3D pick them, free of charge. Discover it live at Advanced Factories 2027.',
  },
};
