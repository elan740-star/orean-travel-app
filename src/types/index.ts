export type Category =
  | '공항/입국'
  | '호텔'
  | '식당/카페'
  | '대중교통'
  | '관광지'
  | '쇼핑'
  | '병원/약국'
  | '위급상황'
  | '인사/기본표현'

export interface Sentence {
  id: string
  category: Category
  situation?: string
  korean: string
  vietnamese: string
  romanization: string
}

export interface Word {
  id: string
  korean: string
  vietnamese: string
  category: Category
  romanization?: string
}

export interface Story {
  id: string
  category?: Category
  keyword: string
  title?: string
  korean: string
  vietnamese: string
}

export interface QaEntry {
  question: string
  korean: string
  vietnamese: string
  romanization?: string
  source: 'local' | 'ai'
  createdAt: string
}

export interface DailyMissionState {
  date: string
  sentenceIds: string[]
  wordIds: string[]
  storyIds: string[]
}

export interface StreakState {
  count: number
  lastCompletedDate: string | null
}

export interface UserProgress {
  practicedSentenceIds: string[]
  memorizedWordIds: string[]
  favoriteWordIds: string[]
  readStoryIds: string[]
  dailyMission: DailyMissionState
  streak: StreakState
}

export const DAILY_GOAL = {
  sentences: 5,
  words: 3,
  stories: 1,
}
