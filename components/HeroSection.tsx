'use client';

import { ChevronRight } from 'lucide-react';

interface HeroSectionProps {
    onContactClick: () => void;
}

export default function HeroSection({ onContactClick }: HeroSectionProps) {
    const scrollToProjects = () => {
        const element = document.getElementById('projects');
        if (element) {
            // Get element position and subtract navbar height (64px) plus some padding (20px)
            const navbarHeight = 64;
            const padding = 20;
            const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - navbarHeight - padding;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section id="overview" className="relative bg-neutral-900 border border-neutral-800 rounded-3xl p-8 md:p-12 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px] -mr-32 -mt-32" />
            <div className="relative z-10">
                <span className="text-emerald-500 font-mono text-sm mb-4 block tracking-tighter">&lt;engineering_solutions /&gt;</span>
                <h1 className="text-4xl md:text-5xl font-black text-white mb-6 leading-[1.1]">
                    Converting complex ideas into <br />
                    <span className="text-emerald-500">scalable code.</span>
                </h1>
                <p className="text-neutral-400 max-w-xl text-lg mb-8 leading-relaxed">
                    I am a full-stack developer dedicated to building high-performance MERN applications.
                    I specialize in clean architecture, API optimization, and seamless user experiences.
                </p>
                <div className="flex flex-wrap gap-4">
                    <button
                        onClick={scrollToProjects}
                        className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-black px-6 py-3 rounded-xl font-bold transition-all group"
                    >
                        View Real-World Projects <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button
                        onClick={onContactClick}
                        className="flex items-center gap-2 border border-neutral-700 hover:border-neutral-500 text-white px-6 py-3 rounded-xl font-bold transition-all"
                    >
                        Contact for Micro-jobs
                    </button>
                </div>
            </div>
        </section>
    );
}
