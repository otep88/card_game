// Fisher–Yates 셔플 알고리즘
export function shuffle(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// 카드 덱 생성
export function createDeck(size, icons) {
  const totalCards = size * size;
  const pairCount = Math.floor(totalCards / 2);
  
  // 필요한 만큼 아이콘 페어를 준비
  const chosenIcons = [];
  for (let i = 0; i < pairCount; i++) {
    chosenIcons.push(icons[i % icons.length]);
  }
  
  // 카드 덱 생성 (페어들)
  let deck = shuffle([...chosenIcons, ...chosenIcons]);
  
  // 홀수 그리드일 경우 마지막 한 장을 추가
  if (totalCards % 2 === 1) {
    deck.push(chosenIcons[0]);
  }
  
  return deck.map((icon, idx) => ({
    id: idx,
    icon,
    flipped: false,
    matched: false,
  }));
}

// 시간 포맷팅 (초를 MM:SS 형식으로)
export function formatTime(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}
