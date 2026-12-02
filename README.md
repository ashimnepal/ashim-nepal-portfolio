# Ashim Nepal — Interactive Portfolio

A fully interactive, animated personal portfolio for Ashim Nepal (IT Support Specialist / Full-Stack Developer), built with Next.js App Router, TypeScript, Tailwind CSS v4, and Framer Motion. Deployed on Vercel.

## Features

- Animated hero with a typewriter role rotator and floating gradient blobs
- Scroll-spy navbar with an animated active-link pill and mobile menu
- Scroll-triggered reveal animations throughout (About, Skills, Experience, Projects, Education, Contact)
- Animated stat counters, expandable experience timeline, and hover-interactive skill/project cards
- Mailto-based contact form (no backend required) plus a copy-to-clipboard email shortcut
- Downloadable resume (`/AshimNepal-Resume.pdf`) and Vercel Analytics wired in

## Editing content

All resume content (personal info, skills, experience, education, certifications, projects) lives in one place: [`src/data/resume.ts`](src/data/resume.ts). Update that file to change what's shown on the site — no need to touch the components.

To replace the downloadable resume, swap the PDF at `public/AshimNepal-Resume.pdf` (keep the same filename, or update `personal.resumeUrl` in `src/data/resume.ts`).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
