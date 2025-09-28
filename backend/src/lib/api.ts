const API_BASE_URL = 'http://localhost:3001/api';

export interface Song {
  id: number;
  title: string;
  artist: string;
  duration: string;
  playlist_id: number;
  created_at: string;
  reason?: string; // AI-generated reason for recommendation
}

export interface Playlist {
  id: number;
  mood_id: number;
  name: string;
  created_at: string;
  songs?: Song[];
}

export interface Mood {
  id: number;
  emoji: string;
  name: string;
  gradient: string;
  created_at: string;
  playlists?: Playlist[];
}

export interface CompleteMood extends Mood {
  playlists: Playlist[];
}

export interface AIRecommendation {
  title: string;
  artist: string;
  duration: string;
  reason: string;
}

export interface AIRecommendationResponse {
  mood: Mood;
  recommendations: AIRecommendation[];
  generated_at: string;
}

export interface MoodAnalysis {
  primaryMood: string;
  energyLevel: number;
  musicalCharacteristics: string[];
  suggestedGenres: string[];
  description: string;
}

export interface MoodAnalysisResponse {
  emoji: string;
  analysis: MoodAnalysis;
  generated_at: string;
}

export interface PlaylistNamesResponse {
  mood: Mood;
  playlistNames: string[];
  generated_at: string;
}

export interface CustomEmojiPlaylist {
  emoji: string;
  mood: string;
  playlistName: string;
  songs: AIRecommendation[];
}

export interface CustomEmojiResponse {
  emoji: string;
  playlist: CustomEmojiPlaylist;
  generated_at: string;
}

export interface GitHubSaveResponse {
  success: boolean;
  message?: string;
  githubUrl?: string;
  filename?: string;
  error?: string;
}

// API functions
export const api = {
  // Get all moods
  async getMoods(): Promise<Mood[]> {
    const response = await fetch(`${API_BASE_URL}/moods`);
    if (!response.ok) {
      throw new Error('Failed to fetch moods');
    }
    return response.json();
  },

  // Get playlists for a specific mood
  async getMoodPlaylists(moodId: number): Promise<Playlist[]> {
    const response = await fetch(`${API_BASE_URL}/moods/${moodId}/playlists`);
    if (!response.ok) {
      throw new Error('Failed to fetch playlists');
    }
    return response.json();
  },

  // Get songs for a specific playlist
  async getPlaylistSongs(playlistId: number): Promise<Song[]> {
    const response = await fetch(`${API_BASE_URL}/playlists/${playlistId}/songs`);
    if (!response.ok) {
      throw new Error('Failed to fetch songs');
    }
    return response.json();
  },

  // Get complete mood data with playlists and songs
  async getCompleteMood(moodId: number): Promise<CompleteMood> {
    const response = await fetch(`${API_BASE_URL}/moods/${moodId}/complete`);
    if (!response.ok) {
      throw new Error('Failed to fetch complete mood data');
    }
    return response.json();
  },

  // AI-Powered API functions

  // Generate AI music recommendations
  async generateAIRecommendations(moodId: number, userContext: string = ''): Promise<AIRecommendationResponse> {
    const response = await fetch(`${API_BASE_URL}/ai/recommendations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ moodId, userContext }),
    });
    if (!response.ok) {
      throw new Error('Failed to generate AI recommendations');
    }
    return response.json();
  },

  // Generate custom emoji playlist
  async generateCustomEmojiPlaylist(emoji: string, userContext: string = ''): Promise<CustomEmojiResponse> {
    const response = await fetch(`${API_BASE_URL}/ai/custom-emoji-playlist`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ emoji, userContext }),
    });
    if (!response.ok) {
      throw new Error('Failed to generate custom emoji playlist');
    }
    return response.json();
  },

  // Save custom emoji playlist to GitHub
  async saveCustomPlaylistToGitHub(emoji: string, userContext: string, playlistName: string, songs: AIRecommendation[]): Promise<GitHubSaveResponse> {
    const response = await fetch(`${API_BASE_URL}/ai/save-to-github`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ emoji, userContext, playlistName, songs }),
    });
    if (!response.ok) {
      throw new Error('Failed to save to GitHub');
    }
    return response.json();
  },

  // Get all custom emoji playlists
  async getCustomEmojiPlaylists(): Promise<CustomEmojiPlaylist[]> {
    const response = await fetch(`${API_BASE_URL}/ai/custom-playlists`);
    if (!response.ok) {
      throw new Error('Failed to fetch custom playlists');
    }
    return response.json();
  },

  // Get GitHub status
  async getGitHubStatus(): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/github/status`);
    if (!response.ok) {
      throw new Error('Failed to get GitHub status');
    }
    return response.json();
  },

  // Generate AI playlist names
  async generatePlaylistNames(moodId: number, count: number = 4): Promise<PlaylistNamesResponse> {
    const response = await fetch(`${API_BASE_URL}/ai/playlist-names`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ moodId, count }),
    });
    if (!response.ok) {
      throw new Error('Failed to generate playlist names');
    }
    return response.json();
  },

  // Analyze mood with AI
  async analyzeMood(emoji: string, userDescription: string = ''): Promise<MoodAnalysisResponse> {
    const response = await fetch(`${API_BASE_URL}/ai/analyze-mood`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ emoji, userDescription }),
    });
    if (!response.ok) {
      throw new Error('Failed to analyze mood');
    }
    return response.json();
  },

  // Get AI recommendation history
  async getAIRecommendationHistory(): Promise<any[]> {
    const response = await fetch(`${API_BASE_URL}/ai/recommendations/history`);
    if (!response.ok) {
      throw new Error('Failed to fetch recommendation history');
    }
    return response.json();
  },

  // Health check
  async healthCheck(): Promise<{ status: string; timestamp: string; gemini_available: boolean }> {
    const response = await fetch(`${API_BASE_URL}/health`);
    if (!response.ok) {
      throw new Error('Health check failed');
    }
    return response.json();
  }
};
