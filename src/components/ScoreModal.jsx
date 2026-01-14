import { useState } from 'react'
import { formatTime } from '../utils/gameLogic'
import './ScoreModal.css'

function ScoreModal({ time, difficulty, onSubmit, onClose }) {
  const [name, setName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(name || '익명')
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🎉 게임 완료!</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <div className="score-info">
            <p>난이도: <strong>{difficulty}</strong></p>
            <p>기록: <strong>{formatTime(time)}</strong></p>
          </div>
          <form onSubmit={handleSubmit}>
            <label htmlFor="player-name">이름을 입력하세요:</label>
            <input
              id="player-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="이름 (최대 10자)"
              maxLength={10}
              autoFocus
            />
            <div className="modal-buttons">
              <button type="submit" className="submit-btn">기록 저장</button>
              <button type="button" onClick={onClose} className="skip-btn">건너뛰기</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ScoreModal
