import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
)

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') return res.status(200).end()

  const url = req.url.replace(/^\/api/, '')

  // POST /api/scores — save a score
  if (req.method === 'POST' && url === '/scores') {
    const { name, score, avg_time, best_time, rounds } = req.body
    if (!name || score == null) {
      return res.status(400).json({ error: 'name and score are required' })
    }
    const { data, error } = await supabase
      .from('scores')
      .insert([{ name, score, avg_time, best_time, rounds }])
      .select()
      .single()

    if (error) return res.status(500).json({ error: error.message })
    return res.status(201).json(data)
  }

  // GET /api/leaderboard — top 10
  if (req.method === 'GET' && url === '/leaderboard') {
    const { data, error } = await supabase
      .from('scores')
      .select('name, score, avg_time, best_time, created_at')
      .order('score', { ascending: false })
      .limit(10)

    if (error) return res.status(500).json({ error: error.message })
    return res.status(200).json(data)
  }

  return res.status(404).json({ error: 'Not found' })
}