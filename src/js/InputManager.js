/**
 * InputManager 类 - 输入管理器
 * 处理键盘和触摸事件
 */
class InputManager {
    /**
     * 构造函数
     */
    constructor() {
        this.events = {};
        this.eventTouchstart = 'touchstart';
        this.eventTouchmove = 'touchmove';
        this.eventTouchend = 'touchend';

        // 监听键盘事件
        this.listen();
    }

    /**
     * 绑定事件监听器
     * @param {string} event - 事件名称
     * @param {Function} callback - 回调函数
     */
    on(event, callback) {
        if (!this.events[event]) {
            this.events[event] = [];
        }
        this.events[event].push(callback);
    }

    /**
     * 触发事件
     * @param {string} event - 事件名称
     * @param {*} data - 事件数据
     */
    emit(event, data) {
        const callbacks = this.events[event];
        if (callbacks) {
            callbacks.forEach(callback => callback(data));
        }
    }

    /**
     * 监听所有输入事件
     */
    listen() {
        // 键盘事件映射
        const map = {
            38: 0, // 上
            39: 1, // 右
            40: 2, // 下
            37: 3, // 左
            75: 0, // K（Vim 风格）
            76: 1, // L
            74: 2, // J
            72: 3, // H
            87: 0, // W
            68: 1, // D
            83: 2, // S
            65: 3  // A
        };

        // 键盘按下事件
        document.addEventListener('keydown', (event) => {
            const modifiers = event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
            const mapped = map[event.which];

            // 如果是方向键，阻止默认行为（页面滚动）
            if (!modifiers && mapped !== undefined) {
                event.preventDefault();
                this.emit('move', mapped);
            }

            // R 键重新开始
            if (!modifiers && event.which === 82) {
                this.restart.call(this, event);
            }
        });

        // 按钮点击事件
        this.bindButtonPress('.btn-primary', (event) => {
            event.preventDefault();
            this.emit('restart');
        });

        // 触摸事件（移动端）
        const touchStartClientX = null;
        const touchStartClientY = null;
        const gameContainer = document.querySelector('.game-container');

        if (gameContainer) {
            let touchStartX, touchStartY;

            gameContainer.addEventListener(this.eventTouchstart, (event) => {
                if ((!window.navigator.msPointerEnabled && event.touches.length > 1) ||
                    event.targetTouches.length > 1) {
                    return; // 忽略多点触摸
                }

                if (window.navigator.msPointerEnabled) {
                    touchStartX = event.pageX;
                    touchStartY = event.pageY;
                } else {
                    touchStartX = event.touches[0].clientX;
                    touchStartY = event.touches[0].clientY;
                }

                event.preventDefault();
            });

            gameContainer.addEventListener(this.eventTouchmove, (event) => {
                event.preventDefault();
            });

            gameContainer.addEventListener(this.eventTouchend, (event) => {
                if ((!window.navigator.msPointerEnabled && event.touches.length > 0) ||
                    event.targetTouches.length > 0) {
                    return; // 忽略多点触摸
                }

                let touchEndX, touchEndY;

                if (window.navigator.msPointerEnabled) {
                    touchEndX = event.pageX;
                    touchEndY = event.pageY;
                } else {
                    touchEndX = event.changedTouches[0].clientX;
                    touchEndY = event.changedTouches[0].clientY;
                }

                const dx = touchEndX - touchStartX;
                const dy = touchEndY - touchStartY;
                const absDx = Math.abs(dx);
                const absDy = Math.abs(dy);

                // 判断滑动方向（至少滑动 30 像素）
                if (Math.max(absDx, absDy) > 30) {
                    if (absDx > absDy) {
                        // 水平滑动
                        this.emit('move', dx > 0 ? 1 : 3);  // 右 : 左
                    } else {
                        // 垂直滑动
                        this.emit('move', dy > 0 ? 2 : 0);  // 下 : 上
                    }
                }
            });
        }
    }

    /**
     * 重新开始游戏
     * @param {Event} event - 事件对象
     */
    restart(event) {
        event.preventDefault();
        this.emit('restart');
    }

    /**
     * 绑定按钮点击事件
     * @param {string} selector - 选择器
     * @param {Function} fn - 回调函数
     */
    bindButtonPress(selector, fn) {
        const buttons = document.querySelectorAll(selector);
        buttons.forEach(button => {
            button.addEventListener('click', fn.bind(this));
            button.addEventListener('touchend', fn.bind(this));
        });
    }
}
