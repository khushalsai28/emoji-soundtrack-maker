import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database(path.join(__dirname, '..', 'database.sqlite'));

// Initialize database tables
const initDatabase = () => {
  console.log('Initializing database...');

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

  console.log('Database tables created successfully!');
};

// Seed data
const seedData = () => {
  console.log('Seeding database with initial data...');

  // Clear existing data
  db.exec('DELETE FROM songs');
  db.exec('DELETE FROM playlists');
  db.exec('DELETE FROM moods');

  // Insert moods
  const moods = [
    { emoji: '', name: 'Happy', gradient: 'bg-gradient-happy' },
    { emoji: '', name: 'Energetic', gradient: 'bg-gradient-energetic' },
    { emoji: '', name: 'Chill', gradient: 'bg-gradient-chill' },
    { emoji: '', name: 'Sad', gradient: 'bg-gradient-sad' },
    { emoji: '', name: 'Romantic', gradient: 'bg-gradient-romantic' },
    { emoji: '', name: 'Focus', gradient: 'bg-gradient-focus' }
  ];

  const insertMood = db.prepare('INSERT INTO moods (emoji, name, gradient) VALUES (?, ?, ?)');
  moods.forEach(mood => insertMood.run(mood.emoji, mood.name, mood.gradient));

  // Get mood IDs
  const moodIds = {};
  const moodRows = db.prepare('SELECT id, name FROM moods').all();
  moodRows.forEach(row => {
    moodIds[row.name] = row.id;
  });

  // Insert playlists
  const playlists = [
    { mood: 'Happy', name: 'Happy Hits 2024' },
    { mood: 'Happy', name: 'Feel Good Pop' },
    { mood: 'Happy', name: 'Sunshine Vibes' },
    { mood: 'Happy', name: 'Good Mood Music' },
    { mood: 'Energetic', name: 'Workout Bangers' },
    { mood: 'Energetic', name: 'High Energy EDM' },
    { mood: 'Energetic', name: 'Pump Up Hits' },
    { mood: 'Energetic', name: 'Adrenaline Rush' },
    { mood: 'Chill', name: 'Chill Vibes' },
    { mood: 'Chill', name: 'Lo-Fi Study Beats' },
    { mood: 'Chill', name: 'Relaxing Indie' },
    { mood: 'Chill', name: 'Peaceful Moments' },
    { mood: 'Sad', name: 'Sad Songs' },
    { mood: 'Sad', name: 'Melancholy Indie' },
    { mood: 'Sad', name: 'Heartbreak Anthems' },
    { mood: 'Sad', name: 'Emotional Ballads' },
    { mood: 'Romantic', name: 'Love Songs' },
    { mood: 'Romantic', name: 'Romantic Classics' },
    { mood: 'Romantic', name: 'Date Night Vibes' },
    { mood: 'Romantic', name: 'Sweet Serenades' },
    { mood: 'Focus', name: 'Deep Focus' },
    { mood: 'Focus', name: 'Study Music' },
    { mood: 'Focus', name: 'Concentration Playlist' },
    { mood: 'Focus', name: 'Productive Vibes' }
  ];

  const insertPlaylist = db.prepare('INSERT INTO playlists (mood_id, name) VALUES (?, ?)');
  playlists.forEach(playlist => {
    insertPlaylist.run(moodIds[playlist.mood], playlist.name);
  });

  // Get playlist IDs
  const playlistIds = {};
  const playlistRows = db.prepare('SELECT id, name FROM playlists').all();
  playlistRows.forEach(row => {
    playlistIds[row.name] = row.id;
  });

  // Insert songs
  const songs = [
    // Happy songs
    { playlist: 'Happy Hits 2024', title: 'Good 4 U', artist: 'Olivia Rodrigo', duration: '2:58' },
    { playlist: 'Happy Hits 2024', title: 'Blinding Lights', artist: 'The Weeknd', duration: '3:20' },
    { playlist: 'Feel Good Pop', title: 'Levitating', artist: 'Dua Lipa', duration: '3:23' },
    { playlist: 'Feel Good Pop', title: 'As It Was', artist: 'Harry Styles', duration: '2:47' },
    { playlist: 'Sunshine Vibes', title: 'Heat Waves', artist: 'Glass Animals', duration: '3:58' },
    
    // Energetic songs
    { playlist: 'Workout Bangers', title: 'Till I Collapse', artist: 'Eminem', duration: '4:57' },
    { playlist: 'Workout Bangers', title: 'Titanium', artist: 'David Guetta ft. Sia', duration: '4:05' },
    { playlist: 'High Energy EDM', title: 'Stronger', artist: 'Kanye West', duration: '5:12' },
    { playlist: 'Pump Up Hits', title: 'Pump It', artist: 'Black Eyed Peas', duration: '3:33' },
    { playlist: 'Adrenaline Rush', title: 'Thunder', artist: 'Imagine Dragons', duration: '3:07' },
    
    // Chill songs
    { playlist: 'Chill Vibes', title: 'Lovely', artist: 'Billie Eilish & Khalid', duration: '3:20' },
    { playlist: 'Lo-Fi Study Beats', title: 'Weightless', artist: 'Marconi Union', duration: '8:08' },
    { playlist: 'Relaxing Indie', title: 'Rivers and Roads', artist: 'The Head and the Heart', duration: '4:36' },
    { playlist: 'Peaceful Moments', title: 'Holocene', artist: 'Bon Iver', duration: '5:36' },
    
    // Sad songs
    { playlist: 'Sad Songs', title: 'Someone You Loved', artist: 'Lewis Capaldi', duration: '3:02' },
    { playlist: 'Melancholy Indie', title: 'Hurt', artist: 'Johnny Cash', duration: '3:38' },
    { playlist: 'Heartbreak Anthems', title: 'Mad World', artist: 'Tears for Fears', duration: '3:30' },
    { playlist: 'Emotional Ballads', title: 'Black', artist: 'Pearl Jam', duration: '5:43' },
    
    // Romantic songs
    { playlist: 'Love Songs', title: 'Perfect', artist: 'Ed Sheeran', duration: '4:23' },
    { playlist: 'Romantic Classics', title: 'All of Me', artist: 'John Legend', duration: '4:29' },
    { playlist: 'Date Night Vibes', title: 'Thinking Out Loud', artist: 'Ed Sheeran', duration: '4:41' },
    { playlist: 'Sweet Serenades', title: 'A Thousand Years', artist: 'Christina Perri', duration: '4:45' },
    
    // Focus songs
    { playlist: 'Deep Focus', title: 'Weightless', artist: 'Marconi Union', duration: '8:08' },
    { playlist: 'Study Music', title: 'Clair de Lune', artist: 'Claude Debussy', duration: '4:42' },
    { playlist: 'Concentration Playlist', title: 'River Flows In You', artist: 'Yiruma', duration: '3:19' },
    { playlist: 'Productive Vibes', title: 'Gymnopédie No. 1', artist: 'Erik Satie', duration: '5:38' }
  ];

  const insertSong = db.prepare('INSERT INTO songs (playlist_id, title, artist, duration) VALUES (?, ?, ?, ?)');
  songs.forEach(song => {
    const playlistId = playlistIds[song.playlist];
    if (playlistId) {
      insertSong.run(playlistId, song.title, song.artist, song.duration);
    }
  });

  console.log('Database seeded successfully!');
};

// Run initialization
try {
  initDatabase();
  seedData();
  console.log('Database initialization completed!');
} catch (error) {
  console.error('Error initializing database:', error);
} finally {
  db.close();
}
