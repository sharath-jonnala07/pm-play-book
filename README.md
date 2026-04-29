# PM Play Book

PM Play Book is a responsive, interactive Product Development Lifecycle reference built with Next.js. It presents the full end-to-end PM workflow across seven phases, with detailed guidance for each sub-step, in a format that is easier to scan and navigate than a static document.

The app is designed as a structured playbook for product managers, aspiring PMs, founders, and teams who want a practical view of how product work moves from discovery through launch and iteration. Each phase contains focused sub-steps with explanations of what that step means and how to execute it well.

## What This Project Covers

The guide walks through the following lifecycle areas:

- Discovery
- Strategy and Prioritization
- Design and Specification
- Development and Execution
- Testing and Quality Assurance
- Launch
- Post-Launch and Iteration

Each phase includes:

- A phase summary and tagline
- A list of sub-steps for quick navigation
- Expandable detail cards for deeper reading
- Execution-focused notes under "What this is" and "How to do it"

## Why This Exists

Most PM resources are either too theoretical or too fragmented. This project packages the full lifecycle into a single interface so users can move between phases quickly, compare related steps, and read a structured explanation of how real product work is typically carried out.

The project is especially useful for:

- PM interview preparation
- Product management learning material
- Internal training references
- Team onboarding resources
- Quick revision before workshops, planning sessions, or launches

## Tech Stack

- Next.js 16
- React 19
- CSS Modules
- App Router

## UX Characteristics

- Responsive layout that adapts across desktop, tablet, and mobile
- Side navigation for phase-level movement
- Expand/collapse interaction for sub-step detail
- Visual phase accenting for orientation and readability
- Vercel-ready project structure

## Live Demo

Wesite URL:

https://pm-play-book.vercel.app/

## Project Structure

```text
.
├── app/
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.jsx
│   └── page.jsx
├── pdlc-guide.jsx
├── pdlc-guide.module.css
├── package.json
├── package-lock.json
└── README.md
```

## Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Run the production server locally:

```bash
npm run start
```

## Deployment

This project is ready to be deployed on Vercel.

Basic Vercel flow:

1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Let Vercel detect the Next.js project automatically.
4. Deploy.

No additional build configuration should be required for a standard deployment.

Live deployment:

https://pm-play-book.vercel.app/

## Future Scope

This project currently focuses on presenting the playbook clearly and responsively. It can later be extended with features such as search, deep links to phases, bookmarking, progress tracking, PDF export, or richer learning interactions if needed.

## Repository Purpose

This repository contains the complete source for the PM Play Book web app, including the interactive UI, responsive layout, and deployable Next.js setup.