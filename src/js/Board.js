/**
 * Board 类 - 游戏面板
 * 管理 4x4 网格和所有方块的状态
 * 实现移动、合并等核心游戏逻辑
 */
class Board {
    /**
     * 构造函数
     * @param {number} size - 网格大小（默认 4）
     */
    constructor(size = 4) {
        this.size = size;
        this.cells = this.empty();  // 初始化空网格
        this.tiles = [];             // 所有方块的列表
    }

    /**
     * 创建空网格
     * @returns {Array} 二维数组，所有元素为 null
     */
    empty() {
        const cells = [];
        for (let row = 0; row < this.size; row++) {
            cells[row] = [];
            for (let col = 0; col < this.size; col++) {
                cells[row][col] = null;
            }
        }
        return cells;
    }

    /**
     * 获取所有空位置
     * @returns {Array} 空位置数组，每个元素是 {row, col}
     */
    getEmptyCells() {
        const emptyCells = [];
        for (let row = 0; row < this.size; row++) {
            for (let col = 0; col < this.size; col++) {
                if (this.cells[row][col] === null) {
                    emptyCells.push({ row, col });
                }
            }
        }
        return emptyCells;
    }

    /**
     * 检查是否有空位
     * @returns {boolean}
     */
    cellsAvailable() {
        return this.getEmptyCells().length > 0;
    }

    /**
     * 获取指定位置的方块
     * @param {number} row - 行
     * @param {number} col - 列
     * @returns {Tile|null}
     */
    getCellContent(row, col) {
        if (this.withinBounds(row, col)) {
            return this.cells[row][col];
        }
        return null;
    }

    /**
     * 检查位置是否在网格内
     * @param {number} row - 行
     * @param {number} col - 列
     * @returns {boolean}
     */
    withinBounds(row, col) {
        return row >= 0 && row < this.size && col >= 0 && col < this.size;
    }

    /**
     * 检查位置是否可用（在网格内且为空）
     * @param {Object} cell - {row, col}
     * @returns {boolean}
     */
    cellAvailable(cell) {
        return !this.getCellContent(cell.row, cell.col);
    }

    /**
     * 插入方块到网格
     * @param {Tile} tile - 要插入的方块
     */
    insertTile(tile) {
        this.cells[tile.row][tile.col] = tile;
        if (!this.tiles.includes(tile)) {
            this.tiles.push(tile);
        }
    }

    /**
     * 从网格中移除方块
     * @param {Tile} tile - 要移除的方块
     */
    removeTile(tile) {
        this.cells[tile.row][tile.col] = null;
        const index = this.tiles.indexOf(tile);
        if (index !== -1) {
            this.tiles.splice(index, 1);
        }
    }

    /**
     * 在随机空位添加新方块
     * @param {number} value - 可选，指定方块值（2或4）
     * @returns {Tile|null} 新添加的方块，如果没有空位则返回 null
     */
    addRandomTile(value) {
        const emptyCells = this.getEmptyCells();
        if (emptyCells.length === 0) {
            return null;
        }

        // 随机选择一个空位
        const cell = Utils.randomChoice(emptyCells);

        // 如果没有指定值，使用默认规则：90% 概率生成 2，10% 概率生成 4
        if (value === undefined) {
            value = Utils.chance(0.9) ? 2 : 4;
        }

        // 创建并插入新方块
        const tile = new Tile(value, cell.row, cell.col);
        this.insertTile(tile);

        return tile;
    }

    /**
     * 保存所有方块的当前位置（移动前调用）
     */
    prepareTiles() {
        this.tiles.forEach(tile => {
            tile.savePosition();
            tile.mergedFrom = null;
        });
    }

    /**
     * 移动方块到新位置
     * @param {Tile} tile - 要移动的方块
     * @param {Object} cell - 目标位置 {row, col}
     */
    moveTile(tile, cell) {
        this.cells[tile.row][tile.col] = null;
        this.cells[cell.row][cell.col] = tile;
        tile.updatePosition(cell.row, cell.col);
    }

    /**
     * 获取移动方向的向量
     * @param {number} direction - 0:上, 1:右, 2:下, 3:左
     * @returns {Object} {row, col} 方向向量
     */
    getVector(direction) {
        const map = {
            0: { row: -1, col: 0 },  // 上
            1: { row: 0, col: 1 },   // 右
            2: { row: 1, col: 0 },   // 下
            3: { row: 0, col: -1 }   // 左
        };
        return map[direction];
    }

    /**
     * 构建遍历顺序
     * 根据移动方向决定遍历网格的顺序，确保方块从远离移动方向的一端开始处理
     * @param {Object} vector - 方向向量 {row, col}
     * @returns {Object} {row: [], col: []} 遍历顺序
     */
    buildTraversals(vector) {
        const traversals = { row: [], col: [] };

        for (let pos = 0; pos < this.size; pos++) {
            traversals.row.push(pos);
            traversals.col.push(pos);
        }

        // 向右或向下移动时，从远端开始遍历
        if (vector.row === 1) traversals.row = traversals.row.reverse();
        if (vector.col === 1) traversals.col = traversals.col.reverse();

        return traversals;
    }

    /**
     * 找到方块在指定方向上能移动到的最远位置
     * @param {Object} cell - 当前位置 {row, col}
     * @param {Object} vector - 方向向量 {row, col}
     * @returns {Object} {farthest: {row, col}, next: {row, col}}
     */
    findFarthestPosition(cell, vector) {
        let previous;

        // 沿着向量方向前进，直到遇到障碍
        do {
            previous = cell;
            cell = {
                row: previous.row + vector.row,
                col: previous.col + vector.col
            };
        } while (this.withinBounds(cell.row, cell.col) && this.cellAvailable(cell));

        return {
            farthest: previous,  // 最远的空位置
            next: cell           // 下一个位置（可能是方块或边界）
        };
    }

    /**
     * 执行移动操作
     * @param {number} direction - 移动方向 (0:上, 1:右, 2:下, 3:左)
     * @returns {Object} {moved: boolean, score: number, merges: Array} 是否移动成功、获得的分数和合并的方块值
     */
    move(direction) {
        const vector = this.getVector(direction);
        const traversals = this.buildTraversals(vector);
        let moved = false;
        let score = 0;
        let merges = [];

        // 保存当前位置
        this.prepareTiles();

        // 按照遍历顺序处理每个方块
        traversals.row.forEach(row => {
            traversals.col.forEach(col => {
                const cell = { row, col };
                const tile = this.getCellContent(cell.row, cell.col);

                if (tile) {
                    // 找到最远位置
                    const positions = this.findFarthestPosition(cell, vector);
                    const next = this.getCellContent(positions.next.row, positions.next.col);

                    // 检查是否可以合并
                    if (next && next.value === tile.value && !next.mergedFrom) {
                        // 合并方块
                        const merged = new Tile(tile.value * 2, positions.next.row, positions.next.col);
                        merged.mergedFrom = [tile, next];

                        // 移除被合并的两个方块
                        this.removeTile(tile);
                        this.removeTile(next);

                        // 插入合并后的方块
                        this.insertTile(merged);

                        // 更新被合并方块的位置（用于动画）
                        tile.updatePosition(positions.next.row, positions.next.col);

                        // 累加分数
                        score += merged.value;

                        // 记录合并的方块值
                        merges.push(merged.value);

                        moved = true;
                    } else {
                        // 移动到最远位置
                        this.moveTile(tile, positions.farthest);
                    }

                    // 检查位置是否改变
                    if (!this.positionsEqual(cell, { row: tile.row, col: tile.col })) {
                        moved = true;
                    }
                }
            });
        });

        return { moved, score, merges };
    }

    /**
     * 比较两个位置是否相同
     * @param {Object} first - {row, col}
     * @param {Object} second - {row, col}
     * @returns {boolean}
     */
    positionsEqual(first, second) {
        return first.row === second.row && first.col === second.col;
    }

    /**
     * 检查是否有可合并的相邻方块
     * @returns {boolean}
     */
    tileMatchesAvailable() {
        for (let row = 0; row < this.size; row++) {
            for (let col = 0; col < this.size; col++) {
                const tile = this.getCellContent(row, col);

                if (tile) {
                    // 检查所有四个方向
                    for (let direction = 0; direction < 4; direction++) {
                        const vector = this.getVector(direction);
                        const cell = {
                            row: row + vector.row,
                            col: col + vector.col
                        };

                        const other = this.getCellContent(cell.row, cell.col);

                        if (other && other.value === tile.value) {
                            return true;  // 找到可合并的方块
                        }
                    }
                }
            }
        }

        return false;  // 没有可合并的方块
    }

    /**
     * 检查是否还有可用的移动
     * @returns {boolean}
     */
    movesAvailable() {
        return this.cellsAvailable() || this.tileMatchesAvailable();
    }

    /**
     * 序列化面板状态
     * @returns {Object}
     */
    serialize() {
        return {
            size: this.size,
            tiles: this.tiles.map(tile => tile.serialize())
        };
    }

    /**
     * 从序列化数据恢复面板
     * @param {Object} data - 序列化的数据
     * @returns {Board}
     */
    static deserialize(data) {
        const board = new Board(data.size);
        data.tiles.forEach(tileData => {
            const tile = Tile.deserialize(tileData);
            board.insertTile(tile);
        });
        return board;
    }

    /**
     * 克隆面板
     * @returns {Board}
     */
    clone() {
        const board = new Board(this.size);
        this.tiles.forEach(tile => {
            const clonedTile = tile.clone();
            board.insertTile(clonedTile);
        });
        return board;
    }
}
