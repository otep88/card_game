const STORAGE_KEY = 'card_game_leaderboard';

// 기록 가져오기
export function getLeaderboard() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('기록 불러오기 실패:', error);
    return [];
  }
}

// 기록 저장
export function saveScore(name, difficulty, time, size) {
  try {
    const leaderboard = getLeaderboard();
    const newScore = {
      id: Date.now(),
      name: name.trim() || '익명',
      difficulty,
      time,
      size,
      date: new Date().toISOString(),
    };
    
    leaderboard.push(newScore);
    
    // 난이도별로 정렬 (시간 오름차순)
    leaderboard.sort((a, b) => {
      if (a.difficulty !== b.difficulty) {
        const order = { easy: 0, normal: 1, hard: 2 };
        return order[a.difficulty] - order[b.difficulty];
      }
      return a.time - b.time;
    });
    
    // 상위 50개만 유지
    const limited = leaderboard.slice(0, 50);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(limited));
    
    return newScore;
  } catch (error) {
    console.error('기록 저장 실패:', error);
    return null;
  }
}

// 난이도별 기록 가져오기
export function getLeaderboardByDifficulty(difficulty) {
  const leaderboard = getLeaderboard();
  return leaderboard
    .filter(score => score.difficulty === difficulty)
    .sort((a, b) => a.time - b.time)
    .slice(0, 10); // 상위 10개만
}
