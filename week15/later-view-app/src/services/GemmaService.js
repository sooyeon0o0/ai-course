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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧한 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      // 따옴표 제거 (OpenAI 응답에 따옴표가 포함될 경우 대비)
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }
}

export const gemmaService = new GemmaService();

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
  async recommendTitle(url, description) {
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }

  async recommendTitle(url, description) {
    const baseUrl = process.env.EXPO_PUBLIC_GEMMA_BASE_URL;
    if (!baseUrl) {
      throw new Error("환경 변수 EXPO_PUBLIC_GEMMA_BASE_URL가 설정되지 않았습니다.");
    }

    console.log(`[GemmaService] Requesting title recommendation via ${baseUrl}/chat/completions`);

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer none',
      },
      body: JSON.stringify({
        model: 'gemma4',
        temperature: 0,
        max_tokens: 60,
        messages: [
          {
            role: 'user',
            content: `다음 링크와 설명을 바탕으로 나중에 쉽게 알아볼 수 있는 짧은 한국어 제목 하나만 작성해 주세요. 다른 설명은 하지 마세요.\n링크: ${url}\n설명: ${description}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`서버 오류: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      let title = data.choices[0].message.content.trim();
      title = title.replace(/^["']|["']$/g, '');
      return title;
    } else {
      throw new Error("응답 데이터 형식이 올바르지 않습니다.");
    }
  }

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
