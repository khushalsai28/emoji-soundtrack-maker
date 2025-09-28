import { api, type CustomEmojiPlaylist, type AIRecommendation } from '@/lib/api';

export interface AgentState {
  currentMood: string | null;
  userPreferences: UserPreferences;
  playlistHistory: PlaylistHistory[];
  activeTasks: AgentTask[];
  learningData: LearningData;
}

export interface UserPreferences {
  favoriteGenres: string[];
  preferredArtists: string[];
  energyLevel: number;
  moodPatterns: Record<string, number>;
  timeOfDay: string;
  activityContext: string;
}

export interface PlaylistHistory {
  id: string;
  emoji: string;
  playlistName: string;
  songs: AIRecommendation[];
  timestamp: Date;
  userRating: number | null;
  context: string;
  success: boolean;
}

export interface AgentTask {
  id: string;
  type: 'generate_playlist' | 'analyze_mood' | 'learn_preferences' | 'optimize_recommendations';
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  priority: number;
  data: any;
  result?: any;
  createdAt: Date;
  completedAt?: Date;
}

export interface LearningData {
  successfulPatterns: Record<string, number>;
  failedPatterns: Record<string, number>;
  userFeedback: Record<string, number>;
  contextualInsights: Record<string, any>;
}

export class PlaylistAgent {
  private state: AgentState;
  private isActive: boolean = false;
  private taskQueue: AgentTask[] = [];
  private learningEnabled: boolean = true;

  constructor() {
    this.state = {
      currentMood: null,
      userPreferences: {
        favoriteGenres: [],
        preferredArtists: [],
        energyLevel: 5,
        moodPatterns: {},
        timeOfDay: 'any',
        activityContext: 'general'
      },
      playlistHistory: [],
      activeTasks: [],
      learningData: {
        successfulPatterns: {},
        failedPatterns: {},
        userFeedback: {},
        contextualInsights: {}
      }
    };
  }

  // Start the agent
  async start(): Promise<void> {
    this.isActive = true;
    console.log(' Playlist Agent started');
    await this.loadUserData();
    this.startTaskProcessor();
  }

  // Stop the agent
  async stop(): Promise<void> {
    this.isActive = false;
    console.log(' Playlist Agent stopped');
    await this.saveUserData();
  }

  // Generate intelligent playlist based on context
  async generateIntelligentPlaylist(emoji: string, context: string = ''): Promise<CustomEmojiPlaylist> {
    const task: AgentTask = {
      id: this.generateTaskId(),
      type: 'generate_playlist',
      status: 'in_progress',
      priority: 1,
      data: { emoji, context },
      createdAt: new Date()
    };

    this.addTask(task);

    try {
      // Analyze user context and preferences
      const enhancedContext = await this.enhanceContext(emoji, context);
      
      // Generate playlist using AI
      const response = await api.generateCustomEmojiPlaylist(emoji, enhancedContext);
      const playlist = response.playlist;

      // Apply learning-based optimizations
      const optimizedPlaylist = await this.optimizePlaylist(playlist);

      // Update learning data
      this.updateLearningData(emoji, context, optimizedPlaylist, true);

      // Save to history
      this.addToHistory(emoji, optimizedPlaylist, context);

      task.status = 'completed';
      task.result = optimizedPlaylist;
      task.completedAt = new Date();

      return optimizedPlaylist;
    } catch (error) {
      task.status = 'failed';
      task.result = error;
      this.updateLearningData(emoji, context, null, false);
      throw error;
    }
  }

  // Analyze mood with agent intelligence
  async analyzeMoodIntelligently(emoji: string, description: string = ''): Promise<any> {
    const task: AgentTask = {
      id: this.generateTaskId(),
      type: 'analyze_mood',
      status: 'in_progress',
      priority: 2,
      data: { emoji, description },
      createdAt: new Date()
    };

    this.addTask(task);

    try {
      // Get AI analysis
      const analysis = await api.analyzeMood(emoji, description);
      
      // Enhance with learning insights
      const enhancedAnalysis = this.enhanceAnalysis(analysis);
      
      // Update user preferences based on analysis
      this.updateUserPreferences(enhancedAnalysis);

      task.status = 'completed';
      task.result = enhancedAnalysis;
      task.completedAt = new Date();

      return enhancedAnalysis;
    } catch (error) {
      task.status = 'failed';
      task.result = error;
      throw error;
    }
  }

