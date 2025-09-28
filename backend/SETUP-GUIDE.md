# Quick Start Guide

## What's Been Added

 **Backend API Server** (`/backend/`)
- Express.js server with SQLite database
- RESTful API endpoints for moods, playlists, and songs
- Database initialization with sample data
- CORS enabled for frontend integration

 **Database Schema**
- `moods` table - stores mood data (emoji, name, gradient)
- `playlists` table - stores playlists linked to moods
- `songs` table - stores songs linked to playlists
- Foreign key relationships for data integrity

 **Frontend Updates**
- API service layer (`src/lib/api.ts`)
- React Query hooks for data fetching (`src/hooks/useMoods.ts`)
- Updated MoodSelector component to use API data
- Loading states and error handling

 **Development Tools**
- PowerShell startup script (`start-dev.ps1`)
- Batch setup script (`setup.bat`)
- Backend test script (`test-backend.js`)
- Comprehensive README with instructions

## Next Steps

1. **Install Dependencies**
   ```bash
   # Run the setup script
   .\setup.bat
   
   # OR manually:
   npm install
   cd backend
   npm install
   npm run init-db
   cd ..
   ```

2. **Start Development Servers**
   ```bash
   # Option 1: Use PowerShell script
   .\start-dev.ps1
   
   # Option 2: Manual start
   # Terminal 1 - Backend
   cd backend
   npm run dev
   
   # Terminal 2 - Frontend
   npm run dev
   ```

3. **Test the Backend**
   ```bash
   node test-backend.js
   ```

4. **Access the Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001

## API Endpoints

- `GET /api/moods` - Get all moods
- `GET /api/moods/:id/playlists` - Get playlists for a mood
- `GET /api/moods/:id/complete` - Get complete mood data
- `GET /api/playlists/:id/songs` - Get songs for a playlist
- `GET /api/health` - Health check

## Database

The SQLite database (`backend/database.sqlite`) will be created automatically when you run the initialization script. It includes sample data for all 6 moods with their playlists and songs.

## Troubleshooting

- If you get "npm not found" errors, make sure Node.js is installed
- If the backend fails to start, check that port 3001 is available
- If the frontend can't connect to the backend, verify the API URL in `src/lib/api.ts`
