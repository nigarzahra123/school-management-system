const express = require('express')
const router = express.Router()
const Section = require('../models/Section')

router.get('/', async (req, res) => {
  try {
    const sections = await Section.find()
    res.json(sections)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const lastSection = await Section.findOne().sort({ id: -1 })
    const nextId = lastSection ? lastSection.id + 1 : 1

    const sectionItem = new Section({ id: nextId, name: req.body.name })
    const saved = await sectionItem.save()
    res.status(201).json(saved)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const updated = await Section.findByIdAndUpdate(req.params.id, { name: req.body.name }, { new: true })
    res.json(updated)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    await Section.findByIdAndDelete(req.params.id)
    res.json({ message: 'Section deleted' })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

module.exports = router