# Frontend Plan - Expense Tracker

Primary stack:

- Next.js App Router
- Supabase Auth and Database
- Tailwind CSS
- TypeScript
- Optional chart library: Recharts or Chart.js

Application goal: help users record income, expenses, categories, and view monthly financial reports through a dashboard that is simple, easy to understand, and comfortable to use on both desktop and mobile.

---

## 1. Product Concept

This Expense Tracker will be built as a simple fullstack web application focused on:

1. Recording income and expense transactions.
2. Grouping transactions by category.
3. Showing financial summaries on the dashboard.
4. Providing visual reports with charts and period filters.
5. Offering clear navigation through a sidebar.

Target users:

- Students
- Freelancers
- Young professionals
- Anyone who wants to track personal finances in a simple way

---

## 2. Main Navigation Structure

The sidebar contains the main menu:

1. Dashboard
2. Add Transaction
3. Add Category
4. Report

Optional items that can be added later:

- Transactions
- Categories
- Settings
- Logout

For the initial version, keep the sidebar simple so users are not overwhelmed.

```text
+------------------------------------------------+
| Sidebar                 | Main Content         |
|-------------------------|----------------------|
| Logo / App Name         | Page title           |
|                         | Page content         |
| [ ] Dashboard           |                      |
| [ ] Add Transaction     |                      |
| [ ] Add Category        |                      |
| [ ] Report              |                      |
|                         |                      |
| User profile / Logout   |                      |
+------------------------------------------------+
```

---

## 3. Next.js Route Plan

Use the App Router with the following route structure:

```text
app/
|-- page.tsx                         # Landing page or redirect
|-- auth/
|   |-- login/
|   |   |-- page.tsx
|   |-- register/
|   |   |-- page.tsx
|-- dashboard/
|   |-- layout.tsx                   # Layout with sidebar
|   |-- page.tsx                     # Dashboard
|   |-- add-transaction/
|   |   |-- page.tsx
|   |-- add-category/
|   |   |-- page.tsx
|   |-- report/
|   |   |-- page.tsx
|-- components/
|   |-- layout/
|   |   |-- Sidebar.tsx
|   |   |-- Topbar.tsx
|   |   |-- MobileNav.tsx
|   |-- dashboard/
|   |   |-- SummaryCard.tsx
|   |   |-- RecentTransactions.tsx
|   |   |-- ExpenseChart.tsx
|   |-- transaction/
|   |   |-- TransactionForm.tsx
|   |   |-- TransactionList.tsx
|   |-- category/
|   |   |-- CategoryForm.tsx
|   |   |-- CategoryList.tsx
|   |-- report/
|   |   |-- ReportFilter.tsx
|   |   |-- ReportChart.tsx
|-- lib/
|   |-- supabase/
|   |   |-- client.ts
|   |   |-- server.ts
|   |-- utils.ts
|-- types/
|   |-- transaction.ts
|   |-- category.ts
```

Main routes for authenticated users:

| Route | Purpose |
|---|---|
| `/dashboard` | Shows balance summary, income, expense, and recent transactions |
| `/dashboard/add-transaction` | Form for adding a new transaction |
| `/dashboard/add-category` | Form for adding a new category |
| `/dashboard/report` | Charts and reports based on selected period |

---

## 4. Frontend Layout

### 4.1 Desktop Layout

On desktop, the sidebar is always visible on the left side.

```text
+--------------------------------------------------------------------------------+
| ExpenseTracker                                                                 |
+----------------------+---------------------------------------------------------+
| SIDEBAR              | TOPBAR                                                  |
|                      | Search / Month Filter / User Avatar                    |
| [Dashboard]          +---------------------------------------------------------+
| [Add Transaction]    |                                                         |
| [Add Category]       | PAGE CONTENT                                            |
| [Report]             |                                                         |
|                      |                                                         |
|                      |                                                         |
| Logout               |                                                         |
+----------------------+---------------------------------------------------------+
```

