import { useState } from "react";
import { Card } from "@/components/ui/card";
import { useMoods, useCompleteMood } from "@/hooks/useMoods";
import { AIRecommendations } from "@/components/AIRecommendations";
import { type CompleteMood, type Playlist, type Song, type Mood } from "@/lib/api";

export const MoodSelector = () => {
  const [selectedMoodId, setSelectedMoodId] = useState<number | null>(null);
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
  const [userCode, setUserCode] = useState<string>('');
  const [randomSongs, setRandomSongs] = useState<Song[] | null>(null);
  const [aiSuggestions, setAiSuggestions] = useState<any[] | null>(null);
  const [showAIRecommendations, setShowAIRecommendations] = useState(false);

  const { data: moods, isLoading: moodsLoading, error: moodsError } = useMoods();
  const { data: completeMood, isLoading: moodLoading } = useCompleteMood(selectedMoodId || 0);

  const selectedMood = moods?.find(mood => mood.id === selectedMoodId);

  const fetchRandomSongs = async (moodId: number) => {
    try {
      const params = new URLSearchParams();
      if (userCode) params.set('context', userCode);
      params.set('count', '12');
      params.set('includeAI', 'true');

      const res = await fetch(`/api/moods/${moodId}/songs-random?${params.toString()}`);
      if (!res.ok) throw new Error('Failed to fetch songs');
      const data = await res.json();
      setRandomSongs(data.songs || []);
      if (data.ai) setAiSuggestions(data.ai);
      setSelectedPlaylist(null);
    } catch (err) {
      console.error('Error fetching random songs:', err);
    }
  };

  if (moodsLoading) {
    return (
      <div className="w-full max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold">How are you feeling?</h2>
          <p className="text-muted-foreground text-lg">Loading moods...</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="p-6 animate-pulse">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto"></div>
                <div className="h-6 bg-gray-300 rounded"></div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (moodsError) {
    return (
      <div className="w-full max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold">How are you feeling?</h2>
          <p className="text-muted-foreground text-lg text-red-500">
            Error loading moods. Please try again later.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold">How are you feeling?</h2>
        <p className="text-muted-foreground text-lg">Pick an emoji and discover music that matches your mood</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {moods?.map((mood) => (
          <Card
            key={mood.id}
            className={`p-6 cursor-pointer transition-all duration-300 hover:scale-105 border-2 ${
              selectedMoodId === mood.id 
                ? "border-primary shadow-lg shadow-primary/20" 
                : "border-border hover:border-primary/50"
            }`}
            onClick={() => {
              setSelectedMoodId(mood.id);
              setSelectedPlaylist(null);
              setShowAIRecommendations(false);
              fetchRandomSongs(mood.id);
            }}
          >
            <div className="text-center space-y-3">
              <div className="text-6xl">{mood.emoji}</div>
              <h3 className="font-semibold text-lg">{mood.name}</h3>
            </div>
          </Card>
        ))}
      </div>

      {/* Input table for user code/context */}
      <div className="mt-6">
        <label className="block text-sm font-medium">Enter a code or context (optional)</label>
        <div className="mt-2 flex space-x-2">
          <input
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
            placeholder="e.g. '80s synthpop, rainy day'"
            className="flex-1 input input-bordered"
          />
          <button
            className="btn"
            onClick={() => {
              if (selectedMoodId) fetchRandomSongs(selectedMoodId);
            }}
          >
            Refresh
          </button>
        </div>
      </div>

      {selectedMoodId && completeMood && (
        <div className="space-y-6">
          <Card className="p-6 animate-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-4">
              <div className="text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${completeMood.gradient} mb-4`}>
                  <span className="text-2xl">{completeMood.emoji}</span>
                </div>
                <h3 className="text-2xl font-bold">Perfect for your {completeMood.name.toLowerCase()} mood!</h3>
                <p className="text-muted-foreground">Here are some curated playlists just for you:</p>
              </div>

              {moodLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="flex items-center space-x-3 p-4 rounded-lg bg-secondary/50 animate-pulse">
                      <div className="w-12 h-12 bg-gray-300 rounded-md"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-gray-300 rounded mb-2"></div>
                        <div className="h-3 bg-gray-300 rounded w-2/3"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  {completeMood.playlists?.map((playlist) => (
                    <div
                      key={playlist.id}
                      className="flex items-center space-x-3 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer group"
                      onClick={() => setSelectedPlaylist(playlist)}
                    >
                      <div className={`w-12 h-12 rounded-md ${completeMood.gradient} flex items-center justify-center shadow-md`}>
                        <span className="text-xl">{completeMood.emoji}</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium group-hover:text-primary transition-colors">{playlist.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {playlist.songs?.length || 0} songs
                        </p>
                      </div>
                      <div className="text-muted-foreground group-hover:text-primary transition-colors">
                        
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* AI Suggestions block */}
              {aiSuggestions && aiSuggestions.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-lg font-semibold mb-3">AI Suggestions</h4>
                  <div className="space-y-2">
                    {aiSuggestions.map((sug: any, idx: number) => (
                      <div key={idx} className="p-3 rounded-lg bg-accent/10">
                        <div className="font-medium">{sug.title} — {sug.artist}</div>
                        <div className="text-sm text-muted-foreground">{sug.reason || ''}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(randomSongs && randomSongs.length > 0) ? (
                <div className="mt-8 animate-in slide-in-from-bottom-4 duration-500">
                  <h4 className="text-lg font-semibold mb-4 text-center">Songs for {completeMood.name}</h4>
                  <div className="space-y-3">
                    {randomSongs.map((song) => (
                      <div
                        key={song.id || `${song.title}-${song.artist}`}
                        className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/60 transition-colors cursor-pointer group"
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 rounded-md ${completeMood.gradient} flex items-center justify-center text-sm shadow-sm`}>
                            
                          </div>
                          <div>
                            <h5 className="font-medium group-hover:text-primary transition-colors">{song.title}</h5>
                            <p className="text-sm text-muted-foreground">{song.artist}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-sm text-muted-foreground">{song.duration}</span>
                          <div className="text-muted-foreground group-hover:text-primary transition-colors">
                            
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                selectedPlaylist && selectedPlaylist.songs && selectedPlaylist.songs.length > 0 && (
                  <div className="mt-8 animate-in slide-in-from-bottom-4 duration-500">
                    <h4 className="text-lg font-semibold mb-4 text-center">Songs from "{selectedPlaylist.name}"</h4>
                    <div className="space-y-3">
                      {selectedPlaylist.songs.map((song) => (
                        <div
                          key={song.id}
                          className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/60 transition-colors cursor-pointer group"
                        >
                          <div className="flex items-center space-x-3">
                            <div className={`w-10 h-10 rounded-md ${completeMood.gradient} flex items-center justify-center text-sm shadow-sm`}>
                              
                            </div>
                            <div>
                              <h5 className="font-medium group-hover:text-primary transition-colors">{song.title}</h5>
                              <p className="text-sm text-muted-foreground">{song.artist}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <span className="text-sm text-muted-foreground">{song.duration}</span>
                            <div className="text-muted-foreground group-hover:text-primary transition-colors">
                              
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              )}
            </div>
          </Card>

          {/* AI Recommendations Section */}
          <AIRecommendations 
            selectedMood={selectedMood || null}
            onRecommendationsGenerated={(recommendations) => {
              console.log('AI Recommendations:', recommendations);
            }}
          />
        </div>
      )}
    </div>
  );
};

export default MoodSelector;
