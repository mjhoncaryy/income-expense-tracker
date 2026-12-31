# Income Outcome Tracker

> First version. Superseded by [v1.3](https://github.com/mjhoncaryy/income-expense-tracker-v1.3).

A frontend-only personal finance dashboard for tracking income, expenses, categories, and monthly reports.

This project is currently a **frontend-only website**. It does not include real authentication, database storage, backend APIs, or Supabase integration yet. All financial data shown in the dashboard is mock/demo data used to demonstrate the UI and user experience.

## Features

- Responsive dashboard layout
- Income, expense, and balance summary cards
- Animated cash-flow and income/expense charts
- Chart hover/focus details
- Expense category breakdown
- Recent transaction list
- Add Transaction page with frontend validation
- Add Category page with frontend validation
- Report page with period filtering
- Login and Register UI screens
- Liquid-glass inspired visual theme
- Mobile-friendly sidebar navigation

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS

## Project Status

This is a frontend prototype/MVP focused on design, layout, and interaction.

Currently included:

- UI routes
- Mock data
- Local component state
- Frontend validation
- Static demo auth screens

Not included yet:

- Real user authentication
- Supabase database connection
- Persistent transaction storage
- API routes or server actions
- Protected routes
- Production backend logic

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the app:

```text
http://localhost:3000
```

## Available Routes

```text
/                                  Home page
/auth/login                        Login UI
/auth/register                     Register UI
/dashboard                         Dashboard overview
/dashboard/add-transaction         Add transaction UI
/dashboard/add-category            Add category UI
/dashboard/report                  Reports UI
```

## Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run lint checks
npm run typecheck  # Run TypeScript checks
```

## Notes

Because this is frontend-only, refreshing the app will not save new transactions or categories permanently. Future backend work can connect the existing UI to Supabase Auth and Database.
 