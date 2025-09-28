# Emoji Soundtrack Maker with Gemini AI & Custom Emoji Playlists

A full-stack web application that helps users discover music based on their current mood using emojis. Enhanced with Google's Gemini AI for intelligent music recommendations, mood analysis, and custom emoji playlist generation with GitHub integration.

##  Features

-  **Mood-based Music Discovery**: Select an emoji that represents your current mood
-  **Curated Playlists**: Each mood comes with multiple themed playlists
-  **Song Details**: View song titles, artists, and durations
-  **Database Backend**: Persistent storage with SQLite database
-  **Real-time API**: RESTful API for dynamic data fetching
-  **AI-Powered Recommendations**: Google Gemini AI generates personalized music suggestions
-  **Intelligent Mood Analysis**: AI analyzes your mood and suggests appropriate music characteristics
-  **Context-Aware Suggestions**: Provide additional context for more personalized recommendations
-  **Custom Emoji Playlists**: Enter ANY emoji to generate personalized playlists
-  **GitHub Integration**: Automatically save custom playlists to your GitHub repository
-  **Responsive Design**: Works on desktop and mobile devices

##  Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- Radix UI components
- React Query for data fetching
- React Router for navigation

### Backend
- Node.js with Express
- SQLite database with better-sqlite3
- Google Gemini AI integration
- GitHub integration with simple-git
- CORS enabled for frontend integration
- RESTful API design

### AI Integration
- Google Gemini Pro API
- Intelligent music recommendation engine
- Mood analysis and characterization
- Context-aware playlist generation
- Custom emoji playlist creation

##  Project Structure

```
emoji-soundtrack-maker/
 src/                    # Frontend source code
    components/         # React components
       CustomEmojiInput.tsx    # Custom emoji playlist interface
       AIRecommendations.tsx  # AI-powered recommendations
       MoodSelector.tsx       # Main mood selection
    hooks/             # Custom React hooks
       useAI.ts       # AI-related hooks
       useMoods.ts    # Mood data hooks
    lib/               # API and utility functions
       api.ts         # API service layer
    pages/             # Page components
 backend/               # Backend source code
    services/          # AI and GitHub services
       geminiService.js    # Gemini AI integration
       githubService.js    # GitHub integration
    generated-playlists/    # Local playlist storage
    scripts/           # Database initialization scripts
    server.js          # Express server with AI endpoints
    .env               # Environment variables (API keys)
    package.json       # Backend dependencies
 public/                # Static assets
 package.json           # Frontend dependencies
```

##  Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- Google Gemini API key
- Git repository (for GitHub integration)

###  API Key Setup

1. Get your Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. The API key is already configured in `backend/.env` as: `AIzaSyA7gkJJK9NqyvRO2PezN624mj3aUbh_EYY`

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd emoji-soundtrack-maker
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   cd ..
   ```

4. **Initialize the database**
   ```bash
   cd backend
   npm run init-db
   cd ..
   ```

###  Development

**Option 1: Use the PowerShell script (Windows)**
```bash
.\start-dev.ps1
```

**Option 2: Start manually**

1. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```

2. **In a new terminal, start the frontend**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001

###  Testing

Test the complete functionality:
```bash
# Test basic functionality
node test-backend.js

# Test Gemini AI integration
node test-gemini.js

# Test custom emoji playlists
node test-custom-emoji.js
```

##  API Endpoints

### Basic Endpoints
- `GET /api/moods` - Get all available moods
- `GET /api/moods/:id/playlists` - Get playlists for a specific mood
- `GET /api/moods/:id/complete` - Get complete mood data with playlists and songs
- `GET /api/playlists/:id/songs` - Get songs for a specific playlist

### AI-Powered Endpoints
- `POST /api/ai/recommendations` - Generate AI music recommendations
- `POST /api/ai/playlist-names` - Generate AI playlist names
- `POST /api/ai/analyze-mood` - Analyze mood with AI
- `GET /api/ai/recommendations/history` - Get AI recommendation history

### Custom Emoji Endpoints
- `POST /api/ai/custom-emoji-playlist` - Generate custom emoji playlist
- `POST /api/ai/save-to-github` - Save custom playlist to GitHub
- `GET /api/ai/custom-playlists` - Get all custom emoji playlists
- `GET /api/github/status` - Get GitHub repository status

### Health
- `GET /api/health` - Health check endpoint (includes Gemini status)

