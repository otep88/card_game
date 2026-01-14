import { useState, useEffect, useCallback } from 'react'
import Card from './Card'
import ScoreModal from './ScoreModal'
import Leaderboard from './Leaderboard'
import { createDeck, formatTime } from '../utils/gameLogic'
import { saveScore } from '../utils/storage'
import './GameBoard.css'

const icons = [
  "🍎","🐱","🚀","🎧","🌟","🌊","🍀","🎲",
  "⚡️","🍉","🧩","🎯","🪐","🎈","🐧","🍩",
  "📀","🎮","🥕","🧸","🎹","🧭","📚","🛼"
]

function GameBoard({ difficulty, onBack }) {
  const [cards, setCards] = useState([])
  const [flippedCards, setFlippedCards] = useState([])
  const [matchedCount, setMatchedCount] = useState(0)
  const [lockBoard, setLockBoard] = useState(false)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [started, setStarted] = useState(false)
  const [gameComplete, setGameComplete] = useState(false)
  const [showScoreModal, setShowScoreModal] = useState(false)
  const [showLeaderboard, setShowLeaderboard] = useState(false)


  // 3초 프리뷰 및 카운트다운 상태
  const [previewing, setPreviewing] = useState(true);
  const [countdown, setCountdown] = useState(3);

  // 게임 초기화
  useEffect(() => {
    const deck = createDeck(difficulty.size, icons)
    // 모든 카드를 우선 flipped: true로 공개
    setCards(deck.map(card => ({ ...card, flipped: true })));
    setMatchedCount(0)
    setFlippedCards([])
    setLockBoard(true)
    setElapsedSeconds(0)
    setStarted(false)
    setGameComplete(false)
    setPreviewing(true)
    setCountdown(3)
  }, [difficulty])

  // 3초 프리뷰 및 카운트다운
  useEffect(() => {
    if (!previewing) return;
    if (countdown === 0) {
      // 3초 후 모두 뒷면으로 뒤집고 게임 시작
      setCards(prev => prev.map(card => ({ ...card, flipped: false })));
      setLockBoard(false);
      setPreviewing(false);
      return;
    }
    const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [previewing, countdown]);

  // 타이머
  useEffect(() => {
    if (!started || gameComplete || previewing) return;

    const interval = setInterval(() => {
      setElapsedSeconds(prev => prev + 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [started, gameComplete, previewing])

  // 카드 클릭 핸들러
  const handleCardClick = useCallback((cardId) => {
    if (lockBoard || gameComplete || previewing) return;

    setCards(prevCards => {
      const card = prevCards.find(c => c.id === cardId);
      if (!card || card.flipped || card.matched) return prevCards;

      if (!started) {
        setStarted(true);
      }

      // 이미 두 장이 뒤집혀 있으면 추가 클릭 막기
      if (flippedCards.length === 2) return prevCards;

      const newCards = prevCards.map(c =>
        c.id === cardId ? { ...c, flipped: true } : c
      );

      const newFlipped = [...flippedCards, cardId];

      if (newFlipped.length === 2) {
        setLockBoard(true);
        const [firstId, secondId] = newFlipped;
        const firstCard = newCards.find(c => c.id === firstId);
        const secondCard = newCards.find(c => c.id === secondId);

        if (firstCard.icon === secondCard.icon) {
          // 매칭 성공
          setTimeout(() => {
            setCards(prev =>
              prev.map(c => {
                if (c.id === firstId || c.id === secondId) {
                  // 반드시 matched: true, flipped: true
                  return { ...c, matched: true, flipped: true };
                } else {
                  return c;
                }
              })
            );
            setMatchedCount(prev => prev + 2);
            // 모든 카드가 실제로 matched 되었는지 검사
            setTimeout(() => {
              setCards(currentCards => {
                const allMatched = currentCards.length > 0 && currentCards.every(card => card.matched);
                if (allMatched) {
                  setGameComplete(true);
                  setTimeout(() => setShowScoreModal(true), 500);
                }
                return currentCards;
              });
            }, 0);
            setFlippedCards([]);
            setLockBoard(false);
          }, 500);
        } else {
          // 매칭 실패: 더 빠르게 뒤집기 (0.5초)
          setTimeout(() => {
            setCards(prev =>
              prev.map(c => {
                if (c.id === firstId || c.id === secondId) {
                  // 반드시 matched: false, flipped: false
                  return { ...c, matched: false, flipped: false };
                } else {
                  return c;
                }
              })
            );
            setFlippedCards([]);
            setLockBoard(false);
          }, 500);
        }
      } else {
        setFlippedCards(newFlipped);
      }

      return newCards;
    });
  }, [lockBoard, gameComplete, started, flippedCards])

  const handleScoreSubmit = (name) => {
    saveScore(name, difficulty.key, elapsedSeconds, difficulty.size)
    setShowScoreModal(false)
    // 기록 저장 후 난이도 선택 화면으로 이동
    setTimeout(() => {
      onBack();
    }, 300);
  }

  const handleRestart = () => {
    onBack()
  }

  return (
    <div className="game-screen">
      <div className="controls">
        <div className="status">
          {difficulty.size}x{difficulty.size} 보드 - 카드를 뒤집어 짝을 맞춰보세요!
        </div>
        <div className="timer">{formatTime(elapsedSeconds)}</div>
        <button onClick={() => setShowLeaderboard(true)}>기록 보기</button>
        <button onClick={handleRestart}>다시 시작</button>
      </div>

      <div 
        className="board" 
        style={{ gridTemplateColumns: `repeat(${difficulty.size}, 1fr)` }}
      >
        {cards.map(card => (
          <Card
            key={card.id}
            card={card}
            onClick={() => handleCardClick(card.id)}
          />
        ))}
      </div>

      {/* 3초 프리뷰 카운트다운 */}
      {previewing && (
        <div className="countdown-overlay">
          <div className="countdown-number">{countdown > 0 ? countdown : ''}</div>
        </div>
      )}

      {gameComplete && (
        <div className="message">
          축하합니다! 모든 짝을 맞췄습니다! ({formatTime(elapsedSeconds)})
        </div>
      )}

      {showScoreModal && (
        <ScoreModal
          time={elapsedSeconds}
          difficulty={difficulty.label}
          onSubmit={handleScoreSubmit}
          onClose={() => setShowScoreModal(false)}
        />
      )}

      {showLeaderboard && (
        <Leaderboard
          difficulty={difficulty.key}
          onClose={() => setShowLeaderboard(false)}
        />
      )}
    </div>
  )
}

export default GameBoard
