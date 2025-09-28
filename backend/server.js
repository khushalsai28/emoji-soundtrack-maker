import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GeminiService } from './services/geminiService.js';
import { GitHubService } from './services/githubService.js';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Database setup
const db = new Database(path.join(__dirname, 'database.sqlite'));

// Initialize database tables
const initDatabase = () => {
  // Create moods table
  db.exec(`
    CREATE TABLE IF NOT EXISTS moods (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      emoji TEXT NOT NULL,
      name TEXT NOT NULL UNIQUE,
      gradient TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create playlists table
  db.exec(`
    CREATE TABLE IF NOT EXISTS playlists (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      mood_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (mood_id) REFERENCES moods (id) ON DELETE CASCADE
    )
  `);

  // Create songs table
  db.exec(`
    CREATE TABLE IF NOT EXISTS songs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      playlist_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      artist TEXT NOT NULL,
      duration TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (playlist_id) REFERENCES playlists (id) ON DELETE CASCADE
    )
  `);

  // Create AI recommendations table
  db.exec(`
    CREATE TABLE IF NOT EXISTS ai_recommendations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      mood_id INTEGER NOT NULL,
      user_context TEXT,
      recommendations TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (mood_id) REFERENCES moods (id) ON DELETE CASCADE
    )
  `);

  // Create custom emoji playlists table
  db.exec(`
    CREATE TABLE IF NOT EXISTS custom_emoji_playlists (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      emoji TEXT NOT NULL,
      mood TEXT NOT NULL,
      playlist_name TEXT NOT NULL,
      user_context TEXT,
      songs TEXT NOT NULL,
      github_url TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
};

// Initialize database
initDatabase();

// Routes

// Get all moods
app.get('/api/moods', (req, res) => {
  try {
    const moods = db.prepare('SELECT * FROM moods ORDER BY name').all();
    res.json(moods);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch moods' });
  }
});

// Get playlists for a specific mood
app.get('/api/moods/:moodId/playlists', (req, res) => {
  try {
    const { moodId } = req.params;
    const playlists = db.prepare(`
      SELECT p.*, m.name as mood_name, m.emoji, m.gradient 
      FROM playlists p 
      JOIN moods m ON p.mood_id = m.id 
      WHERE p.mood_id = ? 
      ORDER BY p.name
    `).all(moodId);
    res.json(playlists);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch playlists' });
  }
});

