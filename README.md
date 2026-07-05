# PMS - Project Management System

A lightweight, modern Project Management System inspired by Linear and Jira.

Built with Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Supabase, and React Query.

## Features

- **Authentication** - Email/Password sign up and sign in via Supabase Auth
- **Dashboard** - Overview of projects, issues, and status breakdown
- **Projects** - Create, list, and delete projects
- **Kanban Board** - Three-column board (Todo, In Progress, Done) with drag-and-drop
- **Issues** - Full CRUD with title, description, status, priority, and assignee
- **Dark Mode** - System-aware theme with manual toggle
- **Responsive** - Mobile-first design with collapsible navigation
- **RLS** - Row Level Security ensures users only access their own data

## Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js (App Router) | Framework |
| TypeScript | Language |
| Tailwind CSS v4 | Styling |
| shadcn/ui | Component library |
| Supabase | Database + Authentication |
| TanStack Query | Data fetching |
| React Hook Form + Zod | Form validation |
| Lucide React | Icons |
| next-themes | Theme management |

## Prerequisites

- Node.js 18+
- pnpm (recommended) or npm
- A Supabase project

## Setup Instructions

### 1. Clone and Install

```bash
pnpm install
```

### 2. Configure Environment

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Database Setup

1. Go to your Supabase project dashboard → SQL Editor
2. Run the contents of `supabase/schema.sql` to create all tables, triggers, and RLS policies
3. Run `supabase/seed.sql` (replace `REPLACE_WITH_USER_ID` with your actual user ID after signing up)

### 4. Run the App

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Create an Account

1. Navigate to `/login`
2. Click "Sign Up" to create a new account
3. A default workspace is automatically created for you

## Folder Structure

```
app/
├── login/           # Sign In page
├── register/        # Sign Up page
├── dashboard/       # Workspace overview
├── projects/        # Project list + Kanban detail
├── issues/          # Issue detail
└── actions/         # Server Actions (auth, projects, issues)

components/
├── ui/              # shadcn primitives
├── dialog-forms/    # Create/Edit dialog forms
├── providers.tsx    # React Query + Theme + Toaster
├── sidebar.tsx      # Desktop sidebar
├── mobile-nav.tsx   # Mobile Sheet drawer
├── navbar.tsx       # Top navigation bar
├── theme-toggle.tsx  # Dark/light toggle
├── user-menu.tsx    # Avatar + sign out
├── kanban-column.tsx # Kanban status column
├── status-badge.tsx  # Color-coded status
├── priority-badge.tsx # Color-coded priority
├── empty-state.tsx   # Empty state placeholder
├── confirm-delete.tsx # Delete confirmation dialog
├── skeleton-loader.tsx # Loading skeletons
└── loading-spinner.tsx # Spinner

lib/supabase/
├── client.ts         # Browser Supabase client
└── server.ts         # Server-side Supabase client

hooks/
├── use-projects.ts   # React Query project hooks
├── use-issues.ts     # React Query issue hooks
└── use-user.ts       # Current user query

types/               # TypeScript type definitions
supabase/            # SQL schema + seed data
```

## Database Schema

- **profiles** - Extends auth.users with profile info
- **workspaces** - One workspace per user (auto-created on signup)
- **projects** - Belongs to a workspace
- **issues** - Belongs to a project; has status, priority, assignee

Row Level Security is enabled on all tables with policies that scope access through the user → workspace → project → issue chain.

## License

MIT
