// dokgodai/contexts/MemoContext.tsx
import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface MemoContextType {
  memos: string[];
  addMemo: (memo: string) => Promise<void>;
  loadMemos: () => Promise<void>;
}

const MemoContext = createContext<MemoContextType | undefined>(undefined);

export const MemoProvider = ({ children }: { children: React.ReactNode }) => {
  const [memos, setMemos] = useState<string[]>([]);

  const MEMO_STORAGE_KEY = 'user_memos';

  const loadMemos = useCallback(async () => {
    try {
      const storedMemos = await AsyncStorage.getItem(MEMO_STORAGE_KEY);
      if (storedMemos) {
        setMemos(JSON.parse(storedMemos));
      } else {
        setMemos([]);
      }
    } catch (error) {
      console.error('메모 불러오기 실패:', error);
      setMemos([]);
    }
  }, []);

  const saveMemos = useCallback(async (currentMemos: string[]) => {
    try {
      await AsyncStorage.setItem(MEMO_STORAGE_KEY, JSON.stringify(currentMemos));
    } catch (error) {
      console.error('메모 저장 실패:', error);
    }
  }, []);

  const addMemo = useCallback(async (memo: string) => {
    if (memo.trim()) {
      setMemos(prevMemos => {
        const updatedMemos = [...prevMemos, memo.trim()];
        saveMemos(updatedMemos); // 비동기적으로 저장
        return updatedMemos;
      });
    }
  }, [saveMemos]);

  // 앱 시작 시 메모 로드
  useEffect(() => {
    loadMemos();
  }, [loadMemos]);

  const memoContextValue = useMemo(() => ({
    memos,
    addMemo,
    loadMemos,
  }), [memos, addMemo, loadMemos]);

  return (
    <MemoContext.Provider value={memoContextValue}>
      {children}
    </MemoContext.Provider>
  );
};

export const useMemoContext = () => {
  const context = useContext(MemoContext);
  if (context === undefined) {
    throw new Error('useMemoContext must be used within a MemoProvider');
  }
  return context;
};