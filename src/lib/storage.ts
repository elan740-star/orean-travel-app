import type { UserProgress } from '../types'
import { DAILY_GOAL } from '../types'

const PROGRESS_KEY = 'kta_progress_v1'

function todayStr(): string {
  const d = new Date()
  const tz = d.getTimezoneOffset()
  const local = new Date(d.getTime() - tz * 60000)
  return local.toISOString().slice(0, 10)
}

function emptyMission(date: string) {
  return { date, sentenceIds: [], wordIds: [], storyIds: [] }
}

function defaultProgress(): UserProgress {
  return {
    practicedSentenceIds: [],
    memorizedWordIds: [],
    favoriteWordIds: [],
    readStoryIds: [],
    dailyMission: emptyMission(todayStr()),
    streak: { count: 0, lastCompletedDate: null },
  }
}

function isYesterday(dateStr: string, today: string): boolean {
  const d = new Date(dateStr + 'T00:00:00')
  const t = new Date(today + 'T00:00:00')
  const diffDays = Math.round((t.getTime() - d.getTime()) / 86400000)
  return diffDays === 1
}

function rolloverIfNewDay(progress: UserProgress): UserProgress {
  const today = todayStr()
  if (progress.dailyMission.date === today) return progress

  const prevMission = progress.dailyMission
  const prevComplete =
    prevMission.sentenceIds.length >= DAILY_GOAL.sentences &&
    prevMission.wordIds.length >= DAILY_GOAL.words &&
    prevMission.storyIds.length >= DAILY_GOAL.stories

  let streak = progress.streak
  if (prevComplete && prevMission.date) {
    // yesterday's mission (or an earlier missed day) was completed and not yet credited
    if (streak.lastCompletedDate !== prevMission.date) {
      const continued = streak.lastCompletedDate
        ? isYesterday(streak.lastCompletedDate, prevMission.date)
        : false
      streak = {
        count: continued ? streak.count + 1 : 1,
        lastCompletedDate: prevMission.date,
      }
    }
  }
  // if the last completed day is not yesterday relative to today, the flame will
  // simply stop increasing further; we don't force it to 0 so today's completion
  // can still start a fresh streak of 1.
  if (streak.lastCompletedDate && !isYesterday(streak.lastCompletedDate, today) && streak.lastCompletedDate !== today) {
    streak = { ...streak, count: 0 }
  }

  return {
    ...progress,
    dailyMission: emptyMission(today),
    streak,
  }
}

export function getProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    if (!raw) {
      const fresh = defaultProgress()
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(fresh))
      return fresh
    }
    const parsed = { ...defaultProgress(), ...(JSON.parse(raw) as UserProgress) }
    const rolled = rolloverIfNewDay(parsed)
    if (rolled !== parsed) saveProgress(rolled)
    return rolled
  } catch {
    return defaultProgress()
  }
}

export function saveProgress(progress: UserProgress): void {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress))
}

function creditStreakIfMissionComplete(progress: UserProgress): UserProgress {
  const m = progress.dailyMission
  const complete =
    m.sentenceIds.length >= DAILY_GOAL.sentences &&
    m.wordIds.length >= DAILY_GOAL.words &&
    m.storyIds.length >= DAILY_GOAL.stories
  if (!complete || progress.streak.lastCompletedDate === m.date) return progress

  const continued = progress.streak.lastCompletedDate
    ? isYesterday(progress.streak.lastCompletedDate, m.date)
    : false
  return {
    ...progress,
    streak: {
      count: continued ? progress.streak.count + 1 : Math.max(progress.streak.count, 1),
      lastCompletedDate: m.date,
    },
  }
}

export function markSentencePracticed(id: string): UserProgress {
  const progress = getProgress()
  if (!progress.practicedSentenceIds.includes(id)) {
    progress.practicedSentenceIds.push(id)
  }
  if (!progress.dailyMission.sentenceIds.includes(id)) {
    progress.dailyMission.sentenceIds.push(id)
  }
  const updated = creditStreakIfMissionComplete(progress)
  saveProgress(updated)
  return updated
}

export function markWordStudied(id: string): UserProgress {
  const progress = getProgress()
  if (!progress.memorizedWordIds.includes(id)) {
    progress.memorizedWordIds.push(id)
  }
  if (!progress.dailyMission.wordIds.includes(id)) {
    progress.dailyMission.wordIds.push(id)
  }
  const updated = creditStreakIfMissionComplete(progress)
  saveProgress(updated)
  return updated
}

export function toggleFavoriteWord(id: string): UserProgress {
  const progress = getProgress()
  const idx = progress.favoriteWordIds.indexOf(id)
  if (idx >= 0) progress.favoriteWordIds.splice(idx, 1)
  else progress.favoriteWordIds.push(id)
  saveProgress(progress)
  return progress
}

export function markStoryRead(id: string): UserProgress {
  const progress = getProgress()
  if (!progress.readStoryIds.includes(id)) {
    progress.readStoryIds.push(id)
  }
  if (!progress.dailyMission.storyIds.includes(id)) {
    progress.dailyMission.storyIds.push(id)
  }
  const updated = creditStreakIfMissionComplete(progress)
  saveProgress(updated)
  return updated
}

export function getDailyMissionSummary(progress: UserProgress) {
  const m = progress.dailyMission
  const sentences = Math.min(m.sentenceIds.length, DAILY_GOAL.sentences)
  const words = Math.min(m.wordIds.length, DAILY_GOAL.words)
  const stories = Math.min(m.storyIds.length, DAILY_GOAL.stories)
  const done = sentences + words + stories
  const total = DAILY_GOAL.sentences + DAILY_GOAL.words + DAILY_GOAL.stories
  return {
    sentences,
    words,
    stories,
    sentencesGoal: DAILY_GOAL.sentences,
    wordsGoal: DAILY_GOAL.words,
    storiesGoal: DAILY_GOAL.stories,
    percent: Math.round((done / total) * 100),
    complete: done >= total,
  }
}

export function resetAllProgress(): UserProgress {
  const fresh = defaultProgress()
  saveProgress(fresh)
  return fresh
}
