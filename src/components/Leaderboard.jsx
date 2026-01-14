import { getLeaderboardByDifficulty } from '../utils/storage'
import { formatTime } from '../utils/gameLogic'
import './Leaderboard.css'

const difficultyLabels = {
  easy: '🟢 Easy',
  normal: '🟠 Normal',
  hard: '🔴 Hard'
}

function Leaderboard({ difficulty, onClose }) {
  const scores = getLeaderboardByDifficulty(difficulty)
  const label = difficultyLabels[difficulty] || difficulty

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="leaderboard-content" onClick={(e) => e.stopPropagation()}>
        <div className="leaderboard-header">
          <h2>🏆 {label} 기록</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="leaderboard-body">
          {scores.length === 0 ? (
            <p className="no-scores">아직 기록이 없습니다.</p>
          ) : (
            <table className="leaderboard-table">
              <thead>
                <tr>
                  <th>순위</th>
                  <th>이름</th>
                  <th>기록</th>
                </tr>
              </thead>
              <tbody>
                {scores.map((score, index) => (
                  <tr key={score.id}>
                    <td>{index + 1}</td>
                    <td>{score.name}</td>
                    <td>{formatTime(score.time)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}

export default Leaderboard
