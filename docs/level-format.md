# 停车场突围：关卡数据格式

## 设计约定

关卡描述的是初始状态，不记录渲染坐标或像素值。`x` 与 `y` 都是零基格子坐标，且表示棋子的左上起点；横向棋子的长度沿 `x` 延伸，纵向棋子的长度沿 `y` 延伸。

首发关卡使用 `size: 6`、一个位于右侧的出口和 40 组原创棋子配置。`Puzzle.size` 是规则引擎的通用字段，但首发题库校验器只接受 `6`；尺寸不是首发关卡作者可选参数。未来启用 `N x N` 时沿用该字段，并为新的题库版本补充迁移规则。

## TypeScript 接口

```ts
type Axis = 'horizontal' | 'vertical'

type PieceColor = 'red' | 'blue' | 'green' | 'yellow' | 'white'

type Difficulty = '入门' | '简单' | '进阶' | '挑战' | '大师'

interface Piece {
  id: string
  x: number
  y: number
  axis: Axis
  length: number
  color: PieceColor
  isTarget?: boolean
}

interface Move {
  pieceId: string
  distance: number
}

interface DifficultyMetrics {
  minMoves: number
  vehicleCount: number
  longPieceCount: number
  density: number
  exploredStates: number
}

interface Puzzle {
  id: string
  name: string
  size: number
  difficulty: Difficulty
  metrics: DifficultyMetrics
  exitRow: number
  pieces: Piece[]
  solution: Move[]
}
```

`color` 是首发视觉主题属性，不参与规则判断；`id` 在同一个关卡中必须唯一且稳定，不能在版本更新中随意改名，否则已保存的回放无法重放。

## 示例

下面是仅用于说明格式的小关卡，不能替代首发的原创题库：

```ts
const example: Puzzle = {
  id: 'example-01',
  name: '试跑',
  difficulty: '入门',
  size: 6,
  metrics: {
    minMoves: 2,
    vehicleCount: 3,
    longPieceCount: 1,
    density: 7 / 36,
    exploredStates: 14,
  },
  exitRow: 2,
  pieces: [
    { id: 'target', x: 0, y: 2, axis: 'horizontal', length: 2, color: 'white', isTarget: true },
    { id: 'red-1', x: 3, y: 0, axis: 'vertical', length: 3, color: 'red' },
    { id: 'yellow-1', x: 0, y: 4, axis: 'horizontal', length: 2, color: 'yellow' },
  ],
  solution: [
    { pieceId: 'red-1', distance: 3 },
    { pieceId: 'target', distance: 4 },
  ],
}
```

最后一步中，目标车到达右边界；界面随后播放驶出动画。操作序列不存储显示坐标，因此同一套数据可用于鼠标操作、触控、逐步解答和自动回放。

上例的 `DifficultyMetrics` 展示字段含义：`minMoves` 是由 BFS 得到的最短步数；`vehicleCount` 是棋子总数；`longPieceCount` 统计长度大于等于 3 的棋子；`density` 是棋子占用格数除以 `36`；`exploredStates` 是固定 BFS 选项下求得最短解前探索的状态数。除 `minMoves` 外，其余指标仅作为同步排序和质量检查的辅助信息。

## 校验规则

载入或发布关卡前，必须执行以下校验：

- `size` 为大于等于 `2` 的整数；首发题库强制 `size === 6`，`exitRow` 为 `0 <= exitRow < size` 的整数。
- 每个棋子 `length` 为整数，首发允许 `2`、`3`、`4`；规则层以 `size` 为上限。
- 每个棋子的起点与长度都在棋盘范围内。
- 任意两棋子的占用格不可重叠。
- 恰好有一个 `isTarget: true` 的棋子；它必须横向、其 `y` 等于 `exitRow`。
- `solution` 不得为空；从初始状态逐条应用时，每一条都必须合法，最后必须达到通关状态。
- `difficulty` 必须是五个中文联合类型之一；40 个首发关卡中每个标签必须恰好出现 8 次。
- `minMoves` 必须落在所属难度的发布范围：入门 `2-6`、简单 `7-12`、进阶 `13-22`、挑战 `23-32`、大师 `33+`。
- 对挑战与大师，最短解必须包含每个 `pieceId`；依次锁定任意非目标车并重新求解时均须无解。这两项证明车辆不是只用于装饰或虚假的难度填充。
- `metrics` 必须以当前固定 BFS 配置重新计算：`minMoves` 等于 `solution.length`，`vehicleCount` 与 `pieces.length` 一致，`longPieceCount` 与长度大于等于 3 的棋子数量一致，`density` 等于总占用格数除以 `size * size`，`exploredStates` 为正整数。

未通过校验的关卡不可出现在关卡选择页。开发环境和测试中应显示具体的关卡 ID 与失败原因，方便修复题库。

## 状态与回放格式

玩家回放、最佳成绩和草稿均引用关卡 ID，不复制完整 `Puzzle`：

```ts
interface ReplayRecord {
  moves: Move[]
  cursor: number
  elapsedMs: number
  completedAt?: number
}

interface LevelProgress {
  draft?: ReplayRecord
  lastCompleted?: ReplayRecord
  best?: ReplayRecord
}
```

`cursor` 指向当前已经生效的操作数，范围为 `0` 到 `moves.length`。撤销只减少 `cursor`，重做只增加 `cursor`；当玩家在撤销后提交新移动时，丢弃游标之后的旧分支。展示本局步数、回放和存档恢复时，一律使用 `moves.slice(0, cursor)` 重建棋盘。
