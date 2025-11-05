# 2048 游戏

一个功能丰富的2048经典游戏实现，包含完整的游戏功能、音效系统、成就系统、排行榜等特性。

## 功能特性

### 核心游戏功能
- ✅ 经典4x4网格2048游戏玩法
- ✅ 支持键盘方向键操作
- ✅ 平滑的动画效果
- ✅ 分数系统和最佳分数追踪
- ✅ 撤销功能（支持多次撤销）
- ✅ 暂停/继续游戏
- ✅ 游戏胜利和失败状态检测

### 高级功能
- 🎯 **多难度级别**：简单、正常、困难三种难度
- 📏 **可调网格尺寸**：支持3x3、4x4、5x5、6x6网格
- 🎵 **音效系统**：支持多种音效方案（默认、复古、极简、电子）
- 🎶 **背景音乐**：支持自定义上传背景音乐（最多10首）
- 🎨 **主题切换**：6种视觉主题（经典、暗黑、海洋、森林、日落、紫罗兰）
- 🎬 **动画控制**：可调节动画速度或关闭动画
- 🏆 **排行榜系统**：记录历史最佳成绩
- 🏅 **成就系统**：解锁各种游戏成就
- 📊 **统计面板**：详细的游戏数据统计

## 技术栈

- **前端**：原生 JavaScript (ES6+)
- **样式**：CSS3 (Grid布局、Flexbox、CSS Animations)
- **存储**：localStorage API
- **音频**：Web Audio API

## 项目结构

```
classic_2048/
├── src/
│   ├── index.html                      # 主HTML文件
│   ├── styles/
│   │   ├── main.css                    # 主样式文件
│   │   ├── tiles.css                   # 方块样式
│   │   ├── animations.css              # 动画效果
│   │   ├── settings.css                # 设置面板样式
│   │   └── stats-achievements.css      # 统计和成就样式
│   ├── js/
│   │   ├── main.js                     # 入口文件
│   │   ├── Game.js                     # 游戏主控制器
│   │   ├── Board.js                    # 游戏面板逻辑
│   │   ├── Tile.js                     # 方块类
│   │   ├── InputManager.js             # 输入处理
│   │   ├── StorageManager.js           # 本地存储管理
│   │   ├── SoundManager.js             # 音效管理
│   │   ├── MusicStorage.js             # 音乐存储
│   │   ├── MusicManagerUI.js           # 音乐管理界面
│   │   ├── ThemeManager.js             # 主题管理
│   │   ├── AnimationManager.js         # 动画管理
│   │   ├── DifficultyManager.js        # 难度管理
│   │   ├── LeaderboardManager.js       # 排行榜管理
│   │   ├── StatisticsManager.js        # 统计管理
│   │   ├── AchievementManager.js       # 成就管理
│   │   └── utils.js                    # 工具函数
│   └── assets/
│       └── README.md                   # 资源文件说明
└── specs/
    └── 001-2048-game/
        ├── spec.md                     # 功能规格说明
        ├── plan.md                     # 实现计划
        ├── tasks.md                    # 任务列表
        └── checklist.md                # 检查清单
```

## 快速开始

### 在线运行

直接在浏览器中打开 `src/index.html` 文件即可开始游戏。

### 本地服务器运行（推荐）

使用任何静态文件服务器都可以运行，例如：

```bash
# 使用 Python
cd src
python -m http.server 8000

# 使用 Node.js http-server
npm install -g http-server
cd src
http-server

# 使用 VS Code Live Server 扩展
# 右键点击 index.html -> Open with Live Server
```

然后在浏览器中访问 `http://localhost:8000`

## 游戏玩法

### 基础操作
- 使用 **↑ ↓ ← →** 方向键移动方块
- 相同数字的方块碰撞时会合并
- 目标是合成 **2048** 方块

### 快捷键
- **空格键 / P 键**：暂停/继续游戏
- **Z 键 / Ctrl+Z**：撤销上一步

### 游戏目标
1. 合成2048方块获得胜利
2. 可以选择继续游戏挑战更高分数（4096、8192等）
3. 追求最高分数并解锁各种成就

## 自定义设置

游戏提供了丰富的自定义选项：

### 音效设置
- 开启/关闭音效
- 调节音效音量
- 选择音效方案（默认/复古/极简/电子）

### 背景音乐
- 开启/关闭背景音乐
- 调节音乐音量
- 上传自定义音乐文件（支持MP3、WAV、OGG、M4A格式）

### 视觉主题
- 经典米色（默认）
- 暗黑模式
- 海洋蓝
- 森林绿
- 日落橙
- 紫罗兰

### 游戏难度
- **简单**：较多生成4方块
- **正常**：偶尔生成4方块（默认）
- **困难**：全部生成2方块

### 网格尺寸
- 3x3（小）
- 4x4（标准）
- 5x5（大）
- 6x6（超大）

## 成就系统

游戏内置了丰富的成就系统，包括：
- 分数类成就（达到特定分数）
- 方块类成就（合成特定数字方块）
- 游戏场次成就
- 连胜成就
- 特殊成就

## 浏览器兼容性

- ✅ Chrome/Edge (推荐)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

需要支持ES6+和localStorage的现代浏览器。

## 开发说明

### 代码规范
- 使用ES6+语法
- 模块化设计，职责分离
- 中文注释
- 清晰的命名规范

### 扩展开发
项目采用模块化设计，易于扩展新功能：
- 添加新主题：在 `ThemeManager.js` 中定义新主题样式
- 添加新音效：在 `SoundManager.js` 中添加音效配置
- 添加新成就：在 `AchievementManager.js` 中定义新成就

## License

MIT License

## 致谢

本项目基于经典的2048游戏，并在此基础上进行了功能扩展和优化。

---

**享受游戏乐趣！🎮**
