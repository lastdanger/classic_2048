# Tasks: 2048 游戏

**输入**: 设计文档来自 `/specs/001-2048-game/`
**前置条件**: plan.md (已完成), spec.md (已完成)

**组织方式**: 任务按用户故事分组，以支持每个故事的独立实现和测试。

## 格式说明: `[ID] [P?] [Story] 描述`

- **[P]**: 可以并行运行（不同文件，无依赖关系）
- **[Story]**: 此任务属于哪个用户故事（例如：US1, US2, US3, US4）
- 描述中包含确切的文件路径

## 路径约定

根据 plan.md，本项目使用单页 Web 应用结构：
- 源代码: `src/`
- 测试: `tests/` (可选)

---

## 阶段 1: 项目设置（共享基础设施）

**目的**: 项目初始化和基本结构搭建

- [ ] T001 创建项目目录结构（src/, src/styles/, src/js/, src/assets/）
- [ ] T002 [P] 创建基础 HTML 文件 `src/index.html` 包含基本页面结构
- [ ] T003 [P] 创建主样式文件 `src/styles/main.css` 包含基础布局和重置样式
- [ ] T004 [P] 创建方块样式文件 `src/styles/tiles.css` 用于定义不同数值方块的颜色
- [ ] T005 [P] 创建动画样式文件 `src/styles/animations.css` 用于定义移动和合并动画

**检查点**: 基础文件结构就绪，可以开始核心功能开发

---

## 阶段 2: 基础设施（阻塞性前置条件）

**目的**: 必须完成的核心基础设施，在任何用户故事实现之前

**⚠️ 关键**: 在此阶段完成前，不能开始任何用户故事的工作

- [ ] T006 [P] 创建工具函数 `src/js/utils.js` (随机数生成、数组操作等)
- [ ] T007 [P] 创建 Tile 类 `src/js/Tile.js` (方块的数据结构和基本方法)
- [ ] T008 创建 Board 类 `src/js/Board.js` (游戏面板，依赖 Tile.js)
- [ ] T009 创建 Game 类 `src/js/Game.js` (游戏主逻辑，依赖 Board.js)
- [ ] T010 创建应用入口 `src/js/main.js` (初始化游戏实例)

**检查点**: 基础架构就绪 - 现在可以并行开始用户故事实现

---

## 阶段 3: 用户故事 1 - 基础游戏玩法 (优先级: P1) 🎯 MVP

**目标**: 实现核心的 2048 游戏机制，包括网格、方块移动、合并和游戏结束判定

**独立测试**: 可以启动游戏，使用方向键移动方块，观察合并效果，直到游戏结束

### HTML 和基础 UI (US1)

- [ ] T011 [US1] 在 `src/index.html` 中实现游戏容器和 4x4 网格结构
- [ ] T012 [US1] 在 `src/index.html` 中添加分数显示区域（当前分数、最佳分数）
- [ ] T013 [US1] 在 `src/index.html` 中添加游戏状态提示区域（游戏结束提示）

### CSS 样式 (US1)

- [ ] T014 [P] [US1] 在 `src/styles/main.css` 中实现游戏容器布局（居中、响应式）
- [ ] T015 [P] [US1] 在 `src/styles/main.css` 中实现 4x4 网格布局（CSS Grid）
- [ ] T016 [P] [US1] 在 `src/styles/tiles.css` 中定义所有方块数值的颜色样式（2, 4, 8, ..., 2048）
- [ ] T017 [P] [US1] 在 `src/styles/animations.css` 中实现方块出现动画
- [ ] T018 [P] [US1] 在 `src/styles/animations.css` 中实现方块移动动画（CSS transitions）
- [ ] T019 [P] [US1] 在 `src/styles/animations.css` 中实现方块合并动画（缩放效果）

### 核心类实现 - Tile (US1)

- [ ] T020 [US1] 在 `src/js/Tile.js` 中实现构造函数（value, row, col）
- [ ] T021 [US1] 在 `src/js/Tile.js` 中实现 `savePosition()` 方法（保存当前位置用于动画）
- [ ] T022 [US1] 在 `src/js/Tile.js` 中实现 `updatePosition(row, col)` 方法（更新方块位置）
- [ ] T023 [US1] 在 `src/js/Tile.js` 中实现 `serialize()` 方法（用于保存状态）

### 核心类实现 - Board (US1)

