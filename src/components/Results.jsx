import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import Leaderboard from './Leaderboard'

export default function Results({ result, playerName, onRestart }) {
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const [showBoard, setShowBoard] = useState(false)
  const { score, misses, maxCombo, accuracy, total } = result

  useEffect(() => { handleSave() }, [])

  const handleSave = async () => {
    if (saving || saved) return
    setSaving(true)
    try {
      const { error } = await supabase
        .from('scores')
        .insert([{
          name: playerName,
          score,
          avg_time: accuracy,
          best_time: maxCombo,
          rounds: total,
        }])
      if (!error) setSaved(true)
      else console.error(error)
    } catch (e) {
      console.error(e)
    } finally {
      setSaving(false)
    }
  }

  const grade =
    accuracy >= 95 ? { label: 'S', color: 'text-yellow-300', bg: 'bg-yellow-300/10' } :
    accuracy >= 85 ? { label: 'A', color: 'text-green-400', bg: 'bg-green-400/10' } :
    accuracy >= 70 ? { label: 'B', color: 'text-blue-400', bg: 'bg-blue-400/10' } :
    { label: 'C', color: 'text-white/50', bg: 'bg-white/5' }

  return (
    <div className="space-y-4">
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">

        <div className="text-center mb-6">
          <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl text-3xl font-bold ${grade.color} ${grade.bg} mb-3`}>
            {grade.label}
          </div>
          <h2 className="text-xl font-bold text-white">Well played, {playerName}!</h2>
          <p className="text-white/30 text-sm mt-1">
            {saving ? 'Saving...' : saved ? 'Score saved ✓' : 'Could not save score'}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {[
            ['Score', `${score} pts`, 'text-purple-400'],
            ['Accuracy', `${accuracy}%`, accuracy >= 85 ? 'text-green-400' : 'text-amber-400'],
            ['Best Combo', `${maxCombo}x`, 'text-yellow-300'],
            ['Misses', misses, 'text-red-400'],
          ].map(([label, val, color]) => (
            <div key={label} className="bg-white/5 rounded-xl p-4 text-center">
              <div className={`text-2xl font-semibold ${color}`}>{val}</div>
              <div className="text-white/30 text-xs mt-1">{label}</div>
            </div>
          ))}
        </div>

        {/* Total keypresses */}
        <div className="bg-white/3 rounded-xl p-3 text-center mb-5">
          <span className="text-white/30 text-sm">Total keypresses: </span>
          <span className="text-white font-semibold">{total}</span>
          <span className="text-white/30 text-sm"> in 60 seconds</span>
        </div>

        {/* Grade message */}
        <div className={`rounded-xl p-3 text-center text-sm mb-5 ${grade.bg} ${grade.color}`}>
          {grade.label === 'S' && "🔥 Insane accuracy! You're a keyboard ninja!"}
          {grade.label === 'A' && '⚡ Great reflexes! Almost perfect!'}
          {grade.label === 'B' && '👍 Solid run! Keep practicing!'}
          {grade.label === 'C' && "💪 Good start! You'll get faster!"}
        </div>

        <div className="flex gap-3">
          <button
            className="flex-1 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-xl py-3 text-sm transition-all active:scale-95"
            onClick={onRestart}
          >
            Play Again
          </button>
          <button
            className="flex-1 bg-white/5 hover:bg-white/10 text-white/70 font-semibold rounded-xl py-3 text-sm transition-all active:scale-95"
            onClick={() => setShowBoard(b => !b)}
          >
            {showBoard ? 'Hide Board' : 'Leaderboard'}
          </button>
        </div>
      </div>

      {showBoard && <Leaderboard currentScore={score} />}
    </div>
  )
}