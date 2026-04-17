import { useState, useEffect, useRef, useCallback } from 'react'

const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789'
const GAME_DURATION = 60

function randomChar() {
  return CHARS[Math.floor(Math.random() * CHARS.length)]
}

export default function Game({ playerName, onFinish }) {
  const [phase, setPhase] = useState('countdown') // countdown | active | done
  const [countdown, setCountdown] = useState(3)
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION)
  const [current, setCurrent] = useState(randomChar())
  const [score, setScore] = useState(0)
  const [misses, setMisses] = useState(0)
  const [combo, setCombo] = useState(0)
  const [maxCombo, setMaxCombo] = useState(0)
  const [multiplier, setMultiplier] = useState(1)
  const [flash, setFlash] = useState(null) // 'correct' | 'wrong' | null
  const [total, setTotal] = useState(0)

  const timerRef = useRef(null)

  // Countdown
  useEffect(() => {
    if (phase !== 'countdown') return
    if (countdown === 0) { setPhase('active'); return }
    const t = setTimeout(() => setCountdown(c => c - 1), 1000)
    return () => clearTimeout(t)
  }, [phase, countdown])

  // Game timer
  useEffect(() => {
    if (phase !== 'active') return
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current)
          setPhase('done')
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [phase])

  // Finish
  useEffect(() => {
    if (phase !== 'done') return
    const accuracy = total === 0 ? 0 : Math.round((score / total) * 100)
    setTimeout(() => onFinish({ score, misses, maxCombo, accuracy, total }), 800)
  }, [phase])

  // Keypress handler
  useEffect(() => {
    if (phase !== 'active') return
    const handler = (e) => {
      if (e.key.length !== 1) return
      const pressed = e.key
      setTotal(t => t + 1)
      if (pressed === current) {
        setFlash('correct')
        setCurrent(randomChar())
        setScore(s => {
          const newCombo = combo + 1
          setCombo(newCombo)
          setMaxCombo(m => Math.max(m, newCombo))
          const mult = newCombo >= 6 ? 3 : newCombo >= 3 ? 2 : 1
          setMultiplier(mult)
          return s + mult
        })
      } else {
        setFlash('wrong')
        setCombo(0)
        setMultiplier(1)
        setMisses(m => m + 1)
      }
      setTimeout(() => setFlash(null), 150)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [phase, current, combo])

  const timerPct = (timeLeft / GAME_DURATION) * 100
  const timerColor = timeLeft > 20 ? 'bg-purple-500' : timeLeft > 10 ? 'bg-amber-500' : 'bg-red-500'

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 select-none">

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-white/40">
          Hey, <span className="text-white/70 font-medium">{playerName}</span>
        </span>
        <span className="text-xs text-white/30 bg-white/5 px-3 py-1 rounded-full">Blitz Mode</span>
      </div>

      {/* Timer bar */}
      <div className="h-1.5 bg-white/10 rounded-full mb-5 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ${timerColor}`}
          style={{ width: `${timerPct}%` }}
        />
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-4 gap-2 mb-6">
        {[
          ['Time', `${timeLeft}s`, timeLeft <= 10 ? 'text-red-400' : 'text-purple-400'],
          ['Score', score, 'text-white'],
          ['Combo', `${combo}x`, combo >= 6 ? 'text-yellow-300' : combo >= 3 ? 'text-green-400' : 'text-white/50'],
          ['Mult', `${multiplier}x`, multiplier >= 3 ? 'text-yellow-300' : multiplier === 2 ? 'text-green-400' : 'text-white/30'],
        ].map(([label, val, color]) => (
          <div key={label} className="bg-white/5 rounded-xl p-2.5 text-center">
            <div className={`text-lg font-semibold ${color}`}>{val}</div>
            <div className="text-white/25 text-xs">{label}</div>
          </div>
        ))}
      </div>

      {/* Main char display */}
      {phase === 'countdown' && (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="text-8xl font-bold text-white mb-3">{countdown}</div>
          <div className="text-white/30 text-sm">get ready to type!</div>
        </div>
      )}

      {phase === 'active' && (
        <div className={`flex flex-col items-center justify-center py-12 rounded-2xl border transition-all duration-100
          ${flash === 'correct' ? 'bg-green-500/10 border-green-500/40' :
            flash === 'wrong' ? 'bg-red-500/10 border-red-500/40' :
            'bg-white/3 border-white/5'}`}>
          <div className={`font-mono font-bold transition-all duration-100
            ${flash === 'correct' ? 'text-green-400' :
              flash === 'wrong' ? 'text-red-400' : 'text-white'}
            `}
            style={{ fontSize: '120px', lineHeight: 1 }}>
            {current}
          </div>
          <div className="text-white/20 text-xs mt-4">press the matching key</div>

          {/* Combo badge */}
          {combo >= 3 && (
            <div className={`mt-3 px-4 py-1 rounded-full text-xs font-semibold
              ${combo >= 6 ? 'bg-yellow-300/10 text-yellow-300' : 'bg-green-400/10 text-green-400'}`}>
              {combo >= 6 ? `🔥 ${combo} combo · 3x` : `⚡ ${combo} combo · 2x`}
            </div>
          )}
        </div>
      )}

      {phase === 'done' && (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="text-5xl mb-3">⏱</div>
          <div className="text-white font-semibold text-lg">Time's up!</div>
          <div className="text-white/30 text-sm">Saving your score...</div>
        </div>
      )}

      {/* Miss indicators */}
      <div className="mt-4 flex items-center justify-between text-xs text-white/25">
        <span>Misses: <span className="text-red-400/70">{misses}</span></span>
        <span>Best combo: <span className="text-yellow-300/70">{maxCombo}x</span></span>
      </div>
    </div>
  )
}