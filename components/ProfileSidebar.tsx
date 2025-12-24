'use client';

import { CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function ProfileSidebar() {
    const stackHealth = [
        { label: 'React / Frontend', val: 70, color: 'bg-blue-500' },
        { label: 'Node / Express', val: 65, color: 'bg-emerald-500' },
        { label: 'MongoDB / Data', val: 60, color: 'bg-green-600' },
        { label: 'TypeScript', val: 50, color: 'bg-blue-400' },
        { label: 'PostgreSQL', val: 50, color: 'bg-indigo-500' }
    ];

    // Calculate experience dynamically
    const [experience, setExperience] = useState('1.5 YEARS');

    useEffect(() => {
        const calculateExperience = () => {
            const startDate = new Date('2024-06-14'); // 14/06/2024
            const currentDate = new Date();

            const diffTime = Math.abs(currentDate.getTime() - startDate.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            const years = Math.floor(diffDays / 365);
            const months = Math.floor((diffDays % 365) / 30);

            if (years > 0 && months > 0) {
                setExperience(`${years}.${months} YEARS`);
            } else if (years > 0) {
                setExperience(`${years} YEAR${years > 1 ? 'S' : ''}`);
            } else {
                setExperience(`${months} MONTH${months > 1 ? 'S' : ''}`);
            }
        };

        calculateExperience();
        // Update every day
        const interval = setInterval(calculateExperience, 1000 * 60 * 60 * 24);

        return () => clearInterval(interval);
    }, []);

    return (
        <aside className="lg:col-span-3 space-y-6">
            <div className="bg-neutral-900/40 border border-neutral-800 rounded-2xl p-6 backdrop-blur-sm">
                <div className="relative mb-6">
                    <div className="w-full aspect-square bg-neutral-800 rounded-xl flex items-center justify-center border border-neutral-700 group overflow-hidden">
                        <img
                            src="/avatar.jpg"
                            alt="Profile Avatar"
                            className="w-full h-full object-cover rounded-xl"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-emerald-500 p-1.5 rounded-lg border-2 border-[#0a0a0a]">
                        <CheckCircle2 size={16} className="text-black" />
                    </div>
                </div>

                <h2 className="text-xl font-bold text-white mb-1">MERN Specialist</h2>
                <p className="text-sm text-neutral-500 mb-6">{experience} Full-Stack Experience</p>

                <div className="space-y-4 pt-4 border-t border-neutral-800">
                    <div className="flex items-center justify-between text-xs">
                        <span className="text-neutral-500">Location</span>
                        <span className="text-white">Surat / Remote</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                        <span className="text-neutral-500">Education</span>
                        <span className="text-white">BCA</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                        <span className="text-neutral-500">Currently At</span>
                        <span className="text-white font-mono">Tameta Tech</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                        <span className="text-neutral-500">Experience</span>
                        <span className="text-emerald-500 font-bold tracking-wider">{experience}</span>
                    </div>
                </div>
            </div>

            <div className="bg-neutral-900/40 border border-neutral-800 rounded-2xl p-6">
                <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-[0.2em] mb-6">Stack Health</h3>
                <div className="space-y-5">
                    {stackHealth.map(s => (
                        <div key={s.label}>
                            <div className="flex justify-between text-[11px] mb-2 uppercase tracking-wide">
                                <span className="text-neutral-400">{s.label}</span>
                                <span className="text-white">{s.val}%</span>
                            </div>
                            <div className="h-1 bg-neutral-800 rounded-full overflow-hidden">
                                <div className={`h-full ${s.color} opacity-80`} style={{ width: `${s.val}%` }} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </aside>
    );
}
