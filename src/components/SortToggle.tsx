import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { SortOrder } from '../types';

interface Props {
  current: SortOrder;
  onChange: (order: SortOrder) => void;
}

export default function SortToggle({ current, onChange }: Props) {
  return (
    <View style={styles.container}>
      {(['score', 'time'] as SortOrder[]).map(order => (
        <TouchableOpacity
          key={order}
          style={[styles.pill, current === order && styles.active]}
          onPress={() => onChange(order)}
        >
          <Text style={[styles.label, current === order && styles.activeLabel]}>
            {order === 'score' ? '▲ Top' : '🕐 New'}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e5e5',
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  active: { backgroundColor: '#ff6600' },
  label: { fontSize: 13, fontWeight: '500', color: '#444' },
  activeLabel: { color: '#fff' },
});
