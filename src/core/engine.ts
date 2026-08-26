import type { BoardState, Cell, Move, Piece, Puzzle, ValidationResult } from './types'

export class InvalidMoveError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'InvalidMoveError'
  }
}

const isInteger = (value: number): boolean => Number.isInteger(value)

export function clonePieces(pieces: readonly Piece[]): Piece[] {
  return pieces.map((piece) => ({ ...piece }))
}

export function createBoardState(puzzle: Puzzle): BoardState {
  return { pieces: clonePieces(puzzle.pieces), escaped: false }
}

export function getPieceCells(piece: Piece): Cell[] {
  const cells: Cell[] = []

  for (let offset = 0; offset < piece.length; offset += 1) {
    cells.push({
      x: piece.axis === 'horizontal' ? piece.x + offset : piece.x,
      y: piece.axis === 'vertical' ? piece.y + offset : piece.y,
    })
  }

  return cells
}

export function isPieceOnBoard(piece: Piece, size: number): boolean {
  return getPieceCells(piece).every(
    (cell) => cell.x >= 0 && cell.x < size && cell.y >= 0 && cell.y < size,
  )
}

/** Creates an occupancy map for all pieces that are still inside the board. */
export function getOccupiedCells(pieces: readonly Piece[], size: number): Map<string, string> {
  const occupied = new Map<string, string>()

  for (const piece of pieces) {
    for (const cell of getPieceCells(piece)) {
      if (cell.x >= 0 && cell.x < size && cell.y >= 0 && cell.y < size) {
        occupied.set(cellKey(cell.x, cell.y), piece.id)
      }
    }
  }

  return occupied
}

export function getLegalDistances(
  puzzle: Puzzle,
  pieces: readonly Piece[],
  pieceId: string,
): number[] {
  const piece = pieces.find((candidate) => candidate.id === pieceId)
  if (!piece || !isPieceOnBoard(piece, puzzle.size)) {
    return []
  }

  const occupied = getOccupiedCells(pieces, puzzle.size)
  const isBlocked = (x: number, y: number): boolean => {
    const occupant = occupied.get(cellKey(x, y))
    return occupant !== undefined && occupant !== piece.id
  }

  let backward = 0
  let forward = 0

  if (piece.axis === 'horizontal') {
    for (let x = piece.x - 1; x >= 0 && !isBlocked(x, piece.y); x -= 1) {
      backward += 1
    }
    for (let x = piece.x + piece.length; x < puzzle.size && !isBlocked(x, piece.y); x += 1) {
      forward += 1
    }
  } else {
    for (let y = piece.y - 1; y >= 0 && !isBlocked(piece.x, y); y -= 1) {
      backward += 1
    }
    for (let y = piece.y + piece.length; y < puzzle.size && !isBlocked(piece.x, y); y += 1) {
      forward += 1
    }
  }

  const distances: number[] = []
  for (let distance = -backward; distance < 0; distance += 1) {
    distances.push(distance)
  }
  for (let distance = 1; distance <= forward; distance += 1) {
    distances.push(distance)
  }

  // The final escape is a valid continuous slide only after the route to the edge is clear.
  if (
    piece.isTarget &&
    piece.axis === 'horizontal' &&
    piece.y === puzzle.exitRow &&
    forward === puzzle.size - (piece.x + piece.length)
  ) {
    const escapeDistance = puzzle.size - piece.x
    if (!distances.includes(escapeDistance)) {
      distances.push(escapeDistance)
    }
  }

  return distances
}

export function applyMove(puzzle: Puzzle, pieces: readonly Piece[], move: Move): BoardState {
  if (isSolved({ pieces: clonePieces(pieces), escaped: false }, puzzle)) {
    throw new InvalidMoveError('The puzzle has already been solved.')
  }

  if (!isInteger(move.distance) || move.distance === 0) {
    throw new InvalidMoveError('A move distance must be a non-zero integer.')
  }

  const piece = pieces.find((candidate) => candidate.id === move.pieceId)
  if (!piece) {
    throw new InvalidMoveError(`Unknown piece: ${move.pieceId}`)
  }

  const legalDistances = getLegalDistances(puzzle, pieces, move.pieceId)
  if (!legalDistances.includes(move.distance)) {
    throw new InvalidMoveError(`Illegal move for ${move.pieceId}: ${move.distance}`)
  }

  const isEscape =
    piece.isTarget === true &&
    piece.axis === 'horizontal' &&
    piece.y === puzzle.exitRow &&
    move.distance === puzzle.size - piece.x

  const nextPieces = pieces.map((candidate) => {
    if (candidate.id !== move.pieceId) {
      return { ...candidate }
    }

    if (isEscape) {
      return { ...candidate, x: puzzle.size }
    }

    return candidate.axis === 'horizontal'
      ? { ...candidate, x: candidate.x + move.distance }
      : { ...candidate, y: candidate.y + move.distance }
  })

  return { pieces: nextPieces, escaped: isEscape }
}

