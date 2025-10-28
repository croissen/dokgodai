// dokgodai/styles/PlusStyles.ts
import styled from 'styled-components/native';
import { View, Text, TextInput, TouchableOpacity, Image } from 'react-native';

export const Container = styled(View)`
  flex: 1;
  background-color: ${props => props.theme.background};
`;

export const Header = styled(View)`
  padding: 15px 20px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  border-bottom-width: 1px;
  border-bottom-color: ${props => props.theme.iconColor + '30'}; /* 투명도를 더해 연하게 */
`;

export const Title = styled(Text)`
  font-size: 20px;
  font-weight: bold;
  color: ${props => props.theme.text};
`;

export const HeaderButton = styled(TouchableOpacity)`
  padding: 5px 10px;
`;

export const HeaderButtonText = styled(Text)`
  color: ${props => props.theme.iconColor};
  font-size: 16px;
  font-weight: bold;
`;

// Plus 탭 내부의 서브 탭 네비게이션
export const TabContainer = styled(View)`
  flex-direction: row;
  width: 100%;
  border-bottom-width: 1px;
  border-bottom-color: ${props => props.theme.iconColor + '30'};
`;

export const TabButton = styled(TouchableOpacity)<{ isActive: boolean }>`
  flex: 1;
  padding: 15px 0;
  align-items: center;
  background-color: ${props => props.isActive ? props.theme.headerBackground : props.theme.background};
`;

export const TabButtonText = styled(Text)<{ isActive: boolean }>`
  font-size: 16px;
  font-weight: bold;
  color: ${props => props.isActive ? props.theme.text : props.theme.iconColor};
`;

// 콘텐츠 영역 (갤러리/메모 입력)
export const ContentArea = styled(View)`
  flex: 1;
  width: 100%;
  padding: 20px;
  align-items: center;
  justify-content: flex-start;
`;

// 선택된 이미지 미리보기
export const SelectedImage = styled(Image)`
  width: 100%;
  height: 250px;
  margin-bottom: 20px;
  border-radius: 8px;
  resize-mode: contain;
  background-color: #eee;
`;

// 메모 입력창 스타일
export const MemoInput = styled(TextInput)`
  width: 100%;
  height: 150px;
  border-width: 1px;
  border-color: ${props => props.theme.iconColor};
  padding: 10px;
  margin-bottom: 20px;
  border-radius: 8px;
  color: ${props => props.theme.text};
  background-color: ${props => props.theme.headerBackground};
  text-align-vertical: top;
`;

// 버튼 스타일
export const ActionButton = styled(TouchableOpacity)`
  background-color: ${props => props.theme.iconColor};
  padding: 15px 30px;
  border-radius: 8px;
  margin-top: 10px;
  width: 100%;
  align-items: center;
`;

export const ButtonText = styled(Text)`
  color: ${props => props.theme.background};
  font-size: 18px;
  font-weight: bold;
`;