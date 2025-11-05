/**
 * SoundManager 类 - 音效和音乐管理器
 * 使用 Web Audio API 生成简单的音效
 * 使用 HTML5 Audio 播放真实的背景音乐文件
 * 使用 IndexedDB 存储音乐文件
 */
class SoundManager {
    constructor(musicStorage) {
        // 检查 Web Audio API 支持
        this.audioContext = null;
        this.enabled = true;
        this.initialized = false;

        // 音量设置
        this.soundVolume = 0.5; // 0.0 到 1.0
        this.musicVolume = 0.3;  // 0.0 到 1.0

        // 音效方案
        this.soundScheme = 'default'; // default, retro, minimal, electronic

        // 背景音乐相关 - 使用 HTML5 Audio
        this.musicEnabled = true;
        this.musicAudio = new Audio();
        this.musicAudio.loop = true;
        this.musicAudio.volume = this.musicVolume;
        this.musicPlaying = false;
        this.musicTheme = 'none'; // 当前选择的音乐ID

        // IndexedDB 存储
        this.musicStorage = musicStorage;

        // 预置音乐列表
        this.builtInMusic = {
            'none': { name: '无音乐', file: null }
        };

        // 自定义音乐列表 {id: {name, blobURL}}
        this.customMusicList = {};

        // 最大自定义音乐数量
        this.maxCustomMusic = 10;

        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.audioContext = new AudioContext();
        } catch (e) {
            console.warn('Web Audio API 不支持，音效已禁用');
            this.enabled = false;
        }

        // 从 localStorage 读取音效设置
        const savedSetting = localStorage.getItem('soundEnabled');
        if (savedSetting !== null) {
            this.enabled = savedSetting === 'true';
        }

        const savedVolume = localStorage.getItem('soundVolume');
        if (savedVolume !== null) {
            this.soundVolume = parseFloat(savedVolume);
        }

        const savedScheme = localStorage.getItem('soundScheme');
        if (savedScheme !== null) {
            this.soundScheme = savedScheme;
        }

        // 从 localStorage 读取背景音乐设置
        const savedMusicSetting = localStorage.getItem('musicEnabled');
        if (savedMusicSetting !== null) {
            this.musicEnabled = savedMusicSetting === 'true';
        }

        const savedMusicVolume = localStorage.getItem('musicVolume');
        if (savedMusicVolume !== null) {
            this.musicVolume = parseFloat(savedMusicVolume);
            this.musicAudio.volume = this.musicVolume;
        }

        const savedMusicTheme = localStorage.getItem('musicTheme');
        if (savedMusicTheme !== null) {
            this.musicTheme = savedMusicTheme;
        }

