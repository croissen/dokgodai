// app/(tabs)/plus.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import { Alert, Platform } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import * as S from '../../styles/PlusStyles'; // PlusStyles 임포트
import { Post } from '../../types/Post'; // Post 타입 임포트

const POST_STORAGE_KEY = 'user_posts'; // 로컬 저장소 키 정의

export default function PlusScreen() {
  const { themeMode } = useTheme();
  const [activeTab, setActiveTab] = useState<'photo' | 'text'>('photo'); // 'photo' 탭이 기본
  const [selectedImageUri, setSelectedImageUri] = useState<string | null>(null);
  const [memoText, setMemoText] = useState('');

  // 갤러리 권한 요청
  const requestPermission = async () => {
    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('권한 필요', '갤러리 접근 권한이 필요합니다!');
        return false;
      }
    }
    return true;
  };

  // 갤러리에서 사진 선택
  const pickImage = async () => {
    const hasPermission = await requestPermission();
    if (!hasPermission) return;

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setSelectedImageUri(result.assets[0].uri);
    }
  };

  // 게시물 저장 함수 (사진, 텍스트 공통)
  const savePost = async (newPost: Post) => {
    try {
      const storedPosts = await AsyncStorage.getItem(POST_STORAGE_KEY);
      let posts: Post[] = [];
      if (storedPosts) {
        posts = JSON.parse(storedPosts);
      }
      posts.unshift(newPost); // 최신 게시물이 맨 앞에 오도록
      await AsyncStorage.setItem(POST_STORAGE_KEY, JSON.stringify(posts));
      Alert.alert('게시물 추가 완료', '게시물이 프로필 탭에 저장되었습니다.');
    } catch (error) {
      Alert.alert('오류', '게시물 저장에 실패했습니다.');
      console.error('게시물 저장 실패:', error);
    }
  };

  // 사진 게시물 추가
  const handlePhotoPost = async () => {
    if (selectedImageUri) {
      const newPost: Post = {
        id: Date.now().toString(),
        type: 'photo',
        content: selectedImageUri,
        timestamp: Date.now(),
      };
      await savePost(newPost);
      setSelectedImageUri(null); // 초기화
    } else {
      Alert.alert('사진 선택', '먼저 사진을 선택해주세요.');
    }
  };

  // 텍스트 게시물 추가
  const handleTextPost = async () => {
    if (memoText.trim()) {
      const newPost: Post = {
        id: Date.now().toString(),
        type: 'text',
        content: memoText.trim(),
        timestamp: Date.now(),
      };
      await savePost(newPost);
      setMemoText(''); // 초기화
    } else {
      Alert.alert('메모 입력', '메모 내용을 입력해주세요.');
    }
  };

  return (
    <S.Container>
      <S.Header>
        <S.HeaderButton onPress={() => Alert.alert('취소', '게시물 작성을 취소하시겠습니까?')}>
          <S.HeaderButtonText>취소</S.HeaderButtonText>
        </S.HeaderButton>
        <S.Title>새로운 게시물</S.Title>
        <S.HeaderButton onPress={activeTab === 'photo' ? handlePhotoPost : handleTextPost}>
          <S.HeaderButtonText>등록</S.HeaderButtonText>
        </S.HeaderButton>
      </S.Header>

      <S.TabContainer>
        <S.TabButton isActive={activeTab === 'photo'} onPress={() => setActiveTab('photo')}>
          <S.TabButtonText isActive={activeTab === 'photo'}>사진</S.TabButtonText>
        </S.TabButton>
        <S.TabButton isActive={activeTab === 'text'} onPress={() => setActiveTab('text')}>
          <S.TabButtonText isActive={activeTab === 'text'}>텍스트</S.TabButtonText>
        </S.TabButton>
      </S.TabContainer>

      <S.ContentArea>
        {activeTab === 'photo' ? (
          <>
            {selectedImageUri && <S.SelectedImage source={{ uri: selectedImageUri }} />}
            <S.ActionButton onPress={pickImage}>
              <S.ButtonText>갤러리에서 사진 선택</S.ButtonText>
            </S.ActionButton>
            <S.ActionButton onPress={handlePhotoPost}>
              <S.ButtonText>사진 등록</S.ButtonText>
            </S.ActionButton>
          </>
        ) : (
          <>
            <S.MemoInput
              placeholder="오늘의 생각을 기록해보세요..."
              placeholderTextColor={themeMode === 'dark' ? '#888888' : '#BBBBBB'}
              value={memoText}
              onChangeText={setMemoText}
              multiline={true}
            />
            <S.ActionButton onPress={handleTextPost}>
              <S.ButtonText>텍스트 등록</S.ButtonText>
            </S.ActionButton>
          </>
        )}
      </S.ContentArea>
    </S.Container>
  );
}