import { describe, expect, it } from 'vitest'
import { solvePuzzle } from '../src/core'
import { levels, requiresEveryVehicle } from '../src/data/levels'

const releaseIt = process.env.CATALOG_RELEASE === '1' ? it : it.skip
const selectedLevelId = process.env.CATALOG_LEVEL
const strictLevels = levels.filter(
  (candidate) => requiresEveryVehicle(candidate.difficulty) && (!selectedLevelId || candidate.id === selectedLevelId),
)

/**
 * Run before publishing a replacement catalogue. It is intentionally separate
 * from the fast unit suite because proving every locked vehicle explores the
 * full state space for 192 constrained boards.
 */
describe('catalogue release proof', () => {
  releaseIt('proves every challenge and master vehicle is indispensable', () => {
    expect(strictLevels.length, `Unknown catalogue level: ${selectedLevelId ?? 'all'}`).toBeGreaterThan(0)

    for (const level of strictLevels) {
      for (const piece of level.pieces.filter((candidate) => !candidate.isTarget)) {
        const locked = solvePuzzle(level, {
          maxStates: 500_000,
          maxDepth: 100,
          maxDurationMs: 8_000,
          blockedPieceIds: [piece.id],
        })
        expect(locked.status, `${level.id} requires ${piece.id}`).toBe('unsolved')
      }
    }
  }, 120_000)
})
