export interface Story {
  id: number;
  title: string;
  url: string;
  by: string;
  score: number;
  time: number;
  type: string;
}

export type SortOrder = 'score' | 'time';

export type RootStackParamList = {
  Tabs: undefined;
  Detail: { story: Story };
};

export type TabParamList = {
  Feed: undefined;
  Bookmarks: undefined;
};
