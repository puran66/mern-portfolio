'use client';

import { ExternalLink } from 'lucide-react';

export interface Project {
    id: string;
    title: string;
    tags: string[];
    desc: string;
    url?: string;
    fullDescription?: string;
    techStack?: string[];
    features?: string[];
    challenges?: string[];
}

interface ProjectCardProps {
    project: Project;
    onClick: (project: Project) => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
    return (
        <div
            onClick={() => onClick(project)}
            className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-6 hover:translate-y-[-4px] transition-all cursor-pointer group"
        >
            <div className="flex gap-2 mb-4 flex-wrap">
                {project.tags.map(t => (
                    <span key={t} className="text-[10px] font-mono border border-neutral-700 px-2 py-0.5 rounded text-neutral-400">{t}</span>
                ))}
            </div>
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-500 transition-colors">{project.title}</h3>
            <p className="text-sm text-neutral-500 leading-relaxed mb-6">{project.desc}</p>
            <div className="flex items-center gap-2 text-xs text-emerald-500 font-bold">
                VIEW DETAILS <ExternalLink size={12} />
            </div>
        </div>
    );
}