// Get songs for a specific playlist
app.get('/api/playlists/:playlistId/songs', (req, res) => {
  try {
    const { playlistId } = req.params;
    const songs = db.prepare(`
      SELECT s.*, p.name as playlist_name, m.name as mood_name, m.emoji, m.gradient
      FROM songs s 
      JOIN playlists p ON s.playlist_id = p.id 
      JOIN moods m ON p.mood_id = m.id 
      WHERE s.playlist_id = ? 
      ORDER BY s.title
    `).all(playlistId);
    res.json(songs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch songs' });
  }
});

// Get complete mood data with playlists and songs
app.get('/api/moods/:moodId/complete', (req, res) => {
  try {
    const { moodId } = req.params;
    
    // Get mood info
    const mood = db.prepare('SELECT * FROM moods WHERE id = ?').get(moodId);
    if (!mood) {
      return res.status(404).json({ error: 'Mood not found' });
    }

    // Get playlists with songs
    const playlists = db.prepare(`
      SELECT p.*, 
             json_group_array(
               json_object('id', s.id, 'title', s.title, 'artist', s.artist, 'duration', s.duration)
             ) as songs
      FROM playlists p 
      LEFT JOIN songs s ON p.id = s.playlist_id 
      WHERE p.mood_id = ? 
      GROUP BY p.id, p.name, p.created_at
      ORDER BY p.name
    `).all(moodId);

    res.json({
      ...mood,
      playlists: playlists.map(p => ({
        ...p,
        songs: JSON.parse(p.songs).filter(s => s.id !== null)
      }))
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch complete mood data' });
  }
});

// AI-Powered Routes

// Generate AI music recommendations
app.post('/api/ai/recommendations', async (req, res) => {
  try {
    const { moodId, userContext = '' } = req.body;
    
    if (!moodId) {
      return res.status(400).json({ error: 'Mood ID is required' });
    }

    // Get mood info
    const mood = db.prepare('SELECT * FROM moods WHERE id = ?').get(moodId);
    if (!mood) {
      return res.status(404).json({ error: 'Mood not found' });
    }

    // Generate AI recommendations
    const recommendations = await GeminiService.generateMusicRecommendations(mood.name, userContext);
    
    // Store recommendations in database
    const insertRecommendation = db.prepare(`
      INSERT INTO ai_recommendations (mood_id, user_context, recommendations) 
      VALUES (?, ?, ?)
    `);
    insertRecommendation.run(moodId, userContext, JSON.stringify(recommendations));

    res.json({
      mood: mood,
      recommendations: recommendations,
      generated_at: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error generating AI recommendations:', error);
    res.status(500).json({ error: 'Failed to generate recommendations' });
  }
});

// Generate custom emoji playlist
app.post('/api/ai/custom-emoji-playlist', async (req, res) => {
  try {
    const { emoji, userContext = '' } = req.body;
    
    if (!emoji) {
      return res.status(400).json({ error: 'Emoji is required' });
    }

    // Generate AI playlist
    const playlistData = await GeminiService.generateCustomEmojiPlaylist(emoji, userContext);
    
    // Store in database
    const insertPlaylist = db.prepare(`
      INSERT INTO custom_emoji_playlists (emoji, mood, playlist_name, user_context, songs) 
      VALUES (?, ?, ?, ?, ?)
    `);
    insertPlaylist.run(
      emoji, 
      playlistData.mood, 
      playlistData.playlistName, 
      userContext, 
      JSON.stringify(playlistData.songs)
    );

    res.json({
      emoji: emoji,
      playlist: playlistData,
      generated_at: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error generating custom emoji playlist:', error);
    res.status(500).json({ error: 'Failed to generate custom emoji playlist' });
  }
});

// Save custom emoji playlist to GitHub
app.post('/api/ai/save-to-github', async (req, res) => {
  try {
    const { emoji, userContext = '', playlistName, songs } = req.body;
    
    if (!emoji || !playlistName || !songs) {
      return res.status(400).json({ error: 'Emoji, playlist name, and songs are required' });
    }

    const playlistData = {
      emoji,
      mood: 'Custom',
      playlistName,
      songs,
      userContext,
      timestamp: new Date().toISOString()
    };

    // Save to GitHub
    const result = await GitHubService.commitAndPushToGitHub(playlistData);
    
    if (result.success) {
      // Update database with GitHub URL
      const updatePlaylist = db.prepare(`
        UPDATE custom_emoji_playlists 
        SET github_url = ? 
        WHERE emoji = ? AND playlist_name = ? 
        ORDER BY created_at DESC LIMIT 1
      `);
      updatePlaylist.run(result.githubUrl, emoji, playlistName);

      res.json({
        success: true,
        message: 'Playlist saved to GitHub successfully',
        githubUrl: result.githubUrl,
        filename: result.filename
      });
    } else {
      res.status(500).json({
        success: false,
        error: result.error
      });
    }
  } catch (error) {
    console.error('Error saving to GitHub:', error);
    res.status(500).json({ error: 'Failed to save to GitHub' });
  }
});

// Get all custom emoji playlists
app.get('/api/ai/custom-playlists', (req, res) => {
  try {
    const playlists = db.prepare(`
      SELECT * FROM custom_emoji_playlists 
      ORDER BY created_at DESC
    `).all();

    res.json(playlists.map(playlist => ({
      ...playlist,
      songs: JSON.parse(playlist.songs)
    })));
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch custom playlists' });
  }
});

// Get GitHub status
app.get('/api/github/status', async (req, res) => {
  try {
    const status = await GitHubService.getGitStatus();
    res.json(status);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get GitHub status' });
  }
});

// Generate AI playlist names
app.post('/api/ai/playlist-names', async (req, res) => {
  try {
    const { moodId, count = 4 } = req.body;
    
    if (!moodId) {
      return res.status(400).json({ error: 'Mood ID is required' });
    }

    // Get mood info
    const mood = db.prepare('SELECT * FROM moods WHERE id = ?').get(moodId);
    if (!mood) {
      return res.status(404).json({ error: 'Mood not found' });
    }

    // Generate AI playlist names
    const playlistNames = await GeminiService.generatePlaylistNames(mood.name, count);

    res.json({
      mood: mood,
      playlistNames: playlistNames,
      generated_at: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error generating playlist names:', error);
    res.status(500).json({ error: 'Failed to generate playlist names' });
  }
});

// Analyze mood with AI
app.post('/api/ai/analyze-mood', async (req, res) => {
  try {
    const { emoji, userDescription = '' } = req.body;
    
    if (!emoji) {
      return res.status(400).json({ error: 'Emoji is required' });
    }

    // Analyze mood with AI
    const analysis = await GeminiService.analyzeMood(emoji, userDescription);

    res.json({
      emoji: emoji,
      analysis: analysis,
      generated_at: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error analyzing mood:', error);
    res.status(500).json({ error: 'Failed to analyze mood' });
  }
});

// Get AI recommendation history
app.get('/api/ai/recommendations/history', (req, res) => {
  try {
    const recommendations = db.prepare(`
      SELECT ar.*, m.name as mood_name, m.emoji 
      FROM ai_recommendations ar
      JOIN moods m ON ar.mood_id = m.id
      ORDER BY ar.created_at DESC
      LIMIT 50
    `).all();

    res.json(recommendations.map(rec => ({
      ...rec,
      recommendations: JSON.parse(rec.recommendations)
    })));
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch recommendation history' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    gemini_available: !!process.env.GEMINI_API_KEY
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
  console.log(`Gemini AI integration: ${process.env.GEMINI_API_KEY ? 'Enabled' : 'Disabled'}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('Shutting down server...');
  db.close();
  process.exit(0);
});
