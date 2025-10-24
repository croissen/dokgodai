// app/(tabs)/plus.tsx
import React from 'react';
import { Text, View } from 'react-native';
import * as S from '../../styles/PlusStyles'; // PlusStyles에서 스타일 가져옴
import { useTheme } from '../../contexts/ThemeContext'; // useTheme 훅 가져오기

export default function PlusScreen() {
  const { themeMode } = useTheme(); // 현재 테마 모드를 가져옴

  return (
    <S.Container>
      <S.ModeText>플러스 탭입니다. 새로운 콘텐츠를 추가하세요!</S.ModeText>
      <Text style={{ color: themeMode === 'dark' ? '#F0F0F0' : '#333333' }}>
        현재 테마: {themeMode}
      </Text>
    </S.Container>
  );
}