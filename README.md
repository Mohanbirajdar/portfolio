# Mohan Birajdar - Portfolio

A premium, interactive portfolio website showcasing my work as an Electronics & Computer Engineer, Full Stack Developer, and Data Analyst. Built with modern web technologies featuring advanced animations, glassmorphism effects, and a unique user experience.

## 🌟 Live Demo

[View Portfolio](https://mohanbirajdar.github.io/portfolio)

## 🚀 Features

- **Premium UI/UX**: Glassmorphism design with animated blob backgrounds
- **Custom Cursor**: Dual-cursor system with smooth spring animations
- **Animated Preloader**: Professional loading experience with animated logo
- **Dark Mode**: Seamless light/dark theme toggle with localStorage persistence
- **Ambient Music**: Web Audio API-powered background music generator
- **Letter-by-Letter Animations**: Framer Motion powered text reveals
- **Fully Responsive**: Optimized for all devices from mobile to 4K displays
- **Interactive Elements**: Hover effects, scroll animations, and 3D transforms
- **TypeScript**: Type-safe development with excellent developer experience
- **Performance Optimized**: Built with Next.js 14 for optimal performance and SEO

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion, AOS
- **Icons**: Lucide React
- **Audio**: Web Audio API
- **Font**: Inter (Google Fonts)

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles, animations, and Tailwind
│   ├── layout.tsx           # Root layout with Preloader, Cursor, Blobs
│   └── page.tsx             # Home page component
├── components/
│   ├── Header.tsx           # Glassmorphism navbar with dark mode & music
│   ├── Hero.tsx             # Animated hero with Framer Motion
│   ├── About.tsx            # About section with skills grid
│   ├── Experience.tsx       # Professional experience timeline
│   ├── Projects.tsx         # Projects showcase with filtering
│   ├── Contact.tsx          # Contact form and information
│   ├── Footer.tsx           # Footer with social links
│   ├── CustomCursor.tsx     # Dual cursor with spring animations
│   ├── Preloader.tsx        # Animated loading screen
│   └── BlobBackground.tsx   # Animated gradient blobs
└── utils/
    └── ambientMusic.ts      # Web Audio API music generator
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Mohanbirajdar/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 🎨 Customization

### Personal Information

Update the following files with your personal information:

1. **Hero Section** (`src/components/Hero.tsx`):
   - Change name, title, and description
   - Update profile image placeholder
   - Modify social media links

2. **About Section** (`src/components/About.tsx`):
   - Update skills and technologies
   - Modify experience timeline
   - Change personal description

3. **Projects Section** (`src/components/Projects.tsx`):
   - Add your actual projects
   - Update project images, descriptions, and links
   - Modify technology tags

4. **Contact Section** (`src/components/Contact.tsx`):
   - Update contact information
   - Modify location and availability status
   - Customize form submission logic

5. **Footer** (`src/components/Footer.tsx`):
   - Update social media links
   - Modify contact information

### Styling

The project uses Tailwind CSS for styling. You can customize:

- **Colors**: Modify the color scheme in `tailwind.config.js`
- **Animations**: Add custom animations in the config file
- **Fonts**: Change fonts in `src/app/layout.tsx`
- **Layout**: Adjust spacing, sizing, and responsive breakpoints

### Adding New Sections

To add new sections to your portfolio:

1. Create a new component in `src/components/`
2. Import and add it to `src/app/page.tsx`
3. Update the navigation in `src/components/Header.tsx`
4. Add corresponding links in the footer

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy your site

### Other Platforms

- **Netlify**: Build command: `npm run build`, Output directory: `out`
- **GitHub Pages**: Use `next export` for static deployment
- **Self-hosted**: Use `npm run build && npm start`

## 📊 Performance

This portfolio is optimized for performance with:

- **Next.js App Router**: Latest routing system with improved performance
- **Image Optimization**: Automatic image optimization and lazy loading
- **Code Splitting**: Automatic code splitting for faster page loads
- **CSS Optimization**: Purged CSS with Tailwind CSS
- **Font Optimization**: Optimized Google Fonts loading

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 👤 Author

**Mohan Birajdar**

- GitHub: [@Mohanbirajdar](https://github.com/Mohanbirajdar)
- LinkedIn: [mohan-birajdar](https://linkedin.com/in/mohan-birajdar/)
- Email: mohanbirajdar41@gmail.com

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Next.js** for the amazing React framework
- **Tailwind CSS** for the utility-first CSS framework
- **Lucide React** for the beautiful icons
- **Vercel** for the deployment platform

---

**Note**: Remember to replace placeholder content (profile images, project links, contact information) with your actual information before deploying to production.