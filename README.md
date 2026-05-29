# Arova — Project Analytics Dashboard

A modern React + Tailwind CSS dashboard with authentication.

## Features
- Login & Signup with form validation
- Session persistence (localStorage)
- Collapsible sidebar navigation
- Dashboard with live charts (Recharts)
- Revenue area chart, project status pie chart, weekly bar chart
- Project status table, task list, notifications, team members
- Fully responsive (mobile sidebar)
- Logout functionality

## Tech Stack
- React 18
- Tailwind CSS 3
- Recharts
- Lucide React icons
- Vite

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

## Usage
1. Open the app — you'll see the **Login** page
2. Click **"Create one"** to sign up with your name, email & password
3. After signing up you'll land on the **Dashboard**
4. Click the **logout icon** at the bottom of the sidebar to go back to Login
5. Your account is saved locally so you can log back in anytime

## Build for Production
```bash
npm run build
```
