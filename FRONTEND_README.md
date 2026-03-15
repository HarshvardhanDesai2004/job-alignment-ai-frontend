# Job Alignment AI — Frontend

A modern, AI-powered resume analysis platform built with Next.js 16. Upload your resume, paste a job description, and get an instant ATS compatibility score with skill gap analysis, AI improvement suggestions, and cover letter generation.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Pages & Features](#pages--features)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Services (API Layer)](#services-api-layer)
- [Authentication](#authentication)
- [Deployment](#deployment)

---

## Overview

The frontend communicates with a separate Node.js backend deployed on Render. It never calls the Python AI service directly — all AI processing happens server-side.

```
Frontend (Vercel)
      ↓ NEXT_PUBLIC_API_URL
Node.js Backend (Render)
      ↓ internally
Python AI Service (Hugging Face)
```

---

## Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5.7 |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui (Radix UI) |
| HTTP Client | Axios |
| File Upload | react-dropzone |
| PDF Generation | jsPDF |
| Auth | JWT via localStorage |
| Analytics | Vercel Analytics |
| Package Manager | pnpm |

---

## Project Structure

```
frontend1/
├── .env.local                        # Environment variables (never commit)
├── .gitignore
├── next.config.mjs                   # Next.js config
├── postcss.config.mjs                # Tailwind PostCSS config
├── components.json                   # shadcn/ui config
├── tsconfig.json                     # TypeScript config
├── package.json
├── pnpm-lock.yaml
│
├── public/                           # Static assets (images, icons)
│
├── app/                              # Next.js App Router pages
│   ├── layout.tsx                    # Root layout — AuthProvider + Vercel Analytics
│   ├── globals.css                   # Global styles + CSS variables (light/dark)
│   ├── page.tsx                      # Landing page (public)
│   │
│   ├── login/
│   │   └── page.tsx                  # Login page
│   ├── register/
│   │   └── page.tsx                  # Register page
│   ├── forgot-password/
│   │   └── page.tsx                  # Forgot password page
│   ├── reset-password/[token]/
│   │   └── page.tsx                  # Reset password page
│   │
│   ├── dashboard/
│   │   └── page.tsx                  # Main dashboard — stats + quick links
│   ├── upload/
│   │   ├── page.tsx                  # Resume upload page
│   │   └── JourneyUploadResume.tsx   # Journey version of upload step
│   ├── job-description/
│   │   ├── page.tsx                  # Job description input page
│   │   └── JourneyJobDescription.tsx # Journey version of JD step
│   ├── results/
│   │   ├── page.tsx                  # Run analysis + view results
│   │   ├── [id]/page.tsx             # Single analysis detail page
│   │   └── JourneyAnalysis.tsx       # Journey version of analysis step
│   ├── ai-suggestions/
│   │   ├── page.tsx                  # AI resume suggestions page
│   │   └── JourneyAISuggestions.tsx  # Journey version of suggestions step
│   ├── cover-letter/
│   │   └── page.tsx                  # Cover letter generator + PDF download
│   ├── history/
│   │   └── page.tsx                  # Analysis history with search + stats
│   └── start-journey/
│       └── page.tsx                  # 4-step guided journey flow
│
├── components/
│   ├── layout/
│   │   ├── DashboardLayout.tsx       # Auth guard + Sidebar + Navbar wrapper
│   │   ├── Navbar.tsx                # Search, dark mode, notifications, user dropdown
│   │   ├── Sidebar.tsx               # Collapsible navigation sidebar
│   │   └── SidebarItem.tsx           # Active-state aware nav item
│   ├── theme-provider.tsx            # next-themes wrapper
│   └── ui/                           # shadcn/ui components (button, input, etc.)
│
├── context/
│   └── AuthContext.tsx               # JWT auth, user state, dark mode, localStorage
│
├── hooks/
│   ├── use-mobile.ts                 # Responsive breakpoint hook (768px)
│   └── use-toast.ts                  # Toast notification system
│
├── lib/
│   └── utils.ts                      # cn() — Tailwind class merge utility
│
├── services/                         # All API calls — axios-based
│   ├── api.ts                        # Axios instance + JWT interceptor + 401 redirect
│   ├── authService.ts                # login, register, forgot/reset password
│   ├── resumeService.ts              # upload, getAll, getById, delete
│   ├── jobService.ts                 # create, getAll, getById, delete
│   ├── analysisService.ts            # analyze, getById
│   ├── historyService.ts             # getAnalysisHistory
│   ├── aiService.ts                  # generateAISuggestions
│   └── coverLetterService.ts         # generateCoverLetter
│
└── styles/
    └── globals.css                   # Duplicate of app/globals.css (fallback)
```

---

## Pages & Features

### Public Pages
| Page | Route | Description |
|---|---|---|
| Landing | `/` | Hero, features, how it works, stats, CTA |
| Login | `/login` | Email + password login |
| Register | `/register` | Create new account |
| Forgot Password | `/forgot-password` | Request reset email |
| Reset Password | `/reset-password/:token` | Set new password |

### Protected Pages (require login)
| Page | Route | Description |
|---|---|---|
| Dashboard | `/dashboard` | Stats cards, quick links, recent activity, Start Journey button |
| Upload Resume | `/upload` | Drag & drop PDF/DOCX, AI-parsed skills preview |
| Job Description | `/job-description` | Paste JD text, extracted skills preview |
| Run Analysis | `/results` | Select resume + JD, run ATS analysis, view scores |
| Analysis Detail | `/results/:id` | Full score breakdown, matched/missing skills |
| AI Suggestions | `/ai-suggestions` | Generate Gemini AI resume improvement tips |
| Cover Letter | `/cover-letter` | Generate + download PDF cover letter |
| History | `/history` | All past analyses with search, filter, and stats |
| Start Journey | `/start-journey` | 4-step guided flow — upload → JD → analyze → suggestions |

---

## Getting Started

### Prerequisites

- Node.js >= 18
- pnpm (`npm install -g pnpm`)
- Backend running locally or deployed (see backend repo)

### 1. Clone and install

```bash
git clone https://github.com/your-username/job-alignment-ai-frontend.git
cd job-alignment-ai-frontend
pnpm install
```

### 2. Set up environment variables

```bash
cp .env.local.example .env.local
# Add your backend URL
```

### 3. Run the development server

```bash
pnpm dev
```

Open [http://localhost:port]

---

## Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:port
```

For production (Vercel), set:

```env
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com
```

This is the **only** environment variable the frontend needs. The Python AI service URL is handled entirely by the backend — the frontend never calls it directly.

---

## Services (API Layer)

All API calls live in `services/` and use a shared Axios instance from `api.ts`.

### `api.ts` — Axios instance
- Sets `baseURL` from `NEXT_PUBLIC_API_URL`
- Automatically attaches `Authorization: Bearer <token>` from localStorage on every request
- On `401` response → clears token + redirects to `/login`

### Available service functions

```typescript
// Auth
loginUser(email, password)
registerUser({ name, email, password })
forgotPassword(email)
resetPassword(token, password)

// Resumes
uploadResume(file)              // multipart/form-data
getResumes()
getResumeById(id)
deleteResume(id)

// Job Descriptions
createJobDescription({ text })
getJobDescriptions()
getJobDescriptionById(id)
deleteJobDescription(id)

// Analysis
analyzeResume({ resumeId, jdId })
getAnalysisById(id)
getAnalysisHistory()

// AI Features
generateAISuggestions({ resumeId, jdId })
generateCoverLetter({ resumeId, jdId })
```

---

## Authentication

Authentication is handled via `AuthContext.tsx` which wraps the entire app in `layout.tsx`.

```
User logs in
      ↓
JWT token + user object stored in localStorage
      ↓
AuthContext provides: user, token, isAuthenticated, login(), logout()
      ↓
DashboardLayout checks isAuthenticated
      ↓ not authenticated → redirect to /login
      ↓ authenticated     → render page
```

**Dark mode** is also managed through `AuthContext` — persisted in localStorage and applied via `document.documentElement.classList.toggle("dark")`.

### Protected routes

All dashboard pages are wrapped in `DashboardLayout` which redirects unauthenticated users to `/login` automatically.

---

## Deployment

### Deploy on Vercel

```
1. Push code to GitHub
2. Go to vercel.com → New Project
3. Import your GitHub repo
4. Framework: Next.js (auto-detected)
5. Add Environment Variable:
   NEXT_PUBLIC_API_URL = https://your-backend.onrender.com
6. Click Deploy
```

### After deploying frontend — update backend CORS

Once Vercel gives you a URL, go to your Render backend service and update:

```env
FRONTEND_URL = https://your-project.vercel.app
```

Without this, CORS will block all API calls from the frontend.

### Build commands

```bash
pnpm build    # production build
pnpm start    # start production server
pnpm dev      # development server
pnpm lint     # run ESLint
```
