# Modern Personal Portfolio

A modern, responsive personal portfolio website built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- ⚡ **Fast**: Built with Vite for lightning-fast development and production builds.
- 🎨 **Modern Design**: Styled with Tailwind CSS for a clean, minimalist look.
- 📱 **Responsive**: Fully responsive layout that works on all devices.
- ✨ **Animations**: Smooth animations powered by Framer Motion.
- 🧩 **Components**: Modular and reusable component architecture.

![Project Preview](./public/PortfoliofirstOne.png)

![Project Preview](./public/PortfolioSecondOne.png)

![Project Preview](./public/PortfolioThirdOne.png)

![Project Preview](./public/PortfolioFourthOne.png)

## Tech Stack

- **Frontend**: React + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + PostCSS
- **Animations**: Framer Motion
- **Icons**: React Icons

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or pnpm

### Installation

1. Clone the repository (if applicable) or navigate to the project folder.
2. Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```
src/
├── components/   # Reusable UI components (Navbar, Button, etc.)
├── sections/     # Page sections (Hero, About, Projects, Contact)
├── assets/       # Static assets
├── hooks/        # Custom React hooks
├── utils/        # Utility functions
├── App.tsx       # Main application component
└── index.css     # Global styles and Tailwind directives
```

## Customization

- **Colors & Fonts**: Edit `tailwind.config.js` to customize the theme.
- **Content**: Update the content in the respective section files in `src/sections/`.
- **Projects**: Add or remove projects in `src/sections/Projects.tsx`.
