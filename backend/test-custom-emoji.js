// Test script for custom emoji playlist functionality
const testCustomEmojiPlaylist = async () => {
  const baseUrl = 'http://localhost:3001/api';
  
  try {
    console.log(' Testing Custom Emoji Playlist Generation...\n');
    
    // Test health check
    console.log('1. Testing health check...');
    const healthResponse = await fetch(`${baseUrl}/health`);
    const healthData = await healthResponse.json();
    console.log(' Health check:', healthData);
    
    if (!healthData.gemini_available) {
      console.log(' Gemini AI is not available. Check your API key.');
      return;
    }
    
    // Test custom emoji playlist generation
    console.log('\n2. Testing custom emoji playlist generation...');
    const testEmojis = ['', '', '', '', ''];
    
    for (const emoji of testEmojis) {
      console.log(`\n   Testing emoji: ${emoji}`);
      
      const playlistResponse = await fetch(`${baseUrl}/ai/custom-emoji-playlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          emoji: emoji, 
          userContext: `Testing ${emoji} emoji playlist generation` 
        })
      });
      
      if (playlistResponse.ok) {
        const playlist = await playlistResponse.json();
        console.log(`    Generated playlist: "${playlist.playlist.playlistName}"`);
        console.log(`    Mood: ${playlist.playlist.mood}`);
        console.log(`    Songs: ${playlist.playlist.songs.length} songs`);
        console.log(`    First song: ${playlist.playlist.songs[0]?.title} by ${playlist.playlist.songs[0]?.artist}`);
      } else {
        console.log(`    Failed to generate playlist for ${emoji}:`, playlistResponse.status);
      }
    }
    
    // Test GitHub status
    console.log('\n3. Testing GitHub status...');
    const githubStatusResponse = await fetch(`${baseUrl}/github/status`);
    if (githubStatusResponse.ok) {
      const githubStatus = await githubStatusResponse.json();
      console.log(' GitHub status:', githubStatus);
    } else {
      console.log(' Failed to get GitHub status:', githubStatusResponse.status);
    }
    
    // Test saving to GitHub (if repository is configured)
    console.log('\n4. Testing save to GitHub...');
    const testPlaylist = {
      emoji: '',
      userContext: 'Test playlist for GitHub integration',
      playlistName: 'Test Playlist',
      songs: [
        { title: 'Test Song 1', artist: 'Test Artist 1', duration: '3:30', reason: 'Test reason' },
        { title: 'Test Song 2', artist: 'Test Artist 2', duration: '3:45', reason: 'Test reason' }
      ]
    };
    
    const saveResponse = await fetch(`${baseUrl}/ai/save-to-github`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testPlaylist)
    });
    
    if (saveResponse.ok) {
      const saveResult = await saveResponse.json();
      if (saveResult.success) {
        console.log(' Successfully saved to GitHub!');
        console.log(`   GitHub URL: ${saveResult.githubUrl}`);
        console.log(`   Filename: ${saveResult.filename}`);
      } else {
        console.log('  Save to GitHub failed:', saveResult.error);
        console.log('   This is normal if the repository is not configured for GitHub integration');
      }
    } else {
      console.log(' Failed to save to GitHub:', saveResponse.status);
    }
    
    // Test getting custom playlists
    console.log('\n5. Testing get custom playlists...');
    const playlistsResponse = await fetch(`${baseUrl}/ai/custom-playlists`);
    if (playlistsResponse.ok) {
      const playlists = await playlistsResponse.json();
      console.log(` Found ${playlists.length} custom playlists`);
      playlists.forEach((playlist, index) => {
        console.log(`   ${index + 1}. ${playlist.emoji} - ${playlist.playlist_name} (${playlist.mood})`);
      });
    } else {
      console.log(' Failed to get custom playlists:', playlistsResponse.status);
    }
    
    console.log('\n Custom emoji playlist tests completed!');
    console.log('\nYou can now:');
    console.log('- Start the backend: cd backend && npm run dev');
    console.log('- Start the frontend: npm run dev');
    console.log('- Visit: http://localhost:5173');
    console.log('- Click on "Custom Emoji" tab to test the new feature!');
    
  } catch (error) {
    console.error(' Test failed:', error.message);
    console.log('\nMake sure:');
    console.log('1. The backend server is running (cd backend && npm run dev)');
    console.log('2. The database is initialized (cd backend && npm run init-db)');
    console.log('3. Your Gemini API key is correctly set in backend/.env');
  }
};

// Run the test
testCustomEmojiPlaylist();
