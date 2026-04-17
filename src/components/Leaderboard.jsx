import { useEffect, useState } from 'react'
import { supabase } from '../supabase'

const MEDALS = ['🥇', '🥈', '🥉']

export default function Leaderboard({ currentScore }) {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('scores')
      .select('name, score, avg_time, best_time, created_at')
      .order('score', { ascending: false })
      .limit(10)
      .then(({ data, error }) => {
        if (error) console.error(error)
        else setEntries((data || []).slice(0, 10))
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <h3 className="text-white font-semibold mb-1">Leaderboard</h3>
      <p className="text-white/25 text-xs mb-4">Top scores in 60 seconds · Blitz Mode</p>

      {loading ? (
        <div className="text-white/20 text-sm text-center py-6 animate-pulse">Loading...</div>
      ) : entries.length === 0 ? (
        <div className="text-white/20 text-sm text-center py-6">No scores yet — be the first!</div>
      ) : (
        <div className="space-y-2">
          {entries.map((entry, i) => {
            const isYou = entry.score === currentScore
            return (
              <div
                key={i}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all
                  ${isYou
                    ? 'bg-purple-500/15 border border-purple-500/30'
                    : 'bg-white/3 hover:bg-white/5'}`}
              >
                <span className="w-6 text-center">
                  {i < 3
                    ? <span className="text-lg">{MEDALS[i]}</span>
                    : <span className="text-white/20 text-sm">{i + 1}</span>}
                </span>
                <div className="flex-1">
                  <div className="text-sm font-medium text-white flex items-center gap-2">
                    {entry.name}
                    {isYou && <span className="text-xs text-purple-400">you</span>}
                  </div>
                  <div className="text-xs text-white/25">
                    {entry.avg_time}% accuracy · {entry.best_time}x combo
                  </div>
                </div>
                <div className="text-sm font-semibold text-purple-300">{entry.score} pts</div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}