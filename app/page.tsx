'use client';

import { useState } from 'react';
import { Layers, Terminal } from 'lucide-react';
import BootingScreen from '@/components/BootingScreen';
import Navigation from '@/components/Navigation';
import ProfileSidebar from '@/components/ProfileSidebar';
import HeroSection from '@/components/HeroSection';
import ProjectCard, { type Project } from '@/components/ProjectCard';
import ServiceCard from '@/components/ServiceCard';
import Footer from '@/components/Footer';
import ContactModal from '@/components/ContactModal';
import ProjectDetailModal from '@/components/ProjectDetailModal';
import DeploymentBriefModal from '@/components/DeploymentBriefModal';


const projects: Project[] = [
    {
        id: '1',
        title: "DOORLIGHT",
        tags: ["Next.js", "NextAuth", "REST API"],
        desc: "A dual-portal Real Estate platform engineered for high-intent property transactions with Buyer Hub and Agent Command Center.",
        url: "https://doorlight.com/",
        fullDescription: "A dual-portal Real Estate platform engineered for high-intent property transactions. The system bifurcates user experiences into a Buyer Hub and an Agent Command Center, ensuring seamless lead lifecycle management.",
        techStack: ["Next.js", "NextAuth", "Google Auth", "Apple Auth", "Facebook Auth", "REST API", "Server Components"],
        features: [
            "Server Components for optimized SEO and client-side interactivity",
            "Multi-channel authentication (Google, Apple, Facebook)",
            "Save Search persistence and automated interest-raising triggers",
            "Dynamic agent matching algorithms",
            "Comprehensive agent dashboard with lead heatmaps",
            "Property inventory management system",
            "Direct buyer-agent connectivity tools",
            "Real-time property filtering"
        ],
        challenges: [
            "Orchestrated complex RESTful API consumption for data synchronization",
            "Implemented robust multi-channel auth system with NextAuth",
            "Developed dynamic agent matching algorithms",
            "Built comprehensive lead lifecycle management system"
        ]
    },
    {
        id: '2',
        title: "QUETZAL-POS",
        tags: ["Offline-First", "Inventory", "ACID"],
        desc: "A high-performance Point-of-Sale solution engineered for retail resilience with offline-first architecture.",
        url: "https://www.quetzalpos.com/",
        fullDescription: "A high-performance Point-of-Sale (POS) solution engineered for retail resilience. The system is designed to maintain full inventory and transaction integrity even during network outages, utilizing local synchronization logic.",
        techStack: ["Local Storage", "REST API", "ACID Compliance", "SKU Management", "Sync Engine"],
        features: [
            "Complex SKU variations and category hierarchies",
            "Real-time stock adjustments and tracking",
            "Offline-first logic with local storage caching",
            "Store remains operational without internet connection",
            "Quantity tracking with low-stock alerts",
            "Automated inventory reconciliation via APIs",
            "ACID compliance during stock updates",
            "Data corruption prevention mechanisms"
        ],
        challenges: [
            "Developed robust Product Management Module for complex SKU variations",
            "Integrated local storage caching for offline resilience",
            "Engineered core logic for quantity tracking and alerts",
            "Orchestrated backend API integration with ACID compliance"
        ]
    },
    {
        id: '3',
        title: "GMS HAPPYPET",
        tags: ["ERP", "Node.js", "MongoDB"],
        desc: "A specialized B2B management ecosystem for high-scale pet grooming and veterinary facilities with unified dashboard.",
        url: "https://app.happypet.tech/login",
        fullDescription: "A specialized B2B management ecosystem designed for high-scale pet grooming and veterinary facilities. The platform synchronizes medical records (vaccinations), staff scheduling, and inventory logistics into a single unified dashboard.",
        techStack: ["Node.js", "Express", "MongoDB", "REST API", "Vaccine Tracking", "Scheduling Engine"],
        features: [
            "Vaccine Tracking Module with strict data integrity",
            "Pet medical history with automated booster reminders",
            "Staff assignment and scheduling optimization",
            "Resource allocation across multiple grooming branches",
            "Comprehensive inventory management for pharmaceuticals",
            "Real-time stock depletion tracking",
            "Unified dashboard for medical, staff, and inventory data",
            "Scalable MongoDB collections for relational data"
        ],
        challenges: [
            "Engineered Vaccine Tracking Module ensuring strict data integrity",
            "Developed backend logic for staff assignment across multiple branches",
            "Built inventory management with real-time depletion logic",
            "Executed deep-layer bug fixing and API refactoring",
            "Architected scalable MongoDB schema for complex relational data",
            "Significantly reduced response latency for complex queries"
        ]
    },
    {
        id: '4',
        title: "GLA BACKEND",
        tags: ["NestJS", "PostgreSQL", "TypeScript"],
        desc: "A mission-critical ERP and E-commerce backend for the diamond industry managing luxury asset lifecycle and financial settlements.",
        url: "http://18.139.88.113:3032/dashboard/app/",
        fullDescription: "A mission-critical ERP and E-commerce backend designed for the high-stakes diamond industry. The system manages the entire lifecycle of luxury assets—from raw purchase and warehouse tracking to final sales and commission-based financial settlements.",
        techStack: ["NestJS", "TypeScript", "PostgreSQL", "Roles & Permissions", "Commission Engine", "Modular Architecture"],
        features: [
            "Modular NestJS architecture with strict type safety",
            "High-performance PostgreSQL for complex relational data",
            "Multi-warehouse inventory tracking system",
            "Robust Roles & Permissions engine for access control",
            "Commission & Unit Modules with precise calculation logic",
            "Sales-based payout automation",
            "Luxury item categorization system",
            "Integrated marketing assets (Banners) module",
            "Customer touchpoints (Contact/Inquiry) system",
            "Bridge between backend inventory and frontend commerce"
        ],
        challenges: [
            "Built modular NestJS architecture ensuring type safety for financial modules",
            "Architected PostgreSQL database for intricate multi-warehouse relationships",
            "Developed granular access control for sensitive financial operations",
            "Engineered precise commission calculation logic for luxury sales",
            "Integrated content and communication modules for seamless commerce"
        ]
    }
];

