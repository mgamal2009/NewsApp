import { create } from 'zustand';
import { fetchTopStories } from '../api/newsApi';
import { Story, SortOrder } from '../types';

interface StoriesState {
  stories: Story[];
  loading: boolean;
  error: string | null;
  sortOrder: SortOrder;
  scrollOffset: number;
  fetch: () => Promise<void>;
  setSortOrder: (order: SortOrder) => void;
  setScrollOffset: (offset: number) => void;
}

export const useStoriesStore = create<StoriesState>((set, get) => ({
  stories: [],
  loading: false,
  error: null,
  sortOrder: 'score',
  scrollOffset: 0,

  fetch: async () => {
    if (get().loading) return;
    set({ loading: true, error: null });
    try {
      const stories = await fetchTopStories();
      set({ stories, loading: false });
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : 'Something went wrong';
      set({ error: message, loading: false });
    }
  },

  setSortOrder: sortOrder => set({ sortOrder }),
  setScrollOffset: scrollOffset => set({ scrollOffset }),
}));

export function useSortedStories(): Story[] {
  const { stories, sortOrder } = useStoriesStore();
  return [...stories].sort((a, b) =>
    sortOrder === 'score' ? b.score - a.score : b.time - a.time,
  );
}
