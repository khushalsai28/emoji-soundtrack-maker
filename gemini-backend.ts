import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini API with your API key
const API_KEY = 'YOUR_GEMINI_API_KEY_HERE'; // Replace with actual API key
const genAI = new GoogleGenerativeAI(API_KEY);

export interface PlaylistRequest {
  emojis: string[];
  genre?: string;
  mood?: string;
  count?: number;
}

export interface Song {
  title: string;
  artist: string;
  album?: string;
  year?: number;
  spotifyId?: string;
  appleMusicId?: string;
}

export interface PlaylistResponse {
  title: string;
  description: string;
  songs: Song[];
  totalCount: number;
}

/**
 * Generate a playlist based on emoji input using Gemini AI
 * @param request - The playlist request containing emojis and preferences
 * @returns Promise<PlaylistResponse> - The generated playlist
 */
export async function generatePlaylistFromEmojis(
  request: PlaylistRequest
): Promise<PlaylistResponse> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const prompt = `
      Create a music playlist based on these emojis: ${request.emojis.join(', ')}
      ${request.genre ? `Genre preference: ${request.genre}` : ''}
      ${request.mood ? `Mood: ${request.mood}` : ''}
      
      Please generate ${request.count || 10} songs that match the vibe and emotions conveyed by these emojis.
      
      Respond in this exact JSON format:
      {
        "title": "Playlist title based on emojis",
        "description": "Brief description explaining the connection between emojis and music selection",
        "songs": [
          {
            "title": "Song Title",
            "artist": "Artist Name",
            "album": "Album Name",
            "year": 2023
          }
        ]
      }
      
      Make sure all songs are real, popular songs that exist. Focus on songs that truly capture the emotional essence of the emojis provided.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Parse JSON response
    const cleanText = text.replace(/```json|```/g, '').trim();
    const parsedResponse = JSON.parse(cleanText);

    // Format the response to match our interface
    const playlistResponse: PlaylistResponse = {
      title: parsedResponse.title,
      description: parsedResponse.description,
      songs: parsedResponse.songs.map((song: any) => ({
        title: song.title,
        artist: song.artist,
        album: song.album,
        year: song.year,
      })),
      totalCount: parsedResponse.songs.length,
    };

    return playlistResponse;
  } catch (error) {
    console.error('Error generating playlist:', error);
    throw new Error('Failed to generate playlist from emojis');
  }
}

/**
 * Validate API key configuration
 * @returns boolean - Whether the API key is properly configured
 */
export function validateApiKey(): boolean {
  return API_KEY && API_KEY !== 'YOUR_GEMINI_API_KEY_HERE';
}

/**
 * Get sample playlist for testing purposes
 * @returns PlaylistResponse - A sample playlist
 */
export function getSamplePlaylist(): PlaylistResponse {
  return {
    title: '🎵 Sample Vibes 🎵',
    description: 'A sample playlist to demonstrate the emoji soundtrack maker',
    songs: [
      {
        title: 'Good 4 U',
        artist: 'Olivia Rodrigo',
        album: 'SOUR',
        year: 2021,
      },
      {
        title: 'Levitating',
        artist: 'Dua Lipa',
        album: 'Future Nostalgia',
        year: 2020,
      },
      {
        title: 'Stay',
        artist: 'The Kid LAROI & Justin Bieber',
        year: 2021,
      },
    ],
    totalCount: 3,
  };
}

/**
 * Configuration for the Gemini backend
 */
export const config = {
  maxRetries: 3,
  timeout: 30000, // 30 seconds
  defaultSongCount: 10,
  supportedGenres: [
    'pop',
    'rock',
    'hip-hop',
    'jazz',
    'classical',
    'electronic',
    'country',
    'r&b',
    'indie',
    'folk',
  ],
  supportedMoods: [
    'happy',
    'sad',
    'energetic',
    'chill',
    'romantic',
    'nostalgic',
    'motivational',
    'melancholic',
  ],
};
