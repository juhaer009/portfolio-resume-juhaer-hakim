# Juhaer Hakim Portfolio - React Version

A modern React portfolio website converted from HTML using shadcn/ui components and Tailwind CSS.

## Features

- ⚡ Built with Vite + React
- 🎨 Styled with Tailwind CSS
- 🧩 Uses shadcn/ui components
- 📱 Fully responsive design
- 🌙 Dark mode by default
- 🎯 Modern component architecture

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ui/           # shadcn/ui components
│   ├── Navigation.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Projects.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── lib/
│   └── utils.js      # Utility functions
├── App.jsx
├── App.css
└── main.jsx
```

## Components Used

- **Navigation**: Responsive navigation with mobile menu
- **Hero**: Landing section with profile image and CTA buttons
- **About**: Services timeline and statistics
- **Projects**: Showcase of portfolio projects
- **Contact**: Contact form with validation
- **Footer**: Social links and copyright

## shadcn/ui Components

- Button
- Input
- Textarea
- Separator

## Technologies

- React 18
- Vite
- Tailwind CSS
- shadcn/ui
- Lucide React (icons)
- Radix UI primitives
