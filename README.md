# Multi-Agent Orchestrator — Frontend

A production-grade, professional dashboard for an AI agent orchestration platform. Built with **Vite**, **React 18**, **React Router**, **TailwindCSS**, and **Heroicons**.

## 🚀 Getting Started

### Install Dependencies

```powershell
npm install
```

### Run Development Server

```powershell
npm run dev
```

Visit **http://localhost:5173/** to see the dashboard.

### Build for Production

```powershell
npm run build
```

---

## 📂 Project Structure

```
MULTI/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Layout.jsx       # Main layout wrapper with sidebar & top nav
│   │   ├── Sidebar.jsx      # Left navigation sidebar
│   │   ├── TopNav.jsx       # Top navigation bar with search & profile
│   │   ├── Button.jsx       # Primary/Secondary button component
│   │   ├── Badge.jsx        # Status/category badges
│   │   ├── MetricCard.jsx   # Dashboard metric cards
│   │   ├── AgentCard.jsx    # Agent display card (grid/list)
│   │   ├── EmptyState.jsx   # Empty state placeholder
│   │   ├── Modal.jsx        # Reusable modal/dialog
│   │   └── Toast.jsx        # Toast notification component
│   ├── pages/               # Page components (routes)
│   │   ├── LoginPage.jsx    # Authentication page
│   │   ├── DashboardPage.jsx        # Home dashboard with metrics & agents
│   │   ├── AgentsPage.jsx           # Agents list/grid view
│   │   ├── CreateAgentPage.jsx      # Multi-step agent creation
│   │   ├── AgentDetailPage.jsx      # Single agent detail & tabs
│   │   ├── WorkflowsPage.jsx        # Multi-agent workflows
│   │   └── AnalyticsPage.jsx        # Analytics & reports
│   ├── App.jsx              # Main app with routing
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles & Tailwind imports
├── tailwind.config.cjs      # Tailwind theme customization
├── postcss.config.cjs       # PostCSS configuration
├── vite.config.js           # Vite bundler configuration
├── package.json             # Dependencies & scripts
└── README.md
```

---

## 🎨 Design System

### Color Palette

The design uses **earthy, professional colors** inspired by modern B2B SaaS platforms (Vercel, Linear, Stripe).

- **Primary Background:** `#FAFAF9` (warm off-white), `#F5F5F4` (soft cream)
- **Secondary Background:** `#E7E5E4` (light warm gray)
- **Text Primary:** `#1C1917` (deep charcoal)
- **Text Secondary:** `#57534E` (medium warm gray)
- **Accent Primary:** `#15803D` (deep forest green) — success, primary actions
- **Accent Secondary:** `#DC2626` (burnt sienna) — alerts, critical actions
- **Accent Tertiary:** `#D97706` (warm amber) — warnings, highlights
- **Border Colors:** `#D6D3D1` (stone gray)

### Typography

- **Headings:** Bold, clear sans-serif (Tailwind default)
- **Body:** Regular weight for readability
- **Code/Technical:** Monospace font for agent IDs, logs

### Spacing & Layout

- Consistent padding: `16px`, `24px`, `32px` units
- Generous white space between sections
- Maximum content width: `1400px` for comfortable reading
- Responsive grid system (12 columns)

---

## 🧩 Components

### Layout Components

- **Layout** — Main wrapper with sidebar and top nav
- **Sidebar** — Fixed left navigation with links, plan badge, storage indicator
- **TopNav** — Top bar with search, notifications, user avatar

### UI Components

- **Button** — Primary/Secondary variants, fully styled
- **Badge** — Status/category pills (success, warning, danger, default)
- **MetricCard** — Dashboard metric display with icon, value, trend
- **AgentCard** — Agent display card with status, actions, hover effects
- **EmptyState** — Placeholder for empty lists/grids
- **Modal** — Reusable modal/dialog with header, body, footer
- **Toast** — Notification toast (success, error, warning, info) with auto-dismiss

---

## 📄 Pages

### 1. Login Page (`/login`)
Clean, centered authentication form with email/password inputs, "Remember me" checkbox, and sign-up link.

### 2. Dashboard Home (`/`)
- Welcome header with greeting
- Key metrics cards (Active Agents, Tasks Completed, Success Rate, API Usage)
- Recent activity timeline
- Active agents grid

### 3. Agents Management (`/agents`)
- Search and filter bar
- Grid/table view toggle (grid implemented)
- Agent cards with status, type, last active, quick actions

### 4. Create Agent (`/agents/create`)
- Multi-step wizard (Basic Info → Configuration → Tools → Review)
- Live preview panel (right side)
- Form inputs with validation states

### 5. Agent Detail (`/agents/:id`)
- Agent header with status, actions (Pause, Delete)
- Key metrics bar (Total Tasks, Success Rate, Avg Response, Credits)
- Tabs: Overview, Configuration, Logs, Performance, Settings

### 6. Workflows (`/workflows`)
- Workflow cards with visual flow diagram
- Status indicators, agent count, completion rate
- Create Workflow button

### 7. Analytics & Reports (`/analytics`)
- Summary cards (Total Agents, Tasks, Success Rate, API Credits, Cost Savings)
- Usage overview chart placeholder
- Top performing agents list
- Resource usage pie chart placeholder
- Activity heatmap placeholder

---

## 🛠️ Next Steps

### Backend Integration
- Add API client (axios/fetch)
- Connect to real data endpoints
- Handle loading/error states

### State Management
- Add **React Query** or **Redux** for global state
- Manage agent data, user auth, notifications

### Enhanced Features
- Real-time updates (WebSockets)
- Advanced charts (Recharts, Chart.js)
- Agent creation wizard validation
- User settings & profile management
- Dark mode toggle

### Testing & Polish
- Add unit tests (Vitest)
- E2E tests (Playwright)
- Accessibility audit (WCAG AA compliance)
- Performance optimization (lazy loading, code splitting)

---

## 🎯 Design Inspiration

This dashboard follows the design principles of modern B2B SaaS platforms:
- **Vercel** — Clean, minimal, professional
- **Linear** — Fast, responsive, delightful
- **Stripe** — Clear hierarchy, excellent UX

---

## 📦 Tech Stack

- **Vite** — Fast build tool and dev server
- **React 18** — UI library
- **React Router** — Client-side routing
- **TailwindCSS** — Utility-first CSS framework
- **Heroicons** — Beautiful hand-crafted SVG icons

---

## 📝 Notes

- The `@tailwind` lint errors in `index.css` are expected and can be ignored (PostCSS handles them correctly).
- Color tokens are defined in `tailwind.config.cjs` and used via Tailwind utility classes.
- Components use inline Tailwind classes for rapid prototyping; extract to `@apply` layers for production if desired.

---

## 🤝 Contributing

This is a starter scaffold. Feel free to extend, customize, and adapt to your needs!

---

**Happy coding! 🚀**
