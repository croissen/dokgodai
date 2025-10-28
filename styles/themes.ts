export const lightTheme = {
  background: 'white',
  text: '#333333',
  headerBackground: '#FFFFFF',
  iconColor: '#333333',
  tabBarBackground: '#FFFFFF', 
  tabBarInactiveColor: '#AAAAAA', 
};

export const darkTheme = {
  background: '#1A1A1A',
  text: '#E0E0E0',
  headerBackground: '#1A1A1A',
  iconColor: '#E0E0E0',
  tabBarBackground: '#1A1A1A', 
  tabBarInactiveColor: '#777777', 
};

export type Theme = typeof lightTheme;

declare module 'styled-components/native' {
  export interface DefaultTheme extends Theme {}
}