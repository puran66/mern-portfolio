import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    display: 'swap',
    preload: true
});

export const metadata: Metadata = {
    metadataBase: new URL('https://your-domain.com'), // TODO: Replace with your actual domain
    title: {
        default: 'Puran Vishwakarma | MERN Stack Developer | Full-Stack Engineer',
        template: '%s | Puran Vishwakarma'
    },
    description: 'Full-Stack MERN Developer specializing in Next.js, TypeScript, and scalable web applications. Available for hire for enterprise projects and micro-jobs. Based in Surat, India.',
    keywords: [
        'MERN Stack Developer',
        'Full-Stack Developer',
        'Next.js Developer',
        'React Developer',
        'Node.js Developer',
        'TypeScript Developer',
        'Web Developer Surat',
        'Freelance Developer India',
        'MongoDB Expert',
        'Express.js Developer'
    ],
    authors: [{ name: 'Puran Vishwakarma' }],
    creator: 'Puran Vishwakarma',
    publisher: 'Puran Vishwakarma',
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://your-domain.com',
        title: 'Puran Vishwakarma | MERN Stack Developer',
        description: 'Full-Stack MERN Developer specializing in Next.js, TypeScript, and scalable web applications. Available for hire.',
        siteName: 'Puran Vishwakarma Portfolio',
        images: [
            {
                url: '/og-image.png', // TODO: Create this image (1200x630px)
                width: 1200,
                height: 630,
                alt: 'Puran Vishwakarma - MERN Stack Developer',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Puran Vishwakarma | MERN Stack Developer',
        description: 'Full-Stack MERN Developer specializing in Next.js, TypeScript, and scalable web applications.',
        images: ['/og-image.png'],
        creator: '@puran66', // TODO: Replace with your Twitter handle
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    verification: {
        google: 'your-google-verification-code', // TODO: Add Google Search Console verification
    },
    alternates: {
        canonical: 'https://your-domain.com',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="scroll-smooth">
            <head>
                <link rel="icon" href="/favicon.ico" sizes="any" />
                <link rel="icon" href="/icon.svg" type="image/svg+xml" />
                <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
                <link rel="manifest" href="/manifest.json" />
                <meta name="theme-color" content="#0a0a0a" />
            </head>
            <body className={inter.className}>
                {children}
            </body>
        </html>
    );
}
