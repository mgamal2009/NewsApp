/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useCallback, useLayoutEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Share,
  Linking,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { RootStackParamList } from '../../types';
import { useBookmarksStore } from '../../store/bookmarksStore';
import { relativeTime } from '../../utils/time';
import { extractDomain } from '../../utils/url';

type DetailRoute = RouteProp<RootStackParamList, 'Detail'>;
type Nav = NativeStackNavigationProp<RootStackParamList, 'Detail'>;

export default function DetailScreen() {
  const route = useRoute<DetailRoute>();
  const navigation = useNavigation<Nav>();
  const { story } = route.params;
  const { toggle, isBookmarked } = useBookmarksStore();
  const bookmarked = isBookmarked(story.id);

  const handleShare = useCallback(async () => {
    try {
      await Share.share({
        message: `${story.title}\n${story.url}`,
        url: story.url,
      });
    } catch (e) {
      // user cancelled
    }
  }, [story]);

  const handleBookmark = useCallback(() => {
    toggle(story);
  }, [story, toggle]);

  const handleOpenURL = useCallback(async () => {
    try {
      const supported = await Linking.canOpenURL(story.url);
      if (supported) {
        await Linking.openURL(story.url);
      } else {
        Alert.alert('Cannot open URL', story.url);
      }
    } catch (e) {
      Alert.alert('Error', 'Could not open the link');
    }
  }, [story.url]);

  useLayoutEffect(() => {
    navigation.setOptions({
      // eslint-disable-next-line react/no-unstable-nested-components
      headerRight: () => (
        <View style={styles.headerButtons}>
          <TouchableOpacity onPress={handleBookmark} style={styles.headerBtn}>
            <Text style={styles.headerIcon}>{bookmarked ? '🔖' : '🏷️'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleShare} style={styles.headerBtn}>
            <Text style={styles.headerIcon}>⬆️</Text>
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation, bookmarked, handleBookmark, handleShare]);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{story.title}</Text>

        <View style={styles.metaRow}>
          <Text style={styles.author}>by {story.by}</Text>
          <Text style={styles.dot}>·</Text>
          <Text style={styles.meta}>▲ {story.score}</Text>
          <Text style={styles.dot}>·</Text>
          <Text style={styles.meta}>{relativeTime(story.time)}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Source</Text>
          <Text style={styles.domain}>{extractDomain(story.url)}</Text>
          <TouchableOpacity style={styles.linkButton} onPress={handleOpenURL}>
            <Text style={styles.linkText} numberOfLines={2}>
              {story.url}
            </Text>
            <Text style={styles.linkArrow}>→</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 20 },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1a1a1a',
    lineHeight: 30,
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 24,
  },
  author: { fontSize: 13, color: '#ff6600', fontWeight: '500' },
  dot: { fontSize: 13, color: '#ccc' },
  meta: { fontSize: 13, color: '#888' },
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    padding: 16,
    backgroundColor: '#fafafa',
  },
  cardLabel: {
    fontSize: 11,
    color: '#aaa',
    fontWeight: '600',
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  domain: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#e0e0e0',
    padding: 12,
    gap: 8,
  },
  linkText: { flex: 1, fontSize: 12, color: '#0066cc' },
  linkArrow: { fontSize: 16, color: '#0066cc' },
  headerButtons: { flexDirection: 'row', gap: 4 },
  headerBtn: { padding: 8 },
  headerIcon: { fontSize: 20 },
});
