import { LogBox } from 'react-native';
LogBox.ignoreLogs(['props.pointerEvents is deprecated. Use style.pointerEvents']);
// app/_layout.tsx
import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import { SplashScreen } from 'expo-router';
import { useEffect } from 'react';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { ThemeProvider as StyledThemeProvider } from 'styled-components/native';

// 파일 위치가 바뀌었으니 경로를 '..'로 바꿔야 해!
import { ThemeProvider, useTheme } from '../contexts/ThemeContext';
import { lightTheme, darkTheme } from '../styles/themes';

function RootLayoutContent() {
  const { themeMode } = useTheme(); // useTheme 훅으로 현재 테마 모드를 가져옴
  const currentTheme = themeMode === 'dark' ? darkTheme : lightTheme;

    console.log('현재 테마 모드 (RootLayoutContent):', themeMode);
  console.log('StyledThemeProvider로 전달될 테마 객체 (RootLayoutContent):', currentTheme);

  const [loaded, error] = useFonts({
    // SpaceMono 폰트 관련 오류가 있었으니 MaterialIcons만 남겨둠
    ...MaterialIcons.font,
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    // StyledThemeProvider가 앱의 모든 라우트(Stack)를 감싸야 모든 페이지에 스타일 적용됨
    <StyledThemeProvider theme={currentTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      </Stack>
    </StyledThemeProvider>
  );
}

export default function RootLayout() {
  return (
    // 가장 최상위에서 ThemeProvider로 감싸야 모든 컴포넌트가 테마에 접근 가능
    <ThemeProvider>
      <RootLayoutContent />
    </ThemeProvider>
  );
}