import { describe, expect, it } from 'vitest'
import {
  InvalidMoveError,
  applyMove,
  getLegalDistances,
  getPieceCells,
  isSolved,
  replayMoves,
  solvePuzzle,
  validatePuzzle,
} from '../src/core'
import { difficultyMoveRanges, levels, requiresEveryVehicle } from '../src/data/levels'
import type { Difficulty, Puzzle } from '../src/core'

const samplePuzzle: Puzzle = {
  id: 'sample',
  name: 'Sample',
  size: 6,
  exitRow: 2,
  pieces: [
    { id: 'target', x: 0, y: 2, axis: 'horizontal', length: 2, color: 'white', isTarget: true },
    { id: 'blocker', x: 2, y: 1, axis: 'vertical', length: 2, color: 'blue' },
  ],
}

describe('parking puzzle rule engine', () => {
  it('calculates occupied cells for a length-four piece', () => {
    expect(
      getPieceCells({ id: 'long', x: 1, y: 4, axis: 'horizontal', length: 4, color: 'yellow' }),
    ).toEqual([
      { x: 1, y: 4 },
      { x: 2, y: 4 },
      { x: 3, y: 4 },
      { x: 4, y: 4 },
    ])
  })

  it('only permits slides along the piece axis and respects blockers', () => {
    expect(getLegalDistances(samplePuzzle, samplePuzzle.pieces, 'target')).toEqual([])
    expect(getLegalDistances(samplePuzzle, samplePuzzle.pieces, 'blocker')).toEqual([-1, 1, 2, 3])
  })

  it('allows a target vehicle to make one final slide completely out of the right exit', () => {
    const cleared = applyMove(samplePuzzle, samplePuzzle.pieces, { pieceId: 'blocker', distance: 2 })
    expect(getLegalDistances(samplePuzzle, cleared.pieces, 'target')).toContain(6)

    const escaped = applyMove(samplePuzzle, cleared.pieces, { pieceId: 'target', distance: 6 })
    expect(escaped.escaped).toBe(true)
    expect(escaped.pieces.find((piece) => piece.id === 'target')?.x).toBe(6)
    expect(isSolved(escaped, samplePuzzle)).toBe(true)
  })

  it('rejects illegal moves and movement after the target has escaped', () => {
    expect(() => applyMove(samplePuzzle, samplePuzzle.pieces, { pieceId: 'target', distance: 1 })).toThrow(
      InvalidMoveError,
    )

    const finished = replayMoves(samplePuzzle, [
      { pieceId: 'blocker', distance: 2 },
      { pieceId: 'target', distance: 6 },
    ])
    expect(() => applyMove(samplePuzzle, finished.pieces, { pieceId: 'blocker', distance: -1 })).toThrow(
      InvalidMoveError,
    )
  })

  it('replays a recorded move sequence from the initial state', () => {
    const moves = [
      { pieceId: 'blocker', distance: 2 },
      { pieceId: 'target', distance: 6 },
    ]
    const replayed = replayMoves(samplePuzzle, moves)
    const manual = applyMove(
      samplePuzzle,
      applyMove(samplePuzzle, samplePuzzle.pieces, moves[0]).pieces,
      moves[1],
    )
    expect(replayed).toEqual(manual)
  })

  it('reports invalid placement, target, and overlap data', () => {
    const invalid: Puzzle = {
      ...samplePuzzle,
      id: '',
      exitRow: 7,
      pieces: [
        { id: 'same', x: 0, y: 0, axis: 'horizontal', length: 2, color: 'red' },
        { id: 'same', x: 1, y: 0, axis: 'vertical', length: 2, color: 'blue', isTarget: true },
      ],
    }

    const result = validatePuzzle(invalid)
    expect(result.valid).toBe(false)
    expect(result.errors.join(' ')).toContain('Duplicate piece id')
    expect(result.errors.join(' ')).toContain('overlap')
    expect(result.errors.join(' ')).toContain('horizontal')
  })

  it('finds the minimum two-move solution for a simple puzzle', () => {
    const result = solvePuzzle(samplePuzzle)
    expect(result.status).toBe('solved')
    expect(result.moves).toHaveLength(2)
    expect(isSolved(replayMoves(samplePuzzle, result.moves), samplePuzzle)).toBe(true)
  })

  it('enforces bounded solver searches', () => {
    const result = solvePuzzle(samplePuzzle, { maxDepth: 1 })
    expect(result.status).toBe('limit')
    expect(result.reason).toContain('depth')
  })

  it('can prove that a selected vehicle is indispensable by keeping it stationary', () => {
    const result = solvePuzzle(samplePuzzle, { blockedPieceIds: ['blocker'] })
    expect(result.status).toBe('unsolved')
  })

  it('uses the configured board size rather than assuming a 6 by 6 board', () => {
    const largePuzzle: Puzzle = {
      id: 'large',
      name: 'Large board',
      size: 8,
      exitRow: 4,
      pieces: [
        { id: 'target', x: 0, y: 4, axis: 'horizontal', length: 2, color: 'white', isTarget: true },
        { id: 'blocker', x: 2, y: 3, axis: 'vertical', length: 2, color: 'blue' },
      ],
    }
    const moved = applyMove(largePuzzle, largePuzzle.pieces, { pieceId: 'blocker', distance: 2 })

    expect(getLegalDistances(largePuzzle, moved.pieces, 'target')).toContain(8)
    expect(solvePuzzle(largePuzzle).status).toBe('solved')
  })
})

