/**
 * Tile 类 - 表示单个游戏方块
 * 包含方块的数值、位置和动画状态
 */
class Tile {
    /**
     * 构造函数
     * @param {number} value - 方块的数值（2, 4, 8, 16, ...）
     * @param {number} row - 行位置（0-3）
     * @param {number} col - 列位置（0-3）
     */
    constructor(value, row, col) {
        this.value = value;                    // 方块数值
        this.row = row;                        // 当前行位置
        this.col = col;                        // 当前列位置
        this.previousPosition = null;           // 上一个位置（用于动画）
        this.mergedFrom = null;                 // 合并来源（用于动画和逻辑）
        this.id = Tile.generateId();           // 唯一标识符
    }

    /**
     * 生成唯一ID
     * @returns {number}
     */
    static generateId() {
        if (!Tile.nextId) {
            Tile.nextId = 1;
        }
        return Tile.nextId++;
    }

    /**
     * 保存当前位置（在移动前调用）
     * 用于动画效果
     */
    savePosition() {
        this.previousPosition = {
            row: this.row,
            col: this.col
        };
    }

    /**
     * 更新方块位置
     * @param {number} row - 新的行位置
     * @param {number} col - 新的列位置
     */
    updatePosition(row, col) {
        this.row = row;
        this.col = col;
    }

    /**
     * 序列化方块数据（用于保存状态）
     * @returns {Object} 包含方块数据的对象
     */
    serialize() {
        return {
            value: this.value,
            row: this.row,
            col: this.col
        };
    }

    /**
     * 从序列化数据恢复方块
     * @param {Object} data - 序列化的数据
     * @returns {Tile} 新的 Tile 实例
     */
    static deserialize(data) {
        return new Tile(data.value, data.row, data.col);
    }

    /**
     * 克隆方块
     * @returns {Tile} 新的 Tile 实例
     */
    clone() {
        const tile = new Tile(this.value, this.row, this.col);
        tile.previousPosition = this.previousPosition ? { ...this.previousPosition } : null;
        return tile;
    }

    /**
     * 获取方块的 CSS 类名（用于样式）
     * @returns {string}
     */
    getClassName() {
        let className = `tile tile-${this.value}`;
        className += ` tile-position-${this.row}-${this.col}`;

        // 超过 2048 的方块使用 super 样式
        if (this.value > 2048) {
            className = className.replace(`tile-${this.value}`, 'tile-super');
        }

        return className;
    }

    /**
     * 判断两个方块是否在相同位置
     * @param {Tile} other - 另一个方块
     * @returns {boolean}
     */
    samePosition(other) {
        return this.row === other.row && this.col === other.col;
    }
}
