import styled from 'styled-components/native';
import { View, Text } from 'react-native';

export const Container = styled(View)`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: ${props => props.theme.background}; 
`;

export const ModeText = styled(Text)`
  font-size: 24px;
  color: ${props => props.theme.text}; 
`;