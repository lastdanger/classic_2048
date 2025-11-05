/**
 * DifficultyManager 类 - 难度管理器
 * 管理游戏难度和网格尺寸
 */
class DifficultyManager {
    constructor(storageManager) {
        this.storageManager = storageManager;

        // 难度配置
        this.difficultyConfig = {
            easy: {
                name: '简单',
                tile4Probability: 0.4,  // 40% 概率生成4（较多4方块）
                description: '较多4方块，更容易合成大数字'
            },
            normal: {
                name: '正常',
                tile4Probability: 0.1,  // 10% 概率生成4（偶尔4方块）
                description: '偶尔出现4方块，标准游戏规则'
            },
            hard: {
                name: '困难',
                tile4Probability: 0,    // 0% 概率生成4（全部2方块）
                description: '只生成2方块，需要更多策略'
            }
        };

        // 加载设置
        this.loadSettings();
    }

    /**
     * 加载难度设置
     */
    loadSettings() {
        const saved = this.storageManager.getItem('difficultySettings');

        if (saved) {
            this.difficulty = saved.difficulty || 'normal';
            this.gridSize = saved.gridSize || 4;
        } else {
            // 默认设置
            this.difficulty = 'normal';
            this.gridSize = 4;
        }
    }

    /**
     * 保存难度设置
     */
    saveSettings() {
        this.storageManager.setItem('difficultySettings', {
            difficulty: this.difficulty,
            gridSize: this.gridSize
        });
    }

    /**
     * 设置难度
     * @param {string} difficulty - 难度：easy, normal, hard
     */
    setDifficulty(difficulty) {
        if (this.difficultyConfig[difficulty]) {
            this.difficulty = difficulty;
            this.saveSettings();
        }
    }

    /**
     * 设置网格尺寸
     * @param {number} size - 尺寸：3, 4, 5, 6
     */
    setGridSize(size) {
        const sizeNum = parseInt(size);
        if (sizeNum >= 3 && sizeNum <= 6) {
            this.gridSize = sizeNum;
            this.saveSettings();
        }
    }

    /**
     * 获取当前难度
     * @returns {string}
     */
    getDifficulty() {
        return this.difficulty;
    }

    /**
     * 获取网格尺寸
     * @returns {number}
     */
    getGridSize() {
        return this.gridSize;
    }

    /**
     * 获取生成4方块的概率
     * @returns {number}
     */
    getTile4Probability() {
        return this.difficultyConfig[this.difficulty].tile4Probability;
    }

    /**
     * 获取难度配置信息
     * @returns {Object}
     */
    getDifficultyInfo() {
        return this.difficultyConfig[this.difficulty];
    }

    /**
     * 生成随机方块值（根据难度）
     * @returns {number} - 2 或 4
     */
    getRandomTileValue() {
        const probability = this.getTile4Probability();
        return Math.random() < probability ? 4 : 2;
    }

    /**
     * 检查网格尺寸是否改变（需要重启游戏）
     * @param {number} newSize - 新尺寸
     * @returns {boolean}
     */
    isGridSizeChanged(newSize) {
        return parseInt(newSize) !== this.gridSize;
    }
}
