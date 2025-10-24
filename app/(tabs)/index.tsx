// app/(tabs)/index.tsx
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import * as S from '../../styles/IndexStyles';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useTheme } from '../../contexts/ThemeContext'; // useTheme 훅 import

export default function HomeScreen() {
  const { themeMode, toggleThemeMode } = useTheme(); // 테마 모드와 토글 함수 가져옴

  const handleFavoritePress = () => {
    console.log('즐겨찾기 페이지로 이동!');
  };

  return (
    <S.StyledContainer>
      <S.StyledHeader>
        <S.StyledLogoText>DokgoDai</S.StyledLogoText>
        <S.StyledHeaderIcons>
          <TouchableOpacity onPress={handleFavoritePress}>
            <IconSymbol 
              name={'heart.fill'}
              size={28} 
              color={themeMode === 'dark' ? '#E0E0E0' : '#333333'} // 테마에 맞춰 아이콘 색상 변경
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={toggleThemeMode}> {/* 토글 함수 연결 */}
            <IconSymbol 
              name={themeMode === 'dark' ? 'moon.fill' : 'sun.max.fill'}
              size={28} 
              color={themeMode === 'dark' ? '#E0E0E0' : '#333333'} // 테마에 맞춰 아이콘 색상 변경
            />
          </TouchableOpacity>
        </S.StyledHeaderIcons>
      </S.StyledHeader>

      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <S.StyledTitle>안녕하세요</S.StyledTitle>
        <Text style={{ color: themeMode === 'dark' ? '#F0F0F0' : '#333333' }}>
          독고다이 앱에 오신 것을 환영합니다!
        </Text>
      </View>
    </S.StyledContainer>
  );
}