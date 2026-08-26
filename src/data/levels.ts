import { solvePuzzle } from '../core'
import type { Puzzle } from '../core'

const sourceLevels: Puzzle[] = [
  {
    id: 'level-01',
    name: '第一条路',
    size: 6,
    exitRow: 2,
    difficulty: '入门',
    pieces: [
      { id: 'target', x: 0, y: 2, axis: 'horizontal', length: 2, color: 'white', isTarget: true },
      { id: 'blue-1', x: 2, y: 1, axis: 'vertical', length: 2, color: 'blue' },
      { id: 'red-1', x: 0, y: 0, axis: 'horizontal', length: 2, color: 'red' },
      { id: 'green-1', x: 5, y: 3, axis: 'vertical', length: 3, color: 'green' },
    ],
  },
  {
    id: 'level-02',
    name: '靠边停车',
    size: 6,
    exitRow: 1,
    difficulty: '入门',
    pieces: [
      { id: 'target', x: 0, y: 1, axis: 'horizontal', length: 2, color: 'white', isTarget: true },
      { id: 'blue-1', x: 2, y: 0, axis: 'vertical', length: 2, color: 'blue' },
      { id: 'yellow-1', x: 0, y: 4, axis: 'horizontal', length: 4, color: 'yellow' },
      { id: 'green-1', x: 5, y: 2, axis: 'vertical', length: 3, color: 'green' },
    ],
  },
  {
    id: 'level-03',
    name: '双重路障',
    size: 6,
    exitRow: 2,
    difficulty: '简单',
    pieces: [
      { id: 'target', x: 0, y: 2, axis: 'horizontal', length: 2, color: 'white', isTarget: true },
      { id: 'blue-1', x: 2, y: 1, axis: 'vertical', length: 2, color: 'blue' },
      { id: 'red-1', x: 4, y: 2, axis: 'vertical', length: 2, color: 'red' },
      { id: 'yellow-1', x: 0, y: 5, axis: 'horizontal', length: 4, color: 'yellow' },
      { id: 'green-1', x: 5, y: 3, axis: 'vertical', length: 3, color: 'green' },
    ],
  },
  {
    id: 'level-04',
    name: '上行让位',
    size: 6,
    exitRow: 3,
    difficulty: '简单',
    pieces: [
      { id: 'target', x: 0, y: 3, axis: 'horizontal', length: 2, color: 'white', isTarget: true },
      { id: 'blue-1', x: 2, y: 2, axis: 'vertical', length: 2, color: 'blue' },
      { id: 'red-1', x: 4, y: 3, axis: 'vertical', length: 3, color: 'red' },
      { id: 'yellow-1', x: 0, y: 4, axis: 'horizontal', length: 4, color: 'yellow' },
      { id: 'green-1', x: 5, y: 0, axis: 'vertical', length: 2, color: 'green' },
    ],
  },
  {
    id: 'level-05',
    name: '转个弯',
    size: 6,
    exitRow: 2,
    difficulty: '进阶',
    pieces: [
      { id: 'target', x: 0, y: 2, axis: 'horizontal', length: 2, color: 'white', isTarget: true },
      { id: 'blue-1', x: 2, y: 1, axis: 'vertical', length: 2, color: 'blue' },
      { id: 'red-1', x: 1, y: 3, axis: 'horizontal', length: 2, color: 'red' },
      { id: 'yellow-1', x: 0, y: 5, axis: 'horizontal', length: 4, color: 'yellow' },
      { id: 'green-1', x: 5, y: 1, axis: 'vertical', length: 3, color: 'green' },
    ],
  },
  {
    id: 'level-06',
    name: '顶端空位',
    size: 6,
    exitRow: 3,
    difficulty: '进阶',
    pieces: [
      { id: 'target', x: 0, y: 3, axis: 'horizontal', length: 2, color: 'white', isTarget: true },
      { id: 'blue-1', x: 3, y: 2, axis: 'vertical', length: 3, color: 'blue' },
      { id: 'red-1', x: 3, y: 1, axis: 'horizontal', length: 2, color: 'red' },
      { id: 'yellow-1', x: 0, y: 5, axis: 'horizontal', length: 4, color: 'yellow' },
      { id: 'green-1', x: 5, y: 0, axis: 'vertical', length: 2, color: 'green' },
    ],
  },
  {
    id: 'level-07',
    name: '三车会车',
    size: 6,
    exitRow: 2,
    difficulty: '进阶',
    pieces: [
      { id: 'target', x: 0, y: 2, axis: 'horizontal', length: 2, color: 'white', isTarget: true },
      { id: 'blue-1', x: 2, y: 1, axis: 'vertical', length: 2, color: 'blue' },
      { id: 'green-1', x: 2, y: 3, axis: 'horizontal', length: 2, color: 'green' },
      { id: 'red-1', x: 4, y: 2, axis: 'vertical', length: 2, color: 'red' },
      { id: 'yellow-1', x: 0, y: 5, axis: 'horizontal', length: 4, color: 'yellow' },
      { id: 'blue-2', x: 5, y: 3, axis: 'vertical', length: 3, color: 'blue' },
    ],
  },
  {
    id: 'level-08',
    name: '末排出口',
    size: 6,
    exitRow: 4,
    difficulty: '进阶',
    pieces: [
      { id: 'target', x: 0, y: 4, axis: 'horizontal', length: 2, color: 'white', isTarget: true },
      { id: 'green-1', x: 2, y: 3, axis: 'vertical', length: 2, color: 'green' },
      { id: 'red-1', x: 4, y: 4, axis: 'vertical', length: 2, color: 'red' },
      { id: 'yellow-1', x: 0, y: 0, axis: 'horizontal', length: 4, color: 'yellow' },
      { id: 'blue-1', x: 5, y: 1, axis: 'vertical', length: 3, color: 'blue' },
    ],
  },
  {
    id: 'level-09',
    name: '长车挪位',
    size: 6,
    exitRow: 2,
    difficulty: '进阶',
    pieces: [
      { id: 'target', x: 0, y: 2, axis: 'horizontal', length: 2, color: 'white', isTarget: true },
      { id: 'blue-1', x: 2, y: 1, axis: 'vertical', length: 3, color: 'blue' },
      { id: 'red-1', x: 4, y: 1, axis: 'vertical', length: 2, color: 'red' },
      { id: 'yellow-1', x: 0, y: 0, axis: 'horizontal', length: 4, color: 'yellow' },
      { id: 'green-1', x: 5, y: 3, axis: 'vertical', length: 3, color: 'green' },
    ],
  },
  {
    id: 'level-10',
    name: '左侧余地',
    size: 6,
    exitRow: 1,
    difficulty: '挑战',
    pieces: [
      { id: 'target', x: 0, y: 1, axis: 'horizontal', length: 2, color: 'white', isTarget: true },
      { id: 'red-1', x: 2, y: 0, axis: 'vertical', length: 3, color: 'red' },
      { id: 'green-1', x: 1, y: 3, axis: 'horizontal', length: 3, color: 'green' },
      { id: 'blue-1', x: 4, y: 1, axis: 'vertical', length: 2, color: 'blue' },
      { id: 'yellow-1', x: 0, y: 5, axis: 'horizontal', length: 4, color: 'yellow' },
      { id: 'red-2', x: 5, y: 3, axis: 'vertical', length: 3, color: 'red' },
    ],
  },
  {
    id: 'level-11',
    name: '中央长条',
    size: 6,
    exitRow: 3,
    difficulty: '挑战',
    pieces: [
      { id: 'target', x: 0, y: 3, axis: 'horizontal', length: 2, color: 'white', isTarget: true },
      { id: 'blue-1', x: 2, y: 1, axis: 'vertical', length: 3, color: 'blue' },
      { id: 'red-1', x: 2, y: 5, axis: 'horizontal', length: 2, color: 'red' },
      { id: 'green-1', x: 4, y: 3, axis: 'vertical', length: 2, color: 'green' },
      { id: 'yellow-1', x: 0, y: 4, axis: 'horizontal', length: 4, color: 'yellow' },
      { id: 'blue-2', x: 5, y: 0, axis: 'vertical', length: 3, color: 'blue' },
    ],
  },
  {
    id: 'level-12',
    name: '最后冲刺',
    size: 6,
    exitRow: 2,
    difficulty: '挑战',
    pieces: [
      { id: 'target', x: 0, y: 2, axis: 'horizontal', length: 2, color: 'white', isTarget: true },
      { id: 'green-1', x: 2, y: 1, axis: 'vertical', length: 3, color: 'green' },
      { id: 'red-1', x: 0, y: 5, axis: 'horizontal', length: 2, color: 'red' },
      { id: 'blue-1', x: 4, y: 2, axis: 'vertical', length: 3, color: 'blue' },
      { id: 'yellow-1', x: 0, y: 0, axis: 'horizontal', length: 4, color: 'yellow' },
      { id: 'red-2', x: 5, y: 0, axis: 'vertical', length: 2, color: 'red' },
    ],
  },
]

/**
 * Solutions are calculated once during module initialization. This keeps the
 * level source concise while exposing a verified, minimum-move solution to UI.
 */
export const levels: Puzzle[] = sourceLevels.map((puzzle) => {
  const result = solvePuzzle(puzzle, { maxStates: 20_000, maxDepth: 40, maxDurationMs: 1_000 })
  if (result.status !== 'solved') {
    throw new Error(`Level ${puzzle.id} has no bounded solution: ${result.reason ?? result.status}`)
  }
  return { ...puzzle, solution: result.moves }
})

export function getPuzzleById(id: string): Puzzle | undefined {
  return levels.find((puzzle) => puzzle.id === id)
}
