import { useState } from 'react'

export default function Welcome({ onStart }) {
  const [name, setName] = useState('')

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center">
      <div className="text-5xl mb-4">⚡</div>
      <h1 className="text-3xl font-bold mb-2 text-white">SpeedType Lab</h1>
      <p className="text-white/40 mb-2 text-sm">Blitz Mode — 60 seconds · Single key · Combo multipliers</p>

      {/* How to play */}
      <div className="bg-white/3 rounded-xl p-4 mb-6 text-left space-y-2">
        <p className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-2">How to play</p>
        <div className="flex items-start gap-2 text-sm text-white/40">
          <span className="text-purple-400 mt-0.5">1.</span>
          <span>A character flashes on screen — press that key instantly</span>
        </div>
        <div className="flex items-start gap-2 text-sm text-white/40">
          <span className="text-purple-400 mt-0.5">2.</span>
          <span>3 correct in a row = <span className="text-green-400">2x multiplier</span></span>
        </div>
        <div className="flex items-start gap-2 text-sm text-white/40">
          <span className="text-purple-400 mt-0.5">3.</span>
          <span>6 correct in a row = <span className="text-yellow-300">3x multiplier 🔥</span></span>
        </div>
        <div className="flex items-start gap-2 text-sm text-white/40">
          <span className="text-purple-400 mt-0.5">4.</span>
          <span>Wrong key resets your combo — stay sharp!</span>
        </div>
      </div>

      <div className="text-left mb-6">
        <label className="text-xs font-medium text-white/40 uppercase tracking-widest block mb-2">
          Your Name
        </label>
        <input
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-base
                     focus:outline-none focus:border-purple-500/60 placeholder-white/20 transition"
          placeholder="Enter your name..."
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && name.trim() && onStart(name.trim())}
          autoFocus
        />
      </div>

      <button
        className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-30 disabled:cursor-not-allowed
                   text-white font-semibold rounded-xl py-3 text-base transition-all duration-150 active:scale-95"
        disabled={!name.trim()}
        onClick={() => onStart(name.trim())}
      >
        Start Blitz →
      </button>

      <div className="mt-5 grid grid-cols-3 gap-3 text-center">
        {[['60s', 'Time limit'], ['3x', 'Max combo'], ['∞', 'Characters']].map(([val, label]) => (
          <div key={label} className="bg-white/5 rounded-xl p-3">
            <div className="text-white font-semibold text-sm">{val}</div>
            <div className="text-white/25 text-xs">{label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}