# Implementation Plan: 2048 游戏

**Branch**: `001-2048-game` | **Date**: 2025-10-30 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-2048-game/spec.md`

## 概要

本项目将实现一个完整的 2048 网页游戏，采用原生 JavaScript (ES6+) 开发，使用 CSS Grid 布局和 CSS Animations 实现流畅的用户体验。核心功能包括：4x4 游戏网格、方块移动与合并机制、分数系统、本地存储最佳分数、撤销功能和游戏状态管理。

## 技术上下文

**语言/版本**: JavaScript ES6+ (支持主流浏览器)
**主要依赖**: 无外部依赖（纯原生 JavaScript）
**存储**: localStorage API（用于保存最佳分数和游戏状态）
**测试**: 手动测试 + 可选的 Jest 单元测试
**目标平台**: 现代 Web 浏览器（Chrome, Firefox, Safari, Edge 最新两个主要版本）
**项目类型**: 单页 Web 应用（single）
**性能目标**:
  - 按键响应时间 < 100ms
  - 动画帧率 ≥ 30fps
  - 游戏逻辑计算 < 10ms
**约束条件**:
  - 无需网络连接（完全离线运行）
  - 兼容移动设备触摸操作
  - 响应式设计（最小宽度 320px）
**规模/范围**:
  - 约 500-800 行 JavaScript 代码
  - 3-5 个核心类/模块
  - 单页面应用

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

✅ **简洁性检查**: 项目使用原生 JavaScript，无额外依赖，符合简洁原则
✅ **复杂度检查**: 单一项目结构，核心逻辑清晰，无过度设计
✅ **技术选型检查**: 使用标准 Web 技术，无需特殊环境或工具

## 项目结构

### 文档（本功能）

```text
specs/001-2048-game/
├── spec.md              # 功能规范文档（已完成）
├── plan.md              # 本文件 - 实现计划
├── tasks.md             # 开发任务清单（待创建）
└── checklist.md         # 验收检查清单（待创建）
```

### 源代码（仓库根目录）

```text
src/
├── index.html           # 主 HTML 文件（游戏入口）
├── styles/
│   ├── main.css        # 主样式文件（网格布局、基础样式）
│   ├── tiles.css       # 方块样式（颜色、字体）
│   └── animations.css  # 动画效果（移动、合并、出现）
├── js/
│   ├── main.js         # 应用入口（初始化游戏）
│   ├── Game.js         # 游戏主类（游戏状态管理、主循环）
│   ├── Board.js        # 游戏面板类（网格管理、方块位置）
│   ├── Tile.js         # 方块类（单个方块的数据和行为）
│   ├── InputManager.js # 输入管理器（键盘、触摸事件）
│   ├── StorageManager.js # 存储管理器（localStorage 操作）
│   └── utils.js        # 工具函数（随机数生成、数组操作等）
└── assets/
    └── (可选：图标、字体文件)

tests/                   # 可选：单元测试
├── Board.test.js
├── Tile.test.js
└── Game.test.js
```

**结构决定**: 采用单页 Web 应用结构（Option 1），使用模块化的 JavaScript 类组织代码。所有源代码放在 `src/` 目录下，按功能分为样式、脚本和资源三个子目录。

## 实现阶段

### Phase 0: 研究与准备

**目标**: 了解项目环境，确认技术可行性

**任务**:
1. 研究 2048 游戏的核心算法（移动、合并逻辑）
2. 确认 localStorage API 的浏览器兼容性
3. 研究 CSS Grid 和 CSS Animations 的最佳实践
4. 确定项目的文件结构和模块划分

**输出**:
- 核心算法伪代码
- 技术可行性确认
- 项目结构设计

### Phase 1: 核心架构设计

**目标**: 设计数据模型和接口契约

**任务**:
1. 设计游戏状态数据结构
2. 定义各个类的接口和职责
3. 设计事件流程（用户输入 → 游戏逻辑 → UI 更新）
4. 规划动画实现方案

**输出文档**:
- `data-model.md` - 数据模型文档
- `contracts/` - 接口契约文档
  - `Game.contract.md`
  - `Board.contract.md`
  - `Tile.contract.md`
  - `InputManager.contract.md`
  - `StorageManager.contract.md`

**核心数据模型**:

```javascript
// 游戏状态
GameState {
  board: Board           // 游戏面板
  score: number          // 当前分数
  bestScore: number      // 最佳分数
  status: 'playing' | 'won' | 'lost'  // 游戏状态
  canUndo: boolean       // 是否可以撤销
}