- [ ] T024 [US1] 在 `src/js/Board.js` 中实现构造函数（初始化 4x4 空网格）
- [ ] T025 [US1] 在 `src/js/Board.js` 中实现 `getEmptyCells()` 方法（返回所有空位置）
- [ ] T026 [US1] 在 `src/js/Board.js` 中实现 `addRandomTile()` 方法（在随机空位生成方块，90% 为 2，10% 为 4）
- [ ] T027 [US1] 在 `src/js/Board.js` 中实现 `getCellContent(row, col)` 方法（获取指定位置的方块）
- [ ] T028 [US1] 在 `src/js/Board.js` 中实现 `insertTile(tile)` 方法（将方块插入网格）
- [ ] T029 [US1] 在 `src/js/Board.js` 中实现 `removeTile(tile)` 方法（从网格中移除方块）
- [ ] T030 [US1] 在 `src/js/Board.js` 中实现 `serialize()` 方法（序列化面板状态用于保存）

### 核心类实现 - Board 移动逻辑 (US1)

- [ ] T031 [US1] 在 `src/js/Board.js` 中实现 `prepareTiles()` 方法（保存所有方块的当前位置）
- [ ] T032 [US1] 在 `src/js/Board.js` 中实现 `getVector(direction)` 方法（获取移动方向向量）
- [ ] T033 [US1] 在 `src/js/Board.js` 中实现 `buildTraversals(vector)` 方法（构建遍历顺序）
- [ ] T034 [US1] 在 `src/js/Board.js` 中实现 `findFarthestPosition(cell, vector)` 方法（找到方块能移动到的最远位置）
- [ ] T035 [US1] 在 `src/js/Board.js` 中实现 `moveTile(tile, cell)` 方法（移动方块到新位置）
- [ ] T036 [US1] 在 `src/js/Board.js` 中实现 `move(direction)` 方法（整合移动和合并逻辑）

### 核心类实现 - Board 游戏状态检测 (US1)

- [ ] T037 [US1] 在 `src/js/Board.js` 中实现 `cellsAvailable()` 方法（检查是否有空位）
- [ ] T038 [US1] 在 `src/js/Board.js` 中实现 `tileMatchesAvailable()` 方法（检查是否有可合并的相邻方块）
- [ ] T039 [US1] 在 `src/js/Board.js` 中实现 `movesAvailable()` 方法（综合判断是否有可用移动）

### 核心类实现 - Game (US1)

- [ ] T040 [US1] 在 `src/js/Game.js` 中实现构造函数（初始化 Board 和游戏状态）
- [ ] T041 [US1] 在 `src/js/Game.js` 中实现 `setup()` 方法（设置初始游戏状态，添加 2 个初始方块）
- [ ] T042 [US1] 在 `src/js/Game.js` 中实现 `actuate()` 方法（更新 UI 显示）
- [ ] T043 [US1] 在 `src/js/Game.js` 中实现 `move(direction)` 方法（处理方向键输入）
- [ ] T044 [US1] 在 `src/js/Game.js` 中实现 `isGameTerminated()` 方法（检查游戏是否结束）
- [ ] T045 [US1] 在 `src/js/Game.js` 中实现 `renderBoard()` 方法（渲染游戏面板到 DOM）
- [ ] T046 [US1] 在 `src/js/Game.js` 中实现 `updateScore(score)` 方法（更新分数显示）
- [ ] T047 [US1] 在 `src/js/Game.js` 中实现 `showGameOverMessage()` 方法（显示游戏结束提示）

### 输入处理 (US1)

- [ ] T048 [US1] 创建 InputManager 类 `src/js/InputManager.js`
- [ ] T049 [US1] 在 `src/js/InputManager.js` 中实现键盘事件监听（↑↓←→ 方向键）
- [ ] T050 [US1] 在 `src/js/InputManager.js` 中实现防抖逻辑（防止动画期间快速连续按键）
- [ ] T051 [US1] 在 `src/js/Game.js` 中集成 InputManager，连接到 move() 方法

### 初始化和集成 (US1)

- [ ] T052 [US1] 在 `src/js/main.js` 中实现 DOMContentLoaded 事件监听
- [ ] T053 [US1] 在 `src/js/main.js` 中创建 Game 实例并启动游戏
- [ ] T054 [US1] 在 `src/index.html` 中正确引入所有 CSS 和 JS 文件

### 测试和调试 (US1)

