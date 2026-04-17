import { Router } from 'express'

const router = Router()

// POST /api/sop/analyze — Analyze SOP draft (placeholder for Gemini API integration)
router.post('/analyze', async (req, res) => {
  const { draft, targetUniversity = '', targetProgram = '' } = req.body

  if (!draft || draft.trim().length < 50) {
    return res.status(400).json({
      success: false,
      error: 'Please provide an SOP draft with at least 50 characters',
    })
  }

  const wordCount = draft.split(/\s+/).length
  const sentenceCount = draft.split(/[.!?]+/).filter(s => s.trim()).length
  const avgWordsPerSentence = wordCount / Math.max(sentenceCount, 1)

  // Simulated AI analysis (replace with Gemini API call)
  const analysis = {
    overallScore: Math.min(95, Math.max(30, 50 + Math.random() * 30)),
    wordCount,
    sentenceCount,
    readabilityScore: avgWordsPerSentence < 20 ? 'Good' : avgWordsPerSentence < 30 ? 'Moderate' : 'Complex',
    structure: {
      hasIntroduction: draft.toLowerCase().includes('i ') || draft.toLowerCase().includes('my '),
      hasMotivation: /passion|interest|driven|motivated|inspired/i.test(draft),
      hasExperience: /experience|worked|project|research|intern/i.test(draft),
      hasGoals: /goal|aspire|plan|future|career|aim/i.test(draft),
      hasConclusion: /conclusion|therefore|thus|believe|confident/i.test(draft),
    },
    suggestions: [
      { type: 'structure', message: 'Consider opening with a compelling anecdote rather than a generic statement.' },
      { type: 'specificity', message: `Reference specific faculty members or research labs at ${targetUniversity || 'your target university'} to show deep engagement.` },
      { type: 'tone', message: 'The current tone is strong. Ensure it remains professional while showing personality.' },
      { type: 'length', message: wordCount < 500 ? 'Your SOP is quite short. Most successful SOPs are 800-1000 words.' : wordCount > 1200 ? 'Consider trimming — strong SOPs are concise (800-1000 words).' : 'Word count is within the ideal range.' },
    ],
    grammarIssues: Math.max(0, Math.floor(wordCount / 100 * (Math.random() * 3))),
    universityAlignment: targetUniversity ? Math.floor(60 + Math.random() * 30) : null,
  }

  res.json({ success: true, data: analysis })
})

// POST /api/sop/save — Save draft
const drafts = {}
router.post('/save', (req, res) => {
  const { userId = 'default', draft, title = 'Untitled SOP' } = req.body
  if (!drafts[userId]) drafts[userId] = []

  drafts[userId].push({
    id: `draft_${Date.now()}`,
    title,
    content: draft,
    wordCount: draft.split(/\s+/).length,
    savedAt: new Date().toISOString(),
    version: drafts[userId].length + 1,
  })

  res.json({ success: true, message: 'Draft saved', version: drafts[userId].length })
})

// GET /api/sop/drafts
router.get('/drafts', (req, res) => {
  const userId = req.query.userId || 'default'
  res.json({ success: true, data: drafts[userId] || [] })
})

export default router
