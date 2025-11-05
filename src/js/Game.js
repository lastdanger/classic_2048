/**
 * Game 类 - 游戏主控制器
 * 管理游戏状态、协调各个组件
 */
class Game {
    /**
     * 构造函数
     * @param {StorageManager} storageManager - 存储管理器
     * @param {InputManager} inputManager - 输入管理器
     * @param {SoundManager} soundManager - 音效管理器
     * @param {ThemeManager} themeManager - 主题管理器
     * @param {AnimationManager} animationManager - 动画管理器
     * @param {DifficultyManager} difficultyManager - 难度管理器
     * @param {LeaderboardManager} leaderboardManager - 排行榜管理器
     * @param {StatisticsManager} statisticsManager - 统计管理器
     * @param {AchievementManager} achievementManager - 成就管理器
     */
    constructor(storageManager, inputManager, soundManager, themeManager, animationManager, difficultyManager, leaderboardManager, statisticsManager, achievementManager) {
        this.storageManager = storageManager;
        this.inputManager = inputManager;
        this.soundManager = soundManager;
        this.themeManager = themeManager;
        this.animationManager = animationManager;
        this.difficultyManager = difficultyManager;
        this.leaderboardManager = leaderboardManager;
        this.statisticsManager = statisticsManager;
        this.achievementManager = achievementManager;
        this.size = this.difficultyManager.getGridSize();

        // 游戏状态
        this.board = null;
        this.score = 0;
        this.bestScore = this.storageManager.getBestScore();
        this.over = false;
        this.won = false;
        this.keepPlaying = false;

        // 撤销功能
        this.previousState = null;
        this.undoLimit = 5; // 每局撤销次数限制
        this.undoCount = this.undoLimit; // 剩余撤销次数

        // 动画锁（防止动画期间快速按键）
        this.moving = false;

        // 暂停状态
        this.paused = false;

        // DOM 元素
        this.tileContainer = document.getElementById('tile-container');
        this.scoreContainer = document.getElementById('current-score');
        this.bestContainer = document.getElementById('best-score');
        this.gameOverMessage = document.getElementById('game-over-message');
        this.winMessage = document.getElementById('win-message');

        // 绑定事件
        this.setupEvents();

        // 启动游戏
        this.setup();
    }

