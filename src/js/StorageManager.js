/**
 * StorageManager 类 - 本地存储管理器
 * 使用 localStorage 保存和读取游戏数据
 */
class StorageManager {
    constructor() {
        this.bestScoreKey = 'bestScore';
        this.gameStateKey = 'gameState';
        this.supported = this.localStorageSupported();
    }

    /**
     * 检测 localStorage 是否可用
     * @returns {boolean}
     */
    localStorageSupported() {
        const testKey = 'test';

        try {
            const storage = window.localStorage;
            storage.setItem(testKey, '1');
            storage.removeItem(testKey);
            return true;
        } catch (error) {
            return false;
        }
    }

    /**
     * 获取最佳分数
     * @returns {number} 最佳分数，如果没有则返回 0
     */
    getBestScore() {
        if (!this.supported) {
            return 0;
        }

        try {
            const score = localStorage.getItem(this.bestScoreKey);
            return score ? parseInt(score, 10) : 0;
        } catch (error) {
            console.error('读取最佳分数失败:', error);
            return 0;
        }
    }

    /**
     * 设置最佳分数
     * @param {number} score - 要保存的分数
     */
    setBestScore(score) {
        if (!this.supported) {
            return;
        }

        try {
            localStorage.setItem(this.bestScoreKey, score.toString());
        } catch (error) {
            console.error('保存最佳分数失败:', error);
        }
    }

    /**
     * 获取游戏状态
     * @returns {Object|null} 游戏状态对象，如果没有则返回 null
     */
    getGameState() {
        if (!this.supported) {
            return null;
        }

        try {
            const stateJSON = localStorage.getItem(this.gameStateKey);
            return stateJSON ? JSON.parse(stateJSON) : null;
        } catch (error) {
            console.error('读取游戏状态失败:', error);
            return null;
        }
    }

    /**
     * 设置游戏状态
     * @param {Object} state - 要保存的游戏状态
     */
    setGameState(state) {
        if (!this.supported) {
            return;
        }

        try {
            localStorage.setItem(this.gameStateKey, JSON.stringify(state));
        } catch (error) {
            console.error('保存游戏状态失败:', error);
        }
    }

    /**
     * 清除游戏状态
     */
    clearGameState() {
        if (!this.supported) {
            return;
        }

        try {
            localStorage.removeItem(this.gameStateKey);
        } catch (error) {
            console.error('清除游戏状态失败:', error);
        }
    }

    /**
     * 通用获取方法
     * @param {string} key - 键名
     * @returns {any} 解析后的值，如果没有则返回 null
     */
    getItem(key) {
        if (!this.supported) {
            return null;
        }

        try {
            const value = localStorage.getItem(key);
            return value ? JSON.parse(value) : null;
        } catch (error) {
            console.error(`读取 ${key} 失败:`, error);
            return null;
        }
    }

    /**
     * 通用设置方法
     * @param {string} key - 键名
     * @param {any} value - 要保存的值
     */
    setItem(key, value) {
        if (!this.supported) {
            return;
        }

        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error(`保存 ${key} 失败:`, error);
        }
    }

    /**
     * 通用删除方法
     * @param {string} key - 键名
     */
    removeItem(key) {
        if (!this.supported) {
            return;
        }

        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error(`删除 ${key} 失败:`, error);
        }
    }
}
