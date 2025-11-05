/**
 * MusicManagerUI 类 - 音乐管理界面
 */
class MusicManagerUI {
    constructor(soundManager) {
        this.soundManager = soundManager;
        this.setupEventListeners();
    }

    /**
     * 设置事件监听器
     */
    setupEventListeners() {
        // 管理音乐按钮
        const manageMusicBtn = document.getElementById('manage-music-btn');
        if (manageMusicBtn) {
            manageMusicBtn.addEventListener('click', () => this.showMusicManager());
        }

        // 关闭按钮
        const closeMusicManagerBtn = document.getElementById('close-music-manager-btn');
        if (closeMusicManagerBtn) {
            closeMusicManagerBtn.addEventListener('click', () => this.hideMusicManager());
        }

        // 上传按钮
        const uploadBtn = document.getElementById('music-manager-upload-btn');
        if (uploadBtn) {
            uploadBtn.addEventListener('click', () => this.uploadMusic());
        }

        // 点击模态框背景关闭
        const modal = document.getElementById('music-manager-modal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.hideMusicManager();
                }
            });
        }
    }

    /**
     * 显示音乐管理器
     */
    showMusicManager() {
        const modal = document.getElementById('music-manager-modal');
        if (modal) {
            this.refreshMusicList();
            modal.style.display = 'flex';
        }
    }

    /**
     * 隐藏音乐管理器
     */
    hideMusicManager() {
        const modal = document.getElementById('music-manager-modal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    /**
     * 刷新音乐列表
     */
    refreshMusicList() {
        const musicList = this.soundManager.getCustomMusicList();
        const musicCount = this.soundManager.getCustomMusicCount();

        // 更新计数
        const countEl = document.getElementById('music-count');
        if (countEl) {
            countEl.textContent = musicCount;
        }

        // 更新列表
        const listContainer = document.getElementById('music-list');
        const emptyMsg = document.getElementById('music-list-empty');

        if (musicCount === 0) {
            if (listContainer) listContainer.style.display = 'none';
            if (emptyMsg) emptyMsg.style.display = 'block';
            return;
        }

        if (listContainer) listContainer.style.display = 'block';
        if (emptyMsg) emptyMsg.style.display = 'none';

        if (listContainer) {
            listContainer.innerHTML = musicList.map(music => `
                <div class="music-item" data-id="${music.id}">
                    <span class="music-name">${music.name}</span>
                    <div class="music-actions">
                        <button class="btn btn-sm" onclick="musicManagerUI.renameMusic('${music.id}')">重命名</button>
                        <button class="btn btn-sm btn-danger" onclick="musicManagerUI.deleteMusic('${music.id}')">删除</button>
                    </div>
                </div>
            `).join('');
        }

        // 更新设置页面的下拉菜单
        this.updateMusicDropdown();
    }

    /**
     * 更新设置页面的音乐下拉菜单
     */
    updateMusicDropdown() {
        const musicThemeSelect = document.getElementById('music-theme');
        if (!musicThemeSelect) return;

        const currentValue = musicThemeSelect.value;
        const musicList = this.soundManager.getCustomMusicList();

        // 重建选项
        musicThemeSelect.innerHTML = '<option value="none">无音乐</option>';

        musicList.forEach(music => {
            const option = document.createElement('option');
            option.value = music.id;
            option.textContent = music.name;
            musicThemeSelect.appendChild(option);
        });

        // 恢复之前的选择
        if (musicList.find(m => m.id === currentValue)) {
            musicThemeSelect.value = currentValue;
        } else {
            musicThemeSelect.value = 'none';
        }
    }

    /**
     * 上传音乐
     */
    async uploadMusic() {
        const fileInput = document.getElementById('music-manager-file-input');
        const customNameInput = document.getElementById('music-custom-name');
        const uploadBtn = document.getElementById('music-manager-upload-btn');

        if (!fileInput || !fileInput.files[0]) {
            alert('请先选择音乐文件');
            return;
        }

        const file = fileInput.files[0];
        const customName = customNameInput ? customNameInput.value.trim() : '';

        // 禁用按钮
        if (uploadBtn) {
            uploadBtn.disabled = true;
            uploadBtn.textContent = '上传中...';
        }

        try {
            await this.soundManager.uploadCustomMusic(file, customName || null);
            alert('音乐上传成功！');

            // 清空输入
            fileInput.value = '';
            if (customNameInput) customNameInput.value = '';

            // 刷新列表
            this.refreshMusicList();
        } catch (error) {
            alert('上传失败: ' + error.message);
        } finally {
            if (uploadBtn) {
                uploadBtn.disabled = false;
                uploadBtn.textContent = '上传';
            }
        }
    }

    /**
     * 重命名音乐
     */
    async renameMusic(id) {
        const musicList = this.soundManager.getCustomMusicList();
        const music = musicList.find(m => m.id === id);

        if (!music) return;

        const newName = prompt('输入新名称:', music.name);
        if (!newName || newName === music.name) return;

        try {
            await this.soundManager.renameCustomMusic(id, newName);
            alert('重命名成功！');
            this.refreshMusicList();
        } catch (error) {
            alert('重命名失败: ' + error.message);
        }
    }

    /**
     * 删除音乐
     */
    async deleteMusic(id) {
        const musicList = this.soundManager.getCustomMusicList();
        const music = musicList.find(m => m.id === id);

        if (!music) return;

        if (!confirm(`确定要删除音乐 "${music.name}" 吗？`)) return;

        try {
            await this.soundManager.deleteCustomMusic(id);
            alert('删除成功！');
            this.refreshMusicList();
        } catch (error) {
            alert('删除失败: ' + error.message);
        }
    }
}
