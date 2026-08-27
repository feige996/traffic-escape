export type Axis = 'horizontal' | 'vertical'

export type PieceColor = 'red' | 'blue' | 'green' | 'yellow' | 'white' | string

export type Difficulty = '入门' | '简单' | '进阶' | '挑战' | '大师'

/** A movable vehicle or long block. Coordinates are zero-based. */
export interface Piece {
  id: string
  x: number
  y: number
  axis: Axis
  length: number
  color: PieceColor
  isTarget?: boolean
}

/** A right-exit parking puzzle. The initial board is always fully in bounds. */
export interface Puzzle {
  id: string
  name: string
  size: number
  exitRow: number
  pieces: Piece[]
  difficulty?: Difficulty
  metrics?: DifficultyMetrics
  solution?: Move[]
}

/** BFS-verified data used to sort and present the static level catalogue. */
export interface DifficultyMetrics {
  minMoves: number
  vehicleCount: number
  longPieceCount: number
  density: number
  exploredStates: number
}

/** One continuous slide. Positive distances move right/down; negative move left/up. */
export interface Move {
  pieceId: string
  distance: number
}

/**
 * Runtime board data. When escaped is true, the target vehicle has x === size
 * and is intentionally no longer represented by occupied board cells.
 */
export interface BoardState {
  pieces: Piece[]
  escaped: boolean
}

export interface Cell {
  x: number
  y: number
}

export interface ValidationResult {
  valid: boolean
  errors: string[]
}

export interface SolveOptions {
  maxStates?: number
  maxDepth?: number
  maxDurationMs?: number
  /** Offline catalogue validation can keep selected vehicles stationary. */
  blockedPieceIds?: readonly string[]
}

export type SolveStatus = 'solved' | 'unsolved' | 'limit' | 'invalid'

export interface SolveResult {
  status: SolveStatus
  moves: Move[]
  visitedStates: number
  depth: number
  reason?: string
}
