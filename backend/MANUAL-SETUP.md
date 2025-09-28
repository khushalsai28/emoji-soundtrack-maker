
#  Emoji Soundtrack Maker - Manual Setup Instructions

Since package managers are not available in this environment, here's how to set up and run the project manually:

##  Prerequisites
1. **Install Node.js** (if not already installed):
   - Download from: https://nodejs.org/
   - Install the LTS version
   - Verify installation: `node --version` and `npm --version`

2. **Install Git** (for GitHub integration):
   - Download from: https://git-scm.com/
   - Verify installation: `git --version`

##  Setup Steps

### 1. Install Frontend Dependencies
```bash
# In the project root directory
npm install
```

### 2. Install Backend Dependencies
```bash
# Navigate to backend directory
cd backend
npm install
cd ..
```

### 3. Initialize Database
```bash
# Navigate to backend directory
cd backend
npm run init-db
cd ..
```

### 4. Start the Application

**Option A: Use the provided script**
```bash
# Windows PowerShell
.\start-dev.ps1

# Or Windows Command Prompt
setup.bat
```

**Option B: Start manually**
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend (in new terminal)
npm run dev
```

### 5. Access the Application
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

##  Test the Application

### Test Backend
```bash
node test-backend.js
```

### Test Gemini AI
```bash
node test-gemini.js
```

### Test Custom Emoji Feature
```bash
node test-custom-emoji.js
```

##  How to Use

### 1. Preset Moods
- Click on any of the 6 preset mood emojis
- View curated playlists and songs
- Use AI recommendations for personalized suggestions

### 2. Custom Emoji Playlists (NEW!)
- Click on the "Custom Emoji" tab
- Enter ANY emoji (, , , , , etc.)
- Add context about your mood (optional)
- Click "Generate Playlist" to create AI-powered playlist
- Click "Save to GitHub" to save the playlist

##  Troubleshooting

### Common Issues:
1. **"npm not found"**: Install Node.js from https://nodejs.org/
2. **"Port already in use"**: Change PORT in backend/.env
3. **"Database error"**: Run `cd backend && npm run init-db`
4. **"GitHub not saving"**: Initialize Git repository first

### Initialize Git Repository:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

##  Features Available

 **6 Preset Moods**: Happy, Energetic, Chill, Sad, Romantic, Focus
 **Custom Emoji Playlists**: Enter any emoji for personalized playlists
 **AI-Powered Recommendations**: Google Gemini AI integration
 **GitHub Integration**: Auto-save custom playlists to GitHub
 **Context-Aware Suggestions**: Provide additional context for better results
 **Real-time Generation**: Instant playlist creation
 **Responsive Design**: Works on desktop and mobile

##  Need Help?

If you encounter any issues:
1. Check the troubleshooting section above
2. Verify all prerequisites are installed
3. Check the console for error messages
4. Make sure ports 3001 and 5173 are available

Happy music discovery! 
