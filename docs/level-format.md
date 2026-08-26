# 停车场突围：关卡数据格式

## 设计约定

关卡描述的是初始状态，不记录渲染坐标或像素值。`x` 与 `y` 都是零基格子坐标，且表示棋子的左上起点；横向棋子的长度沿 `x` 延伸，纵向棋子的长度沿 `y` 延伸。

首发关卡使用 `size: 6`、一个位于右侧的出口和 12 组原创棋子配置。规则层支持其他正方形 `size`，但该能力不是首发关卡编辑界面的一部分。

## TypeScript 接口

```ts
type Axis = 'horizontal' | 'vertical'

type PieceColor = 'red' | 'blue' | 'green' | 'yellow' | 'white'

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

interface Puzzle {
  id: string
  name: string
  difficulty: 'primary' | 'intermediate' | 'advanced' | 'expert' | 'master'
  size: number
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
  difficulty: 'primary',
  size: 6,
  exitRow: 2,
  pieces: [
    { id: 'target', x: 0, y: 2, axis: 'horizontal', length: 2, color: 'white', isTarget: true },
    { id: 'red-1', x: 3, y: 0, axis: 'vertical', length: 3, color: 'red' },
    { id: 'yellow-1', x: 1, y: 4, axis: 'horizontal', length: 4, color: 'yellow' },
  ],
  solution: [
    { pieceId: 'red-1', distance: 2 },
    { pieceId: 'target', distance: 4 },
  ],
}
```

最后一步中，目标车到达右边界；界面随后播放驶出动画。操作序列不存储显示坐标，因此同一套数据可用于鼠标操作、触控、逐步解答和自动回放。

## 校验规则

载入或发布关卡前，必须执行以下校验：

- `size` 为大于等于 `2` 的整数；首发题库固定为 `6`。
- `exitRow` 为 `0 <= exitRow < size` 的整数。
- 每个棋子 `length` 为整数，首发允许 `2`、`3`、`4`；底层上限为 `size`。
- 每个棋子的起点与长度都在棋盘范围内。
- 任意两棋子的占用格不可重叠。
- 恰好有一个 `isTarget: true` 的棋子；它必须横向、其 `y` 等于 `exitRow`。
- `solution` 不得为空；从初始状态逐条应用时，每一条都必须合法，最后必须达到通关状态。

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
