import { useState } from 'react'
import DifficultyScreen from './components/DifficultyScreen'
import GameBoard from './components/GameBoard'
import './styles/App.css'

function App() {
  const [screen, setScreen] = useState('difficulty') // 'difficulty' | 'game'
  const [difficulty, setDifficulty] = useState(null)

  const handleDifficultySelect = (selectedDifficulty) => {
    setDifficulty(selectedDifficulty)
    setScreen('game')
  }

  const handleBackToMenu = () => {
    setScreen('difficulty')
    setDifficulty(null)
  }

  return (
    <div className="app">
      <h1>짝맞추기 달인</h1>
      {screen === 'difficulty' ? (
        <DifficultyScreen onSelect={handleDifficultySelect} />
      ) : (
        <GameBoard 
          difficulty={difficulty} 
          onBack={handleBackToMenu}
        />
      )}
    </div>
  )
}

export default App
