import React from 'react';
import { Text, View } from 'react-native';
import * as S from '../../styles/ProfileStyles'; 
import { useTheme } from '../../contexts/ThemeContext'; 

export default function ProfileScreen() {
  const { themeMode } = useTheme();
  return (
    <S.Container>
      <S.ModeText>프로필 탭입니다. 새로운 콘텐츠를 추가하세요!</S.ModeText>
      <Text style={{ color: themeMode === 'dark' ? '#F0F0F0' : '#333333' }}>
        현재 테마: {themeMode}
      </Text>
    </S.Container>
  );
}