##  How to Use

### 1. Preset Moods (Original Feature)
- Click on any of the 6 preset mood emojis
- View curated playlists and songs
- Use AI recommendations for more personalized suggestions

### 2. Custom Emoji Playlists (New Feature)
- Click on the "Custom Emoji" tab
- Enter ANY emoji (, , , , , etc.)
- Add context about your mood (optional)
- Click "Generate Playlist" to create AI-powered playlist
- Click "Save to GitHub" to save the playlist to your repository

##  AI Features

### Intelligent Music Recommendations
- Provide context about your mood or situation
- Get personalized song suggestions with explanations
- AI analyzes your input and suggests relevant music

### Custom Emoji Playlist Generation
- Enter any emoji to generate a unique playlist
- AI creates creative playlist names based on emoji and context
- Generates 8-10 songs that match the emoji's mood
- Each song includes an explanation of why it fits

### Mood Analysis
- Detailed analysis of your selected emoji
- Energy level assessment (1-10 scale)
- Musical characteristics and genre suggestions
- Personalized mood descriptions

##  Available Moods

### Preset Moods
-  **Happy** - Upbeat and cheerful music
-  **Energetic** - High-energy workout and party music
-  **Chill** - Relaxing and peaceful music
-  **Sad** - Melancholic and emotional music
-  **Romantic** - Love songs and romantic music
-  **Focus** - Concentration and study music

### Custom Emoji Examples
-  **Celebration** - Party and upbeat music
-  **Emotional** - Sad and introspective music
-  **Motivational** - High-energy and inspiring music
-  **Creative** - Artistic and experimental music
-  **Night** - Calm and atmospheric music
-  **Fun** - Playful and entertaining music

##  Database Schema

### Moods Table
- `id` - Primary key
- `emoji` - Emoji character
- `name` - Mood name
- `gradient` - CSS gradient class
- `created_at` - Timestamp

### Playlists Table
- `id` - Primary key
- `mood_id` - Foreign key to moods
- `name` - Playlist name
- `created_at` - Timestamp

### Songs Table
- `id` - Primary key
- `playlist_id` - Foreign key to playlists
- `title` - Song title
- `artist` - Artist name
- `duration` - Song duration
- `created_at` - Timestamp

### AI Recommendations Table
- `id` - Primary key
- `mood_id` - Foreign key to moods
- `user_context` - User-provided context
- `recommendations` - JSON array of AI recommendations
- `created_at` - Timestamp

### Custom Emoji Playlists Table
- `id` - Primary key
- `emoji` - Custom emoji entered by user
- `mood` - AI-determined mood
- `playlist_name` - AI-generated playlist name
- `user_context` - User-provided context
- `songs` - JSON array of songs
- `github_url` - GitHub URL if saved
- `created_at` - Timestamp

##  Configuration

### Environment Variables
Create a `backend/.env` file with:
```
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3001
```

### GitHub Integration
The app automatically saves custom playlists to your GitHub repository:
- Playlists are saved as JSON files in `generated-playlists/` folder
- Files are named: `{emoji}-playlist-{date}-{time}.json`
- Each playlist is committed with a descriptive message
- Changes are pushed to the main branch

##  Production

1. **Build the frontend**
   ```bash
   npm run build
   ```

2. **Start the backend server**
   ```bash
   cd backend
   npm start
   ```

##  Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

##  License

This project is licensed under the MIT License.

##  Future Enhancements

- [ ] User authentication and personal playlists
- [ ] Music streaming integration (Spotify, Apple Music)
- [ ] Advanced AI mood detection from text/voice
- [ ] Social features and playlist sharing
- [ ] Mobile app development
- [ ] Real-time collaborative playlists
- [ ] AI-powered music generation
- [ ] Voice-controlled mood selection
- [ ] Emoji picker interface
- [ ] Playlist export to streaming services
- [ ] Advanced emoji combinations
- [ ] Playlist analytics and insights

##  Troubleshooting

- **Gemini API not working**: Check your API key in `backend/.env`
- **Database errors**: Run `cd backend && npm run init-db`
- **Port conflicts**: Change PORT in `backend/.env`
- **CORS issues**: Verify API URL in `src/lib/api.ts`
- **GitHub not saving**: Check Git repository configuration
- **Custom emoji not working**: Try common emojis or check input format

##  Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

** Create unlimited personalized playlists with any emoji and save them to GitHub! **
