# Journey Page - System Log Timeline

## Overview
The `/journey` page features a stunning **System Log Timeline** theme that showcases your development journey with a terminal-inspired aesthetic. The page uses a dark neutral-900 theme with emerald green accents, matching your portfolio's design system.

## Features Implemented

### ✅ Vertical Timeline
- **Centered emerald line** that runs through the page
- **Animated pulse effect** that continuously flows down the timeline
- **Gradient effects** for a premium, modern look

### ✅ Log Cards
Each milestone card includes:
- **Visual Slot**: Supports both images and videos (using Next.js Image optimization)
- **Timestamp**: Monospaced date format `LOG_DATE: YYYY.MM.DD`
- **Mission Title**: Bold, descriptive title for each phase
- **Description**: Detailed explanation of what you learned/built
- **Tags**: Technology tags with emerald-themed badges
- **Terminal Icons**: Unique Lucide React icons for each milestone

### ✅ Animations (Framer Motion)
- **Scroll-triggered animations**: Cards slide in from left/right as you scroll
- **Pulsing timeline nodes**: Each milestone marker has a pulsing ring effect
- **Hover effects**: Cards scale slightly on hover
- **Image zoom**: Images scale on card hover
- **Staggered reveals**: Each element animates in sequence

### ✅ Future-Proof Data Structure
- **Separated data layer**: All journey data is in `journey-data.ts`
- **TypeScript interface**: Fully typed for safety
- **Easy to extend**: Simply add new entries to the `JOURNEY_DATA` array

## File Structure

```
app/journey/
├── page.tsx           # Main journey page component
└── journey-data.ts    # Journey data and TypeScript interface

public/journey/
├── web-dev-start.jpg
├── react-learning.jpg
├── backend-dev.jpg
├── mern-stack.jpg
└── nextjs-dev.jpg
```

## How to Add New Milestones

1. **Add your image/video** to `public/journey/`
2. **Edit `journey-data.ts`** and add a new entry:

```typescript
{
  id: 'log-006',
  timestamp: '2025.01.15',
  mission: 'YOUR MISSION TITLE',
  description: 'Detailed description of what you learned or built...',
  mediaType: 'image', // or 'video'
  mediaSrc: '/journey/your-image.jpg',
  mediaAlt: 'Alt text for accessibility',
  tags: ['Tag1', 'Tag2', 'Tag3']
}
```

3. **Save the file** - that's it! The UI will automatically render the new milestone.

## Customization Options

### Change Icons
Edit the `iconMap` in `page.tsx` (line 13-19):
```typescript
const iconMap = {
  0: Terminal,
  1: Code,
  2: Database,
  3: Rocket,
  4: Zap,
  5: YourNewIcon, // Add more icons as needed
};
```

### Adjust Animation Timing
Modify the Framer Motion `transition` props in the `LogCard` component:
```typescript
transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
```

### Change Colors
The page uses Tailwind classes. Main colors:
- **Timeline**: `emerald-500`
- **Background**: `neutral-950`, `neutral-900`
- **Text**: `neutral-100`, `neutral-400`
- **Accents**: `emerald-400`, `emerald-500`

## Accessibility Features
- ✅ Semantic HTML structure
- ✅ Alt text for all images
- ✅ Reduced motion support (respects user preferences)
- ✅ Keyboard navigation friendly
- ✅ High contrast text

## Performance Optimizations
- ✅ Next.js Image optimization with proper sizing
- ✅ Lazy loading for images
- ✅ Scroll-triggered animations (only animate when in view)
- ✅ CSS transforms for smooth animations
- ✅ Backdrop blur effects

## View the Page
Navigate to: **http://localhost:3000/journey**

## Design Highlights
- **Terminal aesthetic**: Monospaced fonts, system log styling
- **Pulsing effects**: Animated timeline and node indicators
- **Glassmorphism**: Backdrop blur on cards
- **Alternating layout**: Cards alternate left/right for visual interest
- **Premium feel**: Smooth gradients, shadows, and micro-interactions

## Technologies Used
- **Next.js 15** (App Router)
- **TypeScript** (Type safety)
- **Framer Motion** (Animations)
- **Lucide React** (Icons)
- **Tailwind CSS** (Styling)

---

**Enjoy your journey timeline! 🚀**
