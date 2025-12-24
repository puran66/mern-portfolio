'use client';

import { Cpu, Linkedin, Github } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="border-t border-neutral-900 bg-black py-12">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-neutral-900 rounded-lg flex items-center justify-center border border-neutral-800">
                        <Cpu size={20} className="text-emerald-500" />
                    </div>
                    <div>
                        <h4 className="text-white font-bold text-sm tracking-wide">MERN_STACK_ENGINE</h4>
                        <p className="text-[10px] text-neutral-500 font-mono tracking-tighter uppercase">Deployed on Global Edge Network</p>
                    </div>
                </div>

                <div className="flex gap-8 items-center">
                    <div className="flex flex-col items-end">
                        <span className="text-[10px] text-neutral-600 font-bold uppercase tracking-widest">Connect</span>
                        <div className="flex gap-4 mt-2">
                            <a href="https://in.linkedin.com/in/puran-vishwakarma-a64819285" target="_blank" rel="noopener noreferrer">
                                <Linkedin size={18} className="hover:text-emerald-500 cursor-pointer transition-colors" />
                            </a>
                            <a href="https://github.com/puran66" target="_blank" rel="noopener noreferrer">
                                <Github size={18} className="hover:text-emerald-500 cursor-pointer transition-colors" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mt-12 text-center text-[10px] text-neutral-800 font-mono">
                &copy; {new Date().getFullYear()} // CLEAN_CODE_ONLY // ALL_RIGHTS_RESERVED
            </div>
        </footer>
    );
}
