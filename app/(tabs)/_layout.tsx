import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Feather } from '@expo/vector-icons';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name='index'
        options={{
          title: 'Home',
          tabBarIcon: () => (
            <IconSymbol size={28} name='house.fill' color='orange' />
          ),
        }}
      />
      <Tabs.Screen
        name='details'
        options={{
          title: 'Details',
          tabBarIcon: () => <Feather size={28} name='info' color='blue' />,
        }}
      />
      <Tabs.Screen
        name='explore'
        options={{
          title: 'Explore',
          tabBarIcon: () => (
            <IconSymbol size={28} name='paperplane.fill' color='red' />
          ),
        }}
      />
    </Tabs>
  );
}
