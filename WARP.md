# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Commands

### Development
```powershell
npm run dev
```
Starts Vite development server with HMR (Hot Module Reload). The app will be available at http://localhost:5173 by default.

### Building
```powershell
npm run build
```
Creates production build in the `dist/` directory.

### Preview
```powershell
npm run preview
```
Locally preview the production build before deployment.

### Linting
```powershell
npm run lint
```
Runs ESLint to check code quality and enforce React Hooks rules.

## Architecture

### Tech Stack
- **Frontend Framework**: React 19.2.0
- **Build Tool**: Vite 7.2.4 with Fast Refresh via @vitejs/plugin-react (uses Babel)
- **Routing**: React Router DOM 7.11.0
- **Styling**: Tailwind CSS 3.4.19 with PostCSS and Autoprefixer
- **Linting**: ESLint 9.39.1 with React Hooks and React Refresh plugins

### Project Structure
- `src/main.jsx` - Application entry point, renders root React component with StrictMode
- `src/App.jsx` - Main application component
- `src/index.css` - Global styles (includes Tailwind directives)
- `src/App.css` - Component-specific styles
- `public/` - Static assets served at root
- `dist/` - Production build output (ignored by git)

### Configuration Files
- `vite.config.js` - Vite configuration with React plugin
- `eslint.config.js` - ESLint flat config with React Hooks rules and custom no-unused-vars rule (ignores uppercase/underscore vars)
- `tailwind.config.js` - Tailwind CSS configuration (scans index.html and src/**/*.{js,ts,jsx,tsx})
- `postcss.config.js` - PostCSS configuration for Tailwind

### Code Style
- **Unused Variables**: Variables matching pattern `^[A-Z_]` (uppercase or underscore-prefixed) are allowed to be unused
- **ES Version**: ECMAScript 2020+ with latest features
- **Module System**: ES Modules (type: "module" in package.json)
- **JSX**: All React components use .jsx extension

### Development Notes
- The app uses React 19's new features; ensure compatibility when adding dependencies
- Vite provides automatic JSX transform - no need to import React in component files
- ESLint checks React Hooks rules and component refresh compatibility
- Build output goes to `dist/` directory which is ignored by ESLint
