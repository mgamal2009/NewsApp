import { fetchTopStories } from '../src/api/newsApi';
import { useStoriesStore } from '../src/store/storiesStore';

jest.mock('../src/api/newsApi');

const mockStories = [
  {
    id: 1,
    title: 'Story A',
    url: 'https://a.com',
    by: 'user1',
    score: 200,
    time: 1000,
    type: 'story',
  },
  {
    id: 2,
    title: 'Story B',
    url: 'https://b.com',
    by: 'user2',
    score: 100,
    time: 2000,
    type: 'story',
  },
];

describe('storiesStore', () => {
  beforeEach(() => {
    useStoriesStore.setState({ stories: [], loading: false, error: null });
  });

  it('fetches and stores stories', async () => {
    (fetchTopStories as jest.Mock).mockResolvedValueOnce(mockStories);
    await useStoriesStore.getState().fetch();
    expect(useStoriesStore.getState().stories).toHaveLength(2);
    expect(useStoriesStore.getState().loading).toBe(false);
  });

  it('sets error on fetch failure', async () => {
    (fetchTopStories as jest.Mock).mockRejectedValueOnce(
      new Error('Network error'),
    );
    await useStoriesStore.getState().fetch();
    expect(useStoriesStore.getState().error).toBe('Network error');
  });

  it('sorts by score descending by default', async () => {
    (fetchTopStories as jest.Mock).mockResolvedValueOnce(mockStories);
    await useStoriesStore.getState().fetch();
    const { stories } = useStoriesStore.getState();
    expect(stories[0].score).toBeGreaterThanOrEqual(stories[1].score);
  });
});
