import { useState } from "react";
import { Card } from "@/components/ui/card";

interface Song {
  title: string;
  artist: string;
  duration: string;
}

interface Mood {
  emoji: string;
  name: string;
  gradient: string;
  playlists: string[];
  songs: Song[];
}

const moods: Mood[] = [
  {
    emoji: "🌞",
    name: "Happy",
    gradient: "bg-gradient-happy",
    playlists: [
      "Happy Hits 2024",
      "Feel Good Pop",
      "Sunshine Vibes",
      "Good Mood Music"
    ],
    songs: [
      { title: "Good 4 U", artist: "Olivia Rodrigo", duration: "2:58" },
      { title: "Blinding Lights", artist: "The Weeknd", duration: "3:20" },
      { title: "Levitating", artist: "Dua Lipa", duration: "3:23" },
      { title: "As It Was", artist: "Harry Styles", duration: "2:47" },
      { title: "Heat Waves", artist: "Glass Animals", duration: "3:58" }
    ]
  },
  {
    emoji: "🔥",
    name: "Energetic",
    gradient: "bg-gradient-energetic", 
    playlists: [
      "Workout Bangers",
      "High Energy EDM",
      "Pump Up Hits",
      "Adrenaline Rush"
    ],
    songs: [
      { title: "Till I Collapse", artist: "Eminem", duration: "4:57" },
      { title: "Titanium", artist: "David Guetta ft. Sia", duration: "4:05" },
      { title: "Stronger", artist: "Kanye West", duration: "5:12" },
      { title: "Pump It", artist: "Black Eyed Peas", duration: "3:33" },
      { title: "Thunder", artist: "Imagine Dragons", duration: "3:07" }
    ]
  },
  {
    emoji: "🌊",
    name: "Chill",
    gradient: "bg-gradient-chill",
    playlists: [
      "Chill Vibes",
      "Lo-Fi Study Beats",
      "Relaxing Indie",
      "Peaceful Moments"
    ],
    songs: [
      { title: "Lovely", artist: "Billie Eilish & Khalid", duration: "3:20" },
      { title: "Weightless", artist: "Marconi Union", duration: "8:08" },
      { title: "Rivers and Roads", artist: "The Head and the Heart", duration: "4:36" },
      { title: "Holocene", artist: "Bon Iver", duration: "5:36" },
      { title: "Mad World", artist: "Gary Jules", duration: "3:07" }
    ]
  },
  {
    emoji: "😔",
    name: "Sad",
    gradient: "bg-gradient-sad",
    playlists: [
      "Sad Songs",
      "Melancholy Indie",
      "Heartbreak Anthems",
      "Emotional Ballads"
    ],
    songs: [
      { title: "Someone You Loved", artist: "Lewis Capaldi", duration: "3:02" },
      { title: "Hurt", artist: "Johnny Cash", duration: "3:38" },
      { title: "Mad World", artist: "Tears for Fears", duration: "3:30" },
      { title: "Black", artist: "Pearl Jam", duration: "5:43" },
      { title: "Breathe Me", artist: "Sia", duration: "4:30" }
    ]
  },
  {
    emoji: "💕",
    name: "Romantic",
    gradient: "bg-gradient-romantic",
    playlists: [
      "Love Songs",
      "Romantic Classics",
      "Date Night Vibes",
      "Sweet Serenades"
    ],
    songs: [
      { title: "Perfect", artist: "Ed Sheeran", duration: "4:23" },
      { title: "All of Me", artist: "John Legend", duration: "4:29" },
      { title: "Thinking Out Loud", artist: "Ed Sheeran", duration: "4:41" },
      { title: "A Thousand Years", artist: "Christina Perri", duration: "4:45" },
      { title: "At Last", artist: "Etta James", duration: "3:01" }
    ]
  },
  {
    emoji: "🎯",
    name: "Focus",
    gradient: "bg-gradient-focus",
    playlists: [
      "Deep Focus",
      "Study Music",
      "Concentration Playlist",
      "Productive Vibes"
    ],
    songs: [
      { title: "Weightless", artist: "Marconi Union", duration: "8:08" },
      { title: "Clair de Lune", artist: "Claude Debussy", duration: "4:42" },
      { title: "River Flows In You", artist: "Yiruma", duration: "3:19" },
      { title: "Gymnopédie No. 1", artist: "Erik Satie", duration: "5:38" },
      { title: "The Blue Notebooks", artist: "Max Richter", duration: "3:34" }
    ]
  }
];

export const MoodSelector = () => {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [selectedPlaylist, setSelectedPlaylist] = useState<string | null>(null);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold">How are you feeling?</h2>
        <p className="text-muted-foreground text-lg">Pick an emoji and discover music that matches your mood</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {moods.map((mood) => (
          <Card
            key={mood.name}
            className={`p-6 cursor-pointer transition-all duration-300 hover:scale-105 border-2 ${
              selectedMood?.name === mood.name 
                ? "border-primary shadow-lg shadow-primary/20" 
                : "border-border hover:border-primary/50"
            }`}
            onClick={() => {
              setSelectedMood(mood);
              setSelectedPlaylist(null);
            }}
          >
            <div className="text-center space-y-3">
              <div className="text-6xl">{mood.emoji}</div>
              <h3 className="font-semibold text-lg">{mood.name}</h3>
            </div>
          </Card>
        ))}
      </div>

      {selectedMood && (
        <Card className="p-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="space-y-4">
            <div className="text-center">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${selectedMood.gradient} mb-4`}>
                <span className="text-2xl">{selectedMood.emoji}</span>
              </div>
              <h3 className="text-2xl font-bold">Perfect for your {selectedMood.name.toLowerCase()} mood!</h3>
              <p className="text-muted-foreground">Here are some curated playlists just for you:</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              {selectedMood.playlists.map((playlist, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer group"
                  onClick={() => setSelectedPlaylist(playlist)}
                >
                  <div className={`w-12 h-12 rounded-md ${selectedMood.gradient} flex items-center justify-center shadow-md`}>
                    <span className="text-xl">{selectedMood.emoji}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium group-hover:text-primary transition-colors">{playlist}</h4>
                    <p className="text-sm text-muted-foreground">Curated playlist</p>
                  </div>
                  <div className="text-muted-foreground group-hover:text-primary transition-colors">
                    →
                  </div>
                </div>
              ))}
            </div>

            {selectedPlaylist && (
              <div className="mt-8 animate-in slide-in-from-bottom-4 duration-500">
                <h4 className="text-lg font-semibold mb-4 text-center">Songs from "{selectedPlaylist}"</h4>
                <div className="space-y-3">
                  {selectedMood.songs.map((song, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/60 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-md ${selectedMood.gradient} flex items-center justify-center text-sm shadow-sm`}>
                          ♪
                        </div>
                        <div>
                          <h5 className="font-medium group-hover:text-primary transition-colors">{song.title}</h5>
                          <p className="text-sm text-muted-foreground">{song.artist}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="text-sm text-muted-foreground">{song.duration}</span>
                        <div className="text-muted-foreground group-hover:text-primary transition-colors">
                          ▶
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
};