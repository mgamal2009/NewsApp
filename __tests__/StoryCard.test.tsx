import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import StoryCard from '../src/components/StoryCard';

const story = {
  id: 1,
  title: 'Test Story Title',
  url: 'https://example.com/article',
  by: 'testuser',
  score: 42,
  time: Math.floor(Date.now() / 1000) - 3600,
  type: 'story',
};

describe('StoryCard', () => {
  it('renders title and domain', () => {
    const { getByText } = render(
      <StoryCard story={story} onPress={jest.fn()} />,
    );
    expect(getByText('Test Story Title')).toBeTruthy();
    expect(getByText('example.com')).toBeTruthy();
  });

  it('calls onPress with the story when tapped', () => {
    const onPress = jest.fn();
    const { getByText } = render(<StoryCard story={story} onPress={onPress} />);
    fireEvent.press(getByText('Test Story Title'));
    expect(onPress).toHaveBeenCalledWith(story);
  });

  it('displays score', () => {
    const { getByText } = render(
      <StoryCard story={story} onPress={jest.fn()} />,
    );
    expect(getByText(/42/)).toBeTruthy();
  });
});
