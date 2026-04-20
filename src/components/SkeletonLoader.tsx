import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

const SkeletonItem = () => {
  const opacity = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [opacity]);

  return (
    <Animated.View style={[styles.item, { opacity }]}>
      <View style={styles.icon} />
      <View style={styles.content}>
        <View style={styles.lineL} />
        <View style={styles.lineM} />
        <View style={styles.lineS} />
      </View>
    </Animated.View>
  );
};

export default function SkeletonLoader() {
  return (
    <View>
      {Array.from({ length: 8 }).map((_, i) => (
        <SkeletonItem key={i} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e5e5',
  },
  icon: {
    width: 32,
    height: 32,
    borderRadius: 6,
    backgroundColor: '#e0e0e0',
    marginRight: 12,
  },
  content: { flex: 1, gap: 8 },
  lineL: {
    height: 14,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    width: '90%',
  },
  lineM: {
    height: 14,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    width: '70%',
  },
  lineS: {
    height: 12,
    backgroundColor: '#ebebeb',
    borderRadius: 4,
    width: '50%',
  },
});