Recommended sizing:

- Sidebar width: `w-64`
- Main content: `flex-1`
- Content padding: `p-6` or `p-8`
- App background: `bg-slate-50`
- Card style: `bg-white rounded-xl shadow-sm border`

---

### 4.2 Mobile Layout

On mobile, the sidebar is hidden and replaced with a hamburger menu or bottom navigation.

Hamburger version:

```text
+--------------------------------+
| Topbar                         |
| [Menu] ExpenseTracker  [User]  |
+--------------------------------+
|                                |
| Page Content                   |
|                                |
|                                |
+--------------------------------+

When the menu is opened:

+--------------------------------+
| Sidebar Drawer                 |
|--------------------------------|
| Dashboard                      |
| Add Transaction                |
| Add Category                   |
| Report                         |
| Logout                         |
+--------------------------------+
```

Optional bottom navigation version:

```text
+--------------------------------+
| Page Content                   |
|                                |
|                                |
+--------------------------------+
| Dashboard | Add | Category | Report |
+--------------------------------+
```

Recommendation: use a hamburger sidebar drawer to stay consistent with the desktop layout.

---

## 5. UI/UX Guidelines

### 5.1 UX Principles

1. Users should be able to add a transaction in under 30 seconds.
2. The dashboard should immediately answer 3 questions:
   - What is my current balance?
   - How much income did I earn this month?
   - How much did I spend this month?
3. Forms should be short and easy to understand.
4. Use different colors for income and expense.
5. Every important action should provide feedback, such as a success or error toast.
6. Empty data should have a clear empty state.

Example empty state:

```text
No transactions yet.
Click "Add Transaction" to start recording your first income or expense.
```

---

### 5.2 Visual Style

Recommended visual direction:

- Style: clean, modern, financial dashboard
- Font: Inter or Geist
- Background: light gray
- Card: white with subtle border
- Radius: rounded-xl or rounded-2xl
- Primary button: green or blue
- Danger action: red for delete

Example color hierarchy:

```text
Income       : green tone
Expense      : red tone
Balance      : blue or neutral dark
Warning      : amber/yellow
Background   : slate-50
Card         : white
Text primary : slate-900
Text muted   : slate-500
```

---

### 5.3 Main UI Components

| Component | Purpose |
|---|---|
| Sidebar | Main navigation between pages |
| Topbar | Page title, month filter, user menu |
| SummaryCard | Displays balance, income, and expense |
| TransactionForm | Form for adding a transaction |
| CategoryForm | Form for adding a category |
| RecentTransactions | Recent transaction list on the dashboard |
| ReportChart | Income/expense visualization |
| EmptyState | Displayed when there is no data |
| Toast | Feedback after success or failure |
| Modal | Delete confirmation or important actions |

---

## 6. Page Details

## 6.1 Dashboard Page

Page goal:

- Provide a quick financial overview.
- Show recent transactions.
- Show a small chart for initial insight.

Page content:

1. Header: `Dashboard`
2. Summary cards:
   - Current Balance
   - Monthly Income
   - Monthly Expense
3. Small chart:
   - Expense by Category
4. Recent transactions
5. Quick action button:
   - Add Transaction

ASCII wireframe:

```text
+--------------------------------------------------------------------------------+
| Sidebar              | Dashboard                                      [July]   |
|----------------------|---------------------------------------------------------|
| ExpenseTracker       | +----------------+ +----------------+ +---------------+ |
|                      | | Balance        | | Income         | | Expense       | |
| > Dashboard          | | Rp 4.975.000   | | Rp 5.000.000   | | Rp 25.000    | |
|   Add Transaction    | +----------------+ +----------------+ +---------------+ |
|   Add Category       |                                                         |
|   Report             | +--------------------------------+ +------------------+ |
|                      | | Expense by Category            | | Quick Actions    | |
|                      | | [chart area]                   | | + Add Transaction| |
|                      | +--------------------------------+ +------------------+ |
|                      |                                                         |
|                      | +-----------------------------------------------------+ |
|                      | | Recent Transactions                                 | |
|                      | | - Lunch             Food       -Rp 25.000           | |
|                      | | - Monthly salary    Salary     +Rp 5.000.000        | |
|                      | +-----------------------------------------------------+ |
+--------------------------------------------------------------------------------+
```