  // Learn from user feedback
  async learnFromFeedback(playlistId: string, rating: number, feedback: string = ''): Promise<void> {
    const task: AgentTask = {
      id: this.generateTaskId(),
      type: 'learn_preferences',
      status: 'in_progress',
      priority: 3,
      data: { playlistId, rating, feedback },
      createdAt: new Date()
    };

    this.addTask(task);

    try {
      // Find playlist in history
      const playlist = this.state.playlistHistory.find(p => p.id === playlistId);
      if (!playlist) {
        throw new Error('Playlist not found');
      }

      // Update playlist rating
      playlist.userRating = rating;

      // Learn from feedback
      this.processFeedback(playlist, rating, feedback);

      // Update learning data
      this.state.learningData.userFeedback[playlistId] = rating;

      task.status = 'completed';
      task.completedAt = new Date();
    } catch (error) {
      task.status = 'failed';
      task.result = error;
      throw error;
    }
  }

  // Get personalized recommendations
  async getPersonalizedRecommendations(): Promise<CustomEmojiPlaylist[]> {
    const task: AgentTask = {
      id: this.generateTaskId(),
      type: 'optimize_recommendations',
      status: 'in_progress',
      priority: 2,
      data: {},
      createdAt: new Date()
    };

    this.addTask(task);

    try {
      // Analyze user patterns
      const patterns = this.analyzeUserPatterns();
      
      // Generate recommendations based on patterns
      const recommendations = await this.generateRecommendationsFromPatterns(patterns);

      task.status = 'completed';
      task.result = recommendations;
      task.completedAt = new Date();

      return recommendations;
    } catch (error) {
      task.status = 'failed';
      task.result = error;
      throw error;
    }
  }

  // Private helper methods
  private async enhanceContext(emoji: string, context: string): Promise<string> {
    const timeOfDay = this.getTimeOfDay();
    const activityContext = this.state.userPreferences.activityContext;
    const energyLevel = this.state.userPreferences.energyLevel;
    
    return `${context} [Time: ${timeOfDay}, Activity: ${activityContext}, Energy: ${energyLevel}/10, Preferences: ${this.state.userPreferences.favoriteGenres.join(', ')}]`;
  }

  private async optimizePlaylist(playlist: CustomEmojiPlaylist): Promise<CustomEmojiPlaylist> {
    // Apply learning-based optimizations
    const optimizedSongs = playlist.songs.map(song => {
      // Check if this type of song has been successful before
      const successRate = this.getSongSuccessRate(song.artist, song.title);
      
      return {
        ...song,
        confidence: successRate,
        personalized: successRate > 0.7
      };
    });

    return {
      ...playlist,
      songs: optimizedSongs
    };
  }

  private enhanceAnalysis(analysis: any): any {
    // Add agent insights to the analysis
    const userPatterns = this.analyzeUserPatterns();
    
    return {
      ...analysis,
      agentInsights: {
        confidence: this.calculateConfidence(analysis),
        personalized: true,
        userPatterns,
        recommendations: this.generateInsightRecommendations(analysis, userPatterns)
      }
    };
  }

  private updateUserPreferences(analysis: any): void {
    // Update preferences based on mood analysis
    if (analysis.analysis.suggestedGenres) {
      analysis.analysis.suggestedGenres.forEach((genre: string) => {
        if (!this.state.userPreferences.favoriteGenres.includes(genre)) {
          this.state.userPreferences.favoriteGenres.push(genre);
        }
      });
    }

    this.state.userPreferences.energyLevel = analysis.analysis.energyLevel;
  }

  private processFeedback(playlist: PlaylistHistory, rating: number, feedback: string): void {
    // Learn from user feedback
    const key = `${playlist.emoji}-${playlist.context}`;
    
    if (rating >= 4) {
      this.state.learningData.successfulPatterns[key] = (this.state.learningData.successfulPatterns[key] || 0) + 1;
    } else {
      this.state.learningData.failedPatterns[key] = (this.state.learningData.failedPatterns[key] || 0) + 1;
    }

    // Extract insights from feedback text
    if (feedback) {
      this.extractInsightsFromFeedback(feedback);
    }
  }

  private analyzeUserPatterns(): any {
    const patterns = {
      preferredEmojis: {} as Record<string, number>,
      preferredContexts: {} as Record<string, number>,
      preferredTimes: {} as Record<string, number>,
      successfulSongs: {} as Record<string, number>
    };

    this.state.playlistHistory.forEach(playlist => {
      if (playlist.userRating && playlist.userRating >= 4) {
        patterns.preferredEmojis[playlist.emoji] = (patterns.preferredEmojis[playlist.emoji] || 0) + 1;
        patterns.preferredContexts[playlist.context] = (patterns.preferredContexts[playlist.context] || 0) + 1;
        
        playlist.songs.forEach(song => {
          const key = `${song.artist}-${song.title}`;
          patterns.successfulSongs[key] = (patterns.successfulSongs[key] || 0) + 1;
        });
      }
    });

    return patterns;
  }

