import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { UserProgress } from '../types'
import {
  getProgress,
  markSentencePracticed,
  markWordStudied,
  toggleFavoriteWord,
  markStoryRead,
  resetAllProgress,
  getDailyMissionSummary,
} from '../lib/storage'

interface ProgressContextValue {
  progress: UserProgress
  mission: ReturnType<typeof getDailyMissionSummary>
  practiceSentence: (id: string) => void
  studyWord: (id: string) => void
  toggleFavorite: (id: string) => void
  readStory: (id: string) => void
  reset: () => void
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(() => getProgress())

  const practiceSentence = useCallback((id: string) => {
    setProgress(markSentencePracticed(id))
  }, [])

  const studyWord = useCallback((id: string) => {
    setProgress(markWordStudied(id))
  }, [])

  const toggleFavorite = useCallback((id: string) => {
    setProgress(toggleFavoriteWord(id))
  }, [])

  const readStory = useCallback((id: string) => {
    setProgress(markStoryRead(id))
  }, [])

  const reset = useCallback(() => {
    setProgress(resetAllProgress())
  }, [])

  const value: ProgressContextValue = {
    progress,
    mission: getDailyMissionSummary(progress),
    practiceSentence,
    studyWord,
    toggleFavorite,
    readStory,
    reset,
  }

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}