UX notes:

- Summary cards should be displayed at the top.
- Use consistent Rupiah formatting.
- Expense transactions can use a minus sign.
- Income transactions can use a plus sign.

---

## 6.2 Add Transaction Page

Page goal:

- Allow users to add a new transaction quickly.

Form fields:

1. Transaction Type: Income / Expense
2. Title
3. Amount
4. Category
5. Date
6. Optional notes
7. Submit button

ASCII wireframe:

```text
+--------------------------------------------------------------------------------+
| Sidebar              | Add Transaction                                         |
|----------------------|---------------------------------------------------------|
| ExpenseTracker       | +-----------------------------------------------------+ |
|                      | | Transaction Type                                    | |
|   Dashboard          | | [ Income ] [ Expense ]                              | |
| > Add Transaction    | |                                                     | |
|   Add Category       | | Title                                               | |
|   Report             | | [ Lunch                                             ] | |
|                      | |                                                     | |
|                      | | Amount                                              | |
|                      | | [ 25000                                           ] | |
|                      | |                                                     | |
|                      | | Category                                            | |
|                      | | [ Food v                                          ] | |
|                      | |                                                     | |
|                      | | Date                                                | |
|                      | | [ 2026-07-07                                      ] | |
|                      | |                                                     | |
|                      | | Optional notes                                      | |
|                      | | [ Additional notes...                             ] | |
|                      | |                                                     | |
|                      | |                  [ Save Transaction ]               | |
|                      | +-----------------------------------------------------+ |
+--------------------------------------------------------------------------------+
```

UX notes:

- Default date is today.
- Default type can be `Expense`, because users usually record expenses more often.
- Amount input should only accept numbers.
- Category dropdown should change based on the selected transaction type.
- After successful submission, show a toast and either redirect to the dashboard or keep the user on the form page.

Recommended behavior after submit:

```text
Save Transaction -> Success toast -> Reset form -> User can add another transaction
```

For a faster experience, do not redirect immediately. Let the user add multiple transactions in a row.

---

## 6.3 Add Category Page

Page goal:

- Allow users to create custom categories for income or expense.

Form fields:

1. Category Name
2. Category Type: Income / Expense
3. Optional icon
4. Optional color

ASCII wireframe:

```text
+--------------------------------------------------------------------------------+
| Sidebar              | Add Category                                            |
|----------------------|---------------------------------------------------------|
| ExpenseTracker       | +-----------------------------+ +---------------------+ |
|                      | | Create Category             | | Existing Categories | |
|   Dashboard          | |                             | | Food        Expense | |
|   Add Transaction    | | Name                        | | Salary      Income  | |
| > Add Category       | | [ Food                     ] | | Transport   Expense | |
|   Report             | |                             | | Freelance   Income  | |
|                      | | Type                        | +---------------------+ |
|                      | | [ Income ] [ Expense ]      |                         |
|                      | |                             |                         |
|                      | | Optional icon               |                         |
|                      | | [ Select icon v ]           |                         |
|                      | |                             |                         |
|                      | | Optional color              |                         |
|                      | | [ Select color v ]          |                         |
|                      | |                             |                         |
|                      | | [ Save Category ]           |                         |
|                      | +-----------------------------+                         |
+--------------------------------------------------------------------------------+
```

UX notes:

- Separate income and expense categories.
- Do not allow empty category names.
- Avoid duplicate categories for the same user.
- Show existing categories on the right side on desktop.
- On mobile, show the category list below the form.

