const express = require('express')
const router = express.Router()
const Timetable = require('../models/Timetable')

router.get('/', async (req, res) => {
  try {
    const timetables = await Timetable.find()
    res.json(timetables)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const entry = new Timetable(req.body)
    const saved = await entry.save()
    res.status(201).json(saved)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const updated = await Timetable.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(updated)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    await Timetable.findByIdAndDelete(req.params.id)
    res.json({ message: 'Timetable entry deleted' })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

module.exports = router