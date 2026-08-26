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
import { levels } from '../src/data/levels'
import type { Puzzle } from '../src/core'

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
  it('contains twelve valid, solvable puzzles with verified step-by-step solutions', () => {
    expect(levels).toHaveLength(12)

    for (const level of levels) {
      expect(validatePuzzle(level), level.id).toEqual({ valid: true, errors: [] })
      expect(level.solution, level.id).toBeDefined()
      const state = replayMoves(level, level.solution ?? [])
      expect(isSolved(state, level), level.id).toBe(true)

      const result = solvePuzzle(level, { maxStates: 20_000, maxDepth: 40 })
      expect(result.status, level.id).toBe('solved')
      expect(result.moves).toHaveLength(level.solution?.length ?? 0)
    }
  })
})
