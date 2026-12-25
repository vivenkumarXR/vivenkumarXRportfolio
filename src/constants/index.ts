export const navLinks = [
  { id: 'projects', title: 'Projects' },
  { id: 'experience', title: 'Experience' },
  { id: 'about', title: 'About' },
  { id: 'playground', title: 'Step Inside' },
  { id: 'voice', title: 'Voice' },
  { id: 'arsenal', title: 'Arsenal' },
  { id: 'contact', title: 'Contact' },
]

export const socialLinks = {
  github: 'https://github.com/vivenkumarXR',
  linkedin: 'https://www.linkedin.com/in/vivenkumarxr/',
  medium: 'https://medium.com/@vivenkumarXR',
  twitter: 'https://x.com/vivenkumarXR',
  email: 'mailto:vivek.kumar2154@gmail.com',
}

export const heroTagline = "I don't just build XR — I build Intelligent Digital Ecosystems."

// `de` is kept for later: the language switch is hidden until the whole site is translated
export const aboutText = {
  en: `I'm a Digital Twin & XR Architect. I work with NVIDIA Omniverse, OpenUSD and Unity, and fuse emerging technologies — Physical AI, Edge Computing, IoT, and ML — with Extended Reality to build systems that don't just demo well, they ship and scale. I also run local LLMs on edge hardware and build voice AI agents. I'm a certified Unity developer (Programmer & VR), an AWS Certified AI Practitioner, and the founder of XoRphilic, a student XR community where I've mentored 1000+ learners. I'm also a Right to Education activist. Everywhere online, I go by @vivenkumarXR.`,
  de: `Ich bin ein XR Solution Architect, der aufkommende Technologien — Physical AI, Edge Computing, IoT, ML und Digital Twins — mit Extended Reality verbindet, um Systeme zu bauen, die nicht nur gut demonstriert werden, sondern tatsächlich ausgeliefert und skaliert werden. Ich betreibe lokale LLMs auf Edge-Hardware, baue Echtzeit-Voice-KI-Agenten und entwerfe Enterprise-XR-Lösungen für die Industrie. Ich bin zertifizierter Unity-Entwickler (Programmer & VR), AWS Generative AI zertifiziert und Gründer von XoRphilic, einer studentischen XR-Community, in der ich über 1000 Lernende betreut habe. Online bin ich überall als @vivenkumarXR unterwegs.`,
}

export const skills = [
  { title: 'XR Solution Architecture', icon: 'headset' },
  { title: 'Unity & WebXR Development', icon: 'gamepad' },
  { title: 'Physical AI & Edge Computing', icon: 'chip' },
  { title: 'Digital Twin & IoT', icon: 'globe' },
]

export const certifications: { title: string; issuer: string; year?: string }[] = [
  { title: 'AWS Certified AI Practitioner', issuer: 'AWS' },
  { title: 'Unity Certified User: VR Developer', issuer: 'Unity / Certiport', year: '2021' },
  { title: 'Unity Certified User: Programmer', issuer: 'Unity / Certiport', year: '2021' },
  { title: 'AWS Partner: Generative AI Essentials', issuer: 'AWS', year: '2024' },
  { title: 'Principles of AI Everywhere & Software Ecosystem', issuer: 'Intel', year: '2024' },
  { title: 'GCP Cloud Practitioner', issuer: 'Google Cloud', year: '2022' },
  { title: 'IBM Quantum Consultations', issuer: 'IBM', year: '2022' },
]

export const experiences = [
  {
    title: 'Tech Specialist - Production IT',
    company_name: 'EDAG Group',
    date: 'April 2026 — Present',
    points: [
      "Part of the team building EDAG's industrial metaverse platform.",
      'Making NVIDIA Omniverse extensions for it.',
    ],
  },
  {
    title: 'XR Solution Architect',
    company_name: 'Tech Mahindra',
    date: 'April 2022 — March 2026',
    points: [
      'Led enterprise XR solution design and delivery for global clients.',
      'XR tutor and mentor for the Oman program.',
      'Lead developer for YOUWECAN AR.',
    ],
  },
  {
    title: 'Software Development Engineer',
    company_name: 'HoloSuit',
    date: '2020 — April 2022',
    points: [
      'Built YOGA AR application with AI-driven feedback.',
      'Owned Unity performance optimization across products.',
    ],
  },
  {
    title: 'AR/VR Intern',
    company_name: 'Plutomen',
    date: 'May 2019 — July 2019',
    points: [
      'Developed AR prototypes and production features for enterprise remote-assistance tooling.',
    ],
  },
  {
    title: 'Founder',
    company_name: 'XoRphilic — Student XR Community',
    date: 'Jan 2019 — Present',
    points: [
      'Mentored and trained 1000+ students in XR development skills.',
      'Built a community bridging students with the XR industry.',
    ],
  },
]

export interface ProjectLink {
  label: string
  href: string
  /** cursor label on desktop */
  cursor: string
  /** lime links stand out; code links stay grey */
  accent?: boolean
}

export interface FeaturedProject {
  name: string
  description: string
  tags: string[]
  image: string
  imageAlt: string
  imageSize: [number, number]
  links: ProjectLink[]
}

