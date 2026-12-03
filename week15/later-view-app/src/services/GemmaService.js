/**
 * @file services/GemmaService.js
 * @description Gemma4 모델을 통한 제목 추천 서비스
 */

class GemmaService {
  /**
   * 사용자의 설명을 기반으로 제목을 추천받습니다.
   * @param {string} url - 입력된 링크
   * @param {string} description - 사용자의 간단한 설명
   * @returns {Promise<string>} 추천된 제목
   */
  async recommendTitle(url, description) {
    console.log(`[GemmaService] Requesting title recommendation for: "${description}"`);
    
    // 실제 환경에서는 fetch를 통해 실습 서버의 Gemma4 API를 호출합니다.
    // 현재는 구현을 위해 Mock 데이터를 반환합니다.
    
    return new Promise((resolve) => {
      setTimeout(() => {
        if (!description || description.trim() === "") {
          resolve("제목 없음");
        } else {
          // Mock 로직: 설명의 앞부분을 따서 제목처럼 만듦
          const mockTitle = `${description.substring(0, 15)}... 관련 정보`;
          resolve(mockTitle);
        }
      }, 1000); // 1초 지연 (네트워크 통신 시뮬레이션)
    });
  }
}

export const gemmaService = new GemmaService();
