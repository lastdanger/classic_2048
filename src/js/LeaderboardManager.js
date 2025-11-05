/**
 * LeaderboardManager 类 - 排行榜管理器
 * 管理本地排行榜数据
 */
class LeaderboardManager {
    constructor(storageManager) {
        this.storageManager = storageManager;
        this.leaderboardKey = 'leaderboard';
        this.maxEntries = 10; // 最多保存10条记录
    }

    /**
     * 获取排行榜数据
     * @returns {Array} 排行榜数组，每项包含 {score, date, maxTile}
     */
    getLeaderboard() {
        if (!this.storageManager.supported) {
            return [];
        }

        try {
            const data = localStorage.getItem(this.leaderboardKey);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('读取排行榜失败:', error);
            return [];
        }
    }

    /**
     * 添加新记录到排行榜
     * @param {number} score - 分数
     * @param {number} maxTile - 最大方块值
     * @returns {number} 排名（1-10），如果未进入排行榜返回 -1
     */
    addScore(score, maxTile) {
        if (!this.storageManager.supported) {
            return -1;
        }

        const leaderboard = this.getLeaderboard();

        // 创建新记录
        const newEntry = {
            score: score,
            maxTile: maxTile,
            date: new Date().toISOString(),
            timestamp: Date.now()
        };

        // 添加到数组
        leaderboard.push(newEntry);

        // 按分数降序排序
        leaderboard.sort((a, b) => b.score - a.score);

        // 只保留前 maxEntries 条
        const trimmed = leaderboard.slice(0, this.maxEntries);

        // 保存
        try {
            localStorage.setItem(this.leaderboardKey, JSON.stringify(trimmed));
        } catch (error) {
            console.error('保存排行榜失败:', error);
        }

        // 返回排名（如果在前10名）
        const rank = trimmed.findIndex(entry =>
            entry.score === score &&
            entry.timestamp === newEntry.timestamp
        );

        return rank >= 0 ? rank + 1 : -1;
    }

    /**
     * 检查分数是否进入排行榜
     * @param {number} score - 分数
     * @returns {boolean}
     */
    isTopScore(score) {
        const leaderboard = this.getLeaderboard();

        // 如果排行榜未满，任何分数都能进入
        if (leaderboard.length < this.maxEntries) {
            return true;
        }

        // 检查是否超过最低分
        const lowestScore = leaderboard[leaderboard.length - 1].score;
        return score > lowestScore;
    }

    /**
     * 清空排行榜
     */
    clear() {
        if (!this.storageManager.supported) {
            return;
        }

        try {
            localStorage.removeItem(this.leaderboardKey);
        } catch (error) {
            console.error('清空排行榜失败:', error);
        }
    }

    /**
     * 格式化日期
     * @param {string} isoDate - ISO 格式的日期字符串
     * @returns {string} 格式化后的日期
     */
    formatDate(isoDate) {
        const date = new Date(isoDate);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hour = String(date.getHours()).padStart(2, '0');
        const minute = String(date.getMinutes()).padStart(2, '0');

        return `${year}-${month}-${day} ${hour}:${minute}`;
    }

    /**
     * 获取用户的最佳排名
     * @returns {number} 排名（1-10），如果没有记录返回 -1
     */
    getBestRank() {
        const leaderboard = this.getLeaderboard();
        if (leaderboard.length === 0) {
            return -1;
        }
        return 1; // 排行榜第一名就是用户的最佳排名
    }
}
