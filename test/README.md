# Indu Rao - Portfolio Website

A modern, high-performance portfolio website built with Next.js 14, TypeScript, and Tailwind CSS. Features a responsive design, dark mode, accessibility compliance (WCAG 2.1 AA), and SEO optimization.

![Portfolio Preview](/public/og-image.png)

## 🚀 Features

- ✅ **Next.js 14** with App Router and React Server Components
- ✅ **TypeScript** for type safety
- ✅ **Tailwind CSS** for styling
- ✅ **Dark/Light Mode** with localStorage persistence
- ✅ **MDX Blog** with syntax highlighting
- ✅ **Fully Responsive** design
- ✅ **SEO Optimized** with metadata, sitemap, robots.txt
- ✅ **Accessible** (WCAG 2.1 AA compliant)
- ✅ **Framer Motion** animations with reduced-motion support
- ✅ **Performance Optimized** for Lighthouse 95+ scores
- ✅ **CI/CD** with GitHub Actions
- ✅ **Unit Tests** with Vitest and React Testing Library

## 📋 Table of Contents

- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Customization](#customization)
- [Deployment](#deployment)
- [Development](#development)
- [Testing](#testing)
- [License](#license)

## 🏃 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Git

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

2. **Install dependencies**

```bash
npm install
```

3. **Run development server**

```bash
npm run dev
```

4. **Open your browser**

Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
portfolio/
├── app/                      # Next.js app directory
│   ├── about/               # About page
│   ├── blog/                # Blog pages
│   │   └── [slug]/         # Individual blog post
│   ├── contact/             # Contact page
│   ├── experience/          # Experience page
│   ├── projects/            # Projects pages
│   │   └── [id]/           # Individual project
│   ├── skills/              # Skills page
│   ├── layout.tsx           # Root layout with nav/footer
│   ├── page.tsx             # Home page
│   ├── globals.css          # Global styles
│   ├── sitemap.ts           # Dynamic sitemap
│   └── not-found.tsx        # 404 page
├── components/              # React components
│   ├── layout/             # Layout components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── SkipToContent.tsx
│   ├── Hero.tsx
│   ├── Timeline.tsx
│   ├── ProjectCard.tsx
│   └── ContactForm.tsx
├── data/                    # Content data (EDIT HERE!)
│   ├── blog/               # MDX blog posts
│   │   ├── core-web-vitals-optimization.mdx
│   │   ├── wcag-accessibility-components.mdx
│   │   ├── wordpress-plugin-security.mdx
│   │   └── shopify-online-store-2.mdx
│   ├── profile.json        # Personal information
│   ├── skills.json         # Skills and categories
│   ├── experience.json     # Work experience
│   └── projects.json       # Project details
├── lib/                     # Utility functions
│   ├── blog.ts             # Blog post utilities
│   ├── utils.ts            # General utilities
│   └── theme-context.tsx   # Theme provider
├── types/                   # TypeScript types
│   └── index.ts
├── public/                  # Static assets
│   ├── resume.pdf          # Your resume (ADD THIS!)
│   ├── og-image.png        # Social preview image
│   └── robots.txt
├── __tests__/              # Unit tests
│   ├── Hero.test.tsx
│   ├── Timeline.test.tsx
│   └── ContactForm.test.tsx
└── .github/                # GitHub Actions CI/CD
    └── workflows/
        └── ci.yml
```

## 🎨 Customization

### 1. Update Personal Information

Edit `data/profile.json`:

```json
{
  "name": "Your Name",
  "title": "Your Title",
  "email": "your.email@example.com",
  "phone": "+1 234-567-8900",
  "location": "Your City, Country",
  "summary": "Your professional summary...",
  "social": {
    "github": "https://github.com/yourusername",
    "linkedin": "https://linkedin.com/in/yourusername",
    "twitter": "https://twitter.com/yourusername"
  },
  "resumeUrl": "/resume.pdf"
}
```

### 2. Add/Edit Skills

Edit `data/skills.json`:

```json
{
  "categories": [
    {
      "name": "Category Name",
      "skills": ["Skill 1", "Skill 2", "Skill 3"]
    }
  ]
}
```

### 3. Update Experience

Edit `data/experience.json`:

```json
[
  {
    "company": "Company Name",
    "location": "City, Country",
    "position": "Your Position",
    "startDate": "2024-01",
    "endDate": "Present",
    "highlights": ["Achievement 1", "Achievement 2"],
    "technologies": ["Tech 1", "Tech 2"]
  }
]
```

### 4. Add Projects

Edit `data/projects.json`:

```json
[
  {
    "id": "project-slug",
    "title": "Project Title",
    "description": "Short description",
    "longDescription": "Detailed description",
    "image": "/projects/image.jpg",
    "tags": ["React", "TypeScript"],
    "demoUrl": "https://demo.com",
    "githubUrl": "https://github.com/user/repo",
    "featured": true,
    "completedDate": "2024-01-15",
    "challenges": ["Challenge 1"],
    "outcomes": ["Outcome 1"]
  }
]
```

### 5. Write Blog Posts

Create new MDX files in `data/blog/`:

```mdx
---
title: "Your Blog Post Title"
date: "2024-11-27"
excerpt: "Short description"
author: "Your Name"
tags: ["Tag1", "Tag2"]
coverImage: "/blog/cover.jpg"
---

# Your Content Here

Write your blog content using Markdown syntax...
```

### 6. Update Resume

Replace `public/resume.pdf` with your actual resume PDF.

### 7. Customize Colors

Edit `tailwind.config.ts` to change the color scheme:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom color palette
      }
    }
  }
}
```

### 8. Update Contact Form

Edit `components/ContactForm.tsx` and replace the Formspree URL:

```typescript
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  // ...
})
```

Get your Formspree ID from [https://formspree.io](https://formspree.io)

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

Done! Your site will be live at `your-project.vercel.app`

### Deploy to GitHub Pages

1. Update `next.config.mjs`:

```javascript
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/your-repo-name', // Only if not using custom domain
}
```

2. Push to GitHub
3. GitHub Actions will automatically deploy to `gh-pages` branch
4. Enable GitHub Pages in repository settings

### Deploy to Netlify

1. Push to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect GitHub and select repository
5. Build command: `npm run build`
6. Publish directory: `out`
7. Click "Deploy"

## 💻 Development

### Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run type checking
npm run typecheck

# Run linter
npm run lint

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Format code
npm run format

# Check formatting
npm run format:check
```

### Environment Variables

Create a `.env.local` file for local environment variables:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 🧪 Testing

Run tests:

```bash
npm test
```

Tests are located in `__tests__/` directory and use:
- **Vitest** as test runner
- **React Testing Library** for component testing
- **jsdom** for DOM simulation

## 📊 Performance

This portfolio is optimized for:

- ✅ Lighthouse Performance Score: 95+
- ✅ Lighthouse SEO Score: 98+
- ✅ Lighthouse Accessibility Score: 100
- ✅ Lighthouse Best Practices: 100

## ♿ Accessibility Features

- Semantic HTML5
- ARIA labels and roles
- Keyboard navigation support
- Focus visible indicators
- Skip-to-content link
- Color contrast WCAG 2.1 AA compliant
- Screen reader friendly
- Reduced motion support

## 🔍 SEO Features

- Dynamic metadata per page
- Open Graph tags
- Twitter Card tags
- Structured data (JSON-LD)
- Sitemap.xml
- Robots.txt
- Canonical URLs
- Semantic HTML

## 📝 License

MIT License - feel free to use this for your own portfolio!

## 🤝 Contributing

This is a personal portfolio template, but suggestions and improvements are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📧 Contact

**Indu Rao**
- Email: indurao316@gmail.com
- Phone: +1 980-276-5300
- Location: Illinois, USA

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Vercel for hosting
- Tailwind CSS for styling utilities
- Framer Motion for animations

---

Built with ❤️ using Next.js 14, TypeScript, and Tailwind CSS
