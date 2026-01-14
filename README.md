# 짝맞추기 달인 🎮

React로 만든 카드 뒤집기 짝맞추기 게임입니다.

## 기능

- 🎯 3가지 난이도 (Easy 4x4, Normal 5x5, Hard 7x7)
- ⏱️ 실시간 타이머
- 🏆 기록 저장 및 리더보드
- 📱 모바일 반응형 디자인
- ✨ 부드러운 카드 뒤집기 애니메이션

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`으로 접속하세요.

### 3. 빌드

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

## 게임 방법

1. 난이도를 선택합니다 (Easy, Normal, Hard)
2. 카드를 클릭하여 뒤집습니다
3. 같은 아이콘의 카드 두 장을 찾아 짝을 맞춥니다
4. 모든 카드의 짝을 맞추면 게임 완료!
5. 이름을 입력하여 기록을 저장할 수 있습니다
6. "기록 보기" 버튼으로 역대 기록을 확인할 수 있습니다

## 기술 스택

- React 18
- Vite
- CSS3 (애니메이션, 반응형 디자인)
- localStorage (기록 저장)

## 프로젝트 구조

```
card_game/
├── src/
│   ├── components/       # React 컴포넌트
│   │   ├── Card.jsx
│   │   ├── DifficultyScreen.jsx
│   │   ├── GameBoard.jsx
│   │   ├── Leaderboard.jsx
│   │   └── ScoreModal.jsx
│   ├── utils/           # 유틸리티 함수
│   │   ├── gameLogic.js
│   │   └── storage.js
│   ├── styles/          # 스타일 파일
│   │   └── App.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```
