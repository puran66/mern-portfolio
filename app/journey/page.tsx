'use client';

import { motion, useInView } from 'framer-motion';
import { Terminal, Code, Database, Rocket, Zap } from 'lucide-react';
import Image from 'next/image';
import { useRef } from 'react';
import { JOURNEY_DATA, JourneyLog } from './journey-data';

// Icon mapping for different log entries
const iconMap = {
    0: Terminal,
    1: Code,
    2: Database,
    3: Rocket,
    4: Zap,
};

interface LogCardProps {
    log: JourneyLog;
    index: number;
}

function LogCard({ log, index }: LogCardProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const isEven = index % 2 === 0;

    const Icon = iconMap[index as keyof typeof iconMap] || Terminal;

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, x: isEven ? -50 : 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -50 : 50 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={`relative flex items-center gap-8 ${isEven ? 'flex-row' : 'flex-row-reverse'
                } mb-24 group`}
        >
            {/* Timeline Node */}
            <div className="absolute left-1/2 -translate-x-1/2 z-10">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                    className="relative"
                >
                    {/* Pulsing ring */}
                    <motion.div
                        animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.5, 0, 0.5],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                        className="absolute inset-0 rounded-full bg-emerald-500/30 blur-md"
                    />

                    {/* Icon container */}
                    <div className="relative w-16 h-16 rounded-full bg-neutral-900 border-2 border-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                        <Icon className="w-7 h-7 text-emerald-400" />
                    </div>
                </motion.div>
            </div>

            {/* Log Card */}
            <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className={`w-[calc(50%-4rem)] ${isEven ? 'ml-auto' : 'mr-auto'
                    }`}
            >
                <div className="bg-neutral-900/80 backdrop-blur-sm border border-neutral-800 rounded-lg overflow-hidden hover:border-emerald-500/50 transition-colors duration-300 shadow-xl">
                    {/* Media Container */}
                    <div className="relative w-full h-64 bg-neutral-950 overflow-hidden group-hover:ring-2 ring-emerald-500/30 transition-all duration-300">
                        {log.mediaType === 'image' ? (
                            <Image
                                src={log.mediaSrc}
                                alt={log.mediaAlt || log.mission}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        ) : (
                            <video
                                src={log.mediaSrc}
                                muted
                                loop
                                playsInline
                                autoPlay
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        )}

                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent opacity-60" />
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-4">
                        {/* Timestamp */}
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                            <code className="text-emerald-400 text-sm font-mono tracking-wider">
                                LOG_DATE: {log.timestamp}
                            </code>
                        </div>

                        {/* Mission Title */}
                        <h3 className="text-xl font-bold text-neutral-100 leading-tight">
                            {log.mission}
                        </h3>

                        {/* Description */}
                        <p className="text-neutral-400 leading-relaxed">
                            {log.description}
                        </p>

                        {/* Tags */}
                        {log.tags && log.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2 pt-2">
                                {log.tags.map((tag, tagIndex) => (
                                    <span
                                        key={tagIndex}
                                        className="px-3 py-1 text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function JourneyPage() {
    return (
        <main className="min-h-screen bg-neutral-950 text-neutral-100">
            {/* Header Section */}
            <section className="relative pt-32 pb-20 px-6 overflow-hidden">
                {/* Background effects */}
                <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/20 via-neutral-950 to-neutral-950" />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-500/10 blur-[120px] rounded-full" />

                <div className="relative max-w-4xl mx-auto text-center space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full"
                    >
                        <Terminal className="w-4 h-4 text-emerald-400" />
                        <span className="text-sm font-mono text-emerald-400">SYSTEM_LOG.exe</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-neutral-100 via-emerald-200 to-neutral-100 bg-clip-text text-transparent"
                    >
                        Development Journey
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg text-neutral-400 max-w-2xl mx-auto"
                    >
                        A chronological log of my evolution as a developer. Each milestone represents
                        a significant phase in my learning journey and the technologies I&apos;ve mastered.
                    </motion.p>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="relative py-20 px-6">
                <div className="max-w-6xl mx-auto">
                    {/* Vertical Timeline Line */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-emerald-500/50 to-transparent">
                        {/* Animated pulse effect */}
                        <motion.div
                            animate={{
                                y: ['-100%', '100%'],
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: 'linear',
                            }}
                            className="w-full h-32 bg-gradient-to-b from-transparent via-emerald-400 to-transparent opacity-50 blur-sm"
                        />
                    </div>

                    {/* Log Cards */}
                    <div className="relative">
                        {JOURNEY_DATA.map((log, index) => (
                            <LogCard key={log.id} log={log} index={index} />
                        ))}
                    </div>

                    {/* End marker */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex justify-center mt-12"
                    >
                        <div className="px-6 py-3 bg-emerald-500/10 border border-emerald-500/30 rounded-full">
                            <code className="text-emerald-400 font-mono text-sm">
                                &gt; JOURNEY_CONTINUES...
                            </code>
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
