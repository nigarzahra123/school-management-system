const express = require('express')
const router = express.Router()
const Subject = require('../models/Subject')

router.get('/', async (req, res) => {
  try {
    const subjects = await Subject.find()
    res.json(subjects)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const last = await Subject.findOne().sort({ id: -1 })
    const nextId = last ? last.id + 1 : 1

    const subjectItem = new Subject({ id: nextId, name: req.body.name, classId: req.body.classId })
    const saved = await subjectItem.save()
    res.status(201).json(saved)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const updated = await Subject.findByIdAndUpdate(req.params.id, { name: req.body.name, classId: req.body.classId }, { new: true })
    res.json(updated)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    await Subject.findByIdAndDelete(req.params.id)
    res.json({ message: 'Subject deleted' })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

module.exports = router