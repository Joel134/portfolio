# Joel John — Portfolio Website

A minimal, single-page portfolio built with **Next.js 16**, **Tailwind CSS**, and **TypeScript**.

**Live:** https://github.com/Joel134/portfolio

## Features

✨ **Light/Dark Mode Toggle** — Smooth theme switching with system preference detection  
🎨 **Dark Gradient Aesthetic** — Beautiful gradient backgrounds in dark mode  
⚡ **Smooth Animations** — Minimal, elegant transitions  
📱 **Fully Responsive** — Mobile-first design  
🎯 **Single Page** — Fast, focused, distraction-free  
♿ **Accessible** — Semantic HTML, ARIA labels

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS 4
- **UI Elements:** Lucide React icons
- **Language:** TypeScript
- **Hosting:** Ready for Vercel

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

## Project Structure

```
joel-portfolio/
├── app/
│   ├── components/
│   │   └── ThemeToggle.tsx      # Light/dark mode toggle
│   ├── globals.css              # Global styles & gradients
│   ├── layout.tsx               # Root layout with theme init
│   ├── page.tsx                 # Main portfolio page
│   └── favicon.ico
├── public/                       # Static assets
├── tailwind.config.ts           # Tailwind configuration
├── tsconfig.json                # TypeScript config
├── next.config.js               # Next.js config
└── package.json
```

## Customization

### Update Content

Edit `app/page.tsx`:
- Modify `projects[]` array for project showcase
- Update `skills[]` for technical skills
- Change `currentFocus[]` for current work
- Update contact links (GitHub, LinkedIn, Email)

### Change Colors

Edit `app/globals.css`:
- Modify `--accent` color for light mode
- Modify dark mode colors in `.dark` section

### Add Your Resume/PDF

1. Place your resume in `public/resume.pdf`
2. Add a download button in the hero section

## Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Other Platforms

The project is a standard Next.js app and can be deployed to:
- Netlify
- AWS Amplify
- Cloudflare Pages
- Any Node.js hosting

## Performance

- **Fast:** ~50KB bundle (after optimization)
- **SEO Ready:** Meta tags, Open Graph support
- **Lighthouse:** 95+ scores

## License

MIT
