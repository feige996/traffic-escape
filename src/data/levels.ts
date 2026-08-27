import { replayMoves, validatePuzzle } from '../core'
import type { Difficulty, Puzzle } from '../core'
import { generatedLevels } from './level-catalog'

const difficultyOrder: Difficulty[] = ['入门', '简单', '进阶', '挑战', '大师']

export const difficultyMoveRanges: Record<Difficulty, readonly [number, number]> = {
  入门: [2, 6],
  简单: [7, 12],
  进阶: [13, 22],
  挑战: [23, 32],
  大师: [33, Number.POSITIVE_INFINITY],
}

const names: Record<Difficulty, string[]> = {
  入门: ['找到出口', '轻松让位', '直线通行', '第一次调度', '侧方空位', '避开长车', '先后次序', '终点在右'],
  简单: ['双车协作', '错位停车', '窄道回转', '借位通行', '交叉让行', '临时车道', '环形调度', '最后一格'],
  进阶: ['连锁反应', '三段让位', '交错车流', '密集调度', '封闭转角', '交叉出口', '多车接力', '精确换位'],
  挑战: ['连续封锁', '反向调度', '长车困局', '拥堵核心', '闭环车位', '双线阻断', '错位连锁', '极限腾挪'],
  大师: ['全场调度', '四重封锁', '高密度转向', '交错迷阵', '长线突围', '终局车阵', '层层解锁', '大师试炼'],
}

const levelCounters: Record<Difficulty, number> = {
  入门: 0,
  简单: 0,
  进阶: 0,
  挑战: 0,
  大师: 0,
}

validateCatalogShape()
const orderedGeneratedLevels = [...generatedLevels].sort(
  (left, right) => difficultyOrder.indexOf(left.difficulty) - difficultyOrder.indexOf(right.difficulty),
)

/**
 * The catalogue is generated and proven offline. The browser only validates
 * its fixed data and replays its embedded minimum-move solution, keeping the
 * level picker responsive on mobile devices.
 */
export const levels: Puzzle[] = orderedGeneratedLevels.map((entry, index) => {
  const target = entry.pieces.find((piece) => piece.isTarget)
  if (!target) throw new Error(`Generated level ${index + 1} is missing the target vehicle.`)

  const sequence = levelCounters[entry.difficulty]
  levelCounters[entry.difficulty] += 1
  const puzzle: Puzzle = {
    id: `level-${String(index + 1).padStart(2, '0')}`,
    name: names[entry.difficulty][sequence],
    size: 6,
    exitRow: target.y,
    pieces: entry.pieces.map((piece) => ({ ...piece })),
    difficulty: entry.difficulty,
  }
  const [minMoves, maxMoves] = difficultyMoveRanges[entry.difficulty]
  const solution = entry.result.moves.map((move) => ({ ...move }))

  const validation = validatePuzzle(puzzle)
  if (!validation.valid) {
    throw new Error(`Generated level ${puzzle.id} is invalid: ${validation.errors.join(' ')}`)
  }
  if (solution.length < minMoves || solution.length > maxMoves) {
    throw new Error(`Generated level ${puzzle.id} falls outside the ${entry.difficulty} move range.`)
  }

  const replayed = replayMoves(puzzle, solution)
  if (!replayed.escaped) throw new Error(`Generated level ${puzzle.id} has an invalid solution.`)

  if (requiresEveryVehicle(entry.difficulty)) {
    const movedPieces = new Set(solution.map((move) => move.pieceId))
    if (!puzzle.pieces.every((piece) => movedPieces.has(piece.id))) {
      throw new Error(`Generated level ${puzzle.id} does not move every vehicle.`)
    }
  }

  const occupiedCells = puzzle.pieces.reduce((total, piece) => total + piece.length, 0)
  return {
    ...puzzle,
    solution,
    metrics: {
      minMoves: solution.length,
      vehicleCount: puzzle.pieces.length,
      longPieceCount: puzzle.pieces.filter((piece) => piece.length >= 3).length,
      density: occupiedCells / (puzzle.size * puzzle.size),
      exploredStates: entry.result.visitedStates,
    },
  }
})

function validateCatalogShape(): void {
  for (const difficulty of difficultyOrder) {
    const count = generatedLevels.filter((level) => level.difficulty === difficulty).length
    if (count !== 8) throw new Error(`Expected eight ${difficulty} levels, received ${count}.`)
  }
}

export function requiresEveryVehicle(difficulty: Difficulty | undefined): boolean {
  return difficulty === '挑战' || difficulty === '大师'
}

export function getPuzzleById(id: string): Puzzle | undefined {
  return levels.find((puzzle) => puzzle.id === id)
}