    /**
     * 设置事件监听
     */
    setupEvents() {
        // 移动事件
        this.inputManager.on('move', this.move.bind(this));

        // 重新开始
        this.inputManager.on('restart', this.restart.bind(this));

        // 游戏结束后重试
        const retryBtn = document.getElementById('retry-btn');
        if (retryBtn) {
            retryBtn.addEventListener('click', () => this.restart());
        }

        // 撤销按钮
        const undoBtn = document.getElementById('undo-btn');
        if (undoBtn) {
            undoBtn.addEventListener('click', () => this.undo());
        }

        // 暂停按钮
        const pauseBtn = document.getElementById('pause-btn');
        if (pauseBtn) {
            pauseBtn.addEventListener('click', () => this.togglePause());
        }

        // 继续游戏按钮（暂停遮罩中）
        const resumeBtn = document.getElementById('resume-btn');
        if (resumeBtn) {
            resumeBtn.addEventListener('click', () => this.togglePause());
        }

        // 继续游戏按钮
        const continueBtn = document.getElementById('continue-btn');
        if (continueBtn) {
            continueBtn.addEventListener('click', () => this.continueGame());
        }

        // 胜利后重新开始
        const restartAfterWinBtn = document.getElementById('restart-after-win-btn');
        if (restartAfterWinBtn) {
            restartAfterWinBtn.addEventListener('click', () => this.restart());
        }

        // 设置按钮
        const settingsBtn = document.getElementById('settings-btn');
        if (settingsBtn) {
            settingsBtn.addEventListener('click', () => this.showSettings());
        }

        // 关闭设置
        const closeSettingsBtn = document.getElementById('close-settings-btn');
        if (closeSettingsBtn) {
            closeSettingsBtn.addEventListener('click', () => this.hideSettings());
        }

        // 保存设置
        const saveSettingsBtn = document.getElementById('save-settings-btn');
        if (saveSettingsBtn) {
            saveSettingsBtn.addEventListener('click', () => this.saveSettings());
        }

        // 重置设置
        const resetSettingsBtn = document.getElementById('reset-settings-btn');
        if (resetSettingsBtn) {
            resetSettingsBtn.addEventListener('click', () => this.resetSettings());
        }

        // 点击设置模态框背景关闭
        const settingsModal = document.getElementById('settings-modal');
        if (settingsModal) {
            settingsModal.addEventListener('click', (e) => {
                if (e.target === settingsModal) {
                    this.hideSettings();
                }
            });
        }

        // 音量滑块实时更新
        const soundVolumeSlider = document.getElementById('sound-volume');
        const soundVolumeValue = document.getElementById('sound-volume-value');
        if (soundVolumeSlider && soundVolumeValue) {
            soundVolumeSlider.addEventListener('input', (e) => {
                soundVolumeValue.textContent = e.target.value + '%';
            });
        }

        const musicVolumeSlider = document.getElementById('music-volume');
        const musicVolumeValue = document.getElementById('music-volume-value');
        if (musicVolumeSlider && musicVolumeValue) {
            musicVolumeSlider.addEventListener('input', (e) => {
                musicVolumeValue.textContent = e.target.value + '%';
            });
        }

        // 动画启用复选框控制动画速度选择框
        const animationEnabled = document.getElementById('animation-enabled');
        const animationSpeed = document.getElementById('animation-speed');
        if (animationEnabled && animationSpeed) {
            animationEnabled.addEventListener('change', (e) => {
                animationSpeed.disabled = !e.target.checked;
            });
        }

        // 统计按钮
        const statsBtn = document.getElementById('stats-btn');
        if (statsBtn) {
            statsBtn.addEventListener('click', () => this.showStats());
        }

        // 关闭统计
        const closeStatsBtn = document.getElementById('close-stats-btn');
        if (closeStatsBtn) {
            closeStatsBtn.addEventListener('click', () => this.hideStats());
        }

        // 清空统计
        const clearStatsBtn = document.getElementById('clear-stats-btn');
        if (clearStatsBtn) {
            clearStatsBtn.addEventListener('click', () => this.clearStats());
        }

        // 成就按钮
        const achievementsBtn = document.getElementById('achievements-btn');
        if (achievementsBtn) {
            achievementsBtn.addEventListener('click', () => this.showAchievements());
        }

        // 关闭成就
        const closeAchievementsBtn = document.getElementById('close-achievements-btn');
        if (closeAchievementsBtn) {
            closeAchievementsBtn.addEventListener('click', () => this.hideAchievements());
        }

        // 排行榜按钮
        const leaderboardBtn = document.getElementById('leaderboard-btn');
        if (leaderboardBtn) {
            leaderboardBtn.addEventListener('click', () => this.showLeaderboard());
        }

        // 关闭排行榜
        const closeLeaderboardBtn = document.getElementById('close-leaderboard-btn');
        if (closeLeaderboardBtn) {
            closeLeaderboardBtn.addEventListener('click', () => this.hideLeaderboard());
        }

        // 清空排行榜
        const clearLeaderboardBtn = document.getElementById('clear-leaderboard-btn');
        if (clearLeaderboardBtn) {
            clearLeaderboardBtn.addEventListener('click', () => this.clearLeaderboard());
        }

        // 点击模态框背景关闭
        const leaderboardModal = document.getElementById('leaderboard-modal');
        if (leaderboardModal) {
            leaderboardModal.addEventListener('click', (e) => {
                if (e.target === leaderboardModal) {
                    this.hideLeaderboard();
                }
            });
        }

        // Esc键关闭所有模态框和暂停
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                // 关闭设置面板
                const settingsModal = document.getElementById('settings-modal');
                if (settingsModal && settingsModal.style.display === 'flex') {
                    this.hideSettings();
                    return;
                }

                // 关闭统计面板
                const statsModal = document.getElementById('stats-modal');
                if (statsModal && statsModal.style.display === 'flex') {
                    this.hideStats();
                    return;
                }

                // 关闭成就面板
                const achievementsModal = document.getElementById('achievements-modal');
                if (achievementsModal && achievementsModal.style.display === 'flex') {
                    this.hideAchievements();
                    return;
                }

                // 关闭排行榜
                const leaderboardModal = document.getElementById('leaderboard-modal');
                if (leaderboardModal && leaderboardModal.style.display === 'flex') {
                    this.hideLeaderboard();
                    return;
                }

                // 取消暂停（如果已暂停）
                if (this.paused) {
                    this.togglePause();
                    return;
                }
            }

