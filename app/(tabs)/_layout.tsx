// app/(tabs)/_layout.tsx
import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Tabs } from 'expo-router';
import React from 'react';
// useColorScheme은 이제 사용하지 않고 useTheme 훅을 사용해
import { useTheme } from '../../contexts/ThemeContext'; // 경로 수정

export default function TabLayout() {
  const { themeMode } = useTheme(); // useTheme 훅으로 현재 테마 모드 가져옴
  // themes.ts에서 정의된 색상 직접 가져옴
  const activeColor = themeMode === 'dark' ? '#E0E0E0' : '#333333';
  const inactiveColor = themeMode === 'dark' ? '#777777' : '#AAAAAA';
  const tabBarBgColor = themeMode === 'dark' ? '#1A1A1A' : '#FFFFFF';


  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: activeColor, // 활성 탭 아이콘/텍스트 색상
        tabBarInactiveTintColor: inactiveColor, // 비활성 탭 아이콘/텍스트 색상
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          backgroundColor: tabBarBgColor, // 탭바 배경색
          borderTopWidth: 1, // 탭바 상단 선 제거 (깔끔하게 보이기 위함)
          borderTopColor: themeMode === 'dark' ? '#333333' : '#E0E0E0',
          paddingTop: 10,
          paddingBottom: 20
        }
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: '',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: '',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="magnifyingglass" color={color} />,
        }}
      />
      <Tabs.Screen
        name="plus"
        options={{
          title: '',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="plus.circle.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="shop"
        options={{
          title: '',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="bag.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: '',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="person.fill" color={color} />,
        }}
      />
    </Tabs>
  );
}