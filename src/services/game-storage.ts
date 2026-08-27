import type { Move } from '../core'

export interface PlaybackRecord {
  moves: Move[]
  durationMs: number
  completedAt: number
}

export interface PuzzleProgress {
  completed: boolean
  best?: PlaybackRecord
  latest?: PlaybackRecord
}

export interface SavedSession {
  moves: Move[]
  cursor: number
  startedAt: number
}

export interface SavedGameData {
  version: 3
  progress: Record<string, PuzzleProgress>
  sessions: Record<string, SavedSession>
}

export interface GameStorage {
  load(): Promise<SavedGameData>
  save(data: SavedGameData): Promise<void>
}

const STORAGE_KEY = 'traffic-escape:v3'

export const emptySavedGameData = (): SavedGameData => ({
  version: 3,
  progress: {},
  sessions: {},
})

class BrowserGameStorage implements GameStorage {
  async load(): Promise<SavedGameData> {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (!raw) return emptySavedGameData()

      const parsed: unknown = JSON.parse(raw)
      if (!isSavedGameData(parsed)) return emptySavedGameData()
      return parsed
    } catch {
      return emptySavedGameData()
    }
  }

  async save(data: SavedGameData): Promise<void> {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
      // The game stays playable when storage is unavailable or full.
    }
  }
}

function isSavedGameData(value: unknown): value is SavedGameData {
  if (!value || typeof value !== 'object') return false
  const candidate = value as Partial<SavedGameData>
  return candidate.version === 3 && typeof candidate.progress === 'object' && typeof candidate.sessions === 'object'
}

export const gameStorage: GameStorage = new BrowserGameStorage()
