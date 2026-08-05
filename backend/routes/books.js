const express = require('express')
const router = express.Router()
const Book = require('../models/Book')

router.get('/', async (req, res) => {
  try {
    const books = await Book.find()
    res.json(books)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const last = await Book.findOne().sort({ id: -1 })
    const nextId = last ? last.id + 1 : 1

    const book = new Book({ ...req.body, id: nextId })
    const saved = await book.save()
    res.status(201).json(saved)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const updated = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(updated)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id)
    res.json({ message: 'Book deleted' })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

module.exports = router