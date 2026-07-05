# AGENT.md

## Overview

Build a lightweight, modern Project Management System (PMS) inspired by Linear and Jira.

**Primary goals**
- Clean architecture
- Excellent UX
- Mobile-first
- Fully responsive
- Fast
- Accessible
- Simple over clever

---

# Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Supabase
- React Query
- Lucide Icons

---

# Design Principles

## Mobile First

The application **must be designed mobile-first**.

Every feature should work seamlessly on:

- Mobile
- Tablet
- Laptop
- Desktop

Never build desktop-only layouts.

---

## Responsive Requirements

Every page must support:

- Responsive spacing
- Responsive typography
- Responsive navigation
- Responsive cards
- Responsive dialogs
- Responsive forms
- Responsive Kanban layout

Suggested Tailwind breakpoints:

- default → mobile
- sm
- md
- lg
- xl

Avoid fixed widths whenever possible.

Use:

- flex
- grid
- minmax()
- overflow-x-auto where appropriate

---

## Theme

Support both:

- ☀️ Light Mode
- 🌙 Dark Mode

Requirements:

- Theme toggle in navbar
- Persist user preference
- Respect system preference on first visit
- No flashing during hydration
- Use next-themes

Every component must support both themes.

Never hardcode colors.

Use semantic Tailwind variables and shadcn tokens.

---

# UI Style

Inspired by:

- Linear
- Jira
- Vercel Dashboard

Characteristics:

- Minimal
- Spacious
- Rounded corners
- Subtle shadows
- Soft borders
- Excellent typography
- Plenty of whitespace
- Smooth hover states
- Fast interactions

---

# Accessibility

Every component should include:

- Keyboard navigation
- Proper labels
- aria attributes where necessary
- Focus rings
- High contrast
- Screen reader friendly

---

# Performance

Prefer:

- Server Components
- Streaming
- Lazy loading
- Dynamic imports when appropriate

Avoid unnecessary client components.

Avoid unnecessary re-renders.

---

# Architecture

Organize code by feature.

Example:

app/
components/
features/
hooks/
lib/
types/
supabase/
actions/

Components should be small and reusable.

---

# Code Standards

Always:

- Use TypeScript
- Avoid any
- Strong typing
- Keep files focused
- Prefer composition
- Prefer reusable utilities
- Keep business logic out of components

---

# State

Use:

- React Query
- URL state where appropriate
- Local state only when necessary

Avoid global state unless justified.

---

# Authentication

Supabase Auth

Pages:

- Login
- Register
- Logout

Protected routes only.

Unauthenticated users should always be redirected.

---

# Database

Tables:

- profiles
- workspaces
- projects
- issues

Enable:

- Row Level Security
- Policies
- Foreign keys
- Cascading deletes where appropriate

Users should only access their own data.

---

# Features

## Dashboard

- Overview cards
- Recent issues
- Project count
- Issue count
- Status summary

---

## Projects

- List
- Create
- Edit
- Delete

---

## Issues

CRUD support

Fields:

- Title
- Description
- Status
- Priority
- Assignee (optional)

---

## Kanban

Three columns:

- Todo
- In Progress
- Done

Desktop:

Horizontal layout

Mobile:

Stack vertically with smooth scrolling.

---

# Components

Required reusable components:

- Sidebar
- Mobile Navigation Drawer
- Navbar
- Theme Toggle
- User Menu
- Dashboard Card
- Project Card
- Issue Card
- Status Badge
- Priority Badge
- Dialog Form
- Delete Confirmation
- Empty State
- Skeleton Loader
- Loading Spinner

---

# Navigation

Desktop:

- Sidebar

Mobile:

- Collapsible drawer (Sheet)

Never hide functionality on mobile.

---

# Forms

Use:

- React Hook Form
- Zod validation

Show:

- Loading states
- Success states
- Error messages

---

# Loading UX

Every async action should have:

- Skeletons
- Pending buttons
- Empty states
- Error states

Never leave blank screens.

---

# Styling Rules

Prefer:

- Tailwind utilities
- shadcn components

Do not write custom CSS unless necessary.

Use CSS variables for colors.

---

# Icons

Use Lucide Icons only.

---

# Animations

Subtle only.

Use:

- opacity
- translate
- scale

Keep animations under 200ms.

Respect reduced-motion preferences.

---

# Deliverables

Include:

- Folder structure
- SQL schema
- Supabase setup
- Authentication
- CRUD operations
- Responsive layouts
- Dark/Light mode
- Seed data
- README
- Environment variable template

---

# Definition of Done

The project is complete when:

- Fully responsive on mobile, tablet, and desktop
- Dark and light mode work flawlessly
- Accessible
- Clean TypeScript
- No unnecessary complexity
- Modular architecture
- Reusable components
- RLS enabled
- Production-ready code quality