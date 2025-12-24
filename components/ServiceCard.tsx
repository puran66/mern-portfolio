'use client';

import { Zap } from 'lucide-react';

interface Service {
    method: string;
    path: string;
    title: string;
    desc: string;
}

interface ServiceCardProps {
    service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
    const { title, method, path, desc } = service;

    return (
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 hover:border-emerald-500/50 transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 opacity-5 group-hover:opacity-10 transition-opacity">
                <Zap size={40} />
            </div>
            <div className="flex items-center gap-2 mb-3">
                <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-500/10 text-emerald-500 rounded border border-emerald-500/20">{method}</span>
                <code className="text-xs text-neutral-500">{path}</code>
            </div>
            <h3 className="text-white font-semibold mb-2 group-hover:text-emerald-400">{title}</h3>
            <p className="text-sm text-neutral-400 leading-relaxed">{desc}</p>
        </div>
    );
}