export function replayMoves(puzzle: Puzzle, moves: readonly Move[]): BoardState {
  let state = createBoardState(puzzle)

  for (const move of moves) {
    state = applyMove(puzzle, state.pieces, move)
  }

  return state
}

export function isSolved(state: BoardState, puzzle?: Puzzle): boolean {
  if (state.escaped) {
    return true
  }

  if (!puzzle) {
    return false
  }

  const target = state.pieces.find((piece) => piece.isTarget)
  return target !== undefined && target.x >= puzzle.size
}

export function validatePuzzle(puzzle: Puzzle): ValidationResult {
  const errors: string[] = []

  if (!isInteger(puzzle.size) || puzzle.size < 2) {
    errors.push('Board size must be an integer of at least 2.')
  }
  if (!isInteger(puzzle.exitRow) || puzzle.exitRow < 0 || puzzle.exitRow >= puzzle.size) {
    errors.push('exitRow must be a valid zero-based board row.')
  }
  if (!puzzle.id.trim()) {
    errors.push('Puzzle id is required.')
  }
  if (!puzzle.name.trim()) {
    errors.push('Puzzle name is required.')
  }
  if (puzzle.pieces.length === 0) {
    errors.push('A puzzle must contain at least one piece.')
  }

  const pieceIds = new Set<string>()
  const occupied = new Map<string, string>()
  let targetCount = 0

  for (const piece of puzzle.pieces) {
    if (!piece.id.trim()) {
      errors.push('Every piece needs an id.')
    } else if (pieceIds.has(piece.id)) {
      errors.push(`Duplicate piece id: ${piece.id}`)
    }
    pieceIds.add(piece.id)

    if (piece.axis !== 'horizontal' && piece.axis !== 'vertical') {
      errors.push(`Piece ${piece.id} has an invalid axis.`)
    }
    if (!isInteger(piece.length) || piece.length < 1 || piece.length > puzzle.size) {
      errors.push(`Piece ${piece.id} has an invalid length.`)
    }
    if (!isInteger(piece.x) || !isInteger(piece.y)) {
      errors.push(`Piece ${piece.id} must use integer coordinates.`)
    }
    if (!isPieceOnBoard(piece, puzzle.size)) {
      errors.push(`Piece ${piece.id} is outside the board.`)
    }

    for (const cell of getPieceCells(piece)) {
      const key = cellKey(cell.x, cell.y)
      const priorPiece = occupied.get(key)
      if (priorPiece) {
        errors.push(`Pieces ${priorPiece} and ${piece.id} overlap at ${toCoordinate(cell.x, cell.y)}.`)
      }
      occupied.set(key, piece.id)
    }

    if (piece.isTarget) {
      targetCount += 1
      if (piece.axis !== 'horizontal') {
        errors.push('The target piece must be horizontal for a right-side exit.')
      }
      if (piece.y !== puzzle.exitRow) {
        errors.push('The target piece must start on the exit row.')
      }
    }
  }

  if (targetCount !== 1) {
    errors.push('A puzzle must contain exactly one target piece.')
  }

  return { valid: errors.length === 0, errors }
}

export function columnLabel(index: number): string {
  if (!isInteger(index) || index < 0) {
    return ''
  }

  let result = ''
  let current = index
  do {
    result = String.fromCharCode(65 + (current % 26)) + result
    current = Math.floor(current / 26) - 1
  } while (current >= 0)
  return result
}

export function toCoordinate(x: number, y: number): string {
  return `${columnLabel(x)}${y + 1}`
}

function cellKey(x: number, y: number): string {
  return `${x},${y}`
}