---

## 6.4 Report Page

Page goal:

- Help users understand their income and spending patterns.

Page content:

1. Month and year period filter.
2. Income vs expense summary.
3. Expense chart by category.
4. Income vs expense chart by month.
5. List of top expense categories.

ASCII wireframe:

```text
+--------------------------------------------------------------------------------+
| Sidebar              | Report                                         [Filter] |
|----------------------|---------------------------------------------------------|
| ExpenseTracker       | +----------------+ +----------------+ +---------------+ |
|                      | | Income         | | Expense        | | Net Balance   | |
|   Dashboard          | | Rp 5.000.000   | | Rp 2.500.000   | | Rp 2.500.000  | |
|   Add Transaction    | +----------------+ +----------------+ +---------------+ |
|   Add Category       |                                                         |
| > Report             | +--------------------------------+ +------------------+ |
|                      | | Expense by Category            | | Top Categories   | |
|                      | | [pie/donut chart]              | | 1. Food          | |
|                      | |                                | | 2. Transport     | |
|                      | +--------------------------------+ | 3. Bills         | |
|                      |                                    +------------------+ |
|                      | +-----------------------------------------------------+ |
|                      | | Income vs Expense Trend                            | |
|                      | | [bar/line chart]                                    | |
|                      | +-----------------------------------------------------+ |
+--------------------------------------------------------------------------------+
```

UX notes:

- Month/year filter should be easy to find at the top.
- Charts should not be visually crowded.
- Use clear labels.
- Provide a fallback when there is no data.

Example report empty state:

```text
No data available for this period.
Add a transaction first to view your report.
```

---

## 7. Sidebar Navigation Behavior

### 7.1 Desktop

Behavior:

- Sidebar is fixed on the left.
- Active menu item has a different style.
- Each menu item has a hover state.
- Logout is placed at the bottom.

Example active state:

```text
Dashboard          active: bg-slate-900 text-white
Add Transaction    inactive: text-slate-600 hover:bg-slate-100
Add Category       inactive: text-slate-600 hover:bg-slate-100
Report             inactive: text-slate-600 hover:bg-slate-100
```

### 7.2 Mobile

Behavior:

- Sidebar becomes a drawer.
- User opens the drawer using the menu button in the topbar.
- After a user clicks a menu item, the drawer closes automatically.
- Add a dark transparent overlay while the drawer is open.

Mobile navigation wireframe:

```text
Closed state:

+--------------------------------+
| [=] ExpenseTracker       [User]|
+--------------------------------+
| Dashboard Content              |
|                                |
+--------------------------------+

Open state:

+----------------------+---------+
| Sidebar Drawer       | Overlay |
|----------------------|         |
| Dashboard            |         |
| Add Transaction      |         |
| Add Category         |         |
| Report               |         |
| Logout               |         |
+----------------------+---------+
```

---

## 8. App Flowchart

### 8.1 Main User Flow

```text
+----------------+
| Open App       |
+-------+--------+
        |
        v
+----------------+
| Is Logged In?  |
+-------+--------+
        |
   +----+----+
   |         |
  No        Yes
   |         |
   v         v
+-------+   +----------------+
| Login |   | Dashboard      |
+---+---+   +--------+-------+
    |                |
    v                v
+-----------+   +----------------------+
| Auth OK?  |   | Choose Sidebar Menu  |
+-----+-----+   +----------+-----------+
      |                    |
  +---+---+                |
  |       |                |
 No      Yes               |
  |       |                |
  v       v                v
Error   Dashboard     +-------------------------+
                      | Dashboard               |
                      | Add Transaction         |
                      | Add Category            |
                      | Report                  |
                      +-------------------------+
```

---

### 8.2 Add Transaction Flow

