import { Story } from '../types';

const BASE_URL = 'https://hacker-news.firebaseio.com/v0';

export async function fetchTopStoryIds(): Promise<number[]> {
  const res = await fetch(`${BASE_URL}/topstories.json`);
  if (!res.ok) throw new Error('Failed to fetch top stories');
  const ids: number[] = await res.json();
  return ids.slice(0, 20);
}

export async function fetchItem(id: number): Promise<Story | null> {
  const res = await fetch(`${BASE_URL}/item/${id}.json`);
  if (!res.ok) return null;
  return res.json();
}

export async function fetchTopStories(): Promise<Story[]> {
  const ids = await fetchTopStoryIds();
  const items = await Promise.all(ids.map(fetchItem));
  return items.filter(
    (item): item is Story =>
      item !== null && item.type === 'story' && Boolean(item.url),
  );
}
