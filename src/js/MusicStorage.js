/**
 * MusicStorage 类 - 使用 IndexedDB 存储音乐文件
 * 解决 localStorage 容量限制问题
 */
class MusicStorage {
    constructor() {
        this.dbName = 'Game2048Music';
        this.storeName = 'musicFiles';
        this.db = null;
    }

    /**
     * 初始化数据库
     */
    async init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, 1);

            request.onerror = () => {
                console.error('IndexedDB 打开失败:', request.error);
                reject(request.error);
            };

            request.onsuccess = () => {
                this.db = request.result;
                console.log('IndexedDB 初始化成功');
                resolve();
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;

                // 如果对象存储不存在，创建它
                if (!db.objectStoreNames.contains(this.storeName)) {
                    db.createObjectStore(this.storeName, { keyPath: 'id' });
                    console.log('创建对象存储:', this.storeName);
                }
            };
        });
    }

    /**
     * 保存音乐文件
     * @param {Blob} blob - 音频 Blob 对象
     * @param {string} id - 音乐ID
     * @param {string} name - 显示名称
     */
    async saveMusicFile(blob, id, name) {
        if (!this.db) {
            await this.init();
        }

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readwrite');
            const store = transaction.objectStore(this.storeName);

            const musicData = {
                id: id,
                blob: blob,
                name: name,
                timestamp: Date.now()
            };

            const request = store.put(musicData);

            request.onsuccess = () => {
                console.log('音乐文件保存成功:', name);
                resolve({ id, name });
            };

            request.onerror = () => {
                console.error('保存音乐文件失败:', request.error);
                reject(request.error);
            };
        });
    }

    /**
     * 获取单个音乐文件
     * @param {string} id - 音乐ID
     */
    async getMusicFile(id) {
        if (!this.db) {
            await this.init();
        }

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readonly');
            const store = transaction.objectStore(this.storeName);
            const request = store.get(id);

            request.onsuccess = () => {
                if (request.result) {
                    resolve(request.result);
                } else {
                    resolve(null);
                }
            };

            request.onerror = () => {
                console.error('读取音乐文件失败:', request.error);
                reject(request.error);
            };
        });
    }

    /**
     * 获取所有音乐文件列表
     */
    async getAllMusicFiles() {
        if (!this.db) {
            await this.init();
        }

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readonly');
            const store = transaction.objectStore(this.storeName);
            const request = store.getAll();

            request.onsuccess = () => {
                resolve(request.result || []);
            };

            request.onerror = () => {
                console.error('读取音乐列表失败:', request.error);
                reject(request.error);
            };
        });
    }

    /**
     * 删除音乐文件
     * @param {string} id - 音乐ID
     */
    async deleteMusicFile(id) {
        if (!this.db) {
            await this.init();
        }

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readwrite');
            const store = transaction.objectStore(this.storeName);
            const request = store.delete(id);

            request.onsuccess = () => {
                console.log('音乐文件删除成功:', id);
                resolve();
            };

            request.onerror = () => {
                console.error('删除音乐文件失败:', request.error);
                reject(request.error);
            };
        });
    }

    /**
     * 更新音乐名称
     * @param {string} id - 音乐ID
     * @param {string} newName - 新名称
     */
    async renameMusicFile(id, newName) {
        if (!this.db) {
            await this.init();
        }

        const musicData = await this.getMusicFile(id);
        if (!musicData) {
            throw new Error('音乐文件不存在');
        }

        musicData.name = newName;

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readwrite');
            const store = transaction.objectStore(this.storeName);
            const request = store.put(musicData);

            request.onsuccess = () => {
                console.log('音乐重命名成功:', newName);
                resolve();
            };

            request.onerror = () => {
                console.error('重命名音乐失败:', request.error);
                reject(request.error);
            };
        });
    }

    /**
     * 获取音乐文件数量
     */
    async getMusicCount() {
        if (!this.db) {
            await this.init();
        }

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readonly');
            const store = transaction.objectStore(this.storeName);
            const request = store.count();

            request.onsuccess = () => {
                resolve(request.result);
            };

            request.onerror = () => {
                console.error('获取音乐数量失败:', request.error);
                reject(request.error);
            };
        });
    }
}
