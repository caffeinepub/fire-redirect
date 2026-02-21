import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';

// Get redirect URL (public)
export function useGetRedirectUrl() {
  const { actor, isFetching } = useActor();

  return useQuery<string>({
    queryKey: ['redirectUrl'],
    queryFn: async () => {
      if (!actor) {
        console.error('[useGetRedirectUrl] Actor not available');
        throw new Error('Actor not available');
      }
      
      try {
        console.log('[useGetRedirectUrl] Fetching redirect URL from backend...');
        const url = await actor.getRedirectUrl();
        console.log('[useGetRedirectUrl] Successfully fetched URL:', url);
        return url || '';
      } catch (err) {
        console.error('[useGetRedirectUrl] Error fetching redirect URL:', err);
        throw err;
      }
    },
    enabled: !!actor && !isFetching,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

// Update redirect URL (admin only)
export function useUpdateRedirectUrl() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (url: string) => {
      if (!actor) {
        console.error('[useUpdateRedirectUrl] Actor not available');
        throw new Error('Actor not available');
      }
      
      try {
        console.log('[useUpdateRedirectUrl] Updating redirect URL to:', url);
        await actor.setRedirectUrl(url);
        console.log('[useUpdateRedirectUrl] Successfully updated redirect URL');
      } catch (err) {
        console.error('[useUpdateRedirectUrl] Error updating redirect URL:', err);
        throw err;
      }
    },
    onSuccess: () => {
      console.log('[useUpdateRedirectUrl] Invalidating queries after successful update');
      queryClient.invalidateQueries({ queryKey: ['redirectUrl'] });
    },
  });
}