        // 从 IndexedDB 加载自定义音乐
        this.loadCustomMusicFromDB();
    }

    /**
     * 从 IndexedDB 加载所有自定义音乐
     */
    async loadCustomMusicFromDB() {
        try {
            const allMusic = await this.musicStorage.getAllMusicFiles();
            allMusic.forEach(musicData => {
                const blobURL = URL.createObjectURL(musicData.blob);
                this.customMusicList[musicData.id] = {
                    name: musicData.name,
                    blobURL: blobURL
                };
            });
            console.log(`从 IndexedDB 加载了 ${allMusic.length} 首音乐`);
        } catch (error) {
            console.error('从 IndexedDB 加载音乐失败:', error);
        }
    }

    /**
     * 确保 AudioContext 已启动（浏览器自动播放策略要求）
     */
    ensureInitialized() {
        if (!this.audioContext || this.initialized) {
            return;
        }

        // 如果 AudioContext 处于 suspended 状态，恢复它
        if (this.audioContext.state === 'suspended') {
            this.audioContext.resume().then(() => {
                this.initialized = true;
                console.log('音效系统已启动');
            }).catch(err => {
                console.warn('无法启动音效系统:', err);
            });
        } else {
            this.initialized = true;
        }
    }

    /**
     * 获取音效方案参数
     */
    getSoundSchemeParams(type) {
        const schemes = {
            default: {
                move: { freq: 200, type: 'sine', duration: 0.1 },
                merge: { freq: 300, freqEnd: 600, type: 'square', duration: 0.15 },
                win: { freqs: [440, 554, 659, 880], type: 'sine', duration: 0.3 },
                lose: { freq: 400, freqEnd: 100, type: 'sawtooth', duration: 0.5 }
            },
            retro: {
                move: { freq: 150, type: 'square', duration: 0.08 },
                merge: { freq: 250, freqEnd: 500, type: 'square', duration: 0.12 },
                win: { freqs: [523, 659, 784, 1047], type: 'square', duration: 0.25 },
                lose: { freq: 300, freqEnd: 80, type: 'square', duration: 0.6 }
            },
            minimal: {
                move: { freq: 300, type: 'sine', duration: 0.05 },
                merge: { freq: 400, freqEnd: 800, type: 'sine', duration: 0.1 },
                win: { freqs: [600, 750, 900], type: 'sine', duration: 0.2 },
                lose: { freq: 200, freqEnd: 50, type: 'sine', duration: 0.4 }
            },
            electronic: {
                move: { freq: 500, type: 'sawtooth', duration: 0.06 },
                merge: { freq: 600, freqEnd: 1200, type: 'sawtooth', duration: 0.12 },
                win: { freqs: [800, 1000, 1200, 1600], type: 'sawtooth', duration: 0.25 },
                lose: { freq: 600, freqEnd: 150, type: 'sawtooth', duration: 0.5 }
            }
        };

        return schemes[this.soundScheme][type] || schemes.default[type];
    }

    /**
     * 播放移动音效
     */
    playMove() {
        if (!this.enabled || !this.audioContext) return;
        this.ensureInitialized();

        const params = this.getSoundSchemeParams('move');
        this.playSound(params);
    }

    /**
     * 播放合并音效
     */
    playMerge() {
        if (!this.enabled || !this.audioContext) return;
        this.ensureInitialized();

        const params = this.getSoundSchemeParams('merge');
        this.playSound(params);
    }

    /**
     * 播放胜利音效
     */
    playWin() {
        if (!this.enabled || !this.audioContext) return;
        this.ensureInitialized();

        const params = this.getSoundSchemeParams('win');

        // 播放一系列音符
        if (params.freqs) {
            params.freqs.forEach((freq, index) => {
                setTimeout(() => {
                    this.playSound({ freq, type: params.type, duration: params.duration / params.freqs.length });
                }, index * (params.duration * 1000 / params.freqs.length));
            });
        }
    }

    /**
     * 播放失败音效
     */
    playLose() {
        if (!this.enabled || !this.audioContext) return;
        this.ensureInitialized();

        const params = this.getSoundSchemeParams('lose');
        this.playSound(params);
    }

    /**
     * 播放音效（内部方法）
     */
    playSound(params) {
        if (!this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.type = params.type || 'sine';
        oscillator.frequency.value = params.freq;

        // 如果有结束频率，创建频率滑动
        if (params.freqEnd) {
            oscillator.frequency.exponentialRampToValueAtTime(
                params.freqEnd,
                this.audioContext.currentTime + params.duration
            );
        }

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        const volume = 0.2 * this.soundVolume;
        gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + params.duration);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + params.duration);
    }

    /**
     * 设置音效开关
     */
    setEnabled(enabled) {
        this.enabled = enabled;
        localStorage.setItem('soundEnabled', this.enabled.toString());
    }

    /**
     * 切换音效开关
     */
    toggle() {
        this.enabled = !this.enabled;
        localStorage.setItem('soundEnabled', this.enabled.toString());
        return this.enabled;
    }

    /**
     * 获取音效状态
     */
    isEnabled() {
        return this.enabled;
    }

    // ==================== 背景音乐功能 ====================

    /**
     * 上传自定义音乐
     * @param {File} file - 音频文件
     * @param {string} customName - 自定义名称（可选）
     */
    async uploadCustomMusic(file, customName = null) {
        if (!file) {
            throw new Error('没有选择文件');
        }

        // 检查数量限制
        const count = Object.keys(this.customMusicList).length;
        if (count >= this.maxCustomMusic) {
            throw new Error(`最多只能上传 ${this.maxCustomMusic} 首音乐`);
        }

        // 检查文件类型
        const validTypes = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg', 'audio/m4a', 'audio/x-m4a'];
        if (!validTypes.includes(file.type) && !file.name.match(/\.(mp3|wav|ogg|m4a)$/i)) {
            throw new Error('不支持的音频格式，请上传 MP3、WAV、OGG 或 M4A 文件');
        }

        // 检查文件大小（限制为 50MB）
        const maxSize = 50 * 1024 * 1024;
        if (file.size > maxSize) {
            throw new Error('文件太大，请选择小于 50MB 的音频文件');
        }

        try {
            // 生成唯一ID
            const id = 'custom_' + Date.now();
            // 使用自定义名称或原文件名
            const displayName = customName || file.name.replace(/\.[^/.]+$/, '');

            // 保存到 IndexedDB
            await this.musicStorage.saveMusicFile(file, id, displayName);

            // 创建 Blob URL
            const blobURL = URL.createObjectURL(file);
            this.customMusicList[id] = {
                name: displayName,
                blobURL: blobURL
            };

            console.log('音乐上传成功:', displayName);
            return { id, name: displayName };
        } catch (error) {
            console.error('保存音乐失败:', error);
            throw new Error('保存音乐失败: ' + error.message);
        }
    }

    /**
     * 删除自定义音乐
     * @param {string} id - 音乐ID
     */
    async deleteCustomMusic(id) {
        try {
            // 从 IndexedDB 删除
            await this.musicStorage.deleteMusicFile(id);

            // 释放 Blob URL
            if (this.customMusicList[id]) {
                URL.revokeObjectURL(this.customMusicList[id].blobURL);
                delete this.customMusicList[id];
            }

            // 如果正在播放这首音乐，停止播放
            if (this.musicTheme === id) {
                this.stopMusic();
                this.musicTheme = 'none';
                localStorage.setItem('musicTheme', 'none');
            }

            console.log('音乐删除成功:', id);
        } catch (error) {
            console.error('删除音乐失败:', error);
            throw new Error('删除音乐失败: ' + error.message);
        }
    }

    /**
     * 重命名音乐
     * @param {string} id - 音乐ID
     * @param {string} newName - 新名称
     */
    async renameCustomMusic(id, newName) {
        try {
            await this.musicStorage.renameMusicFile(id, newName);
            if (this.customMusicList[id]) {
                this.customMusicList[id].name = newName;
            }
            console.log('音乐重命名成功:', newName);
        } catch (error) {
            console.error('重命名音乐失败:', error);
            throw new Error('重命名音乐失败: ' + error.message);
        }
    }

    /**
     * 获取所有自定义音乐列表
     */
    getCustomMusicList() {
        return Object.keys(this.customMusicList).map(id => ({
            id,
            name: this.customMusicList[id].name
        }));
    }

    /**
     * 获取自定义音乐数量
     */
    getCustomMusicCount() {
        return Object.keys(this.customMusicList).length;
    }

    /**
     * 开始播放背景音乐
     */
    startMusic() {
        if (!this.musicEnabled) {
            console.log('音乐未启用');
            this.stopMusic();
            return;
        }

        if (this.musicTheme === 'none') {
            console.log('选择了无音乐');
            this.stopMusic();
            return;
        }

        console.log('尝试播放音乐:', this.musicTheme);
        console.log('可用的自定义音乐:', Object.keys(this.customMusicList));

        // 如果是自定义音乐
        if (this.customMusicList[this.musicTheme]) {
            console.log('找到自定义音乐:', this.customMusicList[this.musicTheme].name);
            this.musicAudio.src = this.customMusicList[this.musicTheme].blobURL;
            this.playAudio();
            return;
        }

        // 如果是预置音乐
        const musicInfo = this.builtInMusic[this.musicTheme];
        if (musicInfo && musicInfo.file) {
            console.log('找到预置音乐:', musicInfo.name);
            this.musicAudio.src = musicInfo.file;
            this.playAudio();
        } else {
            console.warn('未找到音乐文件:', this.musicTheme);
            console.warn('请检查音乐ID是否正确，或重新上传音乐');
            // 如果找不到音乐，重置为无音乐
            this.musicTheme = 'none';
            localStorage.setItem('musicTheme', 'none');
        }
    }

    /**
     * 播放音频（内部方法）
     */
    playAudio() {
        this.musicAudio.volume = this.musicVolume;
        this.musicAudio.play().then(() => {
            this.musicPlaying = true;
            console.log('背景音乐开始播放');
        }).catch(err => {
            console.warn('播放音乐失败:', err);
            this.musicPlaying = false;
        });
    }

    /**
     * 停止背景音乐
     */
    stopMusic() {
        this.musicPlaying = false;
        this.musicAudio.pause();
        this.musicAudio.currentTime = 0;
    }

    /**
     * 暂停背景音乐
     */
    pauseMusic() {
        if (this.musicPlaying) {
            this.musicAudio.pause();
            this.musicPlaying = false;
        }
    }

    /**
     * 恢复背景音乐
     */
    resumeMusic() {
        if (this.musicEnabled && !this.musicPlaying && this.musicAudio.src) {
            this.musicAudio.play().then(() => {
                this.musicPlaying = true;
            }).catch(err => {
                console.warn('恢复音乐失败:', err);
            });
        }
    }

    /**
     * 设置背景音乐开关
     */
    setMusicEnabled(enabled) {
        this.musicEnabled = enabled;
        localStorage.setItem('musicEnabled', this.musicEnabled.toString());

        if (this.musicEnabled) {
            this.startMusic();
        } else {
            this.stopMusic();
        }
    }

    /**
     * 切换背景音乐开关
     */
    toggleMusic() {
        this.musicEnabled = !this.musicEnabled;
        localStorage.setItem('musicEnabled', this.musicEnabled.toString());

        if (this.musicEnabled) {
            this.startMusic();
        } else {
            this.stopMusic();
        }

        return this.musicEnabled;
    }

    /**
     * 获取背景音乐状态
     */
    isMusicEnabled() {
        return this.musicEnabled;
    }

    /**
     * 设置背景音乐音量
     */
    setMusicVolume(volume) {
        this.musicVolume = Math.max(0, Math.min(1, volume));
        this.musicAudio.volume = this.musicVolume;
        localStorage.setItem('musicVolume', this.musicVolume.toString());
    }

    /**
     * 获取背景音乐音量
     */
    getMusicVolume() {
        return this.musicVolume;
    }

    /**
     * 设置音乐主题
     */
    setMusicTheme(theme) {
        console.log('设置音乐主题:', theme);
        this.musicTheme = theme;
        localStorage.setItem('musicTheme', theme);

        // 停止当前播放
        this.stopMusic();

        // 如果启用了音乐且不是"无音乐"，开始播放
        if (this.musicEnabled && theme !== 'none') {
            console.log('开始播放音乐:', theme);
            this.startMusic();
        }
    }

    /**
     * 获取音乐主题
     */
    getMusicTheme() {
        return this.musicTheme;
    }

    /**
     * 设置音效音量
     */
    setSoundVolume(volume) {
        this.soundVolume = Math.max(0, Math.min(1, volume));
        localStorage.setItem('soundVolume', this.soundVolume.toString());
    }

    /**
     * 获取音效音量
     */
    getSoundVolume() {
        return this.soundVolume;
    }

    /**
     * 设置音效方案
     */
    setSoundScheme(scheme) {
        this.soundScheme = scheme;
        localStorage.setItem('soundScheme', scheme);
    }

    /**
     * 获取音效方案
     */
    getSoundScheme() {
        return this.soundScheme;
    }
}
