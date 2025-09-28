import { simpleGit } from 'simple-git';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class GitHubService {
  constructor() {
    this.git = simpleGit();
    this.playlistsDir = path.join(__dirname, '..', 'generated-playlists');
    this.ensurePlaylistsDir();
  }

  ensurePlaylistsDir() {
    if (!fs.existsSync(this.playlistsDir)) {
      fs.mkdirSync(this.playlistsDir, { recursive: true });
    }
  }

  // Generate a unique filename for the playlist
  generateFilename(emoji, timestamp) {
    const sanitizedEmoji = emoji.replace(/[^\w\s-]/g, '');
    const date = new Date(timestamp).toISOString().split('T')[0];
    const time = new Date(timestamp).toTimeString().split(' ')[0].replace(/:/g, '-');
    return `${sanitizedEmoji}-playlist-${date}-${time}.json`;
  }

  // Save playlist to file
  async savePlaylistToFile(playlistData) {
    const filename = this.generateFilename(playlistData.emoji, playlistData.timestamp);
    const filepath = path.join(this.playlistsDir, filename);
    
    const playlistContent = {
      emoji: playlistData.emoji,
      mood: playlistData.mood,
      playlistName: playlistData.playlistName,
      songs: playlistData.songs,
      generatedAt: playlistData.timestamp,
      userContext: playlistData.userContext || '',
      aiGenerated: true
    };

    fs.writeFileSync(filepath, JSON.stringify(playlistContent, null, 2));
    return { filename, filepath };
  }

  // Commit and push to GitHub
  async commitAndPushToGitHub(playlistData) {
    try {
      // Save playlist to file
      const { filename, filepath } = await this.savePlaylistToFile(playlistData);
      
      // Add file to git
      await this.git.add(filepath);
      
      // Commit with descriptive message
      const commitMessage = `Add ${playlistData.emoji} playlist: ${playlistData.playlistName}`;
      await this.git.commit(commitMessage);
      
      // Push to GitHub
      await this.git.push('origin', 'main');
      
      return {
        success: true,
        filename,
        commitMessage,
        githubUrl: `https://github.com/khush/emoji-soundtrack-maker/blob/main/generated-playlists/${filename}`
      };
    } catch (error) {
      console.error('GitHub commit/push error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Get all saved playlists
  async getAllPlaylists() {
    try {
      const files = fs.readdirSync(this.playlistsDir);
      const playlists = files
        .filter(file => file.endsWith('.json'))
        .map(file => {
          const filepath = path.join(this.playlistsDir, file);
          const content = JSON.parse(fs.readFileSync(filepath, 'utf8'));
          return {
            filename: file,
            ...content
          };
        })
        .sort((a, b) => new Date(b.generatedAt) - new Date(a.generatedAt));
      
      return playlists;
    } catch (error) {
      console.error('Error reading playlists:', error);
      return [];
    }
  }

  // Delete a playlist file
  async deletePlaylist(filename) {
    try {
      const filepath = path.join(this.playlistsDir, filename);
      if (fs.existsSync(filepath)) {
        fs.unlinkSync(filepath);
        await this.git.add(filepath);
        await this.git.commit(`Remove playlist: ${filename}`);
        await this.git.push('origin', 'main');
        return { success: true };
      }
      return { success: false, error: 'File not found' };
    } catch (error) {
      console.error('Error deleting playlist:', error);
      return { success: false, error: error.message };
    }
  }

  // Get GitHub repository status
  async getGitStatus() {
    try {
      const status = await this.git.status();
      const remotes = await this.git.getRemotes(true);
      return {
        isRepo: true,
        currentBranch: status.current,
        ahead: status.ahead,
        behind: status.behind,
        remotes: remotes.map(r => r.name),
        hasChanges: status.files.length > 0
      };
    } catch (error) {
      return {
        isRepo: false,
        error: error.message
      };
    }
  }
}

export default new GitHubService();
