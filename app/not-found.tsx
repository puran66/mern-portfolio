'use client';

import Link from 'next/link';
import { Terminal, Home, ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function NotFound() {
    const [glitchText, setGlitchText] = useState('404');

    useEffect(() => {
        const glitchChars = ['4', '0', '4', '@', '#', '$', '%', '&'];
        let interval: NodeJS.Timeout;

        const glitch = () => {
            interval = setInterval(() => {
                const randomText = Array.from({ length: 3 }, () =>
                    glitchChars[Math.floor(Math.random() * glitchChars.length)]
                ).join('');
                setGlitchText(randomText);

                setTimeout(() => setGlitchText('404'), 100);
            }, 3000);
        };

        glitch();
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
            <div className="max-w-2xl w-full">
                {/* Terminal Window */}
                <div className="bg-neutral-900/95 border border-emerald-500/30 rounded-2xl p-8 shadow-2xl shadow-emerald-500/10">
                    {/* Terminal Header */}
                    <div className="flex items-center gap-2 mb-8 pb-4 border-b border-neutral-800">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <span className="ml-4 text-neutral-500 font-mono text-sm">system_error.log</span>
                    </div>

                    {/* Error Content */}
                    <div className="space-y-6">
                        {/* Glitch 404 */}
                        <div className="text-center">
                            <h1 className="text-9xl font-bold text-emerald-500 font-mono tracking-wider mb-4 animate-pulse">
                                {glitchText}
                            </h1>
                            <div className="flex items-center justify-center gap-2 text-red-500 font-mono text-sm mb-2">
                                <Terminal size={16} className="animate-pulse" />
                                <span>[SYSTEM_ERROR]</span>
                            </div>
                            <h2 className="text-2xl font-bold text-white font-mono mb-2">
                                PAGE_NOT_FOUND
                            </h2>
                            <p className="text-neutral-400 font-mono text-sm">
                                The requested resource does not exist in the current directory tree.
                            </p>
                        </div>

                        {/* Error Details */}
                        <div className="bg-neutral-800/50 border border-neutral-700 rounded-lg p-4 font-mono text-xs text-neutral-400 space-y-1">
                            <div className="flex justify-between">
                                <span>Error Code:</span>
                                <span className="text-red-500">404_NOT_FOUND</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Status:</span>
                                <span className="text-yellow-500">CRITICAL</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Timestamp:</span>
                                <span className="text-emerald-500">{new Date().toISOString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Suggestion:</span>
                                <span className="text-blue-400">RETURN_TO_HOME</span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Link
                                href="/"
                                className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-black font-mono font-bold py-4 px-6 rounded-lg transition-all transform hover:scale-105"
                            >
                                <Home size={18} />
                                RETURN_HOME
                            </Link>
                            <button
                                onClick={() => window.history.back()}
                                className="flex-1 flex items-center justify-center gap-2 bg-neutral-800 hover:bg-neutral-700 text-white font-mono font-bold py-4 px-6 rounded-lg transition-all border border-neutral-700"
                            >
                                <ArrowLeft size={18} />
                                GO_BACK
                            </button>
                        </div>

                        {/* Terminal Prompt */}
                        <div className="pt-4 border-t border-neutral-800">
                            <div className="flex items-center gap-2 text-neutral-500 font-mono text-sm">
                                <span className="text-emerald-500">$</span>
                                <span className="animate-pulse">_</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Note */}
                <p className="text-center text-neutral-600 font-mono text-xs mt-6">
                    // If you believe this is an error, please contact the system administrator
                </p>
            </div>
        </div>
    );
}