const services = [
    {
        method: "POST",
        path: "/api/figma-to-react",
        title: "Figma to React Conversion",
        desc: "Turning UI designs into responsive, pixel-perfect code with modern React best practices."
    },
    {
        method: "POST",
        path: "/api/rest-api",
        title: "Custom RESTful API Development",
        desc: "Building secure backend systems with Node.js and Express for scalable applications."
    },
    {
        method: "POST",
        path: "/api/sheets-integration",
        title: "Google Sheets Database Integration",
        desc: "Connecting web forms and dashboards to Google Sheets for easy data management."
    },
    {
        method: "PATCH",
        path: "/ui/optimize",
        title: "React Component Optimization",
        desc: "Fixing UI bugs and improving frontend performance/speed for better user experience."
    },
    {
        method: "POST",
        path: "/auth/secure",
        title: "Secure User Authentication",
        desc: "Implementing JWT, OAuth, or Firebase login/signup systems with industry standards."
    },
    {
        method: "POST",
        path: "/api/integration",
        title: "Third-Party API Integration",
        desc: "Connecting your app to Stripe (Payments), Twilio (SMS), or Social Media platforms."
    },
    {
        method: "POST",
        path: "/db/schema",
        title: "MongoDB Schema Design",
        desc: "Architecting and optimizing databases for scalability and performance."
    },
    {
        method: "POST",
        path: "/saas/dashboard",
        title: "SaaS Dashboard Development",
        desc: "Building admin panels with real-time data visualization and analytics."
    },
    {
        method: "POST",
        path: "/deploy/devops",
        title: "Deployment & DevOps",
        desc: "Launching applications on Vercel, Netlify, AWS, or DigitalOcean with CI/CD."
    },
    {
        method: "POST",
        path: "/state/management",
        title: "State Management Setup",
        desc: "Implementing Redux Toolkit or Context API for complex data flows."
    },
    {
        method: "POST",
        path: "/ecommerce/features",
        title: "E-commerce Feature Development",
        desc: "Building custom shopping carts, product filters, and checkout pages."
    },
    {
        method: "PUT",
        path: "/nextjs/ssr-ssg",
        title: "Next.js SSR/SSG",
        desc: "Converting React apps to Next.js for better SEO and faster load times."
    },
    {
        method: "POST",
        path: "/pwa/setup",
        title: "Progressive Web Apps (PWA)",
        desc: "Making websites work offline and installable on mobile devices."
    },
    {
        method: "POST",
        path: "/forms/automation",
        title: "Form Automation",
        desc: "Connecting website contact forms to automated email or database responses."
    },
    {
        method: "PUT",
        path: "/code/refactor",
        title: "Code Refactoring",
        desc: "Cleaning up \"spaghetti code\" to make it modern, modular, and maintainable."
    }
];

export default function Home() {
    const [booting, setBooting] = useState(true);
    const [contactModalOpen, setContactModalOpen] = useState(false);
    const [deploymentModalOpen, setDeploymentModalOpen] = useState(false);
    const [deploymentMode, setDeploymentMode] = useState<'hire' | 'micro-jobs'>('hire');
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    if (booting) {
        return <BootingScreen onComplete={() => setBooting(false)} />;
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-neutral-300 font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
            <Navigation onDeploymentClick={() => { setDeploymentMode('hire'); setDeploymentModalOpen(true); }} />

            <main className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
                <aside className="lg:col-span-3">
                    <ProfileSidebar />
                </aside>

                <div className="lg:col-span-9 space-y-10">
                    <HeroSection onContactClick={() => { setDeploymentMode('micro-jobs'); setDeploymentModalOpen(true); }} />

                    {/* Projects Section */}
                    <section id="projects" aria-labelledby="projects-heading">
                        <header className="flex items-center gap-3 mb-6">
                            <Layers className="text-emerald-500" size={24} />
                            <h2 id="projects-heading" className="text-2xl font-bold text-white tracking-tight">
                                DEPLOYED_SYSTEMS
                            </h2>
                        </header>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {projects.map(project => (
                                <ProjectCard
                                    key={project.id}
                                    project={project}
                                    onClick={() => setSelectedProject(project)}
                                />
                            ))}
                        </div>
                    </section>

                    {/* Services Section */}
                    <section id="services" aria-labelledby="services-heading">
                        <header className="flex items-center gap-3 mb-6">
                            <Terminal className="text-emerald-500" size={24} />
                            <h2 id="services-heading" className="text-2xl font-bold text-white tracking-tight">
                                AVAILABLE_SERVICES
                            </h2>
                        </header>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {services.map(service => (
                                <ServiceCard
                                    key={service.path}
                                    service={service}
                                />
                            ))}
                        </div>
                    </section>
                </div>
            </main>

            <Footer />

            {/* Modals */}
            <ContactModal
                isOpen={contactModalOpen}
                onClose={() => setContactModalOpen(false)}
                preSelectedService=""
            />
            <ProjectDetailModal
                isOpen={selectedProject !== null}
                onClose={() => setSelectedProject(null)}
                project={selectedProject}
            />
            <DeploymentBriefModal
                isOpen={deploymentModalOpen}
                onClose={() => setDeploymentModalOpen(false)}
                mode={deploymentMode}
            />
        </div>
    );
}
