import { Tabs } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Platform } from 'react-native';

import { HapticTab } from '@/components/HapticTab';
import { IconSymbol } from '@/components/ui/IconSymbol';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const { t } = useTranslation();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#BB6653', // text-warm-300 for active (lighter on dark bg)
        tabBarInactiveTintColor: '#664e3b', // text-warm-500 for inactive (medium on dark bg)
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: Platform.select({
          ios: {
            backgroundColor: '#F5F5F5', // Custom light gray background
            height: 60,
            paddingBottom: 11, 
          },
          default: {
            backgroundColor: '#F5F5F5', // Custom light gray background
            height: 60,
            paddingBottom: 11, 
          },
        }),
        tabBarLabelStyle: {
          fontSize: 18,
          fontWeight: '600', 
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: t('common.activity'),
          tabBarIcon: ({ color, focused }) => (
            <IconSymbol 
              size={focused ? 32 : 28} 
              name="figure.walk" 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="races"
        options={{
          title: t('common.races'),
          tabBarIcon: ({ color, focused }) => (
            <IconSymbol 
              size={focused ? 32 : 28} 
              name="flag.fill" 
              color={color} 
            />
          ),
        }}
      />
    </Tabs>
  );
}
