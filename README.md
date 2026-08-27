# Traffic Escape

浏览器停车场突围益智游戏。移动横向和纵向车辆，让白色目标车从右侧出口驶出。

## Development

```bash
npm install
npm run dev
```

常用验证命令：

```bash
npm run type-check
npm test
npm run build
```

## Project Notes

- 首发提供 40 个原创 `6 x 6` 关卡，按入门、简单、进阶、挑战、大师分为五组，每组 8 关。
- 使用 Pinia 管理对局，使用浏览器 localStorage 保存进度、最近回放和最佳回放。
- 规则引擎支持可配置棋盘尺寸，为未来 `N x N` 关卡保留扩展能力。
- 设计、数据格式、架构和扩展说明在 [`docs/`](docs/) 下。