export const featuredProjects: FeaturedProject[] = [
  {
    name: "Director's Vault",
    description:
      'Describe a shot in plain words and it finds the clip. It searches 3,411 videos from my own archive, runs on a Jetson Orin Nano at 6–10 W, and works fully offline.',
    tags: ['Jetson', 'Edge AI', 'Semantic search'],
    image: '/work/directors-vault.webp',
    imageAlt: "Six search results in Director's Vault, each with a thumbnail, a match score and a short description",
    imageSize: [1212, 682],
    links: [
      {
        label: 'READ THE STORY ↗',
        href: 'https://medium.com/@vivenkumarXR/i-made-an-8w-computer-watch-3-411-videos-so-id-never-scrub-a-timeline-again-d7af1984999e',
        cursor: 'READ',
        accent: true,
      },
      { label: 'GITHUB ↗', href: 'https://github.com/vivenkumarXR/directors-vault', cursor: 'CODE' },
    ],
  },
  {
    name: 'Real-Time Interruptible Voice AI Agent',
    description:
      'Talk to a local LLM and cut it off mid-sentence. It stops speaking, listens, and answers your new question.',
    tags: ['Voice AI', 'Local LLM', 'Python'],
    image: '/work/voice-agent.webp',
    imageAlt: 'The voice agent listening, with a log that shows the moment it was interrupted',
    imageSize: [960, 540],
    links: [
      { label: 'WATCH DEMO ↗', href: 'https://youtu.be/K5RSe_p_f7A', cursor: 'PLAY', accent: true },
      { label: 'CASE STUDY →', href: '/case-study/voice-ai-agent', cursor: 'READ', accent: true },
      {
        label: 'GITHUB ↗',
        href: 'https://github.com/vivenkumarXR/Real-Time-Interruptible-Voice-AI-Agent',
        cursor: 'CODE',
      },
    ],
  },
  {
    name: 'VR Vault Trainer',
    description:
      'Assembling and disassembling a vault step-by-step in VR — procedural training that turns complex mechanical assembly into muscle memory.',
    tags: ['VR', 'Training', 'Unity'],
    image: '/work/vr-vault.webp',
    imageAlt: 'A grey vault on a workbench in VR, with a power drill and loose screws beside it',
    imageSize: [1040, 585],
    links: [
      { label: 'WATCH DEMO ↗', href: 'https://youtu.be/ynAnU8y7F1g', cursor: 'PLAY', accent: true },
      { label: 'GITHUB ↗', href: 'https://github.com/vivenkumarXR/ScrewUnScrew', cursor: 'CODE' },
    ],
  },
]

export const labProjects: { name: string; description: string; links: ProjectLink[] }[] = [
  {
    name: "Let's Learn Morse Code: Blackout",
    description: 'A free 21-day Morse code course, told as a thriller.',
    links: [{ label: 'PLAY →', href: '/letslearnmorse/', cursor: 'PLAY', accent: true }],
  },
  {
    name: 'Home Drop',
    description: 'Private file sharing for your home Wi-Fi, with a QR code and a password.',
    links: [{ label: 'GITHUB ↗', href: 'https://github.com/vivenkumarXR/home-drop', cursor: 'CODE' }],
  },
  {
    name: 'ScribbleSense AR',
    description: 'Three AR experiments with computer vision, machine learning and ARCore.',
    links: [{ label: 'GITHUB ↗', href: 'https://github.com/vivenkumarXR/ScribbleSense-AR', cursor: 'CODE' }],
  },
  {
    name: 'AR Workbench',
    description: 'Live temperature, humidity and water-level readings shown in AR.',
    links: [
      { label: 'CASE STUDY →', href: '/case-study/ar-workbench', cursor: 'READ', accent: true },
      { label: 'GITHUB ↗', href: 'https://github.com/vivenkumarXR/ARWorkbench', cursor: 'CODE' },
    ],
  },
  {
    name: 'VR Math Game',
    description: 'Maths practice in VR: place the cubes that add up to the answer.',
    links: [{ label: 'GITHUB ↗', href: 'https://github.com/vivenkumarXR/VR-Math-Game', cursor: 'CODE' }],
  },
  {
    name: 'SerenityVR',
    description: 'A VR app for stress relief, with calm places and guided mindfulness.',
    links: [{ label: 'GITHUB ↗', href: 'https://github.com/vivenkumarXR/SerenityVR', cursor: 'CODE' }],
  },
  {
    name: 'phobiaAR',
    description: 'AR and VR experiences that help people face claustrophobia and acrophobia.',
    links: [{ label: 'GITHUB ↗', href: 'https://github.com/vivenkumarXR/phobiaAR', cursor: 'CODE' }],
  },
]

/** Posts on Medium newer than this show up by themselves; older ones are the cards below. */
export const newestCardDate = '2026-08-31T23:59:59Z'

