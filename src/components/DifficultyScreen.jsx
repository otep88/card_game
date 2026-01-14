import './DifficultyScreen.css'

const difficulties = {
  easy: { size: 4, label: "Easy", emoji: "🟢" },
  normal: { size: 5, label: "Normal", emoji: "🟠" },
  hard: { size: 7, label: "Hard", emoji: "🔴" }
}

function DifficultyScreen({ onSelect }) {
  return (
    <div className="difficulty-screen">
      <h2>난이도를 선택하세요</h2>
      <div className="difficulty-buttons">
        {Object.entries(difficulties).map(([key, value]) => (
          <button
            key={key}
            className={`difficulty-btn ${key}`}
            onClick={() => onSelect({ key, ...value })}
          >
            {value.emoji} {value.label} ({value.size}x{value.size})
          </button>
        ))}
      </div>
    </div>
  )
}

export default DifficultyScreen
