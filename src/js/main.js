/**
 * 应用入口
 * 初始化游戏实例
 */

// 等待 DOM 加载完成
document.addEventListener('DOMContentLoaded', async () => {
    // 创建管理器实例
    const storageManager = new StorageManager();
    const inputManager = new InputManager();

    // 初始化 MusicStorage
    const musicStorage = new MusicStorage();
    await musicStorage.init();

    const soundManager = new SoundManager(musicStorage);
    const themeManager = new ThemeManager();
    const animationManager = new AnimationManager(storageManager);
    const difficultyManager = new DifficultyManager(storageManager);
    const leaderboardManager = new LeaderboardManager(storageManager);
    const statisticsManager = new StatisticsManager(storageManager);
    const achievementManager = new AchievementManager(statisticsManager);

    // 初始化主题
    themeManager.initialize();

    // 创建音乐管理UI
    const musicManagerUI = new MusicManagerUI(soundManager);

    // 创建游戏实例
    const game = new Game(storageManager, inputManager, soundManager, themeManager, animationManager, difficultyManager, leaderboardManager, statisticsManager, achievementManager);

    // 将实例挂载到 window 对象（用于调试和全局访问）
    window.game = game;
    window.musicManagerUI = musicManagerUI;

    console.log('2048 游戏已启动！');
    console.log('使用方向键 ↑↓←→ 来玩游戏');
    console.log('也可以使用 WASD 或 HJKL (Vim风格) 键');
    console.log('按 R 键重新开始');
});
