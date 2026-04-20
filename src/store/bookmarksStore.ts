import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Story } from '../types';

const STORAGE_KEY = '@hn_bookmarks';

interface BookmarksState {
  bookmarks: Record<number, Story>;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  toggle: (story: Story) => void;
  isBookmarked: (id: number) => boolean;
  remove: (id: number) => void;
}

export const useBookmarksStore = create<BookmarksState>((set, get) => ({
  bookmarks: {},
  hydrated: false,

  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      const bookmarks: Record<number, Story> = raw ? JSON.parse(raw) : {};
      set({ bookmarks, hydrated: true });
    } catch {
      set({ hydrated: true });
    }
  },

  toggle: story => {
    const { bookmarks } = get();
    const next = { ...bookmarks };
    if (next[story.id]) {
      delete next[story.id];
    } else {
      next[story.id] = story;
    }
    set({ bookmarks: next });
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  },

  remove: id => {
    const { bookmarks } = get();
    const next = { ...bookmarks };
    delete next[id];
    set({ bookmarks: next });
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  },

  isBookmarked: id => Boolean(get().bookmarks[id]),
}));
