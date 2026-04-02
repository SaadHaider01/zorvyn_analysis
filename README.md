# Finance.io | Premium Finance Dashboard

A professional, high-performance finance dashboard built with React, Vite, TypeScript, and Tailwind CSS. Featuring real-time insights, role-based access control, and a glassmorphism design system.

![Finance Dashboard](./screenshots/dashboard-preview.png)

## 📸 Screenshots

<div align="center">
  <img src="./public/screenshots/dashboard-preview.png" alt="Finance Dashboard Preview" width="100%">
  <p><em>Premium Dark Mode Dashboard with Real-time INR (₹) Financial Tracking</em></p>
</div>

## 🚀 Tech Stack

- **Frontend:** React 19, Vite, TypeScript
- **Styling:** Tailwind CSS 4 (Glassmorphism design system)
- **Charts:** Recharts (Area, Donut, Bar, Line)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Date Handling:** date-fns
- **Notifications:** React Hot Toast

## ✨ Features

- 📊 **Dashboard Overview:** Summary cards with count-up animations, balance trends, and expense breakdowns.
- 💸 **Transaction Management:** Full CRUD operations (Admin only) with filtering, searching, and sorting.
- 💡 **Smart Insights:** AI-simulated spending analysis, MoM comparisons, and personalized financial tips.
- 🔐 **Role-Based UI:** Switch between **Viewer** (Read-only) and **Admin** (Full access) modes.
- 📱 **Fully Responsive:** Seamless experience from desktop to mobile with a collapsible sidebar and bottom nav.
- 💾 **Persistence:** LocalStorage integration to keep your data and settings across sessions.
- 📥 **Data Export:** Download filtered transactions as CSV or JSON files.
- 🌑 **Premium Dark Mode:** Sleek, modern interface inspired by Stripe and Linear.

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 📁 Project Structure

```text
/src
  /components     # Reusable UI components (Sidebar, Navbar, Cards, Charts)
  /context        # Global state management (AppContext)
  /data           # Mock data and constants
  /hooks          # Custom hooks (useRole, useInsights, useFilters)
  /pages          # Page components (Dashboard, Transactions, Insights)
  /types          # TypeScript interfaces and types
  /styles         # Global CSS and Tailwind directives
```

## 🛡️ Role-Based Access

The app includes a simulated role switcher in the top navbar:

- **Viewer Mode:** Access to all dashboards and charts. Transactions are read-only.
- **Admin Mode:** Full access to Add, Edit, and Delete transactions. Changes are persisted in LocalStorage.

## 🎨 Design Decisions

- **Glassmorphism:** Used subtle background blurs and thin borders to create a layered, modern feel.
- **Color Palette:** A deep navy base (#0F172A) provides a professional foundation, while vibrant accents (Electric Blue, Emerald, Rose) highlight key data points.
- **Micro-interactions:** Staggered entrance animations and hover transitions (translate-y) make the UI feel alive and responsive.
- **Skeleton Loaders:** Implemented to provide a smooth perceived loading experience.

## 🔮 Future Improvements

- [ ] Real backend integration (Supabase or Firebase)
- [ ] Multiple currency support
- [ ] Bank account syncing (Plaid API)
- [ ] Detailed budget setting per category
- [ ] Recurring transaction scheduling