```text
+-------------------+
| Dashboard         |
+---------+---------+
          |
          v
+-------------------+
| Add Transaction   |
+---------+---------+
          |
          v
+-------------------+
| Fill Form         |
+---------+---------+
          |
          v
+-------------------+
| Validate Input    |
+---------+---------+
          |
   +------+------+
   |             |
 Invalid        Valid
   |             |
   v             v
+---------+   +----------------------+
| Show    |   | Save to Supabase     |
| Error   |   +----------+-----------+
+---------+              |
                         v
                +-------------------+
                | Show Toast        |
                +---------+---------+
                          |
                          v
                +-------------------+
                | Reset Form / Back |
                | to Dashboard      |
                +-------------------+
```

---

### 8.3 Add Category Flow

```text
+----------------+
| Sidebar        |
+-------+--------+
        |
        v
+----------------+
| Add Category   |
+-------+--------+
        |
        v
+----------------+
| Fill Form      |
+-------+--------+
        |
        v
+----------------+
| Validate Name  |
+-------+--------+
        |
   +----+----+
   |         |
Duplicate     Unique
   |         |
   v         v
+--------+ +-------------------+
| Error  | | Save Category     |
+--------+ +---------+---------+
                     |
                     v
            +-------------------+
            | Update Category   |
            | List              |
            +-------------------+
```

---

### 8.4 Report Flow

```text
+----------------+
| Open Report    |
+-------+--------+
        |
        v
+----------------+
| Select Period  |
+-------+--------+
        |
        v
+----------------+
| Fetch Data     |
+-------+--------+
        |
        v
+----------------+
| Has Data?      |
+-------+--------+
        |
   +----+----+
   |         |
  No        Yes
   |         |
   v         v
+-------+  +----------------+
| Empty |  | Render Summary |
| State |  +-------+--------+
+-------+          |
                   v
          +----------------+
          | Render Charts  |
          +----------------+
```

---

## 9. Frontend State Plan

State that needs to be managed:

| State | Location | Description |
|---|---|---|
| user | Supabase Auth | Logged-in user data |
| transactions | Page/component state or React Query | User transaction data |
| categories | Page/component state or React Query | User category data |
| selectedMonth | Report/Dashboard page | Active month filter |
| transactionType | Transaction form | Income or expense |
| loading | Each page/form | Loading UI |
| error | Each page/form | Error handling |
| sidebarOpen | Layout state | Mobile drawer state |

Simple recommendation:

- Use local component state for forms.
- Use server components for initial data loading when possible.
- Use client components for interactive forms, charts, and sidebar drawer.
- Use React Query/SWR only if you want cleaner caching and refetching.

---

## 10. Form UX and Validation

### Add Transaction Validation

Minimum validation:

| Field | Validation |
|---|---|
| Type | Required |
| Title | Required, minimum 3 characters |
| Amount | Required, greater than 0 |
| Category | Required |
| Date | Required, valid date |
| Notes | Optional |

Example error messages:

```text
Title is required.
Amount must be greater than 0.
Please select a category first.
```

### Add Category Validation

Minimum validation:

| Field | Validation |
|---|---|
| Name | Required, minimum 2 characters |
| Type | Required |
| Icon | Optional |
| Color | Optional |

---

## 11. Component Breakdown

### Layout Components

```text
components/layout/
|-- DashboardLayout.tsx
|-- Sidebar.tsx
|-- Topbar.tsx
|-- MobileSidebar.tsx
|-- UserMenu.tsx
```

### Dashboard Components

```text
components/dashboard/
|-- SummaryCard.tsx
|-- BalanceOverview.tsx
|-- RecentTransactions.tsx
|-- ExpenseByCategoryChart.tsx
|-- QuickActions.tsx
```

### Transaction Components

```text
components/transaction/
|-- TransactionForm.tsx
|-- TransactionTypeToggle.tsx
|-- AmountInput.tsx
|-- CategorySelect.tsx
|-- TransactionItem.tsx
```

### Category Components

```text
components/category/
|-- CategoryForm.tsx
|-- CategoryList.tsx
|-- CategoryBadge.tsx
```