export const writings = [
  {
    title: 'I Made an 8W Computer Watch 3,411 Videos So I’d Never Scrub a Timeline Again',
    description: 'Building private, offline semantic video search on a Jetson Orin Nano.',
    date: 'Aug 2026',
    tags: ['Edge AI', 'Jetson', 'Video search'],
    link: 'https://medium.com/@vivenkumarXR/i-made-an-8w-computer-watch-3-411-videos-so-id-never-scrub-a-timeline-again-d7af1984999e',
  },
  {
    title: 'I Run My XR & Physical AI Digest on a $499 Box on My Desk. No Cloud.',
    description:
      'A local LLM on a Jetson Orin Nano reads the field every morning, verifies every publish date, and pushes the digest to Discord.',
    date: 'May 2026',
    tags: ['Edge AI', 'Jetson', 'Local LLM'],
    link: 'https://medium.com/@vivenkumarXR/i-run-my-xr-physical-ai-digest-on-a-499-box-on-my-desk-no-cloud-623dc76ca87c',
  },
  {
    title: "Let's understand designing in XR — Part 1",
    description: 'Good starting guides for designing in XR, from Meta, Microsoft, Unreal and Unity.',
    date: 'Jan 2023',
    tags: ['XR Design'],
    link: 'https://medium.com/@vivenkumarXR/lets-understand-designing-in-xr-part-1-1db44f314f87',
  },
  {
    title: 'No VR controller is the best controller',
    description: 'User interaction is the touchpoint that decides how interested people will be in your product.',
    date: 'Feb 2022',
    tags: ['VR', 'UX'],
    link: 'https://medium.com/@vivenkumarXR/no-vr-controller-is-the-best-controller-3b0e6bbe3c3a',
  },
]

export const testimonials = [
  {
    testimonial: 'His ability to not give up until something was done right put him a notch above the rest of the team.',
    name: 'Yashas C.J.',
    company: 'HP',
    role: 'Senior Engineer',
  },
]

export const speakingEvents = [
  {
    event: 'NVIDIA AI Summit — Mumbai',
    topic: 'Real-Time Metaverse Voice Assistant on the NVIDIA NeMo Stack',
    date: '2024',
    type: 'Speaker',
    description: 'Presented our real-time metaverse assistant — a RAG-based implementation with voice models tuned on the NVIDIA NeMo stack, capable of natural real-time conversation.',
  },
  {
    event: 'XR Workshop — XoRphilic × Reskilll × Facebook',
    topic: "Let's Learn About Unity — Hands-on XR Development",
    date: '2021',
    type: 'Workshop',
    description: 'Ran a hands-on XR development workshop series under the XoRphilic banner, in collaboration with Reskilll and Facebook. Sessions recorded and available on YouTube.',
    link: 'https://www.youtube.com/watch?v=m3oSnUOCpjE',
  },
  {
    event: 'College of Military Engineering (CME) — Pune',
    topic: 'What is XR? — Session for International Officers',
    date: '',
    type: 'Guest Session',
    description: 'Introduced Extended Reality and its defence and engineering applications to Major- and Captain-rank officers from Seychelles and Sri Lanka.',
  },
  {
    event: 'XoRphilic Annual Summit',
    topic: 'From Student to XR Architect: The Path No One Talks About',
    date: '2023',
    type: 'Keynote',
    description: 'Keynote address to 500+ XR students covering the industry landscape, emerging roles, and how to build a meaningful career in XR.',
  },
]

export const techRadarData = {
  categories: ['XR Platforms', 'AI & ML', 'Cloud & Edge', 'Languages', 'Tools'],
  items: [
    // XR Platforms
    { name: 'Unity', category: 'XR Platforms', ring: 4 },
    { name: 'WebXR', category: 'XR Platforms', ring: 4 },
    { name: 'ARCore', category: 'XR Platforms', ring: 4 },
    { name: 'Vuforia', category: 'XR Platforms', ring: 3 },
    { name: 'HoloLens 2', category: 'XR Platforms', ring: 4 },
    { name: 'OpenXR', category: 'XR Platforms', ring: 3 },
    // AI & ML
    { name: 'Local LLMs', category: 'AI & ML', ring: 4 },
    { name: 'Voice AI', category: 'AI & ML', ring: 4 },
    { name: 'Computer Vision', category: 'AI & ML', ring: 4 },
    { name: 'GenAI / RAG', category: 'AI & ML', ring: 3 },
    // Cloud & Edge
    { name: 'Jetson / Edge', category: 'Cloud & Edge', ring: 4 },
    { name: 'AWS', category: 'Cloud & Edge', ring: 3 },
    { name: 'GCP', category: 'Cloud & Edge', ring: 2 },
    { name: 'Firebase', category: 'Cloud & Edge', ring: 3 },
    // Languages
    { name: 'C#', category: 'Languages', ring: 4 },
    { name: 'C++', category: 'Languages', ring: 3 },
    { name: 'Python', category: 'Languages', ring: 3 },
    { name: 'TypeScript', category: 'Languages', ring: 3 },
    // Tools
    { name: 'Three.js', category: 'Tools', ring: 3 },
    { name: 'Digital Twin', category: 'Tools', ring: 4 },
    { name: 'IoT / MQTT', category: 'Tools', ring: 3 },
  ],
}
