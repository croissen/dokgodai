// dokgodai/styles/ProfileStyles.ts
import styled from 'styled-components/native';
import { View, Text, ScrollView, Image } from 'react-native';

export const Container = styled(View)`
  flex: 1;
  justify-content: flex-start;
  align-items: center;
  background-color: ${props => props.theme.background};
  padding: 20px;
`;

export const ModeText = styled(Text)`
  font-size: 24px;
  color: ${props => props.theme.text};
  margin-bottom: 20px;
`;

export const PostScrollContainer = styled(ScrollView)`
  width: 100%;
`;

// 공통 게시물 컨테이너
export const PostItem = styled(View)`
  background-color: ${props => props.theme.headerBackground};
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 8px;
  width: 95%; /* 화면 너비에 맞춤 */
  align-self: center; /* 중앙 정렬 */
  overflow: hidden; /* 이미지 오버플로우 방지 */
`;

// 게시물 내용 (텍스트 전용)
export const PostText = styled(Text)`
  color: ${props => props.theme.text};
  font-size: 16px;
  margin-bottom: 5px;
`;

// 게시물 내용 (사진 전용)
export const PostImage = styled(Image)`
  width: 100%;
  height: 200px;
  border-radius: 8px;
  margin-bottom: 10px;
  resize-mode: cover; /* 이미지가 잘리지 않고 채워지도록 */
  background-color: #eee;
`;

// 게시물 타임스탬프
export const PostTimestamp = styled(Text)`
  color: ${props => props.theme.iconColor};
  font-size: 12px;
  text-align: right;
`;