            // 空格键或P键暂停游戏
            if ((e.code === 'Space' || e.key === 'p' || e.key === 'P') && !this.isModalOpen()) {
                e.preventDefault();
                this.togglePause();
            }
        });
    }

    /**
     * 检查是否有模态框打开
     */
    isModalOpen() {
        const settingsModal = document.getElementById('settings-modal');
        const statsModal = document.getElementById('stats-modal');
        const achievementsModal = document.getElementById('achievements-modal');
        const leaderboardModal = document.getElementById('leaderboard-modal');
        return (settingsModal && settingsModal.style.display === 'flex') ||
               (statsModal && statsModal.style.display === 'flex') ||
               (achievementsModal && achievementsModal.style.display === 'flex') ||
               (leaderboardModal && leaderboardModal.style.display === 'flex');
    }

    /**
     * 初始化游戏
     */
    setup() {
        // 创建新面板
        this.board = new Board(this.size);

        // 重置状态
        this.score = 0;
        this.over = false;
        this.won = false;
        this.keepPlaying = false;
        this.previousState = null;
        this.undoCount = this.undoLimit; // 重置撤销次数
        this.paused = false; // 重置暂停状态

        // 隐藏暂停遮罩
        const pauseOverlay = document.getElementById('pause-overlay');
        if (pauseOverlay) {
            pauseOverlay.style.display = 'none';
        }

        // 重置暂停按钮文字
        const pauseBtn = document.getElementById('pause-btn');
        if (pauseBtn) {
            pauseBtn.textContent = '⏸️ 暂停';
        }

        // 添加初始方块
        this.addStartTiles();

        // 渲染
        this.actuate();

        // 更新撤销按钮
        this.updateUndoButton();

        // 启动背景音乐（如果已启用）
        if (this.soundManager.isMusicEnabled()) {
            this.soundManager.startMusic();
        }

        // 开始统计游戏
        this.statisticsManager.startGame();
    }

    /**
     * 添加初始方块（2个）
     */
    addStartTiles() {
        for (let i = 0; i < 2; i++) {
            this.addRandomTile();
        }
    }

    /**
     * 添加随机方块（根据难度）
     */
    addRandomTile() {
        if (this.board.cellsAvailable()) {
            const value = this.difficultyManager.getRandomTileValue();
            const tile = this.board.addRandomTile(value);
            return tile;
        }
    }

    /**
     * 更新 UI
     */
    actuate() {
        // 清空方块容器
        this.clearContainer(this.tileContainer);

        // 渲染所有方块
        this.board.tiles.forEach(tile => {
            this.addTile(tile);
        });

        // 更新分数
        this.updateScore(this.score);

        // 更新最佳分数
        if (this.score > this.bestScore) {
            this.bestScore = this.score;
            this.storageManager.setBestScore(this.bestScore);
        }
        this.updateBestScore(this.bestScore);

        // 更新撤销按钮状态
        this.updateUndoButton();

        // 检查游戏状态
        if (this.over) {
            this.showGameOverMessage();
        }

        if (this.won && !this.keepPlaying) {
            this.showWinMessage();
        }
    }

    /**
     * 清空容器
     * @param {HTMLElement} container - 要清空的容器
     */
    clearContainer(container) {
        while (container.firstChild) {
            container.removeChild(container.firstChild);
        }
    }

    /**
     * 添加方块到 DOM
     * @param {Tile} tile - 方块对象
     */
    addTile(tile) {
        const element = document.createElement('div');

        // 设置基础类名
        const valueClass = tile.value > 2048 ? 'tile-super' : `tile-${tile.value}`;
        element.className = `tile ${valueClass}`;

        // 设置内容
        element.textContent = tile.value;

        // 如果是合并后的方块，先添加被合并的方块（用于动画）
        if (tile.mergedFrom) {
            element.classList.add('tile-merged');
            tile.mergedFrom.forEach(merged => {
                this.addTile(merged);
            });
        }

        // 处理方块位置
        if (tile.previousPosition) {
            // 有上一个位置，说明是移动的方块
            const prevClass = `tile-position-${tile.previousPosition.row}-${tile.previousPosition.col}`;
            element.classList.add(prevClass);

            // 先添加到 DOM
            this.tileContainer.appendChild(element);

            // 触发重排，确保浏览器应用了初始位置
            void element.offsetWidth;

            // 移动到新位置
            element.classList.remove(prevClass);
            element.classList.add(`tile-position-${tile.row}-${tile.col}`);
        } else {
            // 新生成的方块，直接在目标位置
            // 先设置位置类，再添加到 DOM，避免闪烁
            element.classList.add(`tile-position-${tile.row}-${tile.col}`);

            if (!tile.mergedFrom) {
                element.classList.add('tile-new');
            }

            // 添加到 DOM
            this.tileContainer.appendChild(element);
        }
    }

    /**
     * 更新当前分数
     * @param {number} score - 分数
     */
    updateScore(score) {
        this.clearContainer(this.scoreContainer);
        this.scoreContainer.textContent = score;
    }

    /**
     * 更新最佳分数
     * @param {number} score - 分数
     */
    updateBestScore(score) {
        this.clearContainer(this.bestContainer);
        this.bestContainer.textContent = score;
    }

    /**
     * 更新撤销按钮状态
     */
    updateUndoButton() {
        const undoBtn = document.getElementById('undo-btn');
        if (undoBtn) {
            undoBtn.disabled = !this.previousState;
        }
    }

    /**
     * 移动
     * @param {number} direction - 方向 (0:上, 1:右, 2:下, 3:左)
     */
    move(direction) {
        // 如果正在移动、游戏结束或已暂停，忽略输入
        if (this.moving || (this.over && !this.won) || this.paused) {
            return;
        }

        // 确保音效系统已初始化（首次用户交互）
        this.soundManager.ensureInitialized();

        this.moving = true;

        // 保存状态（用于撤销）
        this.saveState();

        // 执行移动
        const result = this.board.move(direction);

        if (result.moved) {
            // 播放音效
            this.soundManager.playMove();
            if (result.score > 0) {
                this.soundManager.playMerge();
            }

            // 更新分数
            this.score += result.score;

            // 记录移动
            this.statisticsManager.recordMove();

            // 记录合并统计
            if (result.merges) {
                result.merges.forEach(value => {
                    this.statisticsManager.recordMerge(value);
                });
            }

            // 检查是否胜利
            if (!this.won) {
                this.checkWin();
            }

            // 添加新方块
            this.addRandomTile();

            // 检查游戏是否结束
            if (!this.board.movesAvailable()) {
                this.over = true;
            }

            // 渲染
            this.actuate();

            // 延迟后解锁（等待动画完成）- 根据动画速度动态调整
            const animationDuration = this.animationManager.getDuration();
            setTimeout(() => {
                this.moving = false;
            }, animationDuration || 10); // 至少10ms，避免0导致的问题
        } else {
            // 没有移动，清除保存的状态并立即解锁
            this.previousState = null;
            this.moving = false;
        }
    }

    /**
     * 检查是否胜利
     */
    checkWin() {
        this.board.tiles.forEach(tile => {
            if (tile.value === 2048) {
                this.won = true;
            }
        });
    }

    /**
     * 保存状态（用于撤销）
     */
    saveState() {
        this.previousState = {
            board: this.board.clone(),
            score: this.score,
            over: this.over,
            won: this.won,
            keepPlaying: this.keepPlaying
        };
    }

    /**
     * 撤销上一步
     */
    undo() {
        if (!this.previousState || this.moving || this.undoCount <= 0) {
            return;
        }

        // 减少撤销次数
        this.undoCount--;

        // 恢复状态
        this.board = this.previousState.board;
        this.score = this.previousState.score;
        this.over = this.previousState.over;
        this.won = this.previousState.won;
        this.keepPlaying = this.previousState.keepPlaying;

        // 清除保存的状态（只能撤销一步）
        this.previousState = null;

        // 更新撤销按钮
        this.updateUndoButton();

        // 渲染
        this.actuate();
    }

    /**
     * 更新撤销按钮状态
     */
    updateUndoButton() {
        const undoBtn = document.getElementById('undo-btn');
        const undoCountSpan = document.getElementById('undo-count');

        if (undoCountSpan) {
            undoCountSpan.textContent = this.undoCount;
        }

        if (undoBtn) {
            undoBtn.disabled = !this.previousState || this.undoCount <= 0;
        }
    }

    /**
     * 切换暂停状态
     */
    togglePause() {
        if (this.over) return; // 游戏结束时不能暂停

        this.paused = !this.paused;

        const pauseOverlay = document.getElementById('pause-overlay');
        const pauseBtn = document.getElementById('pause-btn');

        if (this.paused) {
            // 显示暂停遮罩
            if (pauseOverlay) {
                pauseOverlay.style.display = 'flex';
            }
            // 更新按钮文字
            if (pauseBtn) {
                pauseBtn.textContent = '▶️ 继续';
            }
            // 降低音乐音量
            const originalVolume = this.soundManager.getMusicVolume();
            this.originalMusicVolume = originalVolume;
            this.soundManager.setMusicVolume(originalVolume * 0.3);
        } else {
            // 隐藏暂停遮罩
            if (pauseOverlay) {
                pauseOverlay.style.display = 'none';
            }
            // 更新按钮文字
            if (pauseBtn) {
                pauseBtn.textContent = '⏸️ 暂停';
            }
            // 恢复音乐音量
            if (this.originalMusicVolume !== undefined) {
                this.soundManager.setMusicVolume(this.originalMusicVolume);
            }
        }
    }

    /**
     * 重新开始游戏
     */
    restart() {
        // 隐藏消息
        this.hideGameOverMessage();
        this.hideWinMessage();

        // 重新设置游戏
        this.setup();
    }

    /**
     * 继续游戏（胜利后）
     */
    continueGame() {
        this.keepPlaying = true;
        this.hideWinMessage();
    }

    /**
     * 显示游戏结束消息
     */
    showGameOverMessage() {
        if (this.gameOverMessage) {
            // 播放失败音效
            this.soundManager.playLose();

            // 保存到排行榜
            const maxTile = Math.max(...this.board.tiles.map(t => t.value));
            const rank = this.leaderboardManager.addScore(this.score, maxTile);

            // 结束游戏统计
            const won = false;
            this.statisticsManager.endGame(this.score, won, maxTile);

            // 检查成就
            const gameData = {
                score: this.score,
                maxTile: maxTile,
                moves: this.statisticsManager.currentGameMoves,
                gameTime: Math.floor((Date.now() - this.statisticsManager.currentGameStart) / 1000),
                undoUsed: this.undoLimit - this.undoCount
            };
            const unlockedAchievements = this.achievementManager.checkAchievements(gameData);

            // 显示成就解锁通知
            unlockedAchievements.forEach(achievement => {
                this.achievementManager.showAchievementNotification(achievement);
            });

            // 显示分数
            document.getElementById('final-score').textContent = this.score;

            // 如果进入排行榜，显示排名
            if (rank > 0) {
                const finalScoreSpan = document.getElementById('final-score');
                finalScoreSpan.textContent = `${this.score}（排名第 ${rank} 名）`;
            }

            this.gameOverMessage.style.display = 'flex';
            this.gameOverMessage.classList.add('show');
        }
    }

    /**
     * 隐藏游戏结束消息
     */
    hideGameOverMessage() {
        if (this.gameOverMessage) {
            this.gameOverMessage.style.display = 'none';
            this.gameOverMessage.classList.remove('show');
        }
    }

    /**
     * 显示胜利消息
     */
    showWinMessage() {
        if (this.winMessage) {
            // 播放胜利音效
            this.soundManager.playWin();

            // 结束游戏统计（胜利）
            const maxTile = Math.max(...this.board.tiles.map(t => t.value));
            const won = true;
            this.statisticsManager.endGame(this.score, won, maxTile);

            // 检查成就
            const gameData = {
                score: this.score,
                maxTile: maxTile,
                moves: this.statisticsManager.currentGameMoves,
                gameTime: Math.floor((Date.now() - this.statisticsManager.currentGameStart) / 1000),
                undoUsed: this.undoLimit - this.undoCount
            };
            const unlockedAchievements = this.achievementManager.checkAchievements(gameData);

            // 显示成就解锁通知
            unlockedAchievements.forEach(achievement => {
                this.achievementManager.showAchievementNotification(achievement);
            });

            this.winMessage.style.display = 'flex';
            this.winMessage.classList.add('show');
        }
    }

    /**
     * 隐藏胜利消息
     */
    hideWinMessage() {
        if (this.winMessage) {
            this.winMessage.style.display = 'none';
            this.winMessage.classList.remove('show');
        }
    }

    /**
     * 判断游戏是否结束
     * @returns {boolean}
     */
    isGameTerminated() {
        return this.over || (this.won && !this.keepPlaying);
    }

    /**
     * 切换音效开关
     */
    toggleSound() {
        const enabled = this.soundManager.toggle();
        this.updateSoundButton();

        // 播放提示音
        if (enabled) {
            this.soundManager.playMove();
        }
    }

    /**
     * 更新音效按钮显示
     */
    updateSoundButton() {
        const soundBtn = document.getElementById('sound-btn');
        if (soundBtn) {
            soundBtn.textContent = this.soundManager.isEnabled() ? '🔊 音效' : '🔇 音效';
        }
    }

    /**
     * 切换背景音乐开关
     */
    toggleMusic() {
        const enabled = this.soundManager.toggleMusic();
        this.updateMusicButton();

        // 如果开启音乐，播放提示音
        if (enabled) {
            this.soundManager.playMove();
        }
    }

    /**
     * 更新背景音乐按钮显示
     */
    updateMusicButton() {
        const musicBtn = document.getElementById('music-btn');
        if (musicBtn) {
            musicBtn.textContent = this.soundManager.isMusicEnabled() ? '🎵 音乐' : '🔇 音乐';
        }
    }

    /**
     * 显示排行榜
     */
    showLeaderboard() {
        this.updateLeaderboard();
        const modal = document.getElementById('leaderboard-modal');
        if (modal) {
            modal.style.display = 'flex';
        }
    }

    /**
     * 隐藏排行榜
     */
    hideLeaderboard() {
        const modal = document.getElementById('leaderboard-modal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    /**
     * 更新排行榜显示
     */
    updateLeaderboard() {
        const leaderboard = this.leaderboardManager.getLeaderboard();
        const tbody = document.getElementById('leaderboard-body');
        const emptyMsg = document.getElementById('leaderboard-empty');

        if (!tbody) return;

        // 清空表格
        tbody.innerHTML = '';

        if (leaderboard.length === 0) {
            // 显示空消息
            if (emptyMsg) {
                emptyMsg.style.display = 'block';
            }
            return;
        }

        // 隐藏空消息
        if (emptyMsg) {
            emptyMsg.style.display = 'none';
        }

        // 填充数据
        leaderboard.forEach((entry, index) => {
            const row = document.createElement('tr');

            // 排名
            const rankCell = document.createElement('td');
            rankCell.textContent = index + 1;
            row.appendChild(rankCell);

            // 分数
            const scoreCell = document.createElement('td');
            scoreCell.textContent = entry.score;
            row.appendChild(scoreCell);

            // 最大方块
            const maxTileCell = document.createElement('td');
            maxTileCell.textContent = entry.maxTile;
            row.appendChild(maxTileCell);

            // 日期
            const dateCell = document.createElement('td');
            dateCell.textContent = this.leaderboardManager.formatDate(entry.date);
            row.appendChild(dateCell);

            tbody.appendChild(row);
        });
    }

    /**
     * 清空排行榜
     */
    clearLeaderboard() {
        if (confirm('确定要清空排行榜吗？此操作不可恢复。')) {
            this.leaderboardManager.clear();
            this.updateLeaderboard();
        }
    }

    /**
     * 显示设置面板
     */
    showSettings() {
        const modal = document.getElementById('settings-modal');
        if (modal) {
            // 加载当前设置
            this.loadCurrentSettings();
            modal.style.display = 'flex';
        }
    }

    /**
     * 隐藏设置面板
     */
    hideSettings() {
        const modal = document.getElementById('settings-modal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    /**
     * 加载当前设置到表单
     */
    loadCurrentSettings() {
        // 音效设置
        const soundEnabled = document.getElementById('sound-enabled');
        if (soundEnabled) {
            soundEnabled.checked = this.soundManager.isEnabled();
        }

        const soundVolume = document.getElementById('sound-volume');
        const soundVolumeValue = document.getElementById('sound-volume-value');
        if (soundVolume && soundVolumeValue) {
            const volume = Math.round(this.soundManager.getSoundVolume() * 100);
            soundVolume.value = volume;
            soundVolumeValue.textContent = volume + '%';
        }

        const soundScheme = document.getElementById('sound-scheme');
        if (soundScheme) {
            soundScheme.value = this.soundManager.getSoundScheme();
        }

        // 音乐设置
        const musicEnabled = document.getElementById('music-enabled');
        if (musicEnabled) {
            musicEnabled.checked = this.soundManager.isMusicEnabled();
        }

        const musicVolume = document.getElementById('music-volume');
        const musicVolumeValue = document.getElementById('music-volume-value');
        if (musicVolume && musicVolumeValue) {
            const volume = Math.round(this.soundManager.getMusicVolume() * 100);
            musicVolume.value = volume;
            musicVolumeValue.textContent = volume + '%';
        }

        // 更新音乐下拉菜单
        if (window.musicManagerUI) {
            window.musicManagerUI.updateMusicDropdown();
        }

        const musicTheme = document.getElementById('music-theme');
        if (musicTheme) {
            musicTheme.value = this.soundManager.getMusicTheme();
        }

        // 主题设置
        const gameTheme = document.getElementById('game-theme');
        if (gameTheme) {
            gameTheme.value = this.themeManager.getCurrentTheme();
        }

        // 动画设置
        const animationSpeed = document.getElementById('animation-speed');
        const animationEnabled = document.getElementById('animation-enabled');

        if (animationSpeed) {
            animationSpeed.value = this.animationManager.getSpeed();
        }

        if (animationEnabled) {
            const enabled = this.animationManager.isEnabled();
            animationEnabled.checked = enabled;
            // 根据启用状态设置速度选择框的可用性
            if (animationSpeed) {
                animationSpeed.disabled = !enabled;
            }
        }

        // 难度设置
        const gameDifficulty = document.getElementById('game-difficulty');
        if (gameDifficulty) {
            gameDifficulty.value = this.difficultyManager.getDifficulty();
        }

        const gridSize = document.getElementById('grid-size');
        if (gridSize) {
            gridSize.value = this.difficultyManager.getGridSize();
        }
    }

    /**
     * 保存设置
     */
    saveSettings() {
        // 保存音效设置
        const soundEnabled = document.getElementById('sound-enabled');
        if (soundEnabled) {
            this.soundManager.setEnabled(soundEnabled.checked);
        }

        const soundVolume = document.getElementById('sound-volume');
        if (soundVolume) {
            this.soundManager.setSoundVolume(parseInt(soundVolume.value) / 100);
        }

        const soundScheme = document.getElementById('sound-scheme');
        if (soundScheme) {
            this.soundManager.setSoundScheme(soundScheme.value);
        }

        // 保存音乐设置
        const musicEnabled = document.getElementById('music-enabled');
        if (musicEnabled) {
            console.log('保存音乐启用状态:', musicEnabled.checked);
            this.soundManager.setMusicEnabled(musicEnabled.checked);
        }

        const musicVolume = document.getElementById('music-volume');
        if (musicVolume) {
            console.log('保存音乐音量:', parseInt(musicVolume.value) / 100);
            this.soundManager.setMusicVolume(parseInt(musicVolume.value) / 100);
        }

        const musicTheme = document.getElementById('music-theme');
        if (musicTheme) {
            console.log('保存音乐主题:', musicTheme.value);
            this.soundManager.setMusicTheme(musicTheme.value);
        }

        // 保存主题设置
        const gameTheme = document.getElementById('game-theme');
        if (gameTheme) {
            this.themeManager.applyTheme(gameTheme.value);
        }

        // 保存动画设置
        const animationSpeed = document.getElementById('animation-speed');
        if (animationSpeed) {
            this.animationManager.setSpeed(animationSpeed.value);
        }

        const animationEnabled = document.getElementById('animation-enabled');
        if (animationEnabled) {
            this.animationManager.setEnabled(animationEnabled.checked);
        }

        // 保存难度设置
        const gameDifficulty = document.getElementById('game-difficulty');
        if (gameDifficulty) {
            this.difficultyManager.setDifficulty(gameDifficulty.value);
        }

        const gridSize = document.getElementById('grid-size');
        if (gridSize) {
            const newSize = parseInt(gridSize.value);
            const sizeChanged = this.difficultyManager.isGridSizeChanged(newSize);

            this.difficultyManager.setGridSize(newSize);

            // 如果网格尺寸改变，需要重启游戏
            if (sizeChanged) {
                this.size = newSize;
                // 播放测试音效
                this.soundManager.playMove();
                // 关闭设置面板
                this.hideSettings();
                // 提示用户并重启游戏
                alert('网格尺寸已更改！游戏将重新开始。');
                this.restart();
                return;
            }
        }

        // 播放测试音效
        this.soundManager.playMove();

        // 关闭设置面板
        this.hideSettings();

        // 显示保存成功提示
        alert('设置已保存！');
    }

    /**
     * 重置设置为默认值
     */
    resetSettings() {
        if (!confirm('确定要恢复默认设置吗？')) {
            return;
        }

        // 重置音效
        this.soundManager.setEnabled(true);
        this.soundManager.setSoundVolume(0.5);
        this.soundManager.setSoundScheme('default');

        // 重置音乐
        this.soundManager.setMusicEnabled(true);
        this.soundManager.setMusicVolume(0.3);
        this.soundManager.setMusicTheme('canon');

        // 重置主题
        this.themeManager.applyTheme('default');

        // 重置动画
        this.animationManager.setSpeed('normal');
        this.animationManager.setEnabled(true);

        // 重置难度
        const currentSize = this.difficultyManager.getGridSize();
        this.difficultyManager.setDifficulty('normal');
        this.difficultyManager.setGridSize(4);

        // 如果网格尺寸改变，需要重启游戏
        if (currentSize !== 4) {
            this.size = 4;
            alert('设置已恢复为默认值！网格尺寸已更改，游戏将重新开始。');
            this.loadCurrentSettings();
            this.restart();
            return;
        }

        // 重新加载设置到表单
        this.loadCurrentSettings();

        alert('设置已恢复为默认值！');
    }

    /**
     * 显示统计面板
     */
    showStats() {
        const statsModal = document.getElementById('stats-modal');
        if (statsModal) {
            this.updateStatsDisplay();
            statsModal.style.display = 'flex';
        }
    }

    /**
     * 隐藏统计面板
     */
    hideStats() {
        const statsModal = document.getElementById('stats-modal');
        if (statsModal) {
            statsModal.style.display = 'none';
        }
    }

    /**
     * 更新统计显示
     */
    updateStatsDisplay() {
        const stats = this.statisticsManager.getStats();

        // 更新总体统计
        document.getElementById('stat-total-games').textContent = stats.totalGames;
        document.getElementById('stat-play-time').textContent = this.statisticsManager.getFormattedPlayTime();
        document.getElementById('stat-total-moves').textContent = stats.totalMoves;
        document.getElementById('stat-best-score').textContent = stats.bestScore;
        document.getElementById('stat-wins').textContent = stats.wins;
        document.getElementById('stat-best-streak').textContent = stats.bestStreak;

        // 更新平均数据
        document.getElementById('stat-avg-score').textContent = stats.avgScore;
        document.getElementById('stat-avg-time').textContent = stats.avgGameTime + '秒';
        document.getElementById('stat-avg-moves').textContent = stats.avgMoves;

        // 更新合并统计
        const mergeStatsList = document.getElementById('merge-stats-list');
        const mergeStats = this.statisticsManager.getSortedMergeStats().slice(0, 5);

        if (mergeStats.length === 0) {
            mergeStatsList.innerHTML = '<p class="empty-message">暂无数据</p>';
        } else {
            const maxCount = Math.max(...mergeStats.map(m => m.count));
            mergeStatsList.innerHTML = mergeStats.map(merge => `
                <div class="merge-stat-item">
                    <div class="merge-value tile-${merge.value}">${merge.value}</div>
                    <div class="merge-count">${merge.count}次</div>
                    <div class="merge-bar-container">
                        <div class="merge-bar" style="width: ${(merge.count / maxCount) * 100}%"></div>
                    </div>
                </div>
            `).join('');
        }
    }

    /**
     * 清空统计数据
     */
    clearStats() {
        if (!confirm('确定要清空所有统计数据吗？此操作不可撤销！')) {
            return;
        }

        this.statisticsManager.clearStats();
        this.updateStatsDisplay();
        alert('统计数据已清空！');
    }

    /**
     * 显示成就面板
     */
    showAchievements() {
        const achievementsModal = document.getElementById('achievements-modal');
        if (achievementsModal) {
            this.updateAchievementsDisplay();
            achievementsModal.style.display = 'flex';
        }
    }

    /**
     * 隐藏成就面板
     */
    hideAchievements() {
        const achievementsModal = document.getElementById('achievements-modal');
        if (achievementsModal) {
            achievementsModal.style.display = 'none';
        }
    }

    /**
     * 更新成就显示
     */
    updateAchievementsDisplay() {
        const allAchievements = this.achievementManager.getAllAchievements();
        const unlockedCount = this.achievementManager.getUnlockedCount();
        const totalCount = this.achievementManager.getTotalCount();
        const progress = this.achievementManager.getProgress();

        // 更新进度信息
        document.getElementById('achievement-count').textContent = unlockedCount;
        document.getElementById('achievement-total').textContent = totalCount;
        document.getElementById('achievement-percent').textContent = progress;

        // 更新进度条
        const progressFill = document.getElementById('achievement-progress');
        progressFill.style.width = progress + '%';
        progressFill.textContent = progress + '%';

        // 更新成就列表
        const achievementsList = document.getElementById('achievements-list');
        achievementsList.innerHTML = allAchievements.map(achievement => `
            <div class="achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}">
                <div class="achievement-icon-big">${achievement.icon}</div>
                <div class="achievement-details">
                    <div class="achievement-name-big">${achievement.name}</div>
                    <div class="achievement-description">${achievement.description}</div>
                </div>
                ${achievement.unlocked ? '<div class="achievement-badge">已解锁</div>' : ''}
            </div>
        `).join('');
    }
}
