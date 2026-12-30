export type ProjectCategory = 'all' | 'ai-security' | 'computer-vision' | 'full-stack';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  status?: string;
  year: string;
  summary: string;
  problem: string;
  architecture: string[];
  highlights: string[];
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export type SkillCategory = 'all' | 'languages' | 'ai-ml' | 'web' | 'tools';

export interface SkillGroup {
  id: Exclude<SkillCategory, 'all'>;
  label: string;
  description: string;
  items: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  domain: string;
}

export interface HeroMetric {
  value: string;
  label: string;
  detail: string;
}

export const PROFILE = {
  name: 'Abhilash P A',
  role: 'Computer Science & Design Student',
  location: 'Bangalore, India',
  institution: 'BGS College of Engineering and Technology (VTU)',
  degree: 'B.E. Computer Science & Design',
  timeline: '2023–2027',
  cgpa: '6.65',
  email: 'abhilash4767@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abhilashpa2005',
  linkedinDisplay: 'linkedin.com/in/abhilashpa2005',
  github: 'https://github.com/Abhilash4767',
  githubDisplay: 'github.com/Abhilash4767',
  portraitSrc: '/assets/portrait-abhi.webp',
  portraitAlt: 'Portrait of Abhilash P A wearing a deep maroon three-piece suit over a white shirt',
  languages: 'English (fluent), Kannada, Telugu',
  interests: 'Music, photography, video and photo editing',
  availability: 'Open to internships and collaborations in AI, security, and interface design.',
  aboutParagraphs: [
    'I am a fourth-year B.E. student in Computer Science & Design at BGS College of Engineering and Technology (VTU). I focus on the seam where a machine learning model meets a human operator—building interfaces where people can understand, question, and trust what the software produces.',
    'I write in Python, TypeScript, C/C++, and Java, build responsive web apps and APIs with Next.js, React, Vite, FastAPI, and Supabase, and prototype layouts in Figma. My latest live release, Prism (ask-prism-ai.vercel.app), combines auto-routed multi-agent AI, 7-source cited research, autonomous photo editing, in-browser Python, and cloud-synced auth across web, Android, and iOS. Beyond coursework, I hold certifications spanning artificial intelligence, cyber security, and enterprise networking.',
  ],
};

export const HERO_METRICS: HeroMetric[] = [
  {
    value: '04',
    label: 'Featured Projects',
    detail: 'VeriVox, Mouse, CampusHire & Prism',
  },
  {
    value: '05',
    label: 'Certifications',
    detail: 'IBM, Infosys, CCNA & Udemy',
  },
  {
    value: '04',
    label: 'Core Disciplines',
    detail: 'AI/ML, Security, Web & Design',
  },
  {
    value: '2027',
    label: 'Graduation Target',
    detail: 'B.E. CS & Design, VTU',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'verivox',
    index: '01',
    title: 'VeriVox: Deepfake Audio Detection',
    shortTitle: 'VeriVox',
    category: 'ai-security',
    categoryLabel: 'AI & Security',
    status: 'In progress',
    year: '2026',
    summary:
      'An agentic AI framework that detects deepfake audio by combining a dual-stream CNN with Wav2Vec2 feature extraction. SHAP visualizations highlight manipulated segments of a clip and explain why the model made its decision.',
    problem:
      'Binary deepfake classifiers return a bare probability without telling analysts which seconds sound synthetic or why. VeriVox closes that gap by pairing detection models with interpretable visual evidence.',
    architecture: [
      'Audio Upload & Librosa Preprocessing',
      'Dual-Stream CNN + Wav2Vec2 Feature Extraction',
      'Agentic Classification Pipeline',
      'SHAP Segment Attribution UI',
    ],
    highlights: [
      'Combines raw acoustic representations with self-supervised Wav2Vec2 embeddings.',
      'Renders SHAP-driven segment explanations directly beside waveform timelines.',
      'Delivered as a full-stack React, Vite, and FastAPI web application.',
    ],
    tech: ['React', 'Vite', 'FastAPI', 'PyTorch', 'Wav2Vec2', 'Librosa', 'SHAP'],
    githubUrl: 'https://github.com/Abhilash4767/verivox-project',
    liveUrl: 'https://abhilash4767-verivox-project.abhilash4767.workers.dev/',
  },
  {
    id: 'virtual-mouse',
    index: '02',
    title: 'Virtual Mouse with Dual Hand Gesture Control',
    shortTitle: 'Virtual Mouse',
    category: 'computer-vision',
    categoryLabel: 'Computer Vision',
    year: '2025',
    summary:
      'Control the desktop cursor through a standard webcam without touching hardware. Dual-hand gestures drive pointer movement, clicking, dragging, and scrolling with real-time landmark mapping.',
    problem:
      'Single-hand webcam controllers often confuse cursor translation with click gestures. Splitting responsibilities across dual-hand landmarks enables steadier, more deliberate touchless interaction.',
    architecture: [
      'Webcam Frame Capture (OpenCV)',
      'MediaPipe Dual-Hand Landmark Tracking',
      'Gesture State Classification',
      'Screen Coordinate Mapping & Cursor Control',
    ],
    highlights: [
      'Tracks dual-hand landmarks in real time using OpenCV and MediaPipe.',
      'Separates pointer motion, clicking, dragging, and scrolling into distinct gestures.',
      'Maps camera frame coordinates smoothly to desktop display bounds.',
    ],
    tech: ['Python', 'OpenCV', 'MediaPipe'],
    githubUrl: 'https://github.com/Abhilash4767/virtual-mouse',
  },
  {
    id: 'campushire',
    index: '03',
    title: 'CampusHire: Campus Placement Portal',
    shortTitle: 'CampusHire',
    category: 'full-stack',
    categoryLabel: 'Full-Stack Web',
    status: 'Live',
    year: '2026',
    summary:
      'A full-stack campus placement management platform for students and Training & Placement cells. Streamlines drive discovery with automated eligibility checks, resume management, interview scheduling, live notices, analytics, and CSV reporting.',
    problem:
      'Managing campus drives across spreadsheets and chat groups causes missed deadlines, manual eligibility filtering, and opaque application tracking. CampusHire unifies the entire recruitment pipeline in one role-based web portal.',
    architecture: [
      'React + Vite + Tailwind Role-Based SPA',
      'Automated CGPA, Branch & Backlog Engine',
      'Cloudflare Worker + FastAPI REST Parity',
      'D1 SQLite Data, Resumes & Live Analytics',
    ],
    highlights: [
      'Supports full admin CRUD, bulk shortlisting, status timelines, interview scheduling, notices, and CSV exports.',
      'Provides students with eligibility checklists, saved drives, cover notes, authenticated resume uploads, and live notifications.',
      'Runs on Cloudflare Workers + D1 SQLite in production with 100% API parity against a local Python FastAPI + SQLite backend.',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Chart.js', 'FastAPI', 'Cloudflare Workers', 'D1 SQLite'],
    githubUrl: 'https://github.com/Abhilash4767/campus-hire',
    liveUrl: 'https://campus-hire.abhilash4767.workers.dev',
  },
  {
    id: 'prism',
    index: '04',
    title: 'Prism — Multi-Agent AI',
    shortTitle: 'Prism',
    category: 'full-stack',
    categoryLabel: 'Full-Stack Web',
    status: 'Live',
    year: '2026',
    summary:
      'A cross-platform multi-agent AI workspace that automatically routes prompts to the right specialist—coding with live previews, 7-source cited web research, autonomous photo editing, task planning, and in-browser Python analysis—with Supabase Auth, RLS cloud sync, and multimodal media/voice input.',
    problem:
      'Most AI apps lock everyday users behind paid subscriptions, manual mode switching, or fragmented tools across devices. Prism unifies chat, research, code, photo editing, planning, and data analysis in one auto-routing app that runs across web, Android, iOS, and desktop.',
    architecture: [
      'Smart Auto-Router & Multi-Tier LLM Fallback',
      'Supabase Auth (Google/OTP), JWT Verification & RLS Sync',
      '7-Source Web Research & Autonomous WASM Photo Editor',
      'Multimodal Picker, Whisper Voice, Sandpack & Pyodide WASM',
    ],
    highlights: [
      'Auto-routes prompts across 5 specialists (Code, Research, Planner, Photo, Data) plus user-built Custom Assistants, with concise direct answers and auto-collapsing sources.',
      'Enforces mandatory Supabase Auth with server-side JWT verification and Postgres RLS cloud sync for projects, chats, and live previews alongside local IndexedDB caching.',
      'Adds a unified Camera, Photos, Videos, Documents, Data & Audio picker with live camera capture, MediaRecorder + Groq Whisper dictation, and in-browser HEIC/PDF/DOCX/XLSX/ZIP conversion.',
      'Ships as an installable PWA and native Capacitor Android & iOS projects with a GitHub Actions Android APK build workflow.',
    ],
    tech: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Dexie.js', 'Sandpack', 'Pyodide WASM', 'Capacitor', 'PWA'],
    liveUrl: 'https://ask-prism-ai.vercel.app',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Languages',
    description: 'Core programming, querying, and markup foundations.',
    items: ['Python', 'C/C++', 'Java', 'SQL', 'HTML', 'CSS'],
  },
  {
    id: 'ai-ml',
    label: 'AI & Machine Learning',
    description: 'Deep learning, computer vision, audio analysis, and explainability.',
    items: ['PyTorch', 'OpenCV', 'MediaPipe', 'Librosa', 'SHAP'],
  },
  {
    id: 'web',
    label: 'Web Engineering',
    description: 'Modern frontend interfaces and Python API backends.',
    items: ['Next.js', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'FastAPI', 'Supabase'],
  },
  {
    id: 'tools',
    label: 'Tools & Design',
    description: 'Interface prototyping, version control, and development environments.',
    items: ['Figma', 'Git & GitHub', 'Visual Studio'],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'ibm-ai',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM',
    domain: 'AI & ML',
  },
  {
    id: 'udemy-ai-python',
    title: 'Artificial Intelligence Using Python',
    issuer: 'Udemy',
    domain: 'AI & ML',
  },
  {
    id: 'infosys-cyber',
    title: 'Cyber Security Fundamentals',
    issuer: 'Infosys Springboard',
    domain: 'Security',
  },
  {
    id: 'ccna-srwe',
    title: 'Switching, Routing, and Wireless Essentials',
    issuer: 'CCNA',
    domain: 'Networking',
  },
  {
    id: 'ccna-ensa',
    title: 'Enterprise Networks, Security, and Automation',
    issuer: 'CCNA',
    domain: 'Security & Networking',
  },
];
