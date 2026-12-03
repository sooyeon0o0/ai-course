/**
 * @file src/screens/AddContentScreen.js
 * @description 콘텐츠 저장 화면 (UI)
 */

import React, { useState } from 'react';
import { gemmaService } from '../services/GemmaService.js';
import { storageService } from '../services/StorageService.js';
import LoadingIndicator from '../components/LoadingIndicator.js';

const AddContentScreen = ({ onSave, onCancel }) => {
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [recommendedTitle, setRecommendedTitle] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRecommend = async () => {
    if (!url || !description) {
      alert('URL과 설명을 모두 입력해주세요.');
      return;
    }
    setIsLoading(true);
    try {
      const title = await gemmaService.recommendTitle(url, description);
      setRecommendedTitle(title);
    } catch (error) {
      alert('제목 추천 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    if (!url || !recommendedTitle) {
      alert('필수 정보를 입력해주세요.');
      return;
    }
    const newContent = {
      id: Date.now().toString(),
      title: recommendedTitle,
      url: url,
      description: description,
      createdAt: new Date().toISOString(),
    };
    await storageService.saveContent(newContent);
    onSave(); // 상위 컴포넌트(App.js)에 알림
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <button style={styles.backButton} onClick={onCancel}>←</button>
        <h2 style={styles.title}>새 콘텐츠 저장</h2>
        <div style={{ width: '24px' }}></div> {/* Spacer */}
      </header>

      <div style={styles.form}>
        <div style={styles.inputGroup}>
          <label style={styles.label}>링크 (URL)</label>
          <input 
            style={styles.input} 
            value={url} 
            onChange={(e) => setUrl(e.target.value)} 
            placeholder="https://..."
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>간단한 설명</label>
          <textarea 
            style={{ ...styles.input, height: '100px', resize: 'none' }} 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            placeholder="이 링크는 무엇에 대한 것인가요?"
          />
        </div>

        <button style={styles.recommendButton} onClick={handleRecommend} disabled={isLoading}>
          {isLoading ? '생각 중...' : 'AI 제목 추천 받기'}
        </button>

        {isLoading ? (
          <LoadingIndicator />
        ) : (
          recommendedTitle && (
            <div style={styles.recommendResult}>
              <label style={styles.label}>추천된 제목 (수정 가능)</label>
              <input 
                style={styles.input} 
                value={recommendedTitle} 
                onChange={(e) => setRecommendedTitle(e.target.value)} 
              />
            </div>
          )
        )}

        <button style={styles.saveButton} onClick={handleSave}>저장하기</button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '500px',
    margin: '0 auto',
    minHeight: '100vh',
    backgroundColor: '#fff',
    fontFamily: 'sans-serif'
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '15px',
    borderBottom: '1px solid #eee'
  },
  backButton: { background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' },
  title: { margin: 0, fontSize: '18px' },
  form: { padding: '20px' },
  inputGroup: { marginBottom: '20px' },
  label: { display: 'block', marginBottom: '8px', fontWeight: 'bold', fontSize: '14px' },
  input: {
    width: '100%',
    padding: '12px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    boxSizing: 'border-box',
    fontSize: '16px'
  },
  recommendButton: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#eee',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginBottom: '20px'
  },
  recommendResult: {
    marginTop: '10px',
    padding: '15px',
    backgroundColor: '#e3f2fd',
    borderRadius: '6px',
    marginBottom: '20px'
  },
  saveButton: {
    width: '100%',
    padding: '15px',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer'
  }
};

export default AddContentScreen;
