// dokgodai/styles/themes.ts (⭐ 이 내용으로 완전히 교체해주세요!)
export const lightTheme = {
  background: '#F0F0F0',
  text: '#333333',
  headerBackground: '#FFFFFF',
  iconColor: '#333333',
  tabBarBackground: '#FFFFFF', // ⭐ 이 부분이 추가되었습니다!
  tabBarInactiveColor: '#AAAAAA', // ⭐ 이 부분이 추가되었습니다!
};

export const darkTheme = {
  background: '#1A1A1A',
  text: '#E0E0E0',
  headerBackground: '#2B2B2B',
  iconColor: '#E0E0E0',
  tabBarBackground: '#1A1A1A', // ⭐ 이 부분이 추가되었습니다!
  tabBarInactiveColor: '#777777', // ⭐ 이 부분이 추가되었습니다!
};

export type Theme = typeof lightTheme;

declare module 'styled-components/native' {
  export interface DefaultTheme extends Theme {}
}