const express = require('express')
const router = express.Router()
const Class = require('../models/Class')

router.get('/', async (req, res) => {
  try {
    const classes = await Class.find()
    res.json(classes)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const lastClass = await Class.findOne().sort({ id: -1 })
    const nextId = lastClass ? lastClass.id + 1 : 1

    const classItem = new Class({ id: nextId, name: req.body.name })
    const saved = await classItem.save()
    res.status(201).json(saved)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const updated = await Class.findByIdAndUpdate(req.params.id, { name: req.body.name }, { new: true })
    res.json(updated)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    await Class.findByIdAndDelete(req.params.id)
    res.json({ message: 'Class deleted' })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

module.exports = router