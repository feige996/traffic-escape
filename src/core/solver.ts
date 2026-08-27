import { applyMove, getLegalDistances, isSolved, validatePuzzle } from './engine'
import type { Move, Piece, Puzzle, SolveOptions, SolveResult } from './types'

const DEFAULT_OPTIONS: Required<SolveOptions> = {
  maxStates: 100_000,
  maxDepth: 80,
  maxDurationMs: 2_500,
  blockedPieceIds: [],
}

interface SearchNode {
  pieces: Piece[]
  moves: Move[]
}

/**
 * Breadth-first solver where one edge is one continuous vehicle slide. It finds
 * a minimum-move solution unless a caller-provided resource bound is reached.
 */
export function solvePuzzle(puzzle: Puzzle, options: SolveOptions = {}): SolveResult {
  const validation = validatePuzzle(puzzle)
  if (!validation.valid) {
    return {
      status: 'invalid',
      moves: [],
      visitedStates: 0,
      depth: 0,
      reason: validation.errors.join(' '),
    }
  }

  const limits = { ...DEFAULT_OPTIONS, ...options }
  const blockedPieceIds = new Set(options.blockedPieceIds)
  const queue: SearchNode[] = [{ pieces: puzzle.pieces.map((piece) => ({ ...piece })), moves: [] }]
  const seen = new Set<string>([stateKey(puzzle.pieces)])
  const startedAt = Date.now()
  let cursor = 0
  let reachedDepthLimit = false

  while (cursor < queue.length) {
    if (Date.now() - startedAt > limits.maxDurationMs) {
      return limitedResult(queue, seen, 'Solver time limit reached.')
    }

    const node = queue[cursor]
    cursor += 1

    if (node.moves.length >= limits.maxDepth) {
      reachedDepthLimit = true
      continue
    }

    for (const piece of node.pieces) {
      if (blockedPieceIds.has(piece.id)) continue
      for (const distance of getLegalDistances(puzzle, node.pieces, piece.id)) {
        const move = { pieceId: piece.id, distance }
        const nextState = applyMove(puzzle, node.pieces, move)
        const nextMoves = [...node.moves, move]

        if (isSolved(nextState, puzzle)) {
          return {
            status: 'solved',
            moves: nextMoves,
            visitedStates: seen.size,
            depth: nextMoves.length,
          }
        }

        const key = stateKey(nextState.pieces)
        if (seen.has(key)) {
          continue
        }
        if (seen.size >= limits.maxStates) {
          return limitedResult(queue, seen, 'Solver state limit reached.')
        }

        seen.add(key)
        queue.push({ pieces: nextState.pieces, moves: nextMoves })
      }
    }
  }

  if (reachedDepthLimit) {
    return limitedResult(queue, seen, 'Solver depth limit reached.')
  }

  return { status: 'unsolved', moves: [], visitedStates: seen.size, depth: 0 }
}

function limitedResult(queue: SearchNode[], seen: Set<string>, reason: string): SolveResult {
  const exploredDepth = queue.reduce((maxDepth, node) => Math.max(maxDepth, node.moves.length), 0)
  return {
    status: 'limit',
    moves: [],
    visitedStates: seen.size,
    depth: exploredDepth,
    reason,
  }
}

function stateKey(pieces: readonly Piece[]): string {
  return pieces.map((piece) => `${piece.id}:${piece.x},${piece.y}`).join('|')
}
