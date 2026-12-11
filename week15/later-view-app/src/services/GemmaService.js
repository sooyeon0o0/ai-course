/**
 * @file services/GemmaService.js
 * @description Gemma4 모델을 통한 제목 추천 서비스
 */

const BASE_URL = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
const API_KEY = process.env.EXPO_PUBLIC_GEMMA_API_KEY ?? 'none';

class GemmaService {
  /**
   * Gemma4 API를 호출해 링크와 설명에 적합한 제목을 추천받습니다.
   * @param {string} url - 입력된 링크
   * @param {string} description - 사용자의 간단한 설명
   * @returns {Promise<string>} 추천된 제목 (한 줄)
   */
  async recommendTitle(url, description) {
    if (!BASE_URL) {
      throw new Error('Gemma API base URL이 설정되지 않았습니다.');
    }

    const userContent = `다음 링크와 설명에 적합한 한 줄 제목을 추천해주세요.\n링크: ${url || ''}\n설명: ${description || ''}`;

    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gemma4',
        messages: [{ role: 'user', content: userContent }],
      }),
    });

    if (!response.ok) {
      throw new Error(`제목 추천에 실패했습니다. (${response.status})`);
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error('추천된 제목을 받을 수 없습니다.');
    }

    // 한 줄로 정리: 줄바꿈과 여러 공백을 하나로, 앞뒤 공백과 따옴표 제거
    return String(content).replace(/\s+/g, ' ').trim().replace(/^['"]+|['"]+$/g, '').trim();
  }
}

export const gemmaService = new GemmaService();
