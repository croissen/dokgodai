// app/(tabs)/profile.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { Text } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import * as S from '../../styles/ProfileStyles';
import { Post } from '../../types/Post'; // Post 타입 임포트

const POST_STORAGE_KEY = 'user_posts'; // 로컬 저장소 키 정의

export default function ProfileScreen() {
  const { themeMode } = useTheme();
  const [posts, setPosts] = useState<Post[]>([]);

  const loadPosts = async () => {
    try {
      const storedPosts = await AsyncStorage.getItem(POST_STORAGE_KEY);
      if (storedPosts) {
        // timestamp를 기준으로 최신 게시물이 먼저 오도록 정렬
        const loadedPosts: Post[] = JSON.parse(storedPosts);
        setPosts(loadedPosts.sort((a, b) => b.timestamp - a.timestamp));
      } else {
        setPosts([]);
      }
    } catch (error) {
      console.error('게시물 불러오기 실패:', error);
      setPosts([]);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadPosts();
    }, [])
  );

  return (
    <S.Container>
      <S.ModeText>나의 게시물</S.ModeText>
      <S.PostScrollContainer>
        {posts.length === 0 ? (
          <S.PostText style={{ textAlign: 'center', marginTop: 20 }}>
            아직 게시물이 없습니다. 플러스 탭에서 새로운 게시물을 추가해보세요!
          </S.PostText>
        ) : (
          posts.map(post => (
            <S.PostItem key={post.id}>
              {post.type === 'photo' ? (
                <>
                  <S.PostImage source={{ uri: post.content }} />
                  <S.PostTimestamp>{new Date(post.timestamp).toLocaleString()}</S.PostTimestamp>
                </>
              ) : (
                <>
                  <S.PostText>{post.content}</S.PostText>
                  <S.PostTimestamp>{new Date(post.timestamp).toLocaleString()}</S.PostTimestamp>
                </>
              )}
            </S.PostItem>
          ))
        )}
      </S.PostScrollContainer>
      <Text style={{ color: themeMode === 'dark' ? '#F0F0F0' : '#333333', marginTop: 20 }}>
        현재 테마: {themeMode}
      </Text>
    </S.Container>
  );
}