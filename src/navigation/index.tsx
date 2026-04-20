/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react/no-unstable-nested-components */
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import { RootStackParamList, TabParamList } from '../types';
import { useBookmarksStore } from '../store/bookmarksStore';

import FeedScreen from '../features/feed/FeedScreen';
import DetailScreen from '../features/detail/DetailScreen';
import BookmarksScreen from '../features/bookmarks/BookmarksScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function TabNavigator() {
  const bookmarks = useBookmarksStore(s => s.bookmarks);
  const count = Object.keys(bookmarks).length;

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#ff6600',
        tabBarInactiveTintColor: '#888',
      }}
    >
      <Tab.Screen
        name="Feed"
        component={FeedScreen}
        options={{
          title: 'Top Stories',
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>📰</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Bookmarks"
        component={BookmarksScreen}
        options={{
          title: 'Bookmarks',
          tabBarBadge: count > 0 ? count : undefined,
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>🔖</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const hydrate = useBookmarksStore(s => s.hydrate);

  useEffect(() => {
    hydrate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Tabs"
          component={TabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={({}) => ({
            title: '',
            headerBackTitle: 'Back',
            headerTintColor: '#ff6600',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
