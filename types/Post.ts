export interface Post {
  id: string; // 게시물 고유 ID
  type: 'photo' | 'text'; // 게시물 타입: 사진 또는 텍스트
  content: string; // 사진 URI 또는 텍스트 내용
  timestamp: number; // 생성 시간 (정렬용)
}