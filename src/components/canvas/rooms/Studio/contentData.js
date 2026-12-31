/**
 * Studio Content Data — Mohammed Zameeruddin R. (ZAMEER)
 *
 * Each item is displayed on a monitor, retro TV, or phone in the Studio tower.
 * Platforms: 'youtube' (Projects & Demos), 'blog' (Achievements & Internship), 'tiktok' (Profile & Links)
 */

export const PLATFORM_CONFIG = {
    youtube: {
        color: '#FF0000',
        accentColor: '#cc0000',
        icon: '▶',
        label: 'Projects',
        shape: 'tv', // Wide CRT style
    },
    blog: {
        color: '#4A90D9',
        accentColor: '#2d6cb5',
        icon: '📝',
        label: 'Journey',
        shape: 'monitor', // Thin desktop monitor
    },
    tiktok: {
        color: '#1a1a1a',
        accentColor: '#555555',
        icon: '✨',
        label: 'Highlights',
        shape: 'phone', // Vertical phone
    },
};

const LINKEDIN_URL = 'https://www.linkedin.com/in/mohammed-zameeruddin-r-3439b5431/';
const GITHUB_URL = 'https://github.com/pinkman007252';
const LEETCODE_URL = 'https://leetcode.com/u/zameer007/';

const RAW_CONTENT_DATA = [
    // ============ Featured Projects (TVs) ============
    {
        id: 'proj-001',
        platform: 'youtube',
        title: 'NerdStream (Nodo) — Less scrolling. More thinking.',
        description: 'Long-form knowledge video discovery platform where editors curate YouTube videos (10+ min). Built with React, TypeScript, Vite, TanStack Query, Express, Zod, and Supabase (RLS).',
        frontTexture: '/textures/studio/tvfront_filmikprojektdlamultiego.webp',
        paintedFrontTexture: '/textures/studio/tvfront_filmikprojektdlamultiego_painted.webp',
        thumbnail: null,
        url: 'https://nodo-pi-sepia.vercel.app/',
        date: '2026-06-01',
        views: 'LIVE',
        duration: 'App',
    },
    {
        id: 'proj-002',
        platform: 'youtube',
        title: 'Letterpotti — Track films you\'ve watched',
        description: 'A sleek cinema journal and film-tracking web application built for movie lovers to log watched films, organize personal watchlists, and reflect on favorite movies.',
        frontTexture: '/textures/studio/tvfront_filmikedytowaniezdjec.webp',
        paintedFrontTexture: '/textures/studio/tvfront_filmikedytowaniezdjec_painted.webp',
        thumbnail: null,
        url: 'https://letterpotti.vercel.app/',
        date: '2026-05-15',
        views: 'LIVE',
        duration: 'App',
    },
    {
        id: 'proj-003',
        platform: 'youtube',
        title: 'MediBook — Doctor Appointment System',
        description: 'Full-stack medical appointment platform with separate role-based dashboards for patients and doctors, JWT authentication, bcrypt security, token-based queuing, and medical records.',
        thumbnail: null,
        url: 'https://github.com/pinkman007252/1app',
        date: '2026-04-10',
        views: 'CODE',
        duration: 'Full-Stack',
    },
    {
        id: 'proj-004',
        platform: 'youtube',
        title: 'SkillSwap — Peer-to-Peer Skill Exchange',
        description: 'A peer-to-peer learning platform enabling users to exchange skills instead of paying for courses, with complementary skill matching, WebSockets, JWT, and a Python AI/ML recommendation roadmap.',
        thumbnail: null,
        url: GITHUB_URL,
        date: '2026-03-20',
        views: 'WIP',
        duration: 'AI + Web',
    },
    {
        id: 'proj-005',
        platform: 'youtube',
        title: 'NerdStream Source Code (GitHub)',
        description: 'Explore the monorepo architecture: React + TypeScript frontend, Express + Zod backend, Supabase PostgreSQL schema with Row-Level Security, and automated tests.',
        thumbnail: null,
        url: 'https://github.com/pinkman007252/nodo',
        date: '2026-03-01',
        views: 'REPO',
        duration: 'TypeScript',
    },
    {
        id: 'proj-006',
        platform: 'youtube',
        title: 'Letterpotti Source Code (GitHub)',
        description: 'Source repository for Letterpotti, the film-tracking journal deployed on Vercel.',
        thumbnail: null,
        url: 'https://github.com/pinkman007252/letterpotti',
        date: '2026-02-15',
        views: 'REPO',
        duration: 'Web App',
    },
    {
        id: 'proj-007',
        platform: 'youtube',
        title: 'MediBook Backend & API Design',
        description: 'Node.js, Express.js, JWT authentication, bcrypt.js password hashing, and built-in node:sqlite database setup with Vercel deployment config.',
        thumbnail: null,
        url: 'https://github.com/pinkman007252/1app',
        date: '2026-01-25',
        views: 'API',
        duration: 'Node.js',
    },
    {
        id: 'proj-008',
        platform: 'youtube',
        title: 'LeetCode Problem Solving',
        description: 'Strengthening Data Structures, Algorithms, and problem-solving skills in Java and Python on LeetCode.',
        thumbnail: null,
        url: LEETCODE_URL,
        date: '2026-01-10',
        views: 'DSA',
        duration: 'Java/Py',
    },

    // ============ Experience, Education & Certs (Monitors) ============
    {
        id: 'blog-001',
        platform: 'blog',
        title: 'AI & ML Intern — ZEN 1 Tech, Coimbatore',
        description: 'Jul 2026 · 19 Days · On-site · MSME-Recognized · ISO 9001. Applied core AI/ML concepts in a production environment, gaining hands-on experience in model deployment and optimization.',
        frontTexture: '/textures/studio/monitorfront_postnafbdoublewinner.webp',
        paintedFrontTexture: '/textures/studio/monitorfront_postnafbdoublewinner_painted.webp',
        thumbnail: null,
        url: LINKEDIN_URL,
        date: '2026-07-01',
        readTime: 'Intern',
    },
    {
        id: 'blog-002',
        platform: 'blog',
        title: 'B.Sc. Artificial Intelligence & Data Science',
        description: 'VETIAS, Tamil Nadu (Expected Graduation: 2027 · 70%). Building a strong foundation across AI/ML, Python, Java, SQL, and full-stack software engineering.',
        thumbnail: null,
        url: LINKEDIN_URL,
        date: '2024-06-01',
        readTime: 'Degree',
    },
    {
        id: 'blog-003',
        platform: 'blog',
        title: 'Oracle Cloud Certification (2024)',
        description: 'Certified in cloud fundamentals and core Oracle Cloud infrastructure concepts.',
        thumbnail: null,
        url: LINKEDIN_URL,
        date: '2024-11-01',
        readTime: 'Cert',
    },
    {
        id: 'blog-004',
        platform: 'blog',
        title: 'Web Development Foundation — IBM SkillsBuild',
        description: 'Completed September 2025. Covered modern responsive frontend and web architecture foundations.',
        thumbnail: null,
        url: LINKEDIN_URL,
        date: '2025-09-01',
        readTime: 'Cert',
    },
    {
        id: 'blog-005',
        platform: 'blog',
        title: 'Network Security Fundamentals — Infosys',
        description: 'Completed December 2025 via Infosys Springboard. Explored core network defense and security principles.',
        thumbnail: null,
        url: LINKEDIN_URL,
        date: '2025-12-01',
        readTime: 'Cert',
    },
    {
        id: 'blog-006',
        platform: 'blog',
        title: 'MongoDB Certificate — VETIAS College (2024)',
        description: 'Hands-on NoSQL database modeling, CRUD operations, and document-oriented backend storage.',
        thumbnail: null,
        url: LINKEDIN_URL,
        date: '2024-09-15',
        readTime: 'Cert',
    },
    {
        id: 'blog-007',
        platform: 'blog',
        title: 'Basic Level Prompt Engineering — Infosys',
        description: 'Completed via Infosys Springboard. Learned structured prompting techniques for modern AI models.',
        thumbnail: null,
        url: LINKEDIN_URL,
        date: '2025-10-15',
        readTime: 'Cert',
    },
    {
        id: 'blog-008',
        platform: 'blog',
        title: 'Awards: Live Portrait & Fashion Walk',
        description: '2nd place in Live Portrait Competition (Lions Club, Erode, 2022) & 1st place in Ramp Walk / Fashion Walk (VETIAS, Thindal).',
        thumbnail: null,
        url: LINKEDIN_URL,
        date: '2025-08-01',
        readTime: 'Awards',
    },

    // ============ Quick Profile Cards (Phones) ============
    {
        id: 'tt-001',
        platform: 'tiktok',
        title: 'Hey! I\'m Zameer 👋',
        description: 'Aspiring Software Developer & B.Sc. AI & Data Science student based in Tamil Nadu, India.',
        frontTexture: '/textures/studio/phonefront_followmeontiktok.webp',
        paintedFrontTexture: '/textures/studio/phonefront_followmeontiktok_painted.webp',
        thumbnail: null,
        url: LINKEDIN_URL,
        date: '2026-07-01',
        views: 'HI',
        likes: '👋',
    },
    {
        id: 'tt-002',
        platform: 'tiktok',
        title: 'Connect on LinkedIn',
        description: 'Let\'s connect and collaborate on full-stack web & AI/ML projects.',
        thumbnail: null,
        url: LINKEDIN_URL,
        date: '2026-06-20',
        views: 'IN',
        likes: 'Connect',
    },
    {
        id: 'tt-003',
        platform: 'tiktok',
        title: 'Explore GitHub',
        description: 'Browse NerdStream, MediBook, and more repositories.',
        thumbnail: null,
        url: GITHUB_URL,
        date: '2026-06-15',
        views: 'GIT',
        likes: 'Repos',
    },
    {
        id: 'tt-004',
        platform: 'tiktok',
        title: 'LeetCode Profile',
        description: 'Practice & problem solving at leetcode.com/u/zameer007.',
        thumbnail: null,
        url: LEETCODE_URL,
        date: '2026-06-10',
        views: 'LC',
        likes: 'Code',
    },
    {
        id: 'tt-005',
        platform: 'tiktok',
        title: 'Languages Spoken',
        description: 'Tamil & English (Professional) · Hindi (Professional) · Malayalam (Intermediate).',
        thumbnail: null,
        url: LINKEDIN_URL,
        date: '2026-05-28',
        views: '4',
        likes: 'Langs',
    },
    {
        id: 'tt-006',
        platform: 'tiktok',
        title: 'Core Languages',
        description: 'Java · Python · SQL · JavaScript · HTML · CSS',
        thumbnail: null,
        url: GITHUB_URL,
        date: '2026-05-20',
        views: '6',
        likes: 'Tech',
    },
    {
        id: 'tt-007',
        platform: 'tiktok',
        title: 'AI / ML Focus',
        description: 'Artificial Intelligence · Machine Learning · Automation · TensorFlow.js · Neural Networks (Learning)',
        thumbnail: null,
        url: LINKEDIN_URL,
        date: '2026-05-12',
        views: 'AI',
        likes: 'ML',
    },
    {
        id: 'tt-008',
        platform: 'tiktok',
        title: 'Web Development Stack',
        description: 'React.js · Node.js · Express.js · JWT · MongoDB · Axios',
        thumbnail: null,
        url: GITHUB_URL,
        date: '2026-05-01',
        views: 'MERN',
        likes: 'Stack',
    },
    {
        id: 'tt-009',
        platform: 'tiktok',
        title: 'Tools & Design',
        description: 'Git · GitHub · Figma (Learning)',
        thumbnail: null,
        url: GITHUB_URL,
        date: '2026-04-18',
        views: 'DEV',
        likes: 'Tools',
    },
    {
        id: 'tt-010',
        platform: 'tiktok',
        title: 'Higher Secondary (XII)',
        description: 'Al Ameen, Tamil Nadu · 2024 · Marks: 386 / 600',
        thumbnail: null,
        url: LINKEDIN_URL,
        date: '2024-05-01',
        views: 'XII',
        likes: '2024',
    },
    {
        id: 'tt-011',
        platform: 'tiktok',
        title: 'Secondary School (X)',
        description: 'Al Ameen, Tamil Nadu · 2022 · Marks: 310 / 500',
        thumbnail: null,
        url: LINKEDIN_URL,
        date: '2022-05-01',
        views: 'X',
        likes: '2022',
    },
    {
        id: 'tt-012',
        platform: 'tiktok',
        title: 'Email Me Directly',
        description: 'mohammedzameeruddinrr@gmail.com · 6379796788',
        thumbnail: null,
        url: 'mailto:mohammedzameeruddinrr@gmail.com',
        date: '2026-06-25',
        views: 'MAIL',
        likes: 'Say Hi',
    },
];

const ytTextures = ['/textures/studio/tvfront_filmikprojektdlamultiego.webp', '/textures/studio/tvfront_filmikedytowaniezdjec.webp'];
const ytPaintedTextures = ['/textures/studio/tvfront_filmikprojektdlamultiego_painted.webp', '/textures/studio/tvfront_filmikedytowaniezdjec_painted.webp'];
const blogTextures = ['/textures/studio/monitorfront_postnafbdoublewinner.webp'];
const blogPaintedTextures = ['/textures/studio/monitorfront_postnafbdoublewinner_painted.webp'];
const ttTextures = ['/textures/studio/phonefront_followmeontiktok.webp'];
const ttPaintedTextures = ['/textures/studio/phonefront_followmeontiktok_painted.webp'];

let ytIdx = 0, blogIdx = 0, ttIdx = 0;
let ytPIdx = 0, blogPIdx = 0, ttPIdx = 0;

export const CONTENT_DATA = RAW_CONTENT_DATA.map((item) => {
    return {
        ...item,
        frontTexture: item.frontTexture || (
            item.platform === 'youtube' ? ytTextures[ytIdx++ % ytTextures.length] :
                item.platform === 'blog' ? blogTextures[blogIdx++ % blogTextures.length] :
                    ttTextures[ttIdx++ % ttTextures.length]
        ),
        paintedFrontTexture: item.paintedFrontTexture || (
            item.platform === 'youtube' ? ytPaintedTextures[ytPIdx++ % ytPaintedTextures.length] :
                item.platform === 'blog' ? blogPaintedTextures[blogPIdx++ % blogPaintedTextures.length] :
                    ttPaintedTextures[ttPIdx++ % ttPaintedTextures.length]
        )
    };
});

// Helper to get content by platform
export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

// Get latest content (for "On Air" indicator)
export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
};
