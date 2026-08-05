const express = require('express')
const router = express.Router()
const Fee = require('../models/Fee')

router.get('/', async (req, res) => {
  try {
    const fees = await Fee.find()
    res.json(fees)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const fee = new Fee(req.body)
    const saved = await fee.save()
    res.status(201).json(saved)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const updated = await Fee.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(updated)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

module.exports = router