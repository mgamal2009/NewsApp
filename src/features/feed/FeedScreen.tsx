import React, { useCallback, useEffect, useRef } from 'react';
import {
  View,
  FlatList,
  RefreshControl,
  StyleSheet,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useStoriesStore, useSortedStories } from '../../store/storiesStore';
import { Story, RootStackParamList } from '../../types';

import StoryCard from '../../components/StoryCard';
import SkeletonLoader from '../../components/SkeletonLoader';
import EmptyState from '../../components/EmptyState';
import ErrorState from '../../components/ErrorState';
import SortToggle from '../../components/SortToggle';
import OfflineBanner from '../../components/OfflineBanner';

const ITEM_HEIGHT = 90;

type Nav = NativeStackNavigationProp<RootStackParamList, 'Tabs'>;

export default function FeedScreen() {
  const navigation = useNavigation<Nav>();
  const {
    loading,
    error,
    sortOrder,
    scrollOffset,
    fetch,
    setSortOrder,
    setScrollOffset,
  } = useStoriesStore();
  const stories = useSortedStories();
  const listRef = useRef<FlatList<Story>>(null);
  const isFirstLoad = loading && stories.length === 0;

  useEffect(() => {
    if (stories.length === 0) fetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Restore scroll position when returning
  useEffect(() => {
    const unsub = navigation.addListener('focus', () => {
      if (scrollOffset > 0) {
        listRef.current?.scrollToOffset({
          offset: scrollOffset,
          animated: false,
        });
      }
    });
    return unsub;
  }, [navigation, scrollOffset]);

  const handleScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      setScrollOffset(e.nativeEvent.contentOffset.y);
    },
    [setScrollOffset],
  );

  const handlePress = useCallback(
    (story: Story) => navigation.navigate('Detail', { story }),
    [navigation],
  );

  const getItemLayout = useCallback(
    (_: ArrayLike<Story> | null | undefined, index: number) => ({
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * index,
      index,
    }),
    [],
  );

  const keyExtractor = useCallback((item: Story) => String(item.id), []);

  const renderItem = useCallback(
    ({ item }: { item: Story }) => (
      <StoryCard story={item} onPress={handlePress} />
    ),
    [handlePress],
  );

  if (isFirstLoad) return <SkeletonLoader />;
  if (error && stories.length === 0)
    return <ErrorState message={error} onRetry={fetch} />;

  return (
    <View style={styles.container}>
      <OfflineBanner />
      <SortToggle current={sortOrder} onChange={setSortOrder} />
      <FlatList
        ref={listRef}
        data={stories}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        getItemLayout={getItemLayout}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={fetch}
            tintColor="#ff6600"
          />
        }
        ListEmptyComponent={
          <EmptyState message="No stories right now" onRefresh={fetch} />
        }
        contentContainerStyle={
          stories.length === 0 ? styles.emptyContainer : undefined
        }
        removeClippedSubviews
        maxToRenderPerBatch={10}
        windowSize={10}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f6ef' },
  emptyContainer: { flex: 1 },
});
