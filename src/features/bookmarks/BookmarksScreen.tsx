import React, { useCallback } from 'react';
import { FlatList, View, Text, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Swipeable } from 'react-native-gesture-handler';

import { useBookmarksStore } from '../../store/bookmarksStore';
import { Story, RootStackParamList } from '../../types';
import StoryCard from '../../components/StoryCard';
import EmptyState from '../../components/EmptyState';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Tabs'>;

export default function BookmarksScreen() {
  const navigation = useNavigation<Nav>();
  const { bookmarks, remove } = useBookmarksStore();
  const stories = Object.values(bookmarks);

  const handlePress = useCallback(
    (story: Story) => navigation.navigate('Detail', { story }),
    [navigation],
  );

  const handleRemove = useCallback(
    (id: number) => {
      Alert.alert('Remove bookmark', 'Remove this story from bookmarks?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: () => remove(id) },
      ]);
    },
    [remove],
  );

  const renderRightActions = useCallback(
    (id: number) => (
      <View key={id} style={styles.deleteAction}>
        <Text style={styles.deleteText}>Remove</Text>
      </View>
    ),
    [],
  );

  const renderItem = useCallback(
    ({ item }: { item: Story }) => (
      <Swipeable
        renderRightActions={() => renderRightActions(item.id)}
        onSwipeableOpen={() => handleRemove(item.id)}
        rightThreshold={80}
      >
        <StoryCard story={item} onPress={handlePress} />
      </Swipeable>
    ),
    [handlePress, handleRemove, renderRightActions],
  );

  const keyExtractor = useCallback((item: Story) => String(item.id), []);

  return (
    <View style={styles.container}>
      <FlatList
        data={stories}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ListEmptyComponent={
          <EmptyState message="No bookmarks yet. Tap the bookmark icon on any story." />
        }
        contentContainerStyle={
          stories.length === 0 ? styles.emptyContainer : undefined
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f6ef' },
  emptyContainer: { flex: 1 },
  deleteAction: {
    backgroundColor: '#ff3b30',
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    flex: 1,
  },
  deleteText: { color: '#fff', fontWeight: '600', fontSize: 14 },
});
