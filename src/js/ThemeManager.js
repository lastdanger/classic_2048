/**
 * ThemeManager 类 - 主题管理器
 * 管理游戏视觉主题和背景颜色
 */
class ThemeManager {
    constructor() {
        this.currentTheme = 'default';

        // 从 localStorage 读取主题设置
        const savedTheme = localStorage.getItem('gameTheme');
        if (savedTheme !== null) {
            this.currentTheme = savedTheme;
        }

        // 定义主题配置
        this.themes = {
            default: {
                name: '经典米色',
                background: 'linear-gradient(135deg, #faf8ef 0%, #f2ede3 100%)',
                gridBg: '#bbada0',
                cellBg: '#cdc1b4',
                textColor: '#776e65',
                scoreBoxBg: '#bbada0',
                scoreTextColor: '#eee4da'
            },
            dark: {
                name: '暗黑模式',
                background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
                gridBg: '#0f3460',
                cellBg: '#1a1a2e',
                textColor: '#e9e9e9',
                scoreBoxBg: '#0f3460',
                scoreTextColor: '#e9e9e9'
            },
            ocean: {
                name: '海洋蓝',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                gridBg: '#4a5568',
                cellBg: '#5a67d8',
                textColor: '#ffffff',
                scoreBoxBg: '#4a5568',
                scoreTextColor: '#ffffff'
            },
            forest: {
                name: '森林绿',
                background: 'linear-gradient(135deg, #56ab2f 0%, #a8e063 100%)',
                gridBg: '#2d5016',
                cellBg: '#4a7c2f',
                textColor: '#ffffff',
                scoreBoxBg: '#2d5016',
                scoreTextColor: '#ffffff'
            },
            sunset: {
                name: '日落橙',
                background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                gridBg: '#c44569',
                cellBg: '#f78fb3',
                textColor: '#ffffff',
                scoreBoxBg: '#c44569',
                scoreTextColor: '#ffffff'
            },
            purple: {
                name: '紫罗兰',
                background: 'linear-gradient(135deg, #8e2de2 0%, #4a00e0 100%)',
                gridBg: '#5f27cd',
                cellBg: '#341f97',
                textColor: '#ffffff',
                scoreBoxBg: '#5f27cd',
                scoreTextColor: '#ffffff'
            }
        };
    }

    /**
     * 应用主题
     */
    applyTheme(themeName) {
        if (!this.themes[themeName]) {
            console.warn(`主题 ${themeName} 不存在`);
            return;
        }

        this.currentTheme = themeName;
        localStorage.setItem('gameTheme', themeName);

        const theme = this.themes[themeName];
        const root = document.documentElement;

        // 设置 CSS 变量
        root.style.setProperty('--theme-background', theme.background);
        root.style.setProperty('--theme-grid-bg', theme.gridBg);
        root.style.setProperty('--theme-cell-bg', theme.cellBg);
        root.style.setProperty('--theme-text-color', theme.textColor);
        root.style.setProperty('--theme-score-box-bg', theme.scoreBoxBg);
        root.style.setProperty('--theme-score-text-color', theme.scoreTextColor);

        // 添加平滑过渡效果
        document.body.style.transition = 'background 0.5s ease';
    }

    /**
     * 获取当前主题
     */
    getCurrentTheme() {
        return this.currentTheme;
    }

    /**
     * 获取所有主题
     */
    getAllThemes() {
        return Object.keys(this.themes).map(key => ({
            id: key,
            name: this.themes[key].name
        }));
    }

    /**
     * 初始化主题（应用已保存的主题）
     */
    initialize() {
        this.applyTheme(this.currentTheme);
    }
}
