'use client';

import { X, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

interface DeploymentBriefModalProps {
    isOpen: boolean;
    onClose: () => void;
    mode?: 'hire' | 'micro-jobs';
}

type ModalStep = 'scanning' | 'form' | 'uploading' | 'success';

const fullProjectTechOptions = [
    'MERN',
    'Next.js',
    'TypeScript',
    'AWS',
    'API_Design',
    'MongoDB',
    'React',
    'Node.js'
];

const microJobTechOptions = [
    'Bug_Fixing',
    'API_Integration',
    'UI_Updates',
    'Database_Query',
    'Performance_Optimization',
    'Code_Review',
    'Feature_Addition',
    'Testing',
    'Other'
];

const fullProjectBudgetOptions = [
    '< $500',
    '$500 - $1,000',
    '$1,000 - $2,500',
    '$2,500 - $5,000',
    '$5,000 - $10,000',
    '$10,000+'
];

const microJobBudgetOptions = [
    '< $50',
    '$50 - $100',
    '$100 - $200',
    '$200 - $500',
    '$500 - $1,000',
    '$1,000+'
];

export default function DeploymentBriefModal({ isOpen, onClose, mode = 'hire' }: DeploymentBriefModalProps) {
    const [step, setStep] = useState<ModalStep>('scanning');
    const [scanProgress, setScanProgress] = useState(0);
    const [uploadProgress, setUploadProgress] = useState(0);

    // Form state for hire mode
    const [projectCodename, setProjectCodename] = useState('');
    const [selectedTech, setSelectedTech] = useState<string[]>([]);
    const [hireEmail, setHireEmail] = useState('');
    const [hireDescription, setHireDescription] = useState('');

    // Form state for micro-jobs mode
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [description, setDescription] = useState('');
    const [selectedService, setSelectedService] = useState('');

    // Dynamic options based on mode
    const techOptions = mode === 'hire' ? fullProjectTechOptions : microJobTechOptions;
    const budgetOptions = mode === 'hire' ? fullProjectBudgetOptions : microJobBudgetOptions;
    const modalTitle = mode === 'hire' ? 'DEPLOYMENT_BRIEF.SYS' : 'MICRO_JOB_REQUEST.SYS';

    // Reset state when modal opens
    useEffect(() => {
        if (isOpen) {
            setStep('scanning');
            setScanProgress(0);
            setUploadProgress(0);
            setProjectCodename('');
            setSelectedTech([]);
            setHireEmail('');
            setHireDescription('');
            setName('');
            setEmail('');
            setDescription('');
            setSelectedService('');
        }
    }, [isOpen]);

    // Scanning animation
    useEffect(() => {
        if (step === 'scanning') {
            const interval = setInterval(() => {
                setScanProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(interval);
                        setTimeout(() => setStep('form'), 300);
                        return 100;
                    }
                    return prev + 2;
                });
            }, 20);
            return () => clearInterval(interval);
        }
    }, [step]);

    // Upload animation
    useEffect(() => {
        if (step === 'uploading') {
            const interval = setInterval(() => {
                setUploadProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(interval);
                        setTimeout(() => setStep('success'), 500);
                        return 100;
                    }
                    return prev + 5;
                });
            }, 100);
            return () => clearInterval(interval);
        }
    }, [step]);

    const toggleTech = (tech: string) => {
        setSelectedTech(prev =>
            prev.includes(tech)
                ? prev.filter(t => t !== tech)
                : [...prev, tech]
        );
    };

    const handleExecute = async () => {
        if (mode === 'hire') {
            if (projectCodename && selectedTech.length > 0 && hireEmail && hireDescription) {
                setStep('uploading');

                try {
                    const response = await fetch('/api/brief', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            mode: 'hire',
                            serviceOrCompany: projectCodename,
                            techRequirements: selectedTech,
                            email: hireEmail,
                            description: hireDescription,
                            timestamp: new Date().toISOString()
                        }),
                    });

                    const data = await response.json();

                    if (response.ok && response.status === 200) {
                        // Success - proceed to success step
                        console.log('✅ Hire Request Submitted to Google Sheets:', data);
                        // The uploading animation will automatically transition to success
                    } else {
                        // Error - show error and reset
                        console.error('❌ Hire Request Submission Failed:', data);
                        alert('System Error: Retry Connection\n\nFailed to submit your request. Please try again.');
                        setStep('form');
                        setUploadProgress(0);
                    }
                } catch (error) {
                    console.error('❌ Error submitting hire request:', error);
                    alert('System Error: Retry Connection\n\nNetwork error occurred. Please check your connection and try again.');
                    setStep('form');
                    setUploadProgress(0);
                }
            }
        } else {
            // Micro-jobs mode
            if (name && email && selectedService && description) {
                setStep('uploading');

                try {
                    const response = await fetch('/api/brief', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            mode: 'micro-jobs',
                            name,
                            email,
                            serviceType: selectedService,
                            description,
                            timestamp: new Date().toISOString()
                        }),
                    });

                    const data = await response.json();

                    if (response.ok && response.status === 200) {
                        // Success - proceed to success step
                        console.log('✅ Micro-job Request Submitted to Google Sheets:', data);
                        // The uploading animation will automatically transition to success
                    } else {
                        // Error - show error and reset
                        console.error('❌ Micro-job Request Submission Failed:', data);
                        alert('System Error: Retry Connection\n\nFailed to submit your request. Please try again.');
                        setStep('form');
                        setUploadProgress(0);
                    }
                } catch (error) {
                    console.error('❌ Error submitting micro-job request:', error);
                    alert('System Error: Retry Connection\n\nNetwork error occurred. Please check your connection and try again.');
                    setStep('form');
                    setUploadProgress(0);
                }
            }
        }
    };

    const isFormValid = mode === 'hire'
        ? projectCodename.trim() !== '' && selectedTech.length > 0 && hireEmail.trim() !== '' && hireDescription.trim() !== ''
        : name.trim() !== '' && email.trim() !== '' && selectedService !== '' && description.trim() !== '';

    const handleClose = () => {
        onClose();
        setTimeout(() => {
            setStep('scanning');
            setScanProgress(0);
            setUploadProgress(0);
        }, 300);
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
                        onClick={step === 'form' ? handleClose : undefined}
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ type: 'spring', damping: 20 }}
                        className="relative bg-neutral-900/95 border border-emerald-500/30 rounded-2xl p-8 max-w-2xl w-full backdrop-blur-xl shadow-2xl shadow-emerald-500/10"
                    >
                        {/* Close button - only show on form step */}
                        {step === 'form' && (
                            <button
                                onClick={handleClose}
                                className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-white transition-colors z-10"
                            >
                                <X size={20} />
                            </button>
                        )}

                        {/* Header */}
                        <div className="flex items-center gap-3 mb-6">
                            <Terminal className="text-emerald-500" size={24} />
                            <h2 className="text-xl font-bold text-white font-mono tracking-tight">
                                DEPLOYMENT_BRIEF.SYS
                            </h2>
                        </div>

                        {/* Scanning Step */}
                        {step === 'scanning' && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="space-y-6"
                            >
                                <div className="text-emerald-500 font-mono text-sm space-y-2">
                                    <div className="flex items-center gap-2">
                                        <span className="opacity-60">$</span>
                                        <span>Initializing secure connection...</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="opacity-60">$</span>
                                        <span>Scanning system requirements...</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="opacity-60">$</span>
                                        <span>Establishing encrypted channel...</span>
                                    </div>
                                </div>

                                {/* Scanning laser effect */}
                                <div className="relative h-32 bg-neutral-800/50 rounded-lg overflow-hidden border border-neutral-700">
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/20 to-transparent h-8"
                                        animate={{
                                            y: [0, 96, 0]
                                        }}
                                        transition={{
                                            duration: 1,
                                            repeat: Infinity,
                                            ease: 'linear'
                                        }}
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-emerald-500 font-mono text-lg font-bold">
                                            {scanProgress}%
                                        </span>
                                    </div>
                                </div>

                                <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
                                    <motion.div
                                        className="h-full bg-emerald-500"
                                        style={{ width: `${scanProgress}%` }}
                                    />
                                </div>
                            </motion.div>
                        )}

                        {/* Form Step */}
                        {step === 'form' && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="space-y-6"
                            >
                                <p className="text-neutral-400 text-sm font-mono">
                                    {'>'} {mode === 'hire' ? 'Configure deployment parameters for new project instance...' : 'Fill in your details for micro-job request...'}
                                </p>

                                {mode === 'hire' ? (
                                    <>
                                        {/* Hire Mode: Terminal-style fields */}
                                        <div>
                                            <label className="block text-emerald-500 font-mono text-sm mb-2 tracking-wider">
                                                [SERVICE_NAME / COMPANY]
                                            </label>
                                            <input
                                                type="text"
                                                value={projectCodename}
                                                onChange={(e) => setProjectCodename(e.target.value)}
                                                className="w-full px-4 py-3 bg-neutral-800/50 border border-neutral-700 rounded-lg text-white font-mono focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-neutral-600"
                                                placeholder="Enter service name or company..."
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-emerald-500 font-mono text-sm mb-2 tracking-wider">
                                                [YOUR_EMAIL]
                                            </label>
                                            <input
                                                type="email"
                                                value={hireEmail}
                                                onChange={(e) => setHireEmail(e.target.value)}
                                                className="w-full px-4 py-3 bg-neutral-800/50 border border-neutral-700 rounded-lg text-white font-mono focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-neutral-600"
                                                placeholder="your.email@example.com"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-emerald-500 font-mono text-sm mb-3 tracking-wider">
                                                [TECH_REQUIREMENTS]
                                            </label>
                                            <div className="flex flex-wrap gap-2">
                                                {techOptions.map(tech => (
                                                    <button
                                                        key={tech}
                                                        onClick={() => toggleTech(tech)}
                                                        className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all ${selectedTech.includes(tech)
                                                            ? 'bg-emerald-500 text-black border-emerald-400'
                                                            : 'bg-neutral-800/50 text-neutral-400 border-neutral-700 hover:border-emerald-500/50'
                                                            } border`}
                                                    >
                                                        {tech}
                                                    </button>
                                                ))}
                                            </div>
                                            <p className="text-neutral-600 text-xs font-mono mt-2">
                                                Selected: {selectedTech.length > 0 ? selectedTech.join(', ') : 'None'}
                                            </p>
                                        </div>

                                        <div>
                                            <label className="block text-emerald-500 font-mono text-sm mb-2 tracking-wider">
                                                [PROJECT_DESCRIPTION]
                                            </label>
                                            <textarea
                                                value={hireDescription}
                                                onChange={(e) => setHireDescription(e.target.value)}
                                                rows={4}
                                                className="w-full px-4 py-3 bg-neutral-800/50 border border-neutral-700 rounded-lg text-white font-mono focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-neutral-600 resize-none"
                                                placeholder="Describe your project requirements..."
                                            />
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        {/* Micro-jobs Mode: Traditional contact form */}
                                        <div>
                                            <label className="block text-emerald-500 font-mono text-sm mb-2 tracking-wider">
                                                [YOUR_NAME]
                                            </label>
                                            <input
                                                type="text"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                className="w-full px-4 py-3 bg-neutral-800/50 border border-neutral-700 rounded-lg text-white font-mono focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-neutral-600"
                                                placeholder="Enter your name..."
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-emerald-500 font-mono text-sm mb-2 tracking-wider">
                                                [YOUR_EMAIL]
                                            </label>
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="w-full px-4 py-3 bg-neutral-800/50 border border-neutral-700 rounded-lg text-white font-mono focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-neutral-600"
                                                placeholder="your.email@example.com"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-emerald-500 font-mono text-sm mb-3 tracking-wider">
                                                [SERVICE_TYPE]
                                            </label>
                                            <div className="flex flex-wrap gap-2">
                                                {techOptions.map(service => (
                                                    <button
                                                        key={service}
                                                        onClick={() => setSelectedService(service)}
                                                        className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all ${selectedService === service
                                                            ? 'bg-emerald-500 text-black border-emerald-400'
                                                            : 'bg-neutral-800/50 text-neutral-400 border-neutral-700 hover:border-emerald-500/50'
                                                            } border`}
                                                    >
                                                        {service}
                                                    </button>
                                                ))}
                                            </div>
                                            <p className="text-neutral-600 text-xs font-mono mt-2">
                                                Selected: {selectedService || 'None'}
                                            </p>
                                        </div>

                                        <div>
                                            <label className="block text-emerald-500 font-mono text-sm mb-2 tracking-wider">
                                                [JOB_DESCRIPTION]
                                            </label>
                                            <textarea
                                                value={description}
                                                onChange={(e) => setDescription(e.target.value)}
                                                rows={4}
                                                className="w-full px-4 py-3 bg-neutral-800/50 border border-neutral-700 rounded-lg text-white font-mono focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-neutral-600 resize-none"
                                                placeholder="Describe your task or requirement..."
                                            />
                                        </div>
                                    </>
                                )}

                                {/* Execute Button */}
                                <button
                                    onClick={handleExecute}
                                    disabled={!isFormValid}
                                    className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-neutral-700 disabled:cursor-not-allowed text-black disabled:text-neutral-500 font-mono font-bold py-4 rounded-lg transition-all transform active:scale-95 flex items-center justify-center gap-2"
                                >
                                    <Terminal size={18} />
                                    {mode === 'hire' ? 'EXECUTE_DEPLOYMENT' : 'SUBMIT_REQUEST'}
                                </button>
                            </motion.div>
                        )}

                        {/* Uploading Step */}
                        {step === 'uploading' && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="space-y-6"
                            >
                                <div className="text-emerald-500 font-mono text-sm space-y-2">
                                    <div className="flex items-center gap-2">
                                        <span className="opacity-60">$</span>
                                        <span>Encrypting project data...</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="opacity-60">$</span>
                                        <span>Establishing secure transmission...</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="opacity-60">$</span>
                                        <span>UPLOADING ENCRYPTED DATA...</span>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 font-mono text-sm">
                                        <div className="flex-1 h-3 bg-neutral-800 rounded-full overflow-hidden">
                                            <motion.div
                                                className="h-full bg-emerald-500"
                                                style={{ width: `${uploadProgress}%` }}
                                            />
                                        </div>
                                        <span className="text-emerald-500 font-bold min-w-[4ch]">
                                            {uploadProgress}%
                                        </span>
                                    </div>

                                    <div className="font-mono text-xs text-neutral-500 flex items-center gap-2">
                                        <div className="flex gap-0.5">
                                            {Array.from({ length: 20 }).map((_, i) => (
                                                <div
                                                    key={i}
                                                    className={`w-1 h-4 ${i < Math.floor(uploadProgress / 5)
                                                        ? 'bg-emerald-500'
                                                        : 'bg-neutral-700'
                                                        }`}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* Success Step */}
                        {step === 'success' && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="space-y-6 text-center"
                            >
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: 'spring', delay: 0.2 }}
                                    className="w-20 h-20 mx-auto bg-emerald-500/20 rounded-full flex items-center justify-center border-2 border-emerald-500"
                                >
                                    <Terminal className="text-emerald-500" size={40} />
                                </motion.div>

                                <div className="space-y-3">
                                    <h3 className="text-2xl font-bold text-emerald-500 font-mono">
                                        [SUCCESS]
                                    </h3>
                                    <p className="text-white font-mono text-sm leading-relaxed">
                                        Project brief transmitted to Engineer.
                                        <br />
                                        Response expected within <span className="text-emerald-500 font-bold">24 hours</span>.
                                    </p>
                                </div>

                                <div className="bg-neutral-800/50 border border-neutral-700 rounded-lg p-4 text-left font-mono text-xs text-neutral-400 space-y-1">
                                    {mode === 'hire' ? (
                                        <>
                                            <div className="flex justify-between">
                                                <span>Service/Company:</span>
                                                <span className="text-white">{projectCodename}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Email:</span>
                                                <span className="text-white">{hireEmail}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Tech Stack:</span>
                                                <span className="text-white">{selectedTech.length} selected</span>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="flex justify-between">
                                                <span>Name:</span>
                                                <span className="text-white">{name}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Email:</span>
                                                <span className="text-white">{email}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Service:</span>
                                                <span className="text-white">{selectedService}</span>
                                            </div>
                                        </>
                                    )}
                                    <div className="flex justify-between">
                                        <span>Status:</span>
                                        <span className="text-emerald-500">TRANSMITTED</span>
                                    </div>
                                </div>

                                <button
                                    onClick={handleClose}
                                    className="w-full bg-neutral-800 hover:bg-neutral-700 text-white font-mono font-bold py-3 rounded-lg transition-all"
                                >
                                    CLOSE_TERMINAL
                                </button>
                            </motion.div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
