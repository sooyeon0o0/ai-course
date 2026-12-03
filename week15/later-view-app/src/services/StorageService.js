/**
 * @file services/StorageService.js
 * @description 로컬 저장소 관리를 위한 서비스 (AsyncStorage 모사)
 */

class StorageService {
  constructor() {
    this.STORAGE_KEY = '@later_view_contents';
    // 실제 앱에서는 AsyncStorage를 사용하지만, 테스트를 위해 메모리 기반으로 구현합니다.
    this.memoryStorage = [];
  }

  /**
   * 모든 콘텐츠 목록 가져오기
   * @returns {Promise<Array>}
   */
  async getAllContents() {
    console.log('[StorageService] Fetching all contents...');
    return [...this.memoryStorage];
  }

  /**
   * 새로운 콘텐츠 저장
   * @param {Object} content 
   * @returns {Promise<void>}
   */
  async saveContent(content) {
    console.log('[StorageService] Saving content:', content.title);
    this.memoryStorage.push(content);
  }

  /**
   * 콘텐츠 삭제
   * @param {string} id 
   * @returns {Promise<void>}
   */
  async deleteContent(id) {
    console.log('[StorageService] Deleting content:', id);
    this.memoryStorage = this.memoryStorage.filter(item => item.id !== id);
  }

  /**
   * 데이터 초기화 (테스트용)
   */
  async clearAll() {
    this.memoryStorage = [];
  }
}

export const storageService = new StorageService();
