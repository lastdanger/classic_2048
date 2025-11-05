/**
 * AchievementManager 类 - 成就管理器
 * 管理游戏成就系统
 */
class AchievementManager {
    constructor(statisticsManager) {
        this.statisticsManager = statisticsManager;

        // 定义所有成就
        this.achievements = {
            firstGame: {
                id: 'firstGame',
                name: '新手上路',
                description: '完成第一局游戏',
                icon: '🎮',
                check: (stats, gameData) => stats.totalGames >= 1
            },
            score1000: {
                id: 'score1000',
                name: '千分达人',
                description: '单局得分超过1000',
                icon: '🎯',
                check: (stats, gameData) => gameData.score >= 1000
            },
            score5000: {
                id: 'score5000',
                name: '高分选手',
                description: '单局得分超过5000',
                icon: '⭐',
                check: (stats, gameData) => gameData.score >= 5000
            },
            tile512: {
                id: 'tile512',
                name: '进阶玩家',
                description: '合成512方块',
                icon: '🔥',
                check: (stats, gameData) => gameData.maxTile >= 512
            },
            tile1024: {
                id: 'tile1024',
                name: '实力强者',
                description: '合成1024方块',
                icon: '💎',
                check: (stats, gameData) => gameData.maxTile >= 1024
            },
            tile2048: {
                id: 'tile2048',
                name: '合成大师',
                description: '合成2048方块',
                icon: '🏆',
                check: (stats, gameData) => gameData.maxTile >= 2048
            },
            tile4096: {
                id: 'tile4096',
                name: '超越极限',
                description: '合成4096方块',
                icon: '🚀',
                check: (stats, gameData) => gameData.maxTile >= 4096
            },
            games10: {
                id: 'games10',
                name: '坚持不懈',
                description: '完成10局游戏',
                icon: '💪',
                check: (stats) => stats.totalGames >= 10
            },
            games50: {
                id: 'games50',
                name: '游戏达人',
                description: '完成50局游戏',
                icon: '🎖️',
                check: (stats) => stats.totalGames >= 50
            },
            games100: {
                id: 'games100',
                name: '游戏专家',
                description: '完成100局游戏',
                icon: '👑',
                check: (stats) => stats.totalGames >= 100
            },
            streak3: {
                id: 'streak3',
                name: '连胜三局',
                description: '连续3局达到2048',
                icon: '🔥',
                check: (stats) => stats.currentStreak >= 3
            },
            streak5: {
                id: 'streak5',
                name: '连胜王者',
                description: '连续5局达到2048',
                icon: '👑',
                check: (stats) => stats.currentStreak >= 5
            },
            noUndo: {
                id: 'noUndo',
                name: '完美主义者',
                description: '不使用撤销完成2048',
                icon: '✨',
                check: (stats, gameData) => gameData.maxTile >= 2048 && gameData.undoUsed === 0
            },
            speed5min: {
                id: 'speed5min',
                name: '速度之王',
                description: '5分钟内达到2048',
                icon: '⚡',
                check: (stats, gameData) => gameData.maxTile >= 2048 && gameData.gameTime <= 300
            },
            moves100: {
                id: 'moves100',
                name: '效率专家',
                description: '100步内达到2048',
                icon: '🎯',
                check: (stats, gameData) => gameData.maxTile >= 2048 && gameData.moves <= 100
            },
            musicLover: {
                id: 'musicLover',
                name: '音乐爱好者',
                description: '尝试所有音乐主题',
                icon: '🎵',
                check: (stats, gameData) => gameData.musicThemesUsed >= 4
            },
            themeCollector: {
                id: 'themeCollector',
                name: '主题收藏家',
                description: '尝试所有视觉主题',
                icon: '🎨',
                check: (stats, gameData) => gameData.visualThemesUsed >= 6
            },
            dailyPlayer: {
                id: 'dailyPlayer',
                name: '每日一练',
                description: '连续7天玩游戏',
                icon: '📅',
                check: (stats) => this.checkDailyStreak(stats) >= 7
            }
        };
    }

    /**
     * 检查连续天数
     */
    checkDailyStreak(stats) {
        const dates = Object.keys(stats.dailyStats).sort().reverse();
        if (dates.length === 0) return 0;

        let streak = 1;
        for (let i = 0; i < dates.length - 1; i++) {
            const current = new Date(dates[i]);
            const next = new Date(dates[i + 1]);
            const diffDays = Math.floor((current - next) / (1000 * 60 * 60 * 24));

            if (diffDays === 1) {
                streak++;
            } else {
                break;
            }
        }
        return streak;
    }

    /**
     * 检查游戏结束后的成就
     */
    checkAchievements(gameData) {
        const stats = this.statisticsManager.getStats();
        const unlockedAchievements = [];

        Object.values(this.achievements).forEach(achievement => {
            // 如果已解锁，跳过
            if (this.statisticsManager.hasAchievement(achievement.id)) {
                return;
            }

            // 检查是否满足条件
            if (achievement.check(stats, gameData)) {
                const unlocked = this.statisticsManager.unlockAchievement(achievement.id);
                if (unlocked) {
                    unlockedAchievements.push(achievement);
                }
            }
        });

        return unlockedAchievements;
    }

    /**
     * 获取所有成就列表
     */
    getAllAchievements() {
        const stats = this.statisticsManager.getStats();
        return Object.values(this.achievements).map(achievement => ({
            ...achievement,
            unlocked: stats.achievements.includes(achievement.id)
        }));
    }

    /**
     * 获取已解锁成就数量
     */
    getUnlockedCount() {
        return this.statisticsManager.getStats().achievements.length;
    }

    /**
     * 获取总成就数量
     */
    getTotalCount() {
        return Object.keys(this.achievements).length;
    }

    /**
     * 获取成就进度百分比
     */
    getProgress() {
        const unlocked = this.getUnlockedCount();
        const total = this.getTotalCount();
        return Math.floor((unlocked / total) * 100);
    }

    /**
     * 显示成就解锁通知
     */
    showAchievementNotification(achievement) {
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-icon">${achievement.icon}</div>
            <div class="achievement-info">
                <div class="achievement-title">成就解锁！</div>
                <div class="achievement-name">${achievement.name}</div>
                <div class="achievement-desc">${achievement.description}</div>
            </div>
        `;

        document.body.appendChild(notification);

        // 3秒后自动移除
        setTimeout(() => {
            notification.classList.add('fade-out');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 3000);
    }
}
