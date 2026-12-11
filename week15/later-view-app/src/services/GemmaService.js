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

    const userContent = `다음 링크와 설명에 맞는 자연스러운 한국어 제목 3~5개를 추천하세요. 제목은 반드시 한글로 작성하고 영어 단어와 영어 제목은 사용하지 마세요. 링크가 영어여도 한글 제목으로 바꾸세요. 설명이 비어 있으면 URL의 도메인과 경로를 근거로 제목을 만드세요. 예시 링크처럼 정보가 적어도 한글 제목을 생성하고 추가 입력을 요청하지 마세요. JSON 문자열 배열만 반환하고 설명은 쓰지 마세요.\n링크: ${url || ''}\n설명: ${description || ''}`;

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
