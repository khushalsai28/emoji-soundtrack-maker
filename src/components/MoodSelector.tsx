import { useState } from "react";
import { Card } from "@/components/ui/card";

interface Mood {
  emoji: string;
  name: string;
  gradient: string;
  playlists: string[];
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
    ]
  }
];

export const MoodSelector = () => {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);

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
            onClick={() => setSelectedMood(mood)}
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
          </div>
        </Card>
      )}
    </div>
  );
};