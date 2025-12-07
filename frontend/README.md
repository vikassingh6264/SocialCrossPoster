# Social Media Cross-Poster Frontend

React + Vite frontend for the Social Media Cross-Poster MVP application.

## Demo Mode (LocalStorage)

This application runs entirely in the browser using localStorage for data persistence. No backend required!

## Prerequisites

- Node.js 18+
- npm or yarn

## Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

The frontend will start on `http://localhost:5173`

## How It Works

- All user data is stored in browser's localStorage
- Authentication uses simulated JWT tokens
- Platform connections are stored locally
- Data persists across browser sessions
- Clear localStorage to reset all data

## Project Structure

```
src/
├── pages/           # Main page components
│   ├── Login.jsx
│   ├── Register.jsx
│   └── Settings.jsx
├── components/      # Reusable components
│   ├── PrivateRoute.jsx
│   ├── PlatformCard.jsx
│   ├── ErrorMessage.jsx
│   └── LoadingSpinner.jsx
├── services/        # API services
│   ├── api.js
│   ├── authService.js
│   └── platformService.js
├── utils/           # Utility functions
│   └── tokenUtils.js
└── routes/          # Routing configuration
    └── AppRoutes.jsx
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Features

- User registration and login
- JWT-based authentication
- Protected routes
- Platform connection management
- Responsive design with Tailwind CSS