- [ ] T055 [US1] 测试游戏初始化（确保显示 2 个初始方块）
- [ ] T056 [US1] 测试四个方向的移动（↑↓←→）
- [ ] T057 [US1] 测试方块合并逻辑（相同数字合并，分数增加）
- [ ] T058 [US1] 测试边缘情况：2 2 2 向左移动应该得到 4 2（而不是 8）
- [ ] T059 [US1] 测试游戏结束判定（网格满且无法移动时）
- [ ] T060 [US1] 测试无效移动（方块无法向该方向移动时，不生成新方块）

**检查点**: 此时，用户故事 1 应该完全可用且可以独立测试。游戏核心玩法已完成！

---

## 阶段 4: 用户故事 2 - 分数系统和最佳分数 (优先级: P2)

**目标**: 添加分数追踪和本地存储功能，记录玩家的最佳成绩

**独立测试**: 玩几局游戏，观察分数累积，刷新页面后最佳分数仍然保存

### 存储管理 (US2)

- [ ] T061 [US2] 创建 StorageManager 类 `src/js/StorageManager.js`
- [ ] T062 [US2] 在 `src/js/StorageManager.js` 中实现 `getBestScore()` 方法（从 localStorage 读取）
- [ ] T063 [US2] 在 `src/js/StorageManager.js` 中实现 `setBestScore(score)` 方法（保存到 localStorage）
- [ ] T064 [US2] 在 `src/js/StorageManager.js` 中添加 localStorage 可用性检测和降级处理

### 分数系统集成 (US2)

- [ ] T065 [US2] 在 `src/js/Game.js` 中添加 `score` 和 `bestScore` 属性
- [ ] T066 [US2] 在 `src/js/Game.js` 中集成 StorageManager，加载最佳分数
- [ ] T067 [US2] 在 `src/js/Game.js` 的 `move()` 方法中累加合并后的分数
- [ ] T068 [US2] 在 `src/js/Game.js` 中实现分数比较和最佳分数更新逻辑
- [ ] T069 [US2] 更新 `src/js/Game.js` 的 `actuate()` 方法，同时更新当前分数和最佳分数显示

### UI 更新 (US2)

- [ ] T070 [US2] 在 `src/styles/main.css` 中优化分数显示区域样式（突出显示）
- [ ] T071 [US2] 添加分数变化动画效果（当分数增加时）

### 测试 (US2)

- [ ] T072 [US2] 测试分数累积（合并方块后分数正确增加）
- [ ] T073 [US2] 测试最佳分数保存（游戏结束后刷新页面，最佳分数仍然存在）
- [ ] T074 [US2] 测试最佳分数更新（只有当前分数超过历史最佳时才更新）
- [ ] T075 [US2] 测试 localStorage 不可用情况（游戏仍可运行）

**检查点**: 此时，用户故事 1 和 2 都应该独立工作。分数系统完整！

---

## 阶段 5: 用户故事 3 - 撤销和重新开始 (优先级: P3)

**目标**: 添加撤销上一步操作和重新开始游戏的功能

**独立测试**: 进行几步操作后点击撤销，游戏状态恢复；点击重新开始，游戏重置

### HTML UI 元素 (US3)

- [ ] T076 [US3] 在 `src/index.html` 中添加"重新开始"按钮
- [ ] T077 [US3] 在 `src/index.html` 中添加"撤销"按钮
- [ ] T078 [US3] 在 `src/styles/main.css` 中设计按钮样式（美观、易点击）

### 撤销功能实现 (US3)

- [ ] T079 [US3] 在 `src/js/Game.js` 中添加 `previousState` 属性（保存上一步状态）
- [ ] T080 [US3] 在 `src/js/Game.js` 中实现 `saveState()` 方法（在每次移动前保存当前状态）
- [ ] T081 [US3] 在 `src/js/Game.js` 中实现 `undo()` 方法（恢复上一步状态）
- [ ] T082 [US3] 在 `src/js/Board.js` 中实现 `clone()` 方法（深拷贝面板状态）
- [ ] T083 [US3] 在 `src/js/Game.js` 的 `move()` 方法中集成状态保存逻辑
- [ ] T084 [US3] 实现撤销按钮的启用/禁用状态管理（游戏开始时禁用）

### 重新开始功能实现 (US3)

- [ ] T085 [US3] 在 `src/js/Game.js` 中实现 `restart()` 方法（重置游戏状态）
- [ ] T086 [US3] 在 `restart()` 方法中保留最佳分数（不重置历史最高分）

### 事件绑定 (US3)

