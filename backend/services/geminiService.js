import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export class GeminiService {
  constructor() {
    this.model = genAI.getGenerativeModel({ model: 'gemini-pro' });
  }

  // Generate music recommendations based on mood and additional context
  async generateMusicRecommendations(mood, additionalContext = '') {
    try {
      const prompt = `
        You are a music expert and playlist curator. Based on the mood "${mood}" and additional context "${additionalContext}", 
        suggest 5 specific songs with their artists and approximate durations.
        
        Format your response as a JSON array with this exact structure:
        [
          {
            "title": "Song Title",
            "artist": "Artist Name",
            "duration": "3:45",
            "reason": "Brief explanation why this song fits the mood"
          }
        ]
        
        Make sure the songs are real, popular, and well-known. Choose songs that truly match the mood and context.
        Return only the JSON array, no additional text.
      `;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Try to parse the JSON response
      try {
        const recommendations = JSON.parse(text);
        return recommendations;
      } catch (parseError) {
        console.error('Error parsing Gemini response:', parseError);
        return this.getFallbackRecommendations(mood);
      }
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      return this.getFallbackRecommendations(mood);
    }
  }

  // Generate custom emoji playlist with AI
  async generateCustomEmojiPlaylist(emoji, userContext = '') {
    try {
      const prompt = `
        You are a music expert and playlist curator. The user has entered a custom emoji "${emoji}" with context "${userContext}".
        
        Please:
        1. Analyze what mood/feeling this emoji represents
        2. Generate a creative playlist name based on the emoji and context
        3. Suggest 8-10 specific songs that match this mood/feeling
        
        Format your response as a JSON object with this exact structure:
        {
          "mood": "Mood name (e.g., Excited, Melancholic, Playful)",
          "playlistName": "Creative playlist name",
          "songs": [
            {
              "title": "Song Title",
              "artist": "Artist Name", 
              "duration": "3:45",
              "reason": "Why this song fits the emoji mood"
            }
          ]
        }
        
        Make sure the songs are real, popular, and well-known. Be creative with the playlist name.
        Return only the JSON object, no additional text.
      `;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      try {
        const playlist = JSON.parse(text);
        return playlist;
      } catch (parseError) {
        console.error('Error parsing custom emoji response:', parseError);
        return this.getFallbackCustomEmojiPlaylist(emoji);
      }
    } catch (error) {
      console.error('Error generating custom emoji playlist:', error);
      return this.getFallbackCustomEmojiPlaylist(emoji);
    }
  }

  // Generate playlist names based on mood
  async generatePlaylistNames(mood, count = 4) {
    try {
      const prompt = `
        Generate ${count} creative playlist names for a "${mood}" mood.
        Make them catchy, modern, and appealing to music lovers.
        Return as a JSON array of strings.
        Example: ["Happy Vibes Only", "Sunshine & Smiles", "Good Mood Music"]
      `;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      try {
        const playlists = JSON.parse(text);
        return playlists;
      } catch (parseError) {
        return this.getFallbackPlaylistNames(mood, count);
      }
    } catch (error) {
      console.error('Error generating playlist names:', error);
      return this.getFallbackPlaylistNames(mood, count);
    }
  }

  // Generate mood analysis and description
  async analyzeMood(emoji, userDescription = '') {
    try {
      const prompt = `
        Analyze the mood represented by the emoji "${emoji}" and user description "${userDescription}".
        Provide a detailed analysis including:
        1. Primary mood/emotion
        2. Energy level (1-10)
        3. Musical characteristics that would fit
        4. Suggested genres
        5. Brief description
        
        Format as JSON:
        {
          "primaryMood": "string",
          "energyLevel": number,
          "musicalCharacteristics": ["string"],
          "suggestedGenres": ["string"],
          "description": "string"
        }
      `;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      try {
        const analysis = JSON.parse(text);
        return analysis;
      } catch (parseError) {
        return this.getFallbackMoodAnalysis(emoji);
      }
    } catch (error) {
      console.error('Error analyzing mood:', error);
      return this.getFallbackMoodAnalysis(emoji);
    }
  }

  // Fallback recommendations when API fails
  getFallbackRecommendations(mood) {
    const fallbackSongs = {
      'happy': [
        { title: "Good 4 U", artist: "Olivia Rodrigo", duration: "2:58", reason: "Upbeat and energetic" },
        { title: "Blinding Lights", artist: "The Weeknd", duration: "3:20", reason: "Catchy and positive" },
        { title: "Levitating", artist: "Dua Lipa", duration: "3:23", reason: "Feel-good pop vibes" },
        { title: "As It Was", artist: "Harry Styles", duration: "2:47", reason: "Upbeat and modern" },
        { title: "Heat Waves", artist: "Glass Animals", duration: "3:58", reason: "Chill but happy" }
      ],
      'sad': [
        { title: "Someone You Loved", artist: "Lewis Capaldi", duration: "3:02", reason: "Emotional ballad" },
        { title: "Hurt", artist: "Johnny Cash", duration: "3:38", reason: "Deep and melancholic" },
        { title: "Mad World", artist: "Tears for Fears", duration: "3:30", reason: "Melancholic classic" },
        { title: "Black", artist: "Pearl Jam", duration: "5:43", reason: "Emotional rock" },
        { title: "Breathe Me", artist: "Sia", duration: "4:30", reason: "Vulnerable and emotional" }
      ]
    };

    return fallbackSongs[mood.toLowerCase()] || fallbackSongs['happy'];
  }

  // Fallback for custom emoji playlists
  getFallbackCustomEmojiPlaylist(emoji) {
    return {
      mood: "Custom Mood",
      playlistName: `${emoji} Vibes`,
      songs: [
        { title: "Song 1", artist: "Artist 1", duration: "3:30", reason: "Fits the mood" },
        { title: "Song 2", artist: "Artist 2", duration: "3:45", reason: "Perfect for this feeling" },
        { title: "Song 3", artist: "Artist 3", duration: "4:00", reason: "Matches the vibe" },
        { title: "Song 4", artist: "Artist 4", duration: "3:15", reason: "Great for this mood" },
        { title: "Song 5", artist: "Artist 5", duration: "3:50", reason: "Perfect match" }
      ]
    };
  }

  // Fallback playlist names when API fails
  getFallbackPlaylistNames(mood, count) {
    const fallbackNames = {
      'happy': ['Happy Hits 2024', 'Feel Good Pop', 'Sunshine Vibes', 'Good Mood Music'],
      'sad': ['Sad Songs', 'Melancholy Indie', 'Heartbreak Anthems', 'Emotional Ballads'],
      'energetic': ['Workout Bangers', 'High Energy EDM', 'Pump Up Hits', 'Adrenaline Rush'],
      'chill': ['Chill Vibes', 'Lo-Fi Study Beats', 'Relaxing Indie', 'Peaceful Moments'],
      'romantic': ['Love Songs', 'Romantic Classics', 'Date Night Vibes', 'Sweet Serenades'],
      'focus': ['Deep Focus', 'Study Music', 'Concentration Playlist', 'Productive Vibes']
    };

    return fallbackNames[mood.toLowerCase()] || fallbackNames['happy'];
  }

  // Fallback mood analysis when API fails
  getFallbackMoodAnalysis(emoji) {
    const moodMap = {
      '': {
        primaryMood: 'Happy',
        energyLevel: 8,
        musicalCharacteristics: ['Upbeat', 'Major key', 'Fast tempo'],
        suggestedGenres: ['Pop', 'Dance', 'Indie Pop'],
        description: 'A bright, cheerful mood perfect for uplifting music'
      },
      '': {
        primaryMood: 'Sad',
        energyLevel: 3,
        musicalCharacteristics: ['Minor key', 'Slow tempo', 'Emotional'],
        suggestedGenres: ['Indie', 'Alternative', 'Ballad'],
        description: 'A melancholic mood that calls for emotional, introspective music'
      }
    };

    return moodMap[emoji] || moodMap[''];
  }
}

export default new GeminiService();
