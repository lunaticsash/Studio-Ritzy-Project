export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];

export const HOME_DATA = {
  eyebrow: 'CREATIVE PORTFOLIO',
  tagline: 'Thoughtfully created. Beautifully communicated.',
  subhead: [
    'Presentation, document and social media design',
    'for students, professionals and growing brands.',
  ],
  aboutHeading: 'ABOUT ME',
  profileLabel: 'PROFILE',
  profileParagraphs: [
    "Hi, I'm Sumrita, the founder of Studio Ritzy.",
    "I'm a creative individual with a background in management studies and an interest in design, visual storytelling and communication.\nI enjoy transforming ideas into thoughtful, visually appealing work.\nThrough Studio Ritzy, I bring creativity and structure together to create meaningful designs for students, professionals and growing brands.",
    'My goal is simple: to make good ideas look as good as they deserve to.',
  ],
  educationLabel: 'EDUCATION',
  education: [
    'Bachelor of Management Studies (BMS) - Deen Dayal Upadhyaya College, University of Delhi (Completed)',
    'MA Public Administration (MPA) - IGNOU (Pursuing)',
  ],
  portraitSrc: '/images/sumrita-portrait.png',
  portraitAlt: 'Sumrita, founder of Studio Ritzy',
};

export const SERVICES_DATA = {
  eyebrow: 'WHAT WE OFFER',
  subhead: 'Design solutions that combine creativity, clarity and purpose.',
  cards: [
    {
      id: 'social',
      icon: 'instagram',
      title: 'Social Media Design',
      description: 'Visual content and creative support\nfor brands and personal projects.',
      pills: [
        'Posts & Carousels',
        'Campaign Designs',
        'Reels & Short-form Edits',
        'Stories',
      ],
    },
    {
      id: 'academic',
      icon: 'laptop',
      title: 'Academic & Professional Design',
      description: 'Structured, well-designed\ndocuments for academic,\nprofessional and career needs.',
      pills: [
        'Presentations (PPTs)',
        'Word Documents',
        'Personal & Professional Portfolios',
        'CVs',
      ],
    },
  ],
};

export const SHOWCASE_LINKS = {
  lumeMore: 'https://drive.google.com/drive/folders/1sIu0fgQpUzeyjsPzPP5v7w4JD3MGFG2n?usp=sharing',
  lumeCanva: 'https://canva.link/m3p52ufsiiz1xx5',
  maisonMore: 'https://drive.google.com/drive/folders/1rDwWJQOZKQM6e_z63DRpqawCEbemrC8p?usp=sharing',
  maisonCanva: 'https://canva.link/s2nwo1im4z1auqm',
  shopReels: 'https://drive.google.com/drive/folders/1eVsoLahK4N25AkmCm0z4QIpb5edVAujg?usp=drive_link',
  oyoDeck: 'https://drive.google.com/file/d/1KIOpUYHz0V9IBcFLBvNO8pWQzxa5Nfj2/view?usp=sharing',
  allPpts: 'https://drive.google.com/drive/folders/11OKCXjVS1e28sqvCbgm3jo4ciL_Iecfx?usp=sharing',
  resume: 'https://drive.google.com/file/d/1swU1V1Q_FsmxpoPH28mOwDEH-AHfsCZj/view?usp=sharing',
  aiPortfolio: 'https://sumrita-s-portfolio.vercel.app/',
  creativePortfolio: 'https://canva.link/wxr942kqdfs39ml',
};

