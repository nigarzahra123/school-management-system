const express = require('express')
const router = express.Router()
const Leave = require('../models/Leave')

router.get('/', async (req, res) => {
  try {
    const leaves = await Leave.find()
    res.json(leaves)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const leave = new Leave(req.body)
    const saved = await leave.save()
    res.status(201).json(saved)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const updated = await Leave.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(updated)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

module.exports = router