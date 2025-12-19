# Realestics - Next.js Real Estate Template

A premium real estate website template built with Next.js 14 and Tailwind CSS. This project is a conversion from the original HTML/Bootstrap template to a modern React-based application.

## Features

- ⚡ **Next.js 14** with App Router
- 🎨 **Tailwind CSS** for styling (fully replacing Bootstrap)
- 📱 **Fully Responsive** - Mobile-first design approach
- 🎠 **Swiper.js** for carousels and sliders
- 🎬 **Framer Motion** for animations
- 🔍 **SEO Optimized** with proper meta tags
- 🌐 **Google Fonts** - Plus Jakarta Sans

## Pages Included

- **Home** - Landing page with hero banner, properties, testimonials, and more
- **About** - Company information and values
- **Projects** - Property listings with filters
- **Project Details** - Individual property page with gallery
- **Services** - Services overview
- **Service Details** - Individual service page
- **Blog** - Blog listing with sidebar
- **Blog Details** - Individual blog post
- **Contact** - Contact form and map
- **Team** - Team members grid
- **Team Details** - Individual team member profile
- **Pricing** - Pricing plans comparison
- **How It Works** - Process explanation

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd realestics-nextjs
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
realestics-nextjs/
├── public/
│   └── img/           # Image assets (copy from original template)
├── src/
│   ├── app/           # Next.js App Router pages
│   │   ├── about/
│   │   ├── blog/
│   │   ├── blog-details/
│   │   ├── contact/
│   │   ├── how-it-works/
│   │   ├── pricing/
│   │   ├── project-details/
│   │   ├── projects/
│   │   ├── service-details/
│   │   ├── services/
│   │   ├── team/
│   │   ├── team-details/
│   │   ├── layout.js
│   │   ├── page.js
│   │   └── not-found.js
│   ├── components/
│   │   ├── layout/    # Header, Footer, Breadcrumb, Preloader
│   │   ├── sections/  # Home page sections
│   │   └── ui/        # Reusable UI components
│   ├── data/          # Static data files
│   └── styles/        # Global CSS
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Customization

### Colors

Edit the colors in `tailwind.config.js`:

```javascript
colors: {
  primary: '#7065F0',    // Main brand color
  secondary: '#000929',  // Dark text color
  gray2: '#6C6E76',      // Gray text
  grayLight: '#F7F7FD',  // Light backgrounds
}
```

### Fonts

The template uses Plus Jakarta Sans. To change, update `src/app/layout.js`:

```javascript
import { Your_Font } from 'next/font/google';
```

### Images

Copy images from the original template's `main-file/assets/img/` to `public/img/`.

## Image Placeholders

The template references images that need to be provided:

- `/img/logo.png` - Site logo
- `/img/logo-light.png` - Light version for dark backgrounds
- `/img/properties/` - Property images
- `/img/cities/` - City images
- `/img/team/` - Team member photos
- `/img/blog/` - Blog post images
- `/img/partners/` - Partner logos
- `/img/breadcrumb/` - Breadcrumb background
- `/img/about/` - About page images
- `/img/services/` - Service images
- `/img/how-it-works/` - Process step images

## Technologies Used

- [Next.js 14](https://nextjs.org/)
- [React 18](https://reactjs.org/)
- [Tailwind CSS 3.4](https://tailwindcss.com/)
- [Swiper 11](https://swiperjs.com/)
- [Framer Motion](https://www.framer.com/motion/)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This template is for personal and commercial use.

## Credits

Original HTML template converted to Next.js with Tailwind CSS.
