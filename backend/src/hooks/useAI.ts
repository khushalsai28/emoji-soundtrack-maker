import { useMutation, useQuery } from '@tanstack/react-query';
import { api, type AIRecommendationResponse, type MoodAnalysisResponse, type PlaylistNamesResponse } from '@/lib/api';

// Hook for generating AI music recommendations
export const useAIRecommendations = () => {
  return useMutation({
    mutationFn: ({ moodId, userContext }: { moodId: number; userContext?: string }) =>
      api.generateAIRecommendations(moodId, userContext),
    onError: (error) => {
      console.error('Failed to generate AI recommendations:', error);
    },
  });
};

// Hook for generating AI playlist names
export const useAIPlaylistNames = () => {
  return useMutation({
    mutationFn: ({ moodId, count }: { moodId: number; count?: number }) =>
      api.generatePlaylistNames(moodId, count),
    onError: (error) => {
      console.error('Failed to generate playlist names:', error);
    },
  });
};

// Hook for analyzing mood with AI
export const useAIMoodAnalysis = () => {
  return useMutation({
    mutationFn: ({ emoji, userDescription }: { emoji: string; userDescription?: string }) =>
      api.analyzeMood(emoji, userDescription),
    onError: (error) => {
      console.error('Failed to analyze mood:', error);
    },
  });
};

// Hook for getting AI recommendation history
export const useAIRecommendationHistory = () => {
  return useQuery({
    queryKey: ['ai-recommendations-history'],
    queryFn: api.getAIRecommendationHistory,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Hook for checking if Gemini AI is available
export const useGeminiStatus = () => {
  return useQuery({
    queryKey: ['gemini-status'],
    queryFn: api.healthCheck,
    staleTime: 30 * 1000, // 30 seconds
    refetchInterval: 30 * 1000, // Refetch every 30 seconds
  });
};
