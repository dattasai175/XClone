# X Clone

A pixel-perfect clone of X.com (formerly Twitter) built with React 19, TypeScript, Tailwind CSS, and modern web technologies.

## Features

- Exact visual replication of X.com
- Dark/Light mode toggle
- Responsive design (desktop, tablet, mobile)
- Full post composer with media upload
- Profile pages with tabs
- Notifications and Messages
- Grok chat integration
- Infinite scroll feeds
- Smooth animations with Framer Motion
- Comments system with real-time updates
- Post creation and interaction

## Tech Stack

- React 19
- TypeScript
- Tailwind CSS v3.4+
- React Router v6.25+
- TanStack Query
- Zustand
- Framer Motion

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

### Deploy to Vercel (Recommended)

#### Option 1: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

#### Option 2: Deploy via GitHub

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will automatically detect Vite and configure the project
6. Click "Deploy"

The project is already configured with `vercel.json` for optimal deployment.

### Environment Variables

No environment variables are required for the current setup. If you add a backend API later, you can configure them in Vercel's project settings.

## Project Structure

```
src/
├── components/     # Reusable UI components
│   ├── PostCard.tsx
│   ├── CommentCard.tsx
│   ├── CommentComposer.tsx
│   ├── PostComposer.tsx
│   ├── Sidebar.tsx
│   └── ...
├── pages/         # Page components
│   ├── Home.tsx
│   ├── Explore.tsx
│   ├── Profile.tsx
│   └── ...
├── store/         # Zustand store
│   ├── useStore.ts
│   └── postStore.ts
├── types/         # TypeScript types
├── data/          # Mock data
└── ...
```

## Live Demo

Once deployed, your app will be available at `https://your-project-name.vercel.app`

## Notes

- The app uses in-memory storage for posts and comments (resets on page refresh)
- For production use, connect to a backend API or database
- All styling matches X.com's exact specifications

