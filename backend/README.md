# Emoji Soundtrack Maker - Backend API

A Node.js/Express backend API for the emoji soundtrack maker application.

## Features

- RESTful API for moods, playlists, and songs
- SQLite database for data persistence
- CORS enabled for frontend integration
- Complete mood data with nested playlists and songs

## API Endpoints

### Moods
- `GET /api/moods` - Get all moods
- `GET /api/moods/:moodId/playlists` - Get playlists for a specific mood
- `GET /api/moods/:moodId/complete` - Get complete mood data with playlists and songs

### Playlists
- `GET /api/playlists/:playlistId/songs` - Get songs for a specific playlist

### Health
- `GET /api/health` - Health check endpoint

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Initialize the database with sample data:
   ```bash
   npm run init-db
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Start the production server:
   ```bash
   npm start
   ```

The server will run on `http://localhost:3001` by default.

## Database Schema

### Moods Table
- `id` (INTEGER PRIMARY KEY)
- `emoji` (TEXT)
- `name` (TEXT UNIQUE)
- `gradient` (TEXT)
- `created_at` (DATETIME)

### Playlists Table
- `id` (INTEGER PRIMARY KEY)
- `mood_id` (INTEGER FOREIGN KEY)
- `name` (TEXT)
- `created_at` (DATETIME)

### Songs Table
- `id` (INTEGER PRIMARY KEY)
- `playlist_id` (INTEGER FOREIGN KEY)
- `title` (TEXT)
- `artist` (TEXT)
- `duration` (TEXT)
- `created_at` (DATETIME)

## Environment Variables

- `PORT` - Server port (default: 3001)
