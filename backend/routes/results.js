const express = require('express')
const router = express.Router()
const Result = require('../models/Result')

router.get('/', async (req, res) => {
  try {
    const results = await Result.find()
    res.json(results)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})
router.delete('/:id', async (req, res) => {
  try {
    await Result.findByIdAndDelete(req.params.id)
    res.json({ message: 'Result deleted' })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})
router.put('/:id', async (req, res) => {
  try {
    const updated = await Result.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(updated)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const record = new Result(req.body)
    const saved = await record.save()
    res.status(201).json(saved)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

module.exports = router