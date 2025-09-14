# 💄 GlamBook - Professional Makeup Artist Booking Platform

> **A modern, responsive web application that connects clients with professional makeup artists for various occasions. Built with Next.js 14, TypeScript, and Tailwind CSS.**

[![Next.js](https://img.shields.io/badge/Next.js-14.2.16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.9-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

**🎨 Features:** Artist Discovery • Category-based Booking • Real-time Scheduling • Responsive Design • Enhanced UI/UX

**🚀 Live Demo:** [View Project](http://localhost:3001) | **📱 Mobile Ready** | **♿ Accessible**

![GlamBook Platform](https://img.shields.io/badge/Next.js-14.2.16-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.9-38B2AC?style=for-the-badge&logo=tailwind-css)

## 🌟 Features

### 🎨 **Core Functionality**
- **Artist Discovery**: Browse and filter professional makeup artists
- **Category-based Booking**: Multiple makeup categories (Bridal, Party, Editorial, etc.)
- **Real-time Booking System**: Easy appointment scheduling
- **Artist Profiles**: Detailed profiles with ratings, experience, and portfolios
- **Responsive Design**: Optimized for all devices (mobile, tablet, desktop)

### 📱 **Pages & Sections**
- **Homepage**: Hero section with category showcase
- **Artists Page**: Comprehensive artist listing with filters
- **About Page**: Company story, team, and impact statistics
- **Booking Page**: Interactive booking form with date/time selection
- **Contact Page**: Contact information and inquiry form
- **Confirmation Page**: Booking confirmation and details

### 🎯 **Enhanced UI/UX**
- **Large, Prominent Typography**: Increased font sizes for better readability
- **Modern Card Design**: Rounded corners, enhanced shadows, and hover effects
- **Gradient Accents**: Beautiful amber-orange color scheme
- **Smooth Animations**: Hover effects and transitions
- **Accessibility**: WCAG compliant design patterns

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** or **yarn** or **pnpm**
- **Git**

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd makeup-booking-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

### Alternative Port
If port 3000 is already in use, the application will automatically start on port 3001.

## 🛠️ Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Package Management
npm install          # Install dependencies
npm update           # Update dependencies
```

## 🏗️ Project Structure

```
makeup-booking-platform/
├── app/                          # Next.js 14 App Router
│   ├── about/                    # About page
│   ├── artists/                  # Artists listing page
│   ├── booking/                  # Booking form page
│   ├── confirmation/             # Booking confirmation page
│   ├── contact/                  # Contact page
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Homepage
├── components/                   # Reusable components
│   ├── ui/                      # UI component library
│   ├── about-*.tsx              # About page components
│   ├── artist-listing.tsx       # Artist listing component
│   ├── booking-*.tsx            # Booking related components
│   ├── contact-*.tsx            # Contact page components
│   ├── footer.tsx               # Footer component
│   ├── header.tsx               # Header component
│   └── hero-section.tsx         # Hero section component
├── lib/                         # Utility functions and data
│   ├── mock-data.ts             # Sample data
│   ├── types.ts                 # TypeScript type definitions
│   └── utils.ts                 # Utility functions
├── public/                      # Static assets
│   └── *.jpg                    # Images and assets
├── styles/                      # Additional styles
├── components.json              # UI components configuration
├── next.config.mjs              # Next.js configuration
├── package.json                 # Dependencies and scripts
├── tailwind.config.js           # Tailwind CSS configuration
└── tsconfig.json               # TypeScript configuration
```

## 🎨 Design Choices & Architecture

### **Technology Stack**
- **Framework**: Next.js 14 with App Router for modern React development
- **Language**: TypeScript for type safety and better developer experience
- **Styling**: Tailwind CSS 4.1.9 for utility-first styling
- **UI Components**: Radix UI primitives for accessible, unstyled components
- **Icons**: Lucide React for consistent iconography
- **Forms**: React Hook Form with Zod validation
- **Animations**: Tailwind CSS animations and custom CSS

### **Design System**

#### **Color Palette**
- **Primary**: Amber/Orange gradient (`#d97706` to `#f97316`)
- **Secondary**: Warm neutrals and muted tones
- **Accent**: Gold highlights and gradients
- **Background**: Clean whites and subtle gradients

#### **Typography Scale**
- **Headings**: Large, bold fonts (text-4xl to text-9xl)
- **Body Text**: Readable sizes (text-lg to text-xl)
- **Labels**: Medium weight (text-base to text-lg)
- **Small Text**: Compact but readable (text-sm to text-base)

#### **Component Design**
- **Cards**: Rounded corners (`rounded-3xl`), enhanced shadows (`shadow-xl`)
- **Buttons**: Gradient backgrounds with hover effects
- **Spacing**: Generous padding and margins for breathing room
- **Hover Effects**: Subtle transforms and shadow changes

### **Responsive Design**
- **Mobile First**: Optimized for mobile devices
- **Breakpoints**: 
  - `sm`: 640px and up
  - `md`: 768px and up
  - `lg`: 1024px and up
  - `xl`: 1280px and up
- **Grid Systems**: CSS Grid and Flexbox for layouts
- **Typography**: Responsive font sizes with clamp()

### **Performance Optimizations**
- **Image Optimization**: Next.js Image component with lazy loading
- **Code Splitting**: Automatic route-based code splitting
- **Bundle Analysis**: Optimized bundle size
- **Caching**: Static generation where possible

### **Accessibility Features**
- **Semantic HTML**: Proper heading hierarchy and landmarks
- **ARIA Labels**: Screen reader support
- **Keyboard Navigation**: Full keyboard accessibility
- **Color Contrast**: WCAG AA compliant color combinations
- **Focus Management**: Visible focus indicators

## 📊 Key Components

### **Header Component**
- Responsive navigation with mobile menu
- Large, prominent branding
- Enhanced typography and spacing
- Smooth hover animations

### **About Page Components**
- **Hero Section**: Full-screen background with floating elements
- **Content Section**: Two-column layout with stats cards
- **Journey Timeline**: Equal-height cards with flexbox
- **Features Grid**: Hover effects and enhanced shadows
- **Stats Section**: Large numbers with gradient text
- **Team Section**: Profile cards with ratings and details

### **Booking System**
- **Artist Selection**: Filterable artist listing
- **Category Selection**: Hierarchical category system
- **Date/Time Picker**: Calendar integration
- **Form Validation**: Real-time validation with error messages
- **Confirmation**: Detailed booking confirmation

## 🔧 Configuration

### **Next.js Configuration**
```javascript
// next.config.mjs
const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
  images: { unoptimized: true }
}
```

### **Tailwind Configuration**
- Custom color palette
- Extended spacing scale
- Custom animations
- Component-specific utilities

### **TypeScript Configuration**
- Strict mode enabled
- Path mapping for clean imports
- Next.js plugin integration

## 🚀 Deployment

### **Build for Production**
```bash
npm run build
npm run start
```

### **Deployment Options**
- **Vercel**: Recommended for Next.js applications
- **Netlify**: Static site deployment
- **AWS**: EC2 or Lambda deployment
- **Docker**: Containerized deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request


