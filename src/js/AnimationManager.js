/**
 * AnimationManager 类 - 动画管理器
 * 管理游戏动画速度和效果
 */
class AnimationManager {
    constructor(storageManager) {
        this.storageManager = storageManager;

        // 动画速度映射（毫秒）
        this.speedMap = {
            fast: 100,
            normal: 200,
            slow: 400,
            none: 0
        };

        // 加载设置
        this.loadSettings();

        // 应用设置
        this.applySettings();
    }

    /**
     * 加载动画设置
     */
    loadSettings() {
        const saved = this.storageManager.getItem('animationSettings');

        if (saved) {
            this.speed = saved.speed || 'normal';
            this.enabled = saved.enabled !== undefined ? saved.enabled : true;
        } else {
            // 默认设置
            this.speed = 'normal';
            this.enabled = true;
        }
    }

    /**
     * 保存动画设置
     */
    saveSettings() {
        this.storageManager.setItem('animationSettings', {
            speed: this.speed,
            enabled: this.enabled
        });
    }

    /**
     * 应用动画设置到 CSS
     */
    applySettings() {
        const root = document.documentElement;

        if (!this.enabled || this.speed === 'none') {
            // 禁用所有动画
            root.style.setProperty('--tile-animation-duration', '0ms');
            root.style.setProperty('--tile-merge-duration', '0ms');
            root.style.setProperty('--tile-appear-duration', '0ms');
            root.classList.add('no-animations');
        } else {
            // 根据速度设置动画时长
            const duration = this.speedMap[this.speed];
            root.style.setProperty('--tile-animation-duration', duration + 'ms');
            root.style.setProperty('--tile-merge-duration', duration + 'ms');
            root.style.setProperty('--tile-appear-duration', (duration * 0.5) + 'ms');
            root.classList.remove('no-animations');
        }
    }

    /**
     * 设置动画速度
     * @param {string} speed - 速度：fast, normal, slow, none
     */
    setSpeed(speed) {
        if (this.speedMap[speed] !== undefined) {
            this.speed = speed;
            this.applySettings();
            this.saveSettings();
        }
    }

    /**
     * 设置是否启用动画
     * @param {boolean} enabled - 是否启用
     */
    setEnabled(enabled) {
        this.enabled = enabled;
        this.applySettings();
        this.saveSettings();
    }

    /**
     * 获取当前动画速度
     * @returns {string}
     */
    getSpeed() {
        return this.speed;
    }

    /**
     * 获取是否启用动画
     * @returns {boolean}
     */
    isEnabled() {
        return this.enabled;
    }

    /**
     * 获取动画持续时间（毫秒）
     * @returns {number}
     */
    getDuration() {
        if (!this.enabled || this.speed === 'none') {
            return 0;
        }
        return this.speedMap[this.speed];
    }

    /**
     * 获取合并动画持续时间（毫秒）
     * @returns {number}
     */
    getMergeDuration() {
        return this.getDuration();
    }

    /**
     * 获取出现动画持续时间（毫秒）
     * @returns {number}
     */
    getAppearDuration() {
        return this.getDuration() * 0.5;
    }
}
