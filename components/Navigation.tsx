'use client';

import { useState, useEffect } from 'react';
import { Github, Activity, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = ['Overview', 'Projects', 'Services'];

interface NavigationProps {
    onDeploymentClick: () => void;
}

export default function Navigation({ onDeploymentClick }: NavigationProps) {
    const [activeSection, setActiveSection] = useState('overview');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isScrolling, setIsScrolling] = useState(false);

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            // Set scrolling flag to prevent scroll handler from interfering
            setIsScrolling(true);
            setActiveSection(sectionId);

            // Get element position and subtract navbar height (64px) plus some padding (20px)
            const navbarHeight = 64;
            const padding = 20;
            const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - navbarHeight - padding;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            setMobileMenuOpen(false);

            // Clear scrolling flag after animation completes
            setTimeout(() => {
                setIsScrolling(false);
            }, 1000);
        }
    };

    useEffect(() => {
        const handleScroll = () => {
            // Don't update active section during manual scrolling
            if (isScrolling) return;

            const sections = navItems.map(item => item.toLowerCase());
            const scrollPosition = window.scrollY + 200;

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const offsetTop = element.offsetTop;
                    const offsetBottom = offsetTop + element.offsetHeight;

                    if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isScrolling]);

    return (
        <nav className="border-b border-neutral-800 bg-black/80 backdrop-blur-xl sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 group cursor-pointer" onClick={() => scrollToSection('overview')}>
                        <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center text-black font-black">M</div>
                        <span className="font-bold text-white tracking-tight group-hover:text-emerald-400 transition-colors">STACK_DEV</span>
                    </div>
                    <div className="hidden md:flex h-4 w-px bg-neutral-800 mx-2" />
                    <div className="hidden md:flex items-center gap-2 text-[10px] font-mono text-neutral-500">
                        <Activity size={12} className="text-emerald-500 animate-pulse" />
                        SYSTEM STATUS: OPTIMAL
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="hidden md:flex items-center gap-6 text-sm mr-4">
                        {navItems.map(item => (
                            <button
                                key={item}
                                onClick={() => scrollToSection(item.toLowerCase())}
                                className={`hover:text-emerald-400 transition-colors ${activeSection === item.toLowerCase() ? 'text-emerald-400' : 'text-neutral-400'
                                    }`}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                    <a href="https://github.com/puran66" target="_blank" rel="noopener noreferrer" className="p-2 text-neutral-400 hover:text-white transition-colors">
                        <Github size={20} />
                    </a>
                    <button
                        onClick={onDeploymentClick}
                        className="hidden md:block bg-white hover:bg-emerald-500 text-black px-5 py-2 rounded-lg text-sm font-bold transition-all transform active:scale-95 shadow-lg shadow-white/5"
                    >
                        Available for Hire
                    </button>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-white"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden border-t border-neutral-800 bg-black"
                    >
                        <div className="px-4 py-4 space-y-3">
                            {navItems.map(item => (
                                <button
                                    key={item}
                                    onClick={() => scrollToSection(item.toLowerCase())}
                                    className={`block w-full text-left py-2 px-3 rounded transition-colors ${activeSection === item.toLowerCase()
                                        ? 'text-emerald-400 bg-emerald-500/10'
                                        : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
                                        }`}
                                >
                                    {item}
                                </button>
                            ))}
                            <button
                                onClick={onDeploymentClick}
                                className="w-full bg-white hover:bg-emerald-500 text-black px-5 py-2 rounded-lg text-sm font-bold transition-all"
                            >
                                Available for Hire
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
