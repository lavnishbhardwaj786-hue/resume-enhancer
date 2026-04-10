import { Router, Response } from 'express'
import Card from '../model/card'
import { parseJD } from '../services/aiService'
import authMiddleware, { AuthRequest } from '../middleware/authMiddleware'

const router = Router()

// All card routes are protected

router.use(authMiddleware)

// Create card — AI gets called here
router.post('/create', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { jdText, notes, salaryRange, jdLink } = req.body

    if (!jdText) {
      res.status(400).json({ message: 'JD text is required' })
      return
    }

    // Call AI service
    const aiData = await parseJD(jdText)

    const card = await Card.create({
      userId: req.userId,
      jdText,
      notes: notes || '',
      salaryRange: salaryRange || '',
      jdLink: jdLink || '',
      ...aiData
    })

    res.status(201).json(card)
  } catch (err) {
    console.error('Card creation failed:', err)
    const message = err instanceof Error ? err.message : 'Failed to create card'
    res.status(500).json({ message })
  }
})

// Search cards for logged in user
router.get('/search', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const q = String(req.query.q || '').trim()
    const query: Record<string, unknown> = { userId: req.userId }

    if (q) {
      const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      const regex = new RegExp(escaped, 'i')
      query.$or = [
        { company: regex },
        { role: regex },
        { jdText: regex },
        { notes: regex },
        { salaryRange: regex },
        { location: regex },
        { seniority: regex }
      ]
    }

    const cards = await Card.find(query)
    res.status(200).json(cards)
  } catch (err) {
    console.error('Search failed:', err)
    res.status(500).json({ message: 'Server error' })
  }
})

// Get all cards for logged in user
router.get('/all', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const cards = await Card.find({ userId: req.userId })
    res.status(200).json(cards)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Get single card
router.get('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const card = await Card.findOne({ _id: req.params.id, userId: req.userId })
    if (!card) {
      res.status(404).json({ message: 'Card not found' })
      return
    }
    res.status(200).json(card)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Update status only — for drag and drop
router.patch('/:id/status', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { status } = req.body
    const card = await Card.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { status },
      { new: true }
    )
    if (!card) {
      res.status(404).json({ message: 'Card not found' })
      return
    }
    res.status(200).json(card)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Delete card
router.delete('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const card = await Card.findOneAndDelete({ _id: req.params.id, userId: req.userId })
    if (!card) {
      res.status(404).json({ message: 'Card not found' })
      return
    }
    res.status(200).json({ message: 'Card deleted' })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

export default router