- [ ] T087 [US3] 在 `src/js/InputManager.js` 中添加按钮点击事件监听
- [ ] T088 [US3] 将"撤销"按钮连接到 `Game.undo()` 方法
- [ ] T089 [US3] 将"重新开始"按钮连接到 `Game.restart()` 方法

### 测试 (US3)

- [ ] T090 [US3] 测试撤销功能（面板状态和分数都正确恢复）
- [ ] T091 [US3] 测试撤销按钮在游戏开始时被禁用
- [ ] T092 [US3] 测试只能撤销一步（连续点击撤销无效）
- [ ] T093 [US3] 测试重新开始功能（游戏完全重置）
- [ ] T094 [US3] 测试重新开始后最佳分数保持不变

**检查点**: 所有核心功能都已完成，用户体验得到提升！

---

## 阶段 6: 用户故事 4 - 胜利状态和继续游戏 (优先级: P4)

**目标**: 当玩家达到 2048 时显示胜利提示，并允许继续游戏

**独立测试**: 玩到 2048，观察胜利提示，选择继续游戏或重新开始

### 胜利检测 (US4)

- [ ] T095 [US4] 在 `src/js/Game.js` 中添加 `won` 属性（标记是否已经胜利）
- [ ] T096 [US4] 在 `src/js/Game.js` 中实现 `checkWinCondition()` 方法（检查是否有 2048 方块）
- [ ] T097 [US4] 在 `src/js/Game.js` 的 `move()` 方法中集成胜利检测

### UI 实现 (US4)

- [ ] T098 [US4] 在 `src/index.html` 中添加胜利提示遮罩层
- [ ] T099 [US4] 在 `src/index.html` 中添加"继续游戏"和"重新开始"按钮（用于胜利后）
- [ ] T100 [US4] 在 `src/styles/main.css` 中设计胜利提示样式（居中、醒目）
- [ ] T101 [US4] 在 `src/styles/animations.css` 中添加胜利提示的显示动画（淡入效果）

### 继续游戏逻辑 (US4)

- [ ] T102 [US4] 在 `src/js/Game.js` 中实现 `showWinMessage()` 方法（显示胜利提示）
- [ ] T103 [US4] 在 `src/js/Game.js` 中实现 `continueGame()` 方法（关闭提示，继续游戏）
- [ ] T104 [US4] 在 `src/js/Game.js` 中添加逻辑，确保胜利提示只显示一次

### 事件绑定 (US4)

- [ ] T105 [US4] 将胜利提示中的"继续游戏"按钮连接到 `Game.continueGame()` 方法
- [ ] T106 [US4] 将胜利提示中的"重新开始"按钮连接到 `Game.restart()` 方法

### 测试 (US4)

- [ ] T107 [US4] 测试首次达到 2048 时显示胜利提示
- [ ] T108 [US4] 测试点击"继续游戏"后可以继续玩（挑战 4096, 8192 等）
- [ ] T109 [US4] 测试继续游戏后不再显示胜利提示
- [ ] T110 [US4] 测试在胜利提示界面点击"重新开始"

**检查点**: 完整的游戏体验已实现！

---

## 阶段 7: 优化和跨平台支持

**目的**: 改进影响多个用户故事的功能

### 移动端支持

- [ ] T111 [P] 在 `src/js/InputManager.js` 中添加触摸事件监听（touchstart, touchmove, touchend）
- [ ] T112 [P] 在 `src/js/InputManager.js` 中实现滑动手势识别（判断滑动方向）
- [ ] T113 [P] 添加 preventDefault() 防止页面滚动
- [ ] T114 [P] 在 `src/styles/main.css` 中添加移动端响应式样式（viewport meta, 媒体查询）
- [ ] T115 测试在移动设备（或模拟器）上的触摸操作

### 性能优化

- [ ] T116 [P] 优化 DOM 操作，减少不必要的重绘
- [ ] T117 [P] 使用 CSS transform 替代 position 属性（启用硬件加速）
- [ ] T118 [P] 优化动画性能，确保 30fps 以上
- [ ] T119 使用 Chrome DevTools 性能分析工具检查性能瓶颈

### 代码优化和文档

- [ ] T120 [P] 为所有 JavaScript 文件添加中文注释（类、方法、关键逻辑）
- [ ] T121 [P] 代码格式化和清理（移除 console.log，统一代码风格）
- [ ] T122 [P] 在项目根目录创建 `README.md`（游戏说明和运行方法）
- [ ] T123 [P] 添加浏览器兼容性检测和提示

### 可访问性