export const SOCIAL_PROJECTS = {
  lume: {
    number: '1) Lumé Skincare',
    about: [
      'Lumé is a conceptual skincare brand centred around gentle skincare, everyday nourishment and healthy-looking skin.',
      'The brand focuses on creating a simple, approachable skincare experience through thoughtfully formulated essentials and a clean, modern visual identity.',
    ],
    brandPersonality: [
      'Feminine and elegant',
      'Gentle and approachable',
      'Fresh and minimal',
      'Trustworthy and contemporary',
    ],
    creativeDirection:
      'The visual identity blends blush pink, ivory and burgundy with elegant typography and product-focused imagery, balancing skincare education with product promotion.',
    deliverables: [
      '4 Instagram feed posts',
      '1 promotional Instagram Story',
      'Product promotion and educational content',
      'Visual consistency across the campaign',
    ],
    disclaimer:
      'This is a self-initiated concept, not a commissioned client project. The brand positioning and personality above are the creative direction for the concept, not claims about a real skincare company.',
    images: {
      topRight: '/images/lume-post-1.png',
      center: '/images/lume-post-3.png',
      bottomRight: '/images/lume-post-2.png',
    },
  },
  maison: {
    number: '2) Maison Fleur - Fashion Brand',
    about:
      'A conceptual fashion boutique celebrating bold femininity, playful styling and contemporary fashion.',
    creativeDirection:
      'Colourful pastels, burgundy accents and bold editorial visuals.',
    deliverables: [
      'Instagram feed designs',
      'Product promotional Story',
      'Fashion campaign creatives',
    ],
    disclaimer:
      'This is a self-initiated concept, not a commissioned client project. The brand positioning and personality are the creative direction for the concept, not claims about a real fashion company.',
    images: {
      post: '/images/maison-fleur-post.png',
      story: '/images/maison-fleur-story.png',
    },
  },
  shop: {
    number: '3) ShopwithRitzy - Personal Brand',
    about:
      'ShopwithRitzy was a multi-category Print-on-Demand store offering lifestyle and personal-use products, including apparel, accessories, phone covers and home décor.',
    contentFocus: [
      'Product promotion and marketing',
      'Social media content creation',
      'Reel creation and editing',
      'Product presentation',
      'Brand communication',
    ],
    myWork:
      'Content creation and promotional Reels for a multi-category online store.',
    reelImage: '/images/shopwithritzy-reel.jpg',
  },
};

export const ACADEMIC_DATA = {
  intro:
    'From academic presentations to professional documents, I transform information into well-structured, visually engaging designs. I focus on combining thoughtful layouts, clarity and creativity to help students, graduates and professionals present their work with confidence.',
  whatICreateImg: '/images/what-i-create.png',
  presentations: {
    title: '1) Presentation',
    description:
      'I create structured, visually engaging presentations that make information easier to understand. From academic case studies to business concepts, I focus on clear layouts, thoughtful content organisation and effective visual communication.',
    featuredLabel: 'FEATURED PROJECT',
    featuredText:
      'An academic case study exploring how OYO manages service quality and makes operational decisions to improve consistency and customer experience.',
    courseworkNote:
      'This presentation was created as part of my academic coursework, not for a client.',
    coverImg: '/images/oyo-cover.png',
    subImg1: '/images/oyo-background.png',
    subImg2: '/images/oyo-issues.png',
  },
  documents: {
    title: '2) Documents & Reports',
    description:
      'I create well-structured, professionally formatted documents that make information clear, organized and easy to navigate. From academic assignments to detailed project reports, I focus on clean layouts, consistent formatting and thoughtful presentation.',
    whatIOfferImg: '/images/what-i-offer.png',
  },
  resume: {
    title: '3) Resume & CV',
    description:
      'I design clean, ATS-friendly and well-structured resumes and CVs for students, fresh graduates and working professionals. Each document is thoughtfully tailored to highlight relevant education, skills, experience and achievements, with a focus on clarity, readability and professional formatting to help individuals present their qualifications confidently.',
    cardHeading: 'MY OWN RESUME',
    cardText: "Here's my personal resume,\ndesigned and structured by me.",
    resumeImg: '/images/sumrita-resume.png',
  },
  portfolios: {
    title: '4) Personal & Professional Portfolios',
    description:
      'I design personalised digital portfolios for personal and professional use, helping individuals showcase their skills, achievements, projects and experience through clear, engaging layouts tailored to their identity and goals.',
    subHeading: 'A showcase of my work across two focus areas:',
    cards: [
      {
        id: 'ai',
        icon: 'layers',
        title: 'AI Annotation Portfolio',
        img: '/images/portfolio-ai-annotation.png',
        href: SHOWCASE_LINKS.aiPortfolio,
      },
      {
        id: 'creative',
        icon: 'palette',
        title: 'Studio Ritzy Creative Portfolio',
        img: '/images/portfolio-studio-ritzy.png',
        href: SHOWCASE_LINKS.creativePortfolio,
      },
    ],
  },
};

export const CONTACT_DATA = {
  heading: "Let’s Connect!",
  subheading: "Have an idea in mind? I'd love to hear about it.",
  description:
    "Whether you're a student, professional or growing brand, I'm here to help bring your ideas to life through thoughtful design and creative communication.",
  email: 'madebyritzy@gmail.com',
  emailHref: 'mailto:madebyritzy@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sumrita/',
};