### Report Components

```text
components/report/
|-- ReportFilter.tsx
|-- ReportSummary.tsx
|-- ExpensePieChart.tsx
|-- MonthlyTrendChart.tsx
|-- TopCategoryList.tsx
```

---

## 12. Recommended Page Responsibilities

### `/dashboard/page.tsx`

Responsibilities:

- Fetch this month's transactions.
- Calculate total income, expense, and balance.
- Render summary cards.
- Render chart and recent transactions.

### `/dashboard/add-transaction/page.tsx`

Responsibilities:

- Fetch the user's categories.
- Render `TransactionForm`.
- Submit data to Supabase.
- Show toast feedback.

### `/dashboard/add-category/page.tsx`

Responsibilities:

- Fetch the user's categories.
- Render `CategoryForm`.
- Render `CategoryList`.
- Submit the new category to Supabase.

### `/dashboard/report/page.tsx`

Responsibilities:

- Fetch transactions based on month/year.
- Calculate report summary.
- Render charts.
- Render top categories.

---

## 13. Responsive Design Plan

Tailwind breakpoints that can be used:

| Size | Behavior |
|---|---|
| Mobile | Sidebar hidden, topbar with hamburger menu |
| Tablet | Sidebar can be a drawer or compact sidebar |
| Desktop | Sidebar fixed and always visible |

Example layout class:

```tsx
<div className="min-h-screen bg-slate-50">
  <Sidebar className="hidden lg:flex" />
  <MobileSidebar className="lg:hidden" />
  <main className="lg:pl-64 p-4 lg:p-8">
    {children}
  </main>
</div>
```

---

## 14. UI States to Prepare

Each page should include these states:

1. Loading state
2. Empty state
3. Error state
4. Success state

Example:

```text
Loading:
- Skeleton card
- Small spinner inside submit button

Empty:
- Simple illustration or icon
- Short message
- CTA button

Error:
- Red alert
- Clear error message
- Retry button if data fetching fails

Success:
- Success toast
- Data list updates automatically
```

---

## 15. Interaction Details

### Sidebar Menu

| Menu | Action |
|---|---|
| Dashboard | Navigate to `/dashboard` |
| Add Transaction | Navigate to `/dashboard/add-transaction` |
| Add Category | Navigate to `/dashboard/add-category` |
| Report | Navigate to `/dashboard/report` |

### Button Behavior

| Button | Behavior |
|---|---|
| Save Transaction | Disable while loading, then show toast |
| Save Category | Disable while loading, then update list |
| Filter Report | Refetch data based on selected period |
| Logout | Clear session, then redirect to login |

---

## 16. Data Display Format

Use consistent formatting:

```text
Currency : Rp 25.000
Date     : 7 Jul 2026
Type     : Income / Expense
Status   : Success / Failed
```

Recommended helper:

```ts
export function formatCurrency(value: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(value)
}
```

---

## 17. MVP Development Order

Recommended frontend development order:

1. Set up Next.js, Tailwind, and TypeScript.
2. Create login and register pages.
3. Create protected dashboard layout.
4. Create sidebar and topbar.
5. Create static dashboard UI.
6. Create Add Category page.
7. Create Add Transaction page.
8. Connect forms to Supabase.
9. Make the dashboard dynamic using transaction data.
10. Create Report page with charts.
11. Add loading, empty, error, and toast states.
12. Optimize responsive mobile layout.

---

## 18. Suggested Database Shape for Frontend Awareness

Although this is a frontend document, the data structure is important so components can be designed more easily.

### categories

```text
id
user_id
name
type          # income or expense
icon
color
created_at
```

### transactions

```text
id
user_id
category_id
type          # income or expense
title
amount
transaction_date
notes
created_at
```

Frontend relationship model:

```text
Transaction belongs to Category
Category has many Transactions
User has many Categories
User has many Transactions
```