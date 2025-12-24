# MERN Stack Portfolio

A modern, production-ready portfolio website built with Next.js 15, TypeScript, and Tailwind CSS. Features smooth animations, interactive modals, and a fully functional contact system.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-ff69b4?style=flat-square)

## ✨ Features

- 🚀 **Next.js 15 App Router** - Latest Next.js with server components
- 🎨 **Tailwind CSS** - Utility-first styling with custom animations
- ✨ **Framer Motion** - Smooth, professional animations
- 📱 **Fully Responsive** - Mobile-first design with hamburger menu
- 🎯 **Smooth Scrolling** - Interactive navigation with section highlighting
- 📧 **Contact System** - Functional form with validation and API integration
- 🖼️ **Project Showcases** - Detailed modal overlays for case studies
- 🔍 **SEO Optimized** - Complete metadata and OpenGraph tags
- ⚡ **TypeScript** - Type-safe development
- 🎭 **Modern UI/UX** - Dark theme with glassmorphism effects

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd C:\Users\Tameta\.gemini\antigravity\scratch\mern-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
mern-portfolio/
├── app/
│   ├── api/contact/          # Contact form API endpoint
│   ├── layout.tsx            # Root layout with SEO
│   ├── page.tsx              # Main landing page
│   └── globals.css           # Global styles
├── components/
│   ├── BootingScreen.tsx     # Boot animation
│   ├── Navigation.tsx        # Responsive navigation
│   ├── ProfileSidebar.tsx    # Profile section
│   ├── HeroSection.tsx       # Hero with CTAs
│   ├── ProjectCard.tsx       # Project cards
│   ├── ServiceCard.tsx       # Service cards
│   ├── ContactModal.tsx      # Contact form modal
│   ├── ProjectDetailModal.tsx # Project details
│   └── Footer.tsx            # Footer component
└── public/                   # Static assets
```

## 🎯 Key Components

### Boot Animation
Enhanced terminal-style boot sequence with Framer Motion animations.

### Navigation
- Smooth scrolling to sections
- Active section highlighting
- Responsive hamburger menu for mobile

### Contact System
- Form validation with react-hook-form and Zod
- API integration at `/api/contact`
- Success/error state handling
- Pre-selected service support

### Project Details
- Clickable project cards
- Detailed modal with tech stack, features, and challenges
- Smooth animations

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 15 | React framework with App Router |
| TypeScript | Type-safe development |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Animation library |
| React Hook Form | Form state management |
| Zod | Schema validation |
| Lucide React | Icon library |

## 📝 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 🚀 Production Setup

### Quick Start (5 minutes)

Enable email notifications for deployment briefs:

1. Sign up for [Resend](https://resend.com) (free)
2. Get API key
3. Create `.env.local`:
   ```env
   RESEND_API_KEY=re_your_key_here
   YOUR_EMAIL=your-email@example.com
   ```
4. Install: `npm install resend`
5. Uncomment email code in `app/api/deployment-brief/route.ts`
6. Restart server and test!

### 📚 Complete Guide

**See `PRODUCTION_INTEGRATION.md` for:**
- Step-by-step email setup
- Database integration (MongoDB, Prisma)
- Notification setup (Slack, Discord)
- Customization options
- Troubleshooting
- Deployment instructions

## 🎨 Customization

### Update Profile Information
Edit `components/ProfileSidebar.tsx` to change:
- Profile details
- Stack health metrics
- Experience information

### Modify Projects
Update the `projects` array in `app/page.tsx` with your own projects.

### Change Services
Edit the `services` array in `app/page.tsx` to reflect your offerings.

### Update Colors
Modify `tailwind.config.ts` and `app/globals.css` to change the color scheme.

### Add Social Links
Update URLs in `components/Navigation.tsx` and `components/Footer.tsx`.

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

### Environment Variables

Create a `.env.local` file for production:

```env
# Email service API key (e.g., Resend, SendGrid)
RESEND_API_KEY=your_api_key_here

# Site URL for metadata
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

## 📧 Email Integration

The contact form currently logs submissions to the console. To integrate with an email service:

1. **Install email service SDK** (e.g., Resend):
   ```bash
   npm install resend
   ```

2. **Update `app/api/contact/route.ts`:**
   ```typescript
   import { Resend } from 'resend';
   const resend = new Resend(process.env.RESEND_API_KEY);

   await resend.emails.send({
     from: 'onboarding@resend.dev',
     to: 'your-email@example.com',
     subject: `New Contact: ${validatedData.service}`,
     html: `<p>${validatedData.message}</p>`,
   });
   ```

## 🎯 Features Checklist

- ✅ Smooth scroll navigation
- ✅ Interactive contact modal
- ✅ Project detail modals
- ✅ Framer Motion animations
- ✅ Form validation
- ✅ API endpoint for contact
- ✅ Mobile responsive design
- ✅ SEO optimization
- ✅ TypeScript support
- ✅ Production ready

## 📱 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

## 🤝 Contributing

This is a personal portfolio project, but feel free to fork and customize for your own use!

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Animated with [Framer Motion](https://www.framer.com/motion/)
- Icons from [Lucide](https://lucide.dev/)

---

**Made with ❤️ using Next.js and TypeScript**

For questions or support, use the contact form on the website!
