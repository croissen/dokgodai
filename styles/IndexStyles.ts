import styled from 'styled-components/native';
import { Text, View } from 'react-native';
import { Theme } from './themes'; // Theme 타입 import (styles/themes.ts 파일 생성 후)

export const StyledTitle = styled(Text)`
  font-size: 30px;
  font-weight: bold;
  color: ${props => props.theme.text};
  margin-bottom: 20px;
`;

export const StyledContainer = styled(View)`
  flex: 1;
  background-color: ${props => props.theme.background};
  padding-top: 50px;
  padding-horizontal: 20px;
`;

export const StyledHeader = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding-top: 50px;
  padding-horizontal: 20px;
  background-color: ${props => props.theme.headerBackground};
  z-index: 10;
`;

export const StyledLogoText = styled(Text)`
  font-size: 24px;
  font-weight: bold;
  color: ${props => props.theme.text};
`;

export const StyledHeaderIcons = styled(View)`
  flex-direction: row;
  gap: 15px;
`;