/**
 * 工具函数集合
 * 提供游戏中使用的通用辅助函数
 */

const Utils = {
    /**
     * 生成指定范围内的随机整数
     * @param {number} min - 最小值（包含）
     * @param {number} max - 最大值（包含）
     * @returns {number} 随机整数
     */
    randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    /**
     * 从数组中随机选择一个元素
     * @param {Array} array - 输入数组
     * @returns {*} 随机选中的元素，如果数组为空则返回 null
     */
    randomChoice(array) {
        if (!array || array.length === 0) {
            return null;
        }
        const index = this.randomInt(0, array.length - 1);
        return array[index];
    },

    /**
     * 根据概率返回布尔值
     * @param {number} probability - 概率值（0-1之间）
     * @returns {boolean}
     */
    chance(probability) {
        return Math.random() < probability;
    },

    /**
     * 深拷贝对象（简单实现，适用于纯数据对象）
     * @param {Object} obj - 要拷贝的对象
     * @returns {Object} 拷贝后的新对象
     */
    deepClone(obj) {
        if (obj === null || typeof obj !== 'object') {
            return obj;
        }

        if (obj instanceof Date) {
            return new Date(obj.getTime());
        }

        if (obj instanceof Array) {
            return obj.map(item => this.deepClone(item));
        }

        if (obj instanceof Object) {
            const clonedObj = {};
            for (const key in obj) {
                if (obj.hasOwnProperty(key)) {
                    clonedObj[key] = this.deepClone(obj[key]);
                }
            }
            return clonedObj;
        }
    },

    /**
     * 防抖函数 - 延迟执行，多次调用只执行最后一次
     * @param {Function} func - 要执行的函数
     * @param {number} delay - 延迟时间（毫秒）
     * @returns {Function} 防抖后的函数
     */
    debounce(func, delay) {
        let timeoutId;
        return function(...args) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
                func.apply(this, args);
            }, delay);
        };
    },

    /**
     * 节流函数 - 限制执行频率
     * @param {Function} func - 要执行的函数
     * @param {number} interval - 时间间隔（毫秒）
     * @returns {Function} 节流后的函数
     */
    throttle(func, interval) {
        let lastTime = 0;
        return function(...args) {
            const now = Date.now();
            if (now - lastTime >= interval) {
                lastTime = now;
                func.apply(this, args);
            }
        };
    },

    /**
     * 等待指定时间
     * @param {number} ms - 毫秒数
     * @returns {Promise}
     */
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },

    /**
     * 格式化数字（添加千位分隔符）
     * @param {number} num - 要格式化的数字
     * @returns {string} 格式化后的字符串
     */
    formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }
};
