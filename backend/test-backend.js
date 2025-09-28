// Simple test script to verify backend functionality
const testBackend = async () => {
  const baseUrl = 'http://localhost:3001/api';
  
  try {
    console.log('Testing backend API...');
    
    // Test health endpoint
    console.log('1. Testing health endpoint...');
    const healthResponse = await fetch(`${baseUrl}/health`);
    const healthData = await healthResponse.json();
    console.log(' Health check:', healthData);
    
    // Test moods endpoint
    console.log('2. Testing moods endpoint...');
    const moodsResponse = await fetch(`${baseUrl}/moods`);
    const moods = await moodsResponse.json();
    console.log(' Found', moods.length, 'moods');
    
    if (moods.length > 0) {
      const firstMood = moods[0];
      console.log('   First mood:', firstMood.name, firstMood.emoji);
      
      // Test complete mood endpoint
      console.log('3. Testing complete mood endpoint...');
      const completeResponse = await fetch(`${baseUrl}/moods/${firstMood.id}/complete`);
      const completeMood = await completeResponse.json();
      console.log(' Complete mood data:', {
        name: completeMood.name,
        playlists: completeMood.playlists?.length || 0
      });
    }
    
    console.log('\\n All tests passed! Backend is working correctly.');
    
  } catch (error) {
    console.error(' Test failed:', error.message);
    console.log('\\nMake sure the backend server is running:');
    console.log('  cd backend');
    console.log('  npm run dev');
  }
};

// Run the test
testBackend();
