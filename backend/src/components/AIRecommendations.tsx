import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useAIRecommendations, useAIPlaylistNames, useAIMoodAnalysis, useGeminiStatus } from '@/hooks/useAI';
import { type Mood } from '@/lib/api';
import { Loader2, Sparkles, Music, Brain, RefreshCw } from 'lucide-react';

interface AIRecommendationsProps {
  selectedMood: Mood | null;
  onRecommendationsGenerated?: (recommendations: any[]) => void;
}

export const AIRecommendations = ({ selectedMood, onRecommendationsGenerated }: AIRecommendationsProps) => {
  const [userContext, setUserContext] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [moodDescription, setMoodDescription] = useState('');

  const { data: geminiStatus } = useGeminiStatus();
  const aiRecommendations = useAIRecommendations();
  const aiPlaylistNames = useAIPlaylistNames();
  const aiMoodAnalysis = useAIMoodAnalysis();

  const handleGenerateRecommendations = () => {
    if (!selectedMood) return;
    
    aiRecommendations.mutate(
      { moodId: selectedMood.id, userContext },
      {
        onSuccess: (data) => {
          onRecommendationsGenerated?.(data.recommendations);
        },
      }
    );
  };

  const handleGeneratePlaylistNames = () => {
    if (!selectedMood) return;
    
    aiPlaylistNames.mutate({ moodId: selectedMood.id, count: 4 });
  };

  const handleAnalyzeMood = () => {
    if (!selectedMood) return;
    
    aiMoodAnalysis.mutate({
      emoji: selectedMood.emoji,
      userDescription: moodDescription,
    });
  };

  if (!selectedMood) {
    return null;
  }

  const isGeminiAvailable = geminiStatus?.gemini_available;

  return (
    <Card className="p-6 space-y-6">
      <div className="flex items-center space-x-2">
        <Sparkles className="h-5 w-5 text-purple-500" />
        <h3 className="text-xl font-semibold">AI-Powered Recommendations</h3>
        {isGeminiAvailable ? (
          <Badge variant="default" className="bg-green-500">
            <Brain className="h-3 w-3 mr-1" />
            Gemini AI Active
          </Badge>
        ) : (
          <Badge variant="secondary">
            <Brain className="h-3 w-3 mr-1" />
            AI Unavailable
          </Badge>
        )}
      </div>

      {!isGeminiAvailable && (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            Gemini AI is not available. Please check your API key configuration.
          </p>
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            Tell us more about your mood (optional)
          </label>
          <Textarea
            placeholder="e.g., I just finished a workout and want something energetic, or I'm feeling nostalgic and want some throwback songs..."
            value={userContext}
            onChange={(e) => setUserContext(e.target.value)}
            className="min-h-[80px]"
          />
        </div>

        <div className="flex space-x-2">
          <Button
            onClick={handleGenerateRecommendations}
            disabled={!isGeminiAvailable || aiRecommendations.isPending}
            className="flex-1"
          >
            {aiRecommendations.isPending ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Music className="h-4 w-4 mr-2" />
                Get AI Song Recommendations
              </>
            )}
          </Button>

          <Button
            onClick={handleGeneratePlaylistNames}
            disabled={!isGeminiAvailable || aiPlaylistNames.isPending}
            variant="outline"
          >
            {aiPlaylistNames.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
          </Button>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="w-full"
        >
          {showAdvanced ? 'Hide' : 'Show'} Advanced Options
        </Button>

        {showAdvanced && (
          <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
            <div>
              <label className="block text-sm font-medium mb-2">
                Describe your mood in detail
              </label>
              <Input
                placeholder="e.g., feeling creative and inspired, or stressed and need to relax..."
                value={moodDescription}
                onChange={(e) => setMoodDescription(e.target.value)}
              />
            </div>
            <Button
              onClick={handleAnalyzeMood}
              disabled={!isGeminiAvailable || aiMoodAnalysis.isPending}
              variant="outline"
              className="w-full"
            >
              {aiMoodAnalysis.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Brain className="h-4 w-4 mr-2" />
                  Analyze My Mood
                </>
              )}
            </Button>
          </div>
        )}
      </div>

      {/* AI Recommendations Results */}
      {aiRecommendations.data && (
        <div className="space-y-4">
          <h4 className="font-semibold text-lg">AI-Generated Recommendations</h4>
          <div className="space-y-3">
            {aiRecommendations.data.recommendations.map((song, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-lg bg-purple-50 border border-purple-200"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-md bg-purple-100 flex items-center justify-center text-sm">
                    <Music className="h-4 w-4 text-purple-600" />
                  </div>
                  <div>
                    <h5 className="font-medium">{song.title}</h5>
                    <p className="text-sm text-gray-600">{song.artist}</p>
                    <p className="text-xs text-purple-600 italic">{song.reason}</p>
                  </div>
                </div>
                <div className="text-sm text-gray-500">{song.duration}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI Playlist Names Results */}
      {aiPlaylistNames.data && (
        <div className="space-y-4">
          <h4 className="font-semibold text-lg">AI-Generated Playlist Names</h4>
          <div className="grid grid-cols-2 gap-2">
            {aiPlaylistNames.data.playlistNames.map((name, index) => (
              <Badge key={index} variant="outline" className="p-2 text-center">
                {name}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* AI Mood Analysis Results */}
      {aiMoodAnalysis.data && (
        <div className="space-y-4">
          <h4 className="font-semibold text-lg">Mood Analysis</h4>
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="space-y-2">
              <p><strong>Primary Mood:</strong> {aiMoodAnalysis.data.analysis.primaryMood}</p>
              <p><strong>Energy Level:</strong> {aiMoodAnalysis.data.analysis.energyLevel}/10</p>
              <p><strong>Musical Characteristics:</strong> {aiMoodAnalysis.data.analysis.musicalCharacteristics.join(', ')}</p>
              <p><strong>Suggested Genres:</strong> {aiMoodAnalysis.data.analysis.suggestedGenres.join(', ')}</p>
              <p><strong>Description:</strong> {aiMoodAnalysis.data.analysis.description}</p>
            </div>
          </div>
        </div>
      )}

      {/* Error States */}
      {aiRecommendations.error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-800">
            Failed to generate recommendations: {aiRecommendations.error.message}
          </p>
        </div>
      )}

      {aiPlaylistNames.error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-800">
            Failed to generate playlist names: {aiPlaylistNames.error.message}
          </p>
        </div>
      )}

      {aiMoodAnalysis.error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-800">
            Failed to analyze mood: {aiMoodAnalysis.error.message}
          </p>
        </div>
      )}
    </Card>
  );
};
