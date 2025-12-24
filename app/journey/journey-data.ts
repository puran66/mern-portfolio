export interface JourneyLog {
    id: string;
    timestamp: string; // Format: YYYY.MM.DD
    mission: string;
    description: string;
    mediaType: 'image' | 'video';
    mediaSrc: string;
    mediaAlt?: string;
    tags?: string[];
}

export const JOURNEY_DATA: JourneyLog[] = [
    {
        id: 'log-001',
        timestamp: '2024.01.15',
        mission: 'INITIALIZATION: First Steps in Web Development',
        description: 'Began my journey into web development. Learned the fundamentals of HTML, CSS, and JavaScript. Built my first static website and discovered the power of creating interactive experiences.',
        mediaType: 'image',
        mediaSrc: '/journey/web-dev-start.jpg',
        mediaAlt: 'Web development workspace',
        tags: ['HTML', 'CSS', 'JavaScript']
    },
    {
        id: 'log-002',
        timestamp: '2024.03.22',
        mission: 'FRAMEWORK INTEGRATION: React Mastery',
        description: 'Dove deep into React ecosystem. Mastered component-based architecture, hooks, and state management. Built several interactive applications and learned the importance of component reusability.',
        mediaType: 'image',
        mediaSrc: '/journey/react-learning.jpg',
        mediaAlt: 'React development',
        tags: ['React', 'Hooks', 'Components']
    },
    {
        id: 'log-003',
        timestamp: '2024.06.10',
        mission: 'BACKEND DEPLOYMENT: Node.js & Express',
        description: 'Expanded into backend development with Node.js and Express. Created RESTful APIs, implemented authentication systems, and learned database management with MongoDB.',
        mediaType: 'image',
        mediaSrc: '/journey/backend-dev.jpg',
        mediaAlt: 'Backend development',
        tags: ['Node.js', 'Express', 'MongoDB', 'REST API']
    },
    {
        id: 'log-004',
        timestamp: '2024.09.05',
        mission: 'FULL-STACK ACHIEVEMENT: MERN Stack Projects',
        description: 'Successfully integrated frontend and backend knowledge. Built complete MERN stack applications with authentication, real-time features, and deployed to production environments.',
        mediaType: 'image',
        mediaSrc: '/journey/mern-stack.jpg',
        mediaAlt: 'MERN stack development',
        tags: ['MERN', 'Full-Stack', 'Deployment']
    },
    {
        id: 'log-005',
        timestamp: '2024.12.24',
        mission: 'CURRENT MISSION: Advanced Next.js & Modern Web',
        description: 'Currently mastering Next.js, TypeScript, and modern web technologies. Building performant, SEO-optimized applications with server-side rendering and static generation. Exploring advanced animation libraries and UI/UX design patterns.',
        mediaType: 'image',
        mediaSrc: '/journey/nextjs-dev.jpg',
        mediaAlt: 'Next.js development',
        tags: ['Next.js', 'TypeScript', 'SSR', 'Animation']
    }
];
