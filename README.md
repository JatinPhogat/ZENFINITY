# Battery Analytics Dashboard

> Real-time battery monitoring dashboard for Li-ion battery data visualization and analytics.

[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2-purple?logo=vite)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-cyan?logo=tailwindcss)](https://tailwindcss.com/)

---

## Features

- Real-time battery health monitoring with interactive charts
- Cycle-by-cycle analytics and performance tracking  
- Temperature distribution analysis with multiple sampling rates
- SOC (State of Charge) & SOH (State of Health) visualization
- Performance metrics: speed, distance, voltage, current
- Alert system for warnings and protections

---

## Quick Start

### Installation

```bash
cd battery-dashboard
npm install
```

### Development Server

```bash
cd battery-dashboard
npm run dev
```

Application will be available at **http://localhost:5173**

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## Project Structure

```
battery-dashboard/
├── src/
│   ├── components/                  - Reusable UI components
│   │   ├── AlertsPanel.tsx          - Shows warnings and protection status
│   │   ├── BatteryHealthCharts.tsx  - SOC and SOH line charts
│   │   ├── ChargingInsights.tsx     - Charging events pie chart
│   │   ├── CycleStats.tsx           - Cycle timing and duration display
│   │   ├── PerformanceMetrics.tsx   - Speed, distance, voltage, current metrics
│   │   └── TemperatureHistogram.tsx - Temperature distribution chart
│   │
│   ├── pages/                       - Main application pages
│   │   ├── LandingPage.tsx          - Battery selection landing page
│   │   └── Dashboard.tsx            - Main analytics dashboard with all components
│   │
│   ├── hooks/                       - Custom React hooks
│   │   └── useApi.ts                - React Query hooks for API calls
│   │
│   ├── services/                    - External services
│   │   └── api.ts                   - Axios API client and endpoints
│   │
│   ├── types/                       - TypeScript type definitions
│   │   └── api.ts                   - API response interfaces
│   │
│   ├── App.tsx                      - Root component
│   ├── main.tsx                     - Application entry point
│   └── index.css                    - Global styles and Tailwind imports
│
├── screenshots/                     - Application screenshots for documentation
├── public/                          - Static assets
├── index.html                       - HTML entry template
├── vite.config.ts                   - Vite configuration and CORS proxy
├── tailwind.config.js               - Tailwind CSS configuration
├── tsconfig.json                    - TypeScript configuration
└── package.json                     - Project dependencies and scripts
```

---

## Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | 19.0 | UI Library |
| **TypeScript** | 5.9 | Type Safety |
| **Vite** | 7.2 | Build Tool & Dev Server |
| **Tailwind CSS** | 3.4 | Styling Framework |

---

## Screenshots

### Landing Page
![Landing Page](./screenshots/landing-page.png)

### Dashboard Overview
![Dashboard Overview 1](./screenshots/dashboard-overview-1.png)

![Dashboard Overview 2](./screenshots/dashboard-overview-2.png)

---

## Dashboard Features

<table>
<tr>
<td width="50%">

### Battery Health
- Line charts showing SOC and SOH trends
- Real-time health status monitoring
- Historical data comparison

</td>
<td width="50%">

### Temperature Analysis
- Histogram with adjustable bins (5°C-20°C)
- Temperature distribution visualization
- Multiple sampling rate support

</td>
</tr>
<tr>
<td width="50%">

### Performance Metrics
- Distance traveled tracking
- Maximum speed monitoring
- Voltage and current readings
- Real-time performance data

</td>
<td width="50%">

### Charging Insights
- Charging event breakdown
- Interactive pie chart
- Event type analysis
- Pattern visualization

</td>
</tr>
<tr>
<td width="50%">

### Cycle Statistics
- Start and end timestamps
- Cycle duration tracking
- Historical cycle comparison

</td>
<td width="50%">

### Alerts Panel
- Active warning indicators
- Protection status monitoring
- Real-time alert system

</td>
</tr>
</table>

---

## Author

**Jatin Phogat**  
GitHub: [@JatinPhogat](https://github.com/JatinPhogat/)

---

<div align="center">
Made with ⚡ for battery analytics
</div>
