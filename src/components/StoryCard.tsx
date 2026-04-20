import React, { memo } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Story } from '../types';
import { extractDomain, faviconUrl } from '../utils/url';
import { relativeTime } from '../utils/time';

interface Props {
  story: Story;
  onPress: (story: Story) => void;
}

const StoryCard = memo(({ story, onPress }: Props) => {
  const domain = extractDomain(story.url);

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(story)}
      activeOpacity={0.7}
    >
      <Image
        source={{ uri: faviconUrl(story.url) }}
        style={styles.favicon}
        defaultSource={require('../../assets/placeholder.png')}
      />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={3}>
          {story.title}
        </Text>
        <View style={styles.meta}>
          <Text style={styles.domain}>{domain}</Text>
          <Text style={styles.dot}>·</Text>
          <Text style={styles.metaText}>▲ {story.score}</Text>
          <Text style={styles.dot}>·</Text>
          <Text style={styles.metaText}>{relativeTime(story.time)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
});

StoryCard.displayName = 'StoryCard';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#ffffff',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e5e5',
    alignItems: 'flex-start',
  },
  favicon: {
    width: 32,
    height: 32,
    borderRadius: 6,
    marginRight: 12,
    marginTop: 2,
    backgroundColor: '#f0f0f0',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1a1a1a',
    lineHeight: 21,
    marginBottom: 6,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 4,
  },
  domain: {
    fontSize: 12,
    color: '#ff6600',
    fontWeight: '500',
  },
  dot: {
    fontSize: 12,
    color: '#999',
  },
  metaText: {
    fontSize: 12,
    color: '#666',
  },
});

export default StoryCard;
