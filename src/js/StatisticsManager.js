/**
 * StatisticsManager 类 - 游戏统计管理器
 * 记录和管理游戏统计数据
 */
class StatisticsManager {
    constructor(storageManager) {
        this.storageManager = storageManager;
        this.stats = this.loadStats();
    }

    /**
     * 从localStorage加载统计数据
     */
    loadStats() {
        const saved = this.storageManager.getItem('gameStats');
        return saved || {
            totalGames: 0,              // 总游戏次数
            totalPlayTime: 0,           // 总游戏时长（秒）
            totalMoves: 0,              // 总移动次数
            totalScore: 0,              // 总得分
            bestScore: 0,               // 最高分
            wins: 0,                    // 胜利次数（达到2048）
            currentStreak: 0,           // 当前连胜
            bestStreak: 0,              // 最佳连胜
            mergeStats: {},             // 合并统计 {2: 100, 4: 50, ...}
            avgGameTime: 0,             // 平均游戏时长
            avgMoves: 0,                // 平均移动次数
            avgScore: 0,                // 平均得分
            lastPlayDate: null,         // 最后游戏日期
            dailyStats: {},             // 每日统计
            achievements: []            // 已解锁成就
        };
    }

    /**
     * 保存统计数据
     */
    saveStats() {
        this.storageManager.setItem('gameStats', this.stats);
    }

    /**
     * 开始新游戏
     */
    startGame() {
        this.currentGameStart = Date.now();
        this.currentGameMoves = 0;
        this.currentGameMerges = {};
    }

    /**
     * 记录移动
     */
    recordMove() {
        this.currentGameMoves++;
        this.stats.totalMoves++;
        this.saveStats();
    }

    /**
     * 记录合并
     */
    recordMerge(value) {
        // 当前游戏合并统计
        if (!this.currentGameMerges[value]) {
            this.currentGameMerges[value] = 0;
        }
        this.currentGameMerges[value]++;

        // 总合并统计
        if (!this.stats.mergeStats[value]) {
            this.stats.mergeStats[value] = 0;
        }
        this.stats.mergeStats[value]++;
        this.saveStats();
    }

    /**
     * 结束游戏
     */
    endGame(score, won, maxTile) {
        const gameTime = Math.floor((Date.now() - this.currentGameStart) / 1000);

        // 更新基础统计
        this.stats.totalGames++;
        this.stats.totalPlayTime += gameTime;
        this.stats.totalScore += score;

        // 更新最高分
        if (score > this.stats.bestScore) {
            this.stats.bestScore = score;
        }

        // 更新胜利和连胜
        if (won) {
            this.stats.wins++;
            this.stats.currentStreak++;
            if (this.stats.currentStreak > this.stats.bestStreak) {
                this.stats.bestStreak = this.stats.currentStreak;
            }
        } else {
            this.stats.currentStreak = 0;
        }

        // 计算平均值
        this.stats.avgGameTime = Math.floor(this.stats.totalPlayTime / this.stats.totalGames);
        this.stats.avgMoves = Math.floor(this.stats.totalMoves / this.stats.totalGames);
        this.stats.avgScore = Math.floor(this.stats.totalScore / this.stats.totalGames);

        // 更新最后游戏日期
        this.stats.lastPlayDate = new Date().toISOString();

        // 更新每日统计
        this.updateDailyStats(score, gameTime, won);

        this.saveStats();
    }

    /**
     * 更新每日统计
     */
    updateDailyStats(score, gameTime, won) {
        const today = new Date().toISOString().split('T')[0];

        if (!this.stats.dailyStats[today]) {
            this.stats.dailyStats[today] = {
                games: 0,
                totalScore: 0,
                totalTime: 0,
                wins: 0
            };
        }

        const dailyStat = this.stats.dailyStats[today];
        dailyStat.games++;
        dailyStat.totalScore += score;
        dailyStat.totalTime += gameTime;
        if (won) dailyStat.wins++;
    }

    /**
     * 获取统计数据
     */
    getStats() {
        return this.stats;
    }

    /**
     * 获取格式化的游戏时长
     */
    getFormattedPlayTime() {
        const hours = Math.floor(this.stats.totalPlayTime / 3600);
        const minutes = Math.floor((this.stats.totalPlayTime % 3600) / 60);

        if (hours > 0) {
            return `${hours}小时${minutes}分钟`;
        }
        return `${minutes}分钟`;
    }

    /**
     * 获取合并统计（排序）
     */
    getSortedMergeStats() {
        const mergeArray = Object.entries(this.stats.mergeStats)
            .map(([value, count]) => ({ value: parseInt(value), count }))
            .sort((a, b) => b.value - a.value);
        return mergeArray;
    }

    /**
     * 获取今日统计
     */
    getTodayStats() {
        const today = new Date().toISOString().split('T')[0];
        return this.stats.dailyStats[today] || {
            games: 0,
            totalScore: 0,
            totalTime: 0,
            wins: 0
        };
    }

    /**
     * 获取本周统计
     */
    getWeekStats() {
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);

        let games = 0, totalScore = 0, totalTime = 0, wins = 0;

        Object.entries(this.stats.dailyStats).forEach(([date, stats]) => {
            if (new Date(date) >= weekAgo) {
                games += stats.games;
                totalScore += stats.totalScore;
                totalTime += stats.totalTime;
                wins += stats.wins;
            }
        });

        return { games, totalScore, totalTime, wins };
    }

    /**
     * 清空统计数据
     */
    clearStats() {
        this.stats = {
            totalGames: 0,
            totalPlayTime: 0,
            totalMoves: 0,
            totalScore: 0,
            bestScore: 0,
            wins: 0,
            currentStreak: 0,
            bestStreak: 0,
            mergeStats: {},
            avgGameTime: 0,
            avgMoves: 0,
            avgScore: 0,
            lastPlayDate: null,
            dailyStats: {},
            achievements: []
        };
        this.saveStats();
    }

    /**
     * 解锁成就
     */
    unlockAchievement(achievementId) {
        if (!this.stats.achievements.includes(achievementId)) {
            this.stats.achievements.push(achievementId);
            this.saveStats();
            return true; // 新解锁
        }
        return false; // 已解锁
    }

    /**
     * 检查是否解锁成就
     */
    hasAchievement(achievementId) {
        return this.stats.achievements.includes(achievementId);
    }
}
