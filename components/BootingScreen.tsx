'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function BootingScreen({ onComplete }: { onComplete: () => void }) {
    const [systemLogs, setSystemLogs] = useState<string[]>([]);

    useEffect(() => {
        const logs = [
            "Initializing MERN Environment...",
            "MongoDB Connection: ESTABLISHED",
            "Node.js Runtime: ACTIVE",
            "Express Middleware: LOADED",
            "React Virtual DOM: MOUNTED",
            "Ready for deployment."
        ];

        let i = 0;
        const interval = setInterval(() => {
            if (i < logs.length) {
                setSystemLogs(prev => [...prev, logs[i]]);
                i++;
            } else {
                setTimeout(() => onComplete(), 500);
                clearInterval(interval);
            }
        }, 400);
        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center font-mono text-emerald-500 p-6">
            <motion.div
                className="w-full max-w-sm space-y-1.5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                {systemLogs.map((log, i) => (
                    <motion.div
                        key={i}
                        className="text-sm"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.1 }}
                    >
                        <span className="opacity-40 mr-2">$</span>
                        {log}
                    </motion.div>
                ))}
                <div className="pt-4 flex items-center gap-3">
                    <div className="h-1 flex-1 bg-neutral-900 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-emerald-500"
                            initial={{ width: '0%' }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 2.4, ease: 'easeInOut' }}
                        />
                    </div>
                    <motion.span
                        className="text-[10px]"
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                    >
                        RUNNING
                    </motion.span>
                </div>
            </motion.div>
        </div>
    );
}
