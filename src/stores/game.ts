import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { applyMove, getLegalDistances, replayMoves, type Move } from '../core'
import { getPuzzleById, levels } from '../data/levels'
import {
  emptySavedGameData,
  gameStorage,
  type PlaybackRecord,
  type PuzzleProgress,
  type SavedGameData,
} from '../services/game-storage'

const cloneMoves = (moves: readonly Move[]): Move[] => moves.map((move) => ({ ...move }))

export const useGameStore = defineStore('game', () => {
  const data = ref<SavedGameData>(emptySavedGameData())
  const activePuzzleId = ref(levels[0]?.id ?? '')
  const history = ref<Move[]>([])
  const cursor = ref(0)
  const startedAt = ref(Date.now())
  const hydrated = ref(false)

  const activePuzzle = computed(() => getPuzzleById(activePuzzleId.value) ?? levels[0])
  const activeMoves = computed(() => history.value.slice(0, cursor.value))
  const boardState = computed(() => {
    const puzzle = activePuzzle.value
    return puzzle ? replayMoves(puzzle, activeMoves.value) : createBoardStatePlaceholder()
  })
  const isSolved = computed(() => boardState.value.escaped)
  const canUndo = computed(() => cursor.value > 0)
  const canRedo = computed(() => cursor.value < history.value.length)
  const moveCount = computed(() => cursor.value)
  const completedCount = computed(() => levels.filter((level) => data.value.progress[level.id]?.completed).length)

  async function hydrate(): Promise<void> {
    if (hydrated.value) return
    data.value = await gameStorage.load()
    const firstPuzzle = activePuzzle.value
    if (firstPuzzle) restoreSession(firstPuzzle.id)
    hydrated.value = true
  }

  function startPuzzle(puzzleId: string): void {
    const puzzle = getPuzzleById(puzzleId)
    if (!puzzle) return
    activePuzzleId.value = puzzle.id
    restoreSession(puzzle.id)
  }

  function tryMove(move: Move): boolean {
    const puzzle = activePuzzle.value
    if (!puzzle || isSolved.value) return false

    const stateBeforeMove = boardState.value
    const legalDistances = getLegalDistances(puzzle, stateBeforeMove.pieces, move.pieceId)
    if (!legalDistances.includes(move.distance)) return false

    const nextState = applyMove(puzzle, stateBeforeMove.pieces, move)
    history.value = [...history.value.slice(0, cursor.value), { ...move }]
    cursor.value += 1
    saveSession()

    if (nextState.escaped) recordCompletion()
    return true
  }

  function undo(): void {
    if (!canUndo.value) return
    cursor.value -= 1
    saveSession()
  }

  function redo(): void {
    if (!canRedo.value) return
    cursor.value += 1
    saveSession()
  }

  function restart(): void {
    history.value = []
    cursor.value = 0
    startedAt.value = Date.now()
    saveSession()
  }

  function getProgress(puzzleId: string): PuzzleProgress | undefined {
    return data.value.progress[puzzleId]
  }

  function durationForCurrentRun(): number {
    return Math.max(0, Date.now() - startedAt.value)
  }

  function restoreSession(puzzleId: string): void {
    const session = data.value.sessions[puzzleId]
    if (!session) {
      history.value = []
      cursor.value = 0
      startedAt.value = Date.now()
      return
    }

    history.value = cloneMoves(session.moves)
    cursor.value = Math.min(Math.max(0, session.cursor), history.value.length)
    startedAt.value = session.startedAt || Date.now()
  }

  function saveSession(): void {
    const puzzle = activePuzzle.value
    if (!puzzle) return

    data.value.sessions[puzzle.id] = {
      moves: cloneMoves(history.value),
      cursor: cursor.value,
      startedAt: startedAt.value,
    }
    persist()
  }

  function recordCompletion(): void {
    const puzzle = activePuzzle.value
    if (!puzzle) return

    const record: PlaybackRecord = {
      moves: cloneMoves(activeMoves.value),
      durationMs: durationForCurrentRun(),
      completedAt: Date.now(),
    }
    const current = data.value.progress[puzzle.id]
    const shouldReplaceBest = !current?.best || record.moves.length < current.best.moves.length

    data.value.progress[puzzle.id] = {
      completed: true,
      latest: record,
      best: shouldReplaceBest ? record : current.best,
    }
    delete data.value.sessions[puzzle.id]
    persist()
  }

  function persist(): void {
    void gameStorage.save(data.value)
  }

  return {
    activePuzzleId,
    activePuzzle,
    activeMoves,
    boardState,
    isSolved,
    canUndo,
    canRedo,
    moveCount,
    completedCount,
    hydrated,
    hydrate,
    startPuzzle,
    tryMove,
    undo,
    redo,
    restart,
    getProgress,
    durationForCurrentRun,
  }
})

function createBoardStatePlaceholder() {
  return { pieces: [], escaped: false }
}
