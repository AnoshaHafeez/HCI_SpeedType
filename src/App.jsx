import { useState } from 'react'
import Welcome from './components/Welcome'
import Game from './components/Game'
import Results from './components/Results'

export default function App() {
  const [screen, setScreen] = useState('welcome')  // welcome | game | results
  const [playerName, setPlayerName] = useState('')
  const [gameResult, setGameResult] = useState(null)

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-xl">
        {screen === 'welcome' && (
          <Welcome onStart={(name) => { setPlayerName(name); setScreen('game') }} />
        )}
        {screen === 'game' && (
          <Game
            playerName={playerName}
            onFinish={(result) => { setGameResult(result); setScreen('results') }}
          />
        )}
        {screen === 'results' && (
          <Results
            result={gameResult}
            playerName={playerName}
            onRestart={() => setScreen('welcome')}
          />
        )}
      </div>
    </div>
  )
}