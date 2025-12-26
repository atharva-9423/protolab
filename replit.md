# BuildUp - Engineering Education Management System

## Project Overview

A comprehensive education management system for engineering classes with a modern, minimalist aesthetic. The app includes:
- **Student Dashboard**: Browse courses (Autonomy/SPPU subscriptions), access video lectures, notes, live sessions, homework, tests, and doubts
- **Admin Panel**: Manage all educational content and resources
- **Multi-page Application**: Each resource card opens dedicated pages with tab-based navigation

**App Name:** BuildUp (clearly indicates engineering education platform)
**Color Scheme:** Beige background (#f5f1ed), pink accent (#f9afff), minimalist design
**Built with:** Vanilla HTML, CSS, JavaScript + Vite

## Quick Start

```bash
npm install
npm run dev      # Development server on http://localhost:5000
npm run build    # Production build
npm run preview  # Preview built app
```

## System Architecture

### Project Structure
```
/
├── admin/                          # Admin Panel Module
│   ├── index.html                 # Admin Dashboard
│   ├── style.css                  # Admin Styles
│   └── script.js                  # Admin Functionality
├── index.html                     # Student Dashboard (Home)
├── video-lectures.html            # Video Lectures Page
├── study-notes.html               # Study Notes Page
├── ask-doubts.html                # Ask Doubts Page
├── homework-help.html             # Homework Help Page
├── mock-tests.html                # Mock Tests Page
├── live-sessions.html             # Live Sessions Page
├── style.css                      # Global Styles
├── script.js                      # Home Page Scripts
├── page-template.js               # Shared Page Template Scripts
├── video-lectures.js              # Video Lectures Page Scripts
├── vite.config.js                 # Vite Configuration
├── vercel.json                    # Vercel Deployment Config
├── package.json                   # Dependencies & Scripts
└── replit.md                      # This File
```

### Features

#### Student Dashboard
- Autonomy/SPPU tab switching with animated slider
- 6 Resource cards: Video Lectures, Study Notes, Ask Doubts, Homework Help, Mock Tests, Live Sessions
- Each card opens a dedicated page with loader animation
- Bottom navigation bar with 5 icons (Home, Messages, Courses, Search, Menu)
- Responsive design for mobile devices
- User greeting and avatar

#### Multi-Page System
- Each resource opens in a separate page
- Consistent header and bottom navigation across all pages
- Autonomy/SPPU subscription tabs on each page
- Page loader animation during transitions
- Smooth navigation with fade effects

#### Admin Panel
- Dashboard with statistics
- Manage videos, notes, sessions, homework, tests, doubts
- Local storage for data persistence
- Responsive mobile design
- Recent activity tracking

## Frontend Architecture
- **Stack**: Pure vanilla HTML, CSS, JavaScript (no framework)
- **Build Tool**: Vite 5.x for dev server and production builds
- **Icons**: Font Awesome 6.4.0 (CDN) + HugeIcons (CDN)
- **Styling**: CSS with custom properties for theming
- **State Management**: localStorage for admin panel data

## Design Decisions

### Color Palette
- Background: #f5f1ed (warm beige)
- Primary Accent: #f9afff (soft pink)
- Dark: #1c2028 (dark blue-grey)
- Text: #1a1a1a (dark grey)

### UI Components
- Bottom navigation with white border and shadow
- Pink gradient buttons
- Minimalist card-based layout
- No transform-based hover effects (removed for cleaner interaction)
- Box-shadow for depth and separation

## Deployment

### Vercel Deployment (Ready to Deploy)

The app is fully configured for Vercel deployment:

```bash
# 1. Push your code to GitHub
git push origin main

# 2. Go to https://vercel.com/new
# 3. Select this repository
# 4. Vercel will auto-detect Vite and set:
#    - Build Command: npm run build
#    - Output Directory: dist
# 5. Click Deploy

# Done! Your app is live on Vercel
```

**Key Configuration Files:**
- `vercel.json`: Contains build settings and routing rules
- `vite.config.js`: Build optimization settings
- `package.json`: Node version requirements (18.x || 20.x)

### Environment Variables
No environment variables needed for this version. Add to Vercel project settings if needed.

## Supported Node Versions
- Node 18.x (LTS)
- Node 20.x (Current LTS)

## Dependencies

### Production
None - uses only CDN resources for icons

### Development
- **Vite 5.4.8**: Build tool and dev server

## Data Management
- **Local Storage**: Admin panel stores data in browser localStorage
- **No Backend**: Currently frontend-only (ready to integrate API)
- **No Database**: Demo data loaded on first launch

## Recent Updates (December 26, 2025)

### New Features
- Added 5 new dedicated pages (Study Notes, Ask Doubts, Homework, Tests, Live Sessions)
- Each resource card now opens a separate page
- Implemented page loader animation during transitions
- Created `page-template.js` for consistent functionality across pages
- Updated bottom navigation to match across all pages

### Deployment Ready
- Added `vercel.json` for Vercel deployment
- Updated `vite.config.js` with production build settings
- Added `start` script in package.json
- Confirmed build process (npm run build → dist folder)

### Design Updates
- White border (1px) on bottom navigation bar
- Shadow effect (0 -10px 30px rgba(0,0,0,0.4)) darkens content
- Loader animation with pink spinner
- Smooth page transitions

## Future Enhancements

- [ ] Backend API integration
- [ ] User authentication
- [ ] Database for persistent storage
- [ ] Real-time notifications
- [ ] Student submission tracking
- [ ] Grade management system
- [ ] Analytics dashboard
- [ ] Email notifications

## User Preferences

- **Design Style**: Minimalist, clean aesthetic
- **Interactions**: No cringe hover effects; smooth, subtle transitions
- **Navigation**: Intuitive, with clear visual hierarchy
- **App Name**: BuildUp (indicates engineering classes)