  private async generateRecommendationsFromPatterns(patterns: any): Promise<CustomEmojiPlaylist[]> {
    // Generate recommendations based on learned patterns
    const recommendations: CustomEmojiPlaylist[] = [];
    
    // Find most successful emoji
    const topEmoji = Object.keys(patterns.preferredEmojis)
      .sort((a, b) => patterns.preferredEmojis[b] - patterns.preferredEmojis[a])[0];
    
    if (topEmoji) {
      const context = Object.keys(patterns.preferredContexts)
        .sort((a, b) => patterns.preferredContexts[b] - patterns.preferredContexts[a])[0] || '';
      
      const playlist = await this.generateIntelligentPlaylist(topEmoji, context);
      recommendations.push(playlist);
    }

    return recommendations;
  }

  private getSongSuccessRate(artist: string, title: string): number {
    const key = `${artist}-${title}`;
    const successful = this.state.learningData.successfulPatterns[key] || 0;
    const failed = this.state.learningData.failedPatterns[key] || 0;
    const total = successful + failed;
    
    return total > 0 ? successful / total : 0.5;
  }

  private calculateConfidence(analysis: any): number {
    // Calculate confidence based on learning data
    const baseConfidence = 0.7;
    const learningBonus = Object.keys(this.state.learningData.successfulPatterns).length * 0.01;
    return Math.min(baseConfidence + learningBonus, 0.95);
  }

  private generateInsightRecommendations(analysis: any, patterns: any): string[] {
    const recommendations = [];
    
    if (patterns.preferredEmojis[analysis.emoji]) {
      recommendations.push(`You've enjoyed ${analysis.emoji} playlists before!`);
    }
    
    if (analysis.analysis.energyLevel > 7) {
      recommendations.push('High energy detected - consider workout or party playlists');
    } else if (analysis.analysis.energyLevel < 4) {
      recommendations.push('Low energy detected - consider chill or relaxing playlists');
    }

    return recommendations;
  }

  private extractInsightsFromFeedback(feedback: string): void {
    // Simple keyword extraction for learning
    const keywords = feedback.toLowerCase().split(' ');
    keywords.forEach(keyword => {
      if (keyword.length > 3) {
        this.state.learningData.contextualInsights[keyword] = 
          (this.state.learningData.contextualInsights[keyword] || 0) + 1;
      }
    });
  }

  private getTimeOfDay(): string {
    const hour = new Date().getHours();
    if (hour < 6) return 'night';
    if (hour < 12) return 'morning';
    if (hour < 18) return 'afternoon';
    return 'evening';
  }

  private addTask(task: AgentTask): void {
    this.state.activeTasks.push(task);
    this.taskQueue.push(task);
  }

  private addToHistory(emoji: string, playlist: CustomEmojiPlaylist, context: string): void {
    const historyItem: PlaylistHistory = {
      id: this.generateTaskId(),
      emoji,
      playlistName: playlist.playlistName,
      songs: playlist.songs,
      timestamp: new Date(),
      userRating: null,
      context,
      success: true
    };
    
    this.state.playlistHistory.push(historyItem);
  }

  private generateTaskId(): string {
    return `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private startTaskProcessor(): void {
    setInterval(() => {
      if (this.isActive && this.taskQueue.length > 0) {
        const task = this.taskQueue.shift();
        if (task) {
          this.processTask(task);
        }
      }
    }, 1000);
  }

  private async processTask(task: AgentTask): Promise<void> {
    // Process background tasks
    console.log(` Processing task: ${task.type}`);
  }

  private async loadUserData(): Promise<void> {
    // Load user data from localStorage or API
    try {
      const saved = localStorage.getItem('playlistAgentState');
      if (saved) {
        const parsed = JSON.parse(saved);
        this.state = { ...this.state, ...parsed };
      }
    } catch (error) {
      console.warn('Failed to load user data:', error);
    }
  }

  private async saveUserData(): Promise<void> {
    // Save user data to localStorage
    try {
      localStorage.setItem('playlistAgentState', JSON.stringify(this.state));
    } catch (error) {
      console.warn('Failed to save user data:', error);
    }
  }

  // Getters for external access
  getState(): AgentState {
    return { ...this.state };
  }

  getActiveTasks(): AgentTask[] {
    return [...this.state.activeTasks];
  }

  getPlaylistHistory(): PlaylistHistory[] {
    return [...this.state.playlistHistory];
  }

  getUserPreferences(): UserPreferences {
    return { ...this.state.userPreferences };
  }
}

// Export singleton instance
export const playlistAgent = new PlaylistAgent();
