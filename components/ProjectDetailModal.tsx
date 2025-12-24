'use client';

import { X, Code2, Database, Server, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from './ProjectCard';

interface ProjectDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    project: Project | null;
}

export default function ProjectDetailModal({ isOpen, onClose, project }: ProjectDetailModalProps) {
    if (!project) return null;

    const techIcons: Record<string, any> = {
        'MERN': Code2,
        'Node.js': Server,
        'MongoDB': Database,
        'Express': Server,
        'Full-Stack': Code2,
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        onClick={onClose}
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative bg-neutral-900 border border-neutral-800 rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-white transition-colors"
                        >
                            <X size={20} />
                        </button>

                        <div className="flex gap-2 mb-4 flex-wrap">
                            {project.tags.map(t => (
                                <span key={t} className="text-[10px] font-mono border border-neutral-700 px-2 py-0.5 rounded text-neutral-400">{t}</span>
                            ))}
                        </div>

                        <h2 className="text-3xl font-bold text-white mb-4">{project.title}</h2>
                        <p className="text-neutral-400 mb-6 leading-relaxed">{project.desc}</p>

                        {project.url && (
                            <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-black px-6 py-3 rounded-lg font-bold transition-all mb-6 group"
                            >
                                <ExternalLink size={18} className="group-hover:translate-x-0.5 group-hover:translate-y-[-2px] transition-transform" />
                                Visit Live Site
                            </a>
                        )}

                        {project.fullDescription && (
                            <div className="mb-6">
                                <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                                    <Code2 size={18} className="text-emerald-500" />
                                    Project Overview
                                </h3>
                                <p className="text-neutral-400 leading-relaxed">{project.fullDescription}</p>
                            </div>
                        )}

                        {project.techStack && project.techStack.length > 0 && (
                            <div className="mb-6">
                                <h3 className="text-lg font-bold text-white mb-3">Tech Stack</h3>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    {project.techStack.map(tech => {
                                        const Icon = techIcons[tech] || Code2;
                                        return (
                                            <div key={tech} className="flex items-center gap-2 bg-neutral-800/50 border border-neutral-700 rounded-lg p-3">
                                                <Icon size={16} className="text-emerald-500" />
                                                <span className="text-sm text-white">{tech}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {project.features && project.features.length > 0 && (
                            <div className="mb-6">
                                <h3 className="text-lg font-bold text-white mb-3">Key Features</h3>
                                <ul className="space-y-2">
                                    {project.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-neutral-400">
                                            <span className="text-emerald-500 mt-1">▸</span>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {project.challenges && project.challenges.length > 0 && (
                            <div>
                                <h3 className="text-lg font-bold text-white mb-3">Technical Challenges</h3>
                                <ul className="space-y-2">
                                    {project.challenges.map((challenge, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-neutral-400">
                                            <span className="text-emerald-500 mt-1">▸</span>
                                            <span>{challenge}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
