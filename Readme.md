# Envato Design UI

A React.js landing page inspired by Envato-style marketplace design. The project is built with Vite and organized into reusable components so the UI is easy to extend into a larger product catalog or storefront.

## Features

- React + Vite project setup
- Reusable component-based structure
- Envato-inspired marketplace landing page
- Responsive layout for desktop and mobile
- Centralized content data for easy updates

## Tech Stack

- React
- Vite
- CSS

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```

### 4. Preview the production build

```bash
npm run preview
```

## Project Structure

```text
envato-deisgn-ui/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── styles.css
│   ├── data/
│   │   └── content.js
│   └── components/
│       ├── Header.jsx
│       ├── HeroSection.jsx
│       ├── FeaturedGrid.jsx
│       ├── CollectionsSection.jsx
│       └── BannerSection.jsx
```

## Component Overview

### `App.jsx`

Acts as the page composer and renders all major sections of the UI.

### `Header.jsx`

Contains the brand area, navigation links, and top action button.

### `HeroSection.jsx`

Displays the main hero content, call-to-action buttons, metrics, and visual card layout.

### `FeaturedGrid.jsx`

Renders reusable featured category cards from shared data.

### `CollectionsSection.jsx`

Shows curated collection rows in a clean split-layout section.

### `BannerSection.jsx`

Provides the closing call-to-action banner at the bottom of the page.

### `content.js`

Stores navigation links, stats, featured items, and collection data in one place so text content can be updated without changing component markup.

## Customization

- Update text content in `src/data/content.js`
- Adjust design styles in `src/styles.css`
- Add more reusable sections in `src/components/`
- Replace placeholder links and buttons with real routes or actions

## Future Improvements

- Add React Router for multi-page navigation
- Convert buttons and cards into shared UI primitives
- Add product listing, filters, and search
- Connect the UI to a backend or CMS

## Author Notes

This project is a front-end UI implementation focused on layout and component structure. It is a strong starting point for building a creative marketplace or design asset website in React.
