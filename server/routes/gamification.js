import { Router } from 'express'

const router = Router()

// In-memory game state store
const gameStates = {}

const defaultQuests = [
  { id: 'q1', title: 'Complete your academic profile', description: 'Add GRE, TOEFL, and CGPA', progress: 0, xpReward: 50, completed: false },
  { id: 'q2', title: 'Run admission predictions for 3 universities', description: 'Use the Admission Predictor tool', progress: 0, xpReward: 75, completed: false },
  { id: 'q3', title: 'Calculate ROI for your top program', description: 'Use the ROI Calculator', progress: 0, xpReward: 60, completed: false },
  { id: 'q4', title: 'Complete "Understanding EMI" module', description: 'Financial literacy quest', progress: 0, xpReward: 60, completed: false },
  { id: 'q5', title: 'Draft your SOP introduction', description: 'Use the SOP Copilot', progress: 0, xpReward: 80, completed: false },
  { id: 'q6', title: 'Upload PAN card for KYC pre-check', description: 'Loan preparation', progress: 0, xpReward: 100, completed: false },
]

function getOrCreateState(userId) {
  if (!gameStates[userId]) {
    gameStates[userId] = {
      userId,
      level: 1,
      xp: 0,
      streak: { current: 1, longest: 1, lastLogin: new Date().toISOString() },
      badges: [],
      quests: [...defaultQuests],
      financialLiteracyScore: 0,
      modulesCompleted: [],
    }
  }
  return gameStates[userId]
}

// GET /api/gamification/progress
router.get('/progress', (req, res) => {
  const userId = req.query.userId || 'default'
  const state = getOrCreateState(userId)

  // Check streak
  const now = new Date()
  const lastLogin = new Date(state.streak.lastLogin)
  const daysDiff = Math.floor((now - lastLogin) / (1000 * 60 * 60 * 24))

  if (daysDiff === 1) {
    state.streak.current += 1
    state.streak.longest = Math.max(state.streak.longest, state.streak.current)
  } else if (daysDiff > 1) {
    state.streak.current = 1
  }
  state.streak.lastLogin = now.toISOString()

  // Check streak badge
  if (state.streak.current >= 7 && !state.badges.find(b => b.id === 'streak7')) {
    state.badges.push({ id: 'streak7', name: 'Streak Master', category: 'engagement', earnedAt: now.toISOString() })
  }

  // Calculate level (100 XP per level)
  state.level = Math.floor(state.xp / 100) + 1

  res.json({ success: true, data: state })
})

// POST /api/gamification/complete-quest
router.post('/complete-quest', (req, res) => {
  const { userId = 'default', questId } = req.body
  const state = getOrCreateState(userId)

  const quest = state.quests.find(q => q.id === questId)
  if (!quest) {
    return res.status(404).json({ success: false, error: 'Quest not found' })
  }
  if (quest.completed) {
    return res.status(400).json({ success: false, error: 'Quest already completed' })
  }

  quest.progress = 100
  quest.completed = true
  state.xp += quest.xpReward
  state.level = Math.floor(state.xp / 100) + 1

  // Award badges based on completions
  const completedCount = state.quests.filter(q => q.completed).length
  if (completedCount === 1 && !state.badges.find(b => b.id === 'explorer')) {
    state.badges.push({ id: 'explorer', name: 'Explorer', category: 'engagement', earnedAt: new Date().toISOString() })
  }
  if (completedCount >= 3 && !state.badges.find(b => b.id === 'data_driven')) {
    state.badges.push({ id: 'data_driven', name: 'Data Driven', category: 'academic', earnedAt: new Date().toISOString() })
  }
  if (completedCount >= 5 && !state.badges.find(b => b.id === 'app_ready')) {
    state.badges.push({ id: 'app_ready', name: 'App Ready', category: 'academic', earnedAt: new Date().toISOString() })
  }

  res.json({
    success: true,
    data: {
      xpEarned: quest.xpReward,
      totalXp: state.xp,
      level: state.level,
      newBadges: state.badges.filter(b => {
        const earned = new Date(b.earnedAt)
        return (Date.now() - earned.getTime()) < 5000
      }),
    },
  })
})

// GET /api/gamification/leaderboard
router.get('/leaderboard', (req, res) => {
  const leaderboard = Object.values(gameStates)
    .sort((a, b) => b.xp - a.xp)
    .slice(0, 20)
    .map((s, i) => ({
      rank: i + 1,
      userId: s.userId,
      level: s.level,
      xp: s.xp,
      badges: s.badges.length,
      streak: s.streak.current,
    }))

  res.json({ success: true, data: leaderboard })
})

export default router
