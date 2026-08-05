const express = require('express')
const router = express.Router()
const BookRequest = require('../models/BookRequest')

router.get('/', async (req, res) => {
  try {
    const requests = await BookRequest.find()
    res.json(requests)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const request = new BookRequest(req.body)
    const saved = await request.save()
    res.status(201).json(saved)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const updated = await BookRequest.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(updated)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

module.exports = router