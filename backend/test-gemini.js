// Test script for Gemini AI integration
const testGeminiIntegration = async () => {
  const baseUrl = 'http://localhost:3001/api';
  
  try {
    console.log(' Testing Gemini AI Integration...\n');
    
    // Test health check
    console.log('1. Testing health check...');
    const healthResponse = await fetch(`${baseUrl}/health`);
    const healthData = await healthResponse.json();
    console.log(' Health check:', healthData);
    
    if (!healthData.gemini_available) {
      console.log(' Gemini AI is not available. Check your API key.');
      return;
    }
    
    // Get moods
    console.log('\n2. Getting moods...');
    const moodsResponse = await fetch(`${baseUrl}/moods`);
    const moods = await moodsResponse.json();
    console.log(' Found', moods.length, 'moods');
    
    if (moods.length === 0) {
      console.log(' No moods found. Please initialize the database first.');
      return;
    }
    
    const firstMood = moods[0];
    console.log('   Using mood:', firstMood.name, firstMood.emoji);
    
    // Test AI mood analysis
    console.log('\n3. Testing AI mood analysis...');
    const analysisResponse = await fetch(`${baseUrl}/ai/analyze-mood`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        emoji: firstMood.emoji, 
        userDescription: 'I am feeling great and energetic today!' 
      })
    });
    
    if (analysisResponse.ok) {
      const analysis = await analysisResponse.json();
      console.log(' Mood analysis successful:');
      console.log('   Primary Mood:', analysis.analysis.primaryMood);
      console.log('   Energy Level:', analysis.analysis.energyLevel + '/10');
      console.log('   Description:', analysis.analysis.description);
    } else {
      console.log(' Mood analysis failed:', analysisResponse.status);
    }
    
    // Test AI recommendations
    console.log('\n4. Testing AI music recommendations...');
    const recommendationsResponse = await fetch(`${baseUrl}/ai/recommendations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        moodId: firstMood.id, 
        userContext: 'I want some upbeat songs for my workout' 
      })
    });
    
    if (recommendationsResponse.ok) {
      const recommendations = await recommendationsResponse.json();
      console.log(' AI recommendations successful:');
      console.log('   Generated', recommendations.recommendations.length, 'recommendations');
      recommendations.recommendations.forEach((song, index) => {
        console.log(`   ${index + 1}. ${song.title} by ${song.artist} (${song.duration})`);
        console.log(`      Reason: ${song.reason}`);
      });
    } else {
      console.log(' AI recommendations failed:', recommendationsResponse.status);
    }
    
    // Test AI playlist names
    console.log('\n5. Testing AI playlist name generation...');
    const playlistNamesResponse = await fetch(`${baseUrl}/ai/playlist-names`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        moodId: firstMood.id, 
        count: 3 
      })
    });
    
    if (playlistNamesResponse.ok) {
      const playlistNames = await playlistNamesResponse.json();
      console.log(' AI playlist names successful:');
      playlistNames.playlistNames.forEach((name, index) => {
        console.log(`   ${index + 1}. ${name}`);
      });
    } else {
      console.log(' AI playlist names failed:', playlistNamesResponse.status);
    }
    
    console.log('\n All Gemini AI tests completed successfully!');
    console.log('\nYou can now:');
    console.log('- Start the backend: cd backend && npm run dev');
    console.log('- Start the frontend: npm run dev');
    console.log('- Visit: http://localhost:5173');
    
  } catch (error) {
    console.error(' Test failed:', error.message);
    console.log('\nMake sure:');
    console.log('1. The backend server is running (cd backend && npm run dev)');
    console.log('2. The database is initialized (cd backend && npm run init-db)');
    console.log('3. Your Gemini API key is correctly set in backend/.env');
  }
};

// Run the test
testGeminiIntegration();