- [ ] T124 [P] 添加 ARIA 标签提升可访问性
- [ ] T125 [P] 确保键盘导航完整可用（Tab 键切换按钮）
- [ ] T126 [P] 添加合适的语义化 HTML 标签

### 额外改进（可选）

- [ ] T127 [P] 添加游戏音效（移动、合并、游戏结束）
- [ ] T128 [P] 添加深色/浅色主题切换
- [ ] T129 [P] 添加游戏教程或帮助说明
- [ ] T130 [P] 添加动画开关选项（允许禁用动画提升性能）

---

## 依赖关系和执行顺序

### 阶段依赖

- **项目设置 (阶段 1)**: 无依赖 - 可以立即开始
- **基础设施 (阶段 2)**: 依赖阶段 1 完成 - 阻塞所有用户故事
- **用户故事 (阶段 3-6)**: 全部依赖阶段 2 完成
  - 用户故事可以并行进行（如果有多人团队）
  - 或按优先级顺序进行（P1 → P2 → P3 → P4）
- **优化 (阶段 7)**: 依赖所有需要的用户故事完成

### 用户故事依赖

- **用户故事 1 (P1)**: 可以在阶段 2 后开始 - 无其他故事依赖
- **用户故事 2 (P2)**: 可以在阶段 2 后开始 - 需要 US1 的 Game 类
- **用户故事 3 (P3)**: 可以在阶段 2 后开始 - 需要 US1 的完整游戏逻辑
- **用户故事 4 (P4)**: 可以在阶段 2 后开始 - 需要 US1 的胜利检测

### 单个用户故事内

- HTML 和 CSS 可以并行开发（标记 [P]）
- 核心类按照依赖顺序：Tile → Board → Game
- 测试在实现完成后进行

### 并行机会

- 阶段 1 中所有标记 [P] 的任务可以并行
- 阶段 2 中 T006-T007 可以并行
- US1 中的 CSS 任务（T014-T019）可以并行
- US1 完成后，US2、US3、US4 可以由不同开发者并行开发
- 阶段 7 中所有标记 [P] 的任务可以并行

---

## 实现策略

### MVP 优先（仅用户故事 1）

1. 完成阶段 1: 项目设置
2. 完成阶段 2: 基础设施（关键 - 阻塞所有故事）
3. 完成阶段 3: 用户故事 1
4. **停止并验证**: 独立测试用户故事 1
5. 如果准备好，可以部署/演示

### 增量交付

1. 完成设置 + 基础设施 → 基础就绪
2. 添加用户故事 1 → 独立测试 → 部署/演示（MVP！）
3. 添加用户故事 2 → 独立测试 → 部署/演示
4. 添加用户故事 3 → 独立测试 → 部署/演示
5. 添加用户故事 4 → 独立测试 → 部署/演示
6. 每个故事都增加价值而不破坏之前的故事

### 并行团队策略

如果有多个开发者：

1. 团队一起完成设置 + 基础设施
2. 基础设施完成后：
   - 开发者 A: 用户故事 1（核心玩法）
   - 开发者 B: 用户故事 2（分数系统）
   - 开发者 C: CSS 和动画优化
3. 各故事独立完成并集成

---

## 验收标准

每个用户故事完成后，应该能够：

### US1 验收
- ✅ 游戏启动显示 4x4 网格和 2 个初始方块
- ✅ 方向键控制方块移动
- ✅ 相同数字方块正确合并
- ✅ 移动后生成新方块
- ✅ 游戏结束时显示提示

### US2 验收
- ✅ 合并方块时分数正确增加
- ✅ 刷新页面后最佳分数保持
- ✅ 分数超过历史最佳时自动更新

### US3 验收
- ✅ 点击撤销恢复到上一步
- ✅ 点击重新开始游戏重置
- ✅ 撤销按钮在合适的时机启用/禁用

### US4 验收
- ✅ 首次达到 2048 显示胜利提示
- ✅ 可以选择继续游戏或重新开始
- ✅ 继续游戏后不再显示胜利提示

---

## 注意事项

- [P] 标记的任务 = 不同文件，无依赖关系，可以并行
- [Story] 标签将任务映射到特定用户故事，便于追溯
- 每个用户故事应该可以独立完成和测试
- 在每个检查点停下来独立验证故事
- 避免：模糊的任务、同文件冲突、破坏独立性的跨故事依赖
- 每完成一个任务或逻辑组后提交代码
- 所有代码注释使用中文
