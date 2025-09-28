import { useQuery } from '@tanstack/react-query';
import { api, type Mood, type CompleteMood } from '@/lib/api';

export const useMoods = () => {
  return useQuery({
    queryKey: ['moods'],
    queryFn: api.getMoods,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useCompleteMood = (moodId: number) => {
  return useQuery({
    queryKey: ['mood', moodId, 'complete'],
    queryFn: () => api.getCompleteMood(moodId),
    enabled: !!moodId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useMoodPlaylists = (moodId: number) => {
  return useQuery({
    queryKey: ['mood', moodId, 'playlists'],
    queryFn: () => api.getMoodPlaylists(moodId),
    enabled: !!moodId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const usePlaylistSongs = (playlistId: number) => {
  return useQuery({
    queryKey: ['playlist', playlistId, 'songs'],
    queryFn: () => api.getPlaylistSongs(playlistId),
    enabled: !!playlistId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