// 游戏面板
Board {
  size: 4                // 网格大小（4x4）
  cells: Tile[][]        // 二维数组存储方块

  methods:
  - moveTiles(direction)  // 移动方块
  - mergeTiles()          // 合并方块
  - addRandomTile()       // 添加随机方块
  - hasMovesAvailable()   // 检查是否有可用移动
  - clone()               // 克隆面板（用于撤销）
}

// 方块
Tile {
  value: number          // 方块数值（2, 4, 8, ..., 2048, ...）
  row: number            // 行位置（0-3）
  col: number            // 列位置（0-3）
  previousPosition: {row, col} | null  // 用于动画
  mergedFrom: Tile[] | null  // 合并来源（用于动画）
}
```

### Phase 2: 开发任务分解

**目标**: 将功能分解为可执行的开发任务

**输出**: `tasks.md` - 详细的开发任务清单（按优先级 P1-P4 组织）

**任务组织**:
1. **P1 任务**: 核心游戏玩法
   - 创建基础 HTML 结构和样式
   - 实现 Board 类和 Tile 类
   - 实现移动和合并逻辑
   - 实现游戏状态检测
   - 添加键盘输入支持

2. **P2 任务**: 分数系统
   - 实现分数计算
   - 实现 StorageManager 类
   - 集成本地存储

3. **P3 任务**: 增强功能
   - 实现撤销功能
   - 添加重新开始按钮

4. **P4 任务**: 完善体验
   - 实现胜利状态提示
   - 优化动画效果
   - 移动端适配

## 核心算法设计

### 移动算法（以向左移动为例）

```javascript
// 伪代码
function moveLeft(board) {
  let moved = false;

  for (let row = 0; row < 4; row++) {
    // 1. 提取该行的所有非空方块
    let tiles = board.getRow(row).filter(tile => tile !== null);

    // 2. 合并相邻的相同数字
    let merged = [];
    let i = 0;
    while (i < tiles.length) {
      if (i + 1 < tiles.length && tiles[i].value === tiles[i + 1].value) {
        // 合并
        merged.push(new Tile(tiles[i].value * 2));
        score += tiles[i].value * 2;
        i += 2; // 跳过已合并的两个方块
      } else {
        merged.push(tiles[i]);
        i += 1;
      }
    }

    // 3. 将合并后的方块放回该行（靠左对齐）
    for (let col = 0; col < 4; col++) {
      let newTile = col < merged.length ? merged[col] : null;
      if (board.cells[row][col] !== newTile) {
        board.cells[row][col] = newTile;
        moved = true;
      }
    }
  }

  return moved;
}
```

### 游戏结束判定算法

```javascript
// 伪代码
function isGameOver(board) {
  // 1. 检查是否有空位
  if (board.hasEmptyCells()) {
    return false;
  }

  // 2. 检查是否有可合并的相邻方块
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      let tile = board.cells[row][col];

      // 检查右侧
      if (col < 3 && tile.value === board.cells[row][col + 1].value) {
        return false;
      }

      // 检查下方
      if (row < 3 && tile.value === board.cells[row + 1][col].value) {
        return false;
      }
    }
  }

  return true; // 无空位且无可合并，游戏结束
}
```

## 风险与缓解措施

| 风险 | 影响 | 缓解措施 |
|------|------|----------|
| 合并逻辑复杂，容易出错 | 高 | 充分测试边缘情况，使用单元测试验证 |
| 动画性能在低端设备上不佳 | 中 | 使用 CSS transforms 而非 position，启用硬件加速 |
| localStorage 被禁用或不可用 | 低 | 添加降级处理，游戏仍可运行但不保存分数 |
| 移动端触摸手势冲突 | 中 | 使用 preventDefault() 阻止默认滚动行为 |

## 复杂度跟踪

> 本项目未违反 Constitution 规则，无需填写此部分

## 下一步

1. ✅ 完成 `spec.md` - 功能规范
2. ✅ 完成 `plan.md` - 实现计划（本文档）
3. ⏭️ 运行 `/speckit.tasks` 命令或手动创建 `tasks.md` - 详细任务清单
4. ⏭️ 开始开发 P1 核心功能
5. ⏭️ 逐步实现 P2-P4 功能
6. ⏭️ 测试和优化
