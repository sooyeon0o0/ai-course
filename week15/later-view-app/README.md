# 스마트폰 불편함 해결 프로젝트: 나중에 보기 (Later View)

이 프로젝트는 스마트폰에서 나중에 읽고 싶은 링크를 한곳에 모아 간편하게 관리할 수 있도록 하는 최소 기능 앱(MVP)입니다.

## 🚀 주요 기능
- **콘텐츠 저장**: 제목, URL, 설명을 직접 입력하여 저장합니다.
- **목록 확인**: 저장된 콘텐츠를 리스트 형태로 한눈에 확인합니다.
- **링크 열기**: 리스트의 항목을 클릭하면 브라우저를 통해 해당 URL이 즉시 열립니다.
- **데이터 유지**: `AsyncStorage`를 사용하여 앱을 종료하거나 재실행해도 저장된 데이터가 안전하게 유지됩니다.
- **항목 삭제**: 더 이상 필요 없는 저장 항목을 간편하게 삭제할 수 있습니다.

## 🛠 기술 스택
- **Framework**: React Native (Expo)
- **Storage**: `@react-native-async-storage/async-storage`
- **Development Tool**: Gemma4 (기획, 코드 작성 및 오류 수정 보조용으로 활용)

## ⚙️ 설치 및 실행 방법

### 1. 요구 사항
- Node.js 가 설치되어 있어야 합니다.
- Expo CLI가 필요합니다 (`npm install -g expo-cli` 또는 `npx expo`).

### 2. 설치
프로젝트 폴더로 이동하여 의존성을 설치합니다.
```bash
cd later-view-app
npm install
```

### 3. 실행 (개발 모드)
Expo Go 앱을 통해 스마트폰에서 확인하거나 시뮬레이터를 사용합니다.
```bash
npx expo start
```

### 4. 빌드 테스트 (Android)
Android용 번들 생성을 테스트하려면 다음 명령을 실행합니다.
```bash
npx expo export --platform android --output-dir .build-check
```

## 📝 참고 사항
- 본 프로젝트는 Gemma4를 사용하여 기획 및 코드 작성을 최적화하였으며, AI 엔진 자체를 앱 내부에 포함하지 않은 경량화된 버전입니다.
- 모든 기능은 `App.js` 파일 하나에 응집되어 있어 구조가 매우 단순하고 직관적입니다.
