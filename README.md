# Project Manager Pro

A modern, responsive project management application built with React and Vite.

## Features

- **User Authentication**: Role-based access (Owner, Editor, Viewer)
- **Task Management**: Create, edit, and organize tasks across different stages
- **Drag & Drop**: Move tasks between columns easily
- **Time Tracking**: Built-in timer for each task
- **Analytics**: Visual charts and statistics
- **Theme Support**: Light, Dark, and High Contrast themes
- **Responsive Design**: Works on all device sizes

## Project Structure

```
src/
├── components/
│   ├── Login.js          # Login form component
│   ├── Header.js         # App header with user info
│   ├── Dashboard.js      # Main dashboard container
│   ├── Board.js          # Kanban board with columns
│   ├── TaskModal.js      # Task detail modal
│   └── Analytics.js      # Analytics panel
├── hooks/
│   └── useAuth.js        # Authentication hook
├── styles/
│   └── global.css        # Global styles and CSS classes
├── constants.js          # App constants
└── App.js               # Main app component
```

## CSS Classes

The application uses BEM-like naming conventions for CSS classes:

### Header
- `.header` - Main header container
- `.header__user-info` - User information section
- `.header__username` - User name display
- `.header__role` - User role badge
- `.header__actions` - Action buttons section
- `.header__theme-select` - Theme selector dropdown
- `.header__logout-btn` - Logout button

### Login
- `.login` - Login form container
- `.login__title` - Application title
- `.login__subtitle` - Subtitle text
- `.login__input` - Username input field
- `.login__select` - Role selector dropdown
- `.login__button` - Submit button

### Dashboard
- `.dashboard` - Main dashboard container
- `.dashboard__main` - Main content area
- `.toolbar` - Search and filter toolbar
- `.toolbar__search` - Search input field
- `.toolbar__filter` - Priority filter dropdown

### Board
- `.board` - Kanban board container
- `.column` - Task column
- `.column__header` - Column header with title and count
- `.column__count` - Task count badge
- `.column__empty` - Empty state message
- `.card` - Task card
- `.card--high` - High priority card variant
- `.card--medium` - Medium priority card variant
- `.card--low` - Low priority card variant
- `.card__title` - Task title
- `.card__priority` - Priority label

### Modal
- `.modal` - Modal overlay
- `.modal__box` - Modal content box
- `.modal__title` - Modal title
- `.modal__input` - Text input field
- `.modal__textarea` - Textarea field
- `.modal__input--disabled` - Disabled input state
- `.modal__textarea--disabled` - Disabled textarea state
- `.modal__due-date` - Due date display
- `.modal__timer` - Timer display
- `.modal__timer-btn` - Timer toggle button
- `.modal__actions` - Action buttons container
- `.modal__btn` - Generic button
- `.modal__btn--save` - Save button variant
- `.modal__btn--close` - Close button variant

### Progress
- `.progress` - Progress bar container
- `.progress__bar` - Progress bar fill
- `.progress__text` - Progress percentage text

### Analytics
- `.analytics` - Analytics panel container
- `.analytics__title` - Analytics title
- `.analytics__stats` - Statistics container
- `.analytics__stat` - Individual statistic
- `.analytics__chart` - Chart canvas

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Technologies Used

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **CSS Variables** - Theme system
- **LocalStorage** - Data persistence
- **Canvas API** - Analytics charts

## User Roles

- **Owner**: Full access to all features
- **Editor**: Can create and edit tasks
- **Viewer**: Read-only access

## Theming

The application supports three themes:
- **Light**: Clean, modern interface
- **Dark**: Easy on the eyes in low light
- **High Contrast**: Maximum accessibility

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.