describe('built-in levels', () => {
  it('contains forty valid, solvable 6x6 puzzles with verified step-by-step solutions', () => {
    expect(levels).toHaveLength(40)
    expect(new Set(levels.map((level) => level.id)).size).toBe(40)

    for (const level of levels) {
      expect(level.size, level.id).toBe(6)
      expect(validatePuzzle(level), level.id).toEqual({ valid: true, errors: [] })
      expect(level.solution, level.id).toBeDefined()
      const state = replayMoves(level, level.solution ?? [])
      expect(isSolved(state, level), level.id).toBe(true)

      const result = solvePuzzle(level, { maxStates: 300_000, maxDepth: 90, maxDurationMs: 5_000 })
      expect(result.status, level.id).toBe('solved')
      expect(result.moves).toHaveLength(level.solution?.length ?? 0)
    }
  }, 30_000)

  it('splits the fixed catalogue into five balanced difficulty tabs with measured metrics', () => {
    const difficulties: Difficulty[] = ['入门', '简单', '进阶', '挑战', '大师']

    for (const difficulty of difficulties) {
      const grouped = levels.filter((level) => level.difficulty === difficulty)
      expect(grouped, difficulty).toHaveLength(8)
      const [minMoves, maxMoves] = difficultyMoveRanges[difficulty]
      for (const level of grouped) {
        expect(level.metrics?.minMoves, level.id).toBeGreaterThanOrEqual(minMoves)
        expect(level.metrics?.minMoves, level.id).toBeLessThanOrEqual(maxMoves)
      }
    }

    for (const level of levels) {
      const metrics = level.metrics
      expect(metrics, level.id).toBeDefined()
      expect(metrics?.minMoves, level.id).toBe(level.solution?.length)
      expect(metrics?.vehicleCount, level.id).toBe(level.pieces.length)
      expect(metrics?.longPieceCount, level.id).toBe(level.pieces.filter((piece) => piece.length >= 3).length)
      expect(metrics?.density, level.id).toBe(
        level.pieces.reduce((total, piece) => total + piece.length, 0) / (level.size * level.size),
      )
      expect(metrics?.exploredStates, level.id).toBeGreaterThan(0)
    }
  })

  it('contains no repeated or mirrored board layouts', () => {
    const layouts = levels.map((level) => canonicalLayout(level))
    expect(new Set(layouts)).toHaveLength(levels.length)
  })

  it('requires every vehicle in challenge and master solutions', () => {
    const strictLevels = levels.filter((level) => requiresEveryVehicle(level.difficulty))
    expect(strictLevels).toHaveLength(16)

    for (const level of strictLevels) {
      const movedPieces = new Set((level.solution ?? []).map((move) => move.pieceId))
      expect(movedPieces.size, level.id).toBe(level.pieces.length)
    }
  })
})

function canonicalLayout(puzzle: Puzzle): string {
  const variants = [false, true].flatMap((mirrorX) => [false, true].map((mirrorY) => {
    const pieces = puzzle.pieces
      .map((piece) => {
        const x = mirrorX
          ? piece.axis === 'horizontal' ? puzzle.size - piece.x - piece.length : puzzle.size - piece.x - 1
          : piece.x
        const y = mirrorY
          ? piece.axis === 'vertical' ? puzzle.size - piece.y - piece.length : puzzle.size - piece.y - 1
          : piece.y
        return `${piece.isTarget ? 'target' : 'car'}:${piece.axis}:${piece.length}:${x},${y}`
      })
      .sort()
    return pieces.join('|')
  }))
  return variants.sort()[0]
}
