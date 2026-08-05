const express = require('express')
const router = express.Router()
const Branch = require('../models/Branch')

router.get('/', async (req, res) => {
  try {
    const branches = await Branch.find()
    res.json(branches)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const last = await Branch.findOne().sort({ id: -1 })
    const nextId = last ? last.id + 1 : 1

    const branchItem = new Branch({ id: nextId, name: req.body.name })
    const saved = await branchItem.save()
    res.status(201).json(saved)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const updated = await Branch.findByIdAndUpdate(req.params.id, { name: req.body.name }, { new: true })
    res.json(updated)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    await Branch.findByIdAndDelete(req.params.id)
    res.json({ message: 'Branch deleted' })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

module.exports = router