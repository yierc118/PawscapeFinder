# Pawscape - Dog Park Finder for Hong Kong

## Overview
Pawscape is a hyper-local dog park finder web app for Hong Kong, featuring an interactive map that displays dog-friendly parks in Central & Western and Sai Kung districts.

## Current Status
✅ **MVP Complete** - Fully functional prototype with all core features implemented

## Features Implemented
- **Interactive Map**: Full-screen Leaflet/OpenStreetMap with custom paw markers
- **Real-time Search**: Filter parks by name, address, or district
- **District Filters**: Multi-select filtering for Central & Western and Sai Kung
- **Park Details**: Sliding panel with comprehensive park information (address, facilities)
- **Responsive Design**: Mobile-first design with bottom navigation
- **Clean UI**: Soft green (#54a876) and blue (#5eb0d4) color scheme

## Tech Stack
- **Frontend**: React + TypeScript, TanStack Query, Tailwind CSS, Leaflet.js
- **Backend**: Express.js
- **Maps**: OpenStreetMap tiles with custom markers
- **State Management**: React hooks + TanStack Query

## Architecture
- Map-first design with overlay UI elements
- Backend API at `/api/parks` serves park data
- Component-based architecture with reusable UI elements
- Currently using curated mock data (8 parks in target districts)

## Known Limitations
- **API Integration**: Original LCSD government API endpoint is unavailable/changed
  - Currently using realistic mock data for 8 dog parks
  - TODO: Update to real LCSD API when available (see `server/routes.ts`)

## Recent Changes (Latest Session)
- Fixed search bar and filter button alignment
- Updated color scheme to softer tones (green: 142 45% 45%, blue: 199 70% 60%)
- Improved UX: Popup now closes when detail panel opens
- Connected frontend to backend API
- Implemented realistic Hong Kong dog park mock data

## User Preferences
- Clean, bright, and airy design
- Minimal UI that doesn't clutter the map
- Soft whites with vibrant green/blue accents
- Map-centric experience

## Next Steps (Future Enhancements)
- Find and integrate correct LCSD government API
- Add user location/geolocation
- Implement saved favorites functionality
- Add park photos and user reviews
- Create user accounts and profiles
- Add directions/navigation